import { Injectable, UnauthorizedException, ConflictException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../database/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterTenantDto } from './dto/register-tenant.dto';
import * as argon2 from 'argon2';
import { UserSessionPayload } from '@hrms/shared-types';
import { SYSTEM_ROLES } from '@hrms/constants';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async registerTenant(dto: RegisterTenantDto) {
    const existingTenant = await this.prisma.tenant.findFirst({
      where: {
        OR: [{ code: dto.subdomain.toUpperCase() }, { subdomain: dto.subdomain }],
      },
    });

    if (existingTenant) {
      throw new ConflictException('A tenant with this code or subdomain already exists.');
    }

    const hashedPassword = await argon2.hash(dto.password);

    // Atomic transaction for tenant, company, head branch, admin role, and initial user
    return this.prisma.$transaction(async (tx) => {
      const tenant = await tx.tenant.create({
        data: {
          code: dto.subdomain.toUpperCase(),
          name: dto.tenantName,
          subdomain: dto.subdomain,
        },
      });

      const company = await tx.company.create({
        data: {
          tenantId: tenant.id,
          code: 'MAIN',
          name: dto.companyName,
          timezone: 'Asia/Kolkata',
          currency: 'INR',
        },
      });

      const branch = await tx.branch.create({
        data: {
          tenantId: tenant.id,
          companyId: company.id,
          code: 'HQ',
          name: 'Headquarters',
          isHeadquarters: true,
          addressLine1: 'Main Tech Campus',
          city: 'Bangalore',
          state: 'Karnataka',
          country: 'India',
          postalCode: '560001',
        },
      });

      const adminRole = await tx.role.create({
        data: {
          tenantId: tenant.id,
          code: SYSTEM_ROLES.TENANT_ADMIN,
          name: 'Tenant Administrator',
          isSystem: true,
        },
      });

      const user = await tx.user.create({
        data: {
          tenantId: tenant.id,
          email: dto.adminEmail.toLowerCase(),
          passwordHash: hashedPassword,
          firstName: dto.adminFirstName,
          lastName: dto.adminLastName,
          isSuperAdmin: false,
        },
      });

      await tx.userRole.create({
        data: {
          userId: user.id,
          roleId: adminRole.id,
          companyId: company.id,
          branchId: branch.id,
        },
      });

      const tokens = await this.generateTokens({
        userId: user.id,
        tenantId: tenant.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        isSuperAdmin: user.isSuperAdmin,
        roles: [SYSTEM_ROLES.TENANT_ADMIN],
        permissions: ['*'],
        companyId: company.id,
        branchId: branch.id,
      });

      return {
        tenant: {
          id: tenant.id,
          name: tenant.name,
          code: tenant.code,
        },
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
        },
        ...tokens,
      };
    });
  }

  async login(dto: LoginDto) {
    const tenant = await this.prisma.tenant.findFirst({
      where: {
        code: dto.tenantCode.toUpperCase(),
        status: 'ACTIVE',
      },
    });

    if (!tenant) {
      throw new UnauthorizedException('Invalid tenant or company code');
    }

    const user = await this.prisma.user.findFirst({
      where: {
        tenantId: tenant.id,
        email: dto.email.toLowerCase(),
      },
      include: {
        userRoles: {
          include: {
            role: {
              include: {
                rolePermissions: {
                  include: {
                    permission: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!user || user.status !== 'ACTIVE') {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isMatch = await argon2.verify(user.passwordHash, dto.password);
    if (!isMatch) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const roles = user.userRoles.map((ur) => ur.role.code);
    const permissions = Array.from<string>(
      new Set(
        user.userRoles.flatMap((ur) =>
          ur.role.rolePermissions.map((rp) => rp.permission.code)
        )
      )
    );

    const primaryRole = user.userRoles[0];
    const payload: UserSessionPayload = {
      userId: user.id,
      tenantId: tenant.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      isSuperAdmin: user.isSuperAdmin,
      roles,
      permissions: user.isSuperAdmin ? ['*'] : permissions,
      companyId: primaryRole?.companyId || undefined,
      branchId: primaryRole?.branchId || undefined,
    };

    const tokens = await this.generateTokens(payload);

    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        roles,
        tenant: {
          id: tenant.id,
          name: tenant.name,
          code: tenant.code,
        },
      },
      ...tokens,
    };
  }

  private async generateTokens(payload: UserSessionPayload) {
    const accessToken = await this.jwtService.signAsync(payload, {
      expiresIn: process.env.JWT_ACCESS_EXPIRATION || '15m',
      secret: process.env.JWT_ACCESS_SECRET || 'dasa_hrms_super_secure_access_token_secret_key_2026_xyz',
    });

    const refreshToken = await this.jwtService.signAsync(
      { userId: payload.userId, tenantId: payload.tenantId },
      {
        expiresIn: process.env.JWT_REFRESH_EXPIRATION || '7d',
        secret: process.env.JWT_REFRESH_SECRET || 'dasa_hrms_super_secure_refresh_token_secret_key_2026_abc',
      }
    );

    return { accessToken, refreshToken };
  }
}
