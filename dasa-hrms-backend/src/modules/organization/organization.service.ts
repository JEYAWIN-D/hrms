import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class OrganizationService {
  constructor(private readonly prisma: PrismaService) {}

  async getCompanies(tenantId: string) {
    return this.prisma.company.findMany({
      where: { tenantId, isActive: true },
      orderBy: { name: 'asc' },
    });
  }

  async getBranches(tenantId: string, companyId?: string) {
    return this.prisma.branch.findMany({
      where: {
        tenantId,
        isActive: true,
        ...(companyId ? { companyId } : {}),
      },
      orderBy: { name: 'asc' },
    });
  }

  async getDepartments(tenantId: string, companyId?: string) {
    return this.prisma.department.findMany({
      where: {
        tenantId,
        isActive: true,
        ...(companyId ? { companyId } : {}),
      },
      include: {
        parentDept: { select: { id: true, name: true } },
      },
      orderBy: { name: 'asc' },
    });
  }

  async getDesignations(tenantId: string, companyId?: string) {
    return this.prisma.designation.findMany({
      where: {
        tenantId,
        isActive: true,
        ...(companyId ? { companyId } : {}),
      },
      orderBy: { level: 'asc' },
    });
  }
}
