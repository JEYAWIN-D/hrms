import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class OrganizationService {
  constructor(private readonly prisma: PrismaService) {}

  private async ensureTenant(tenantId: string) {
    try {
      await this.prisma.tenant.upsert({
        where: { id: tenantId },
        update: {},
        create: {
          id: tenantId,
          code: 'DASA-DEFAULT',
          name: 'Dasa Technologies Global',
          subdomain: 'dasa-global',
          status: 'ACTIVE',
        },
      });
    } catch {
      // In case database is not reachable or already exists
    }
  }

  // --- Companies ---
  async getCompanies(tenantId: string) {
    await this.ensureTenant(tenantId);
    return this.prisma.company.findMany({
      where: { tenantId, isActive: true },
      include: {
        branches: true,
        departments: true,
        designations: true,
      },
      orderBy: { name: 'asc' },
    });
  }

  async createCompany(tenantId: string, data: any) {
    await this.ensureTenant(tenantId);
    return this.prisma.company.create({
      data: {
        tenantId,
        code: data.code || `COMP-${Date.now().toString().slice(-4)}`,
        name: data.name,
        legalName: data.legalName || data.name,
        taxId: data.taxId,
        pan: data.pan,
        cin: data.cin,
        timezone: data.timezone || 'Asia/Kolkata',
        currency: data.currency || 'INR',
        fiscalYearStart: data.fiscalYearStart ? parseInt(String(data.fiscalYearStart), 10) || 4 : 4,
        website: data.website,
        isActive: true,
      },
    });
  }

  async updateCompany(tenantId: string, id: string, data: any) {
    return this.prisma.company.update({
      where: { id },
      data: {
        name: data.name,
        legalName: data.legalName,
        taxId: data.taxId,
        pan: data.pan,
        cin: data.cin,
        timezone: data.timezone,
        currency: data.currency,
        website: data.website,
      },
    });
  }

  async deleteCompany(tenantId: string, id: string) {
    return this.prisma.company.update({
      where: { id },
      data: { isActive: false },
    });
  }

  // --- Branches ---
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

  async createBranch(tenantId: string, data: any) {
    await this.ensureTenant(tenantId);
    return this.prisma.branch.create({
      data: {
        tenantId,
        companyId: data.companyId,
        code: data.code || `BR-${Date.now().toString().slice(-4)}`,
        name: data.name,
        isHeadquarters: data.isHeadquarters ?? false,
        addressLine1: data.addressLine1 || data.address || 'Address',
        city: data.city || 'City',
        state: data.state || 'State',
        country: data.country || 'India',
        postalCode: data.postalCode || '560001',
        latitude: data.latitude ? parseFloat(String(data.latitude)) : null,
        longitude: data.longitude ? parseFloat(String(data.longitude)) : null,
        geofenceRadius: data.geofenceRadius ? parseInt(String(data.geofenceRadius), 10) : 200,
        isActive: true,
      },
    });
  }

  async updateBranch(tenantId: string, id: string, data: any) {
    return this.prisma.branch.update({
      where: { id },
      data: {
        name: data.name,
        addressLine1: data.addressLine1 || data.address,
        city: data.city,
        state: data.state,
        country: data.country,
        postalCode: data.postalCode,
        latitude: data.latitude ? parseFloat(String(data.latitude)) : undefined,
        longitude: data.longitude ? parseFloat(String(data.longitude)) : undefined,
        geofenceRadius: data.geofenceRadius ? parseInt(String(data.geofenceRadius), 10) : undefined,
      },
    });
  }

  async deleteBranch(tenantId: string, id: string) {
    return this.prisma.branch.update({
      where: { id },
      data: { isActive: false },
    });
  }

  // --- Departments ---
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

  async createDepartment(tenantId: string, data: any) {
    await this.ensureTenant(tenantId);
    return this.prisma.department.create({
      data: {
        tenantId,
        companyId: data.companyId,
        code: data.code || `DEPT-${Date.now().toString().slice(-4)}`,
        name: data.name,
        description: data.description || null,
        costCentreCode: data.costCentreCode || null,
        parentDeptId: data.parentDeptId || null,
        isActive: true,
      },
    });
  }

  async updateDepartment(tenantId: string, id: string, data: any) {
    return this.prisma.department.update({
      where: { id },
      data: {
        name: data.name,
        description: data.description,
        costCentreCode: data.costCentreCode,
        parentDeptId: data.parentDeptId || null,
      },
    });
  }

  async deleteDepartment(tenantId: string, id: string) {
    return this.prisma.department.update({
      where: { id },
      data: { isActive: false },
    });
  }

  // --- Designations ---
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

  async createDesignation(tenantId: string, data: any) {
    await this.ensureTenant(tenantId);
    return this.prisma.designation.create({
      data: {
        tenantId,
        companyId: data.companyId,
        code: data.code || `DESIG-${Date.now().toString().slice(-4)}`,
        title: data.title || data.name,
        level: data.level ? parseInt(String(data.level), 10) : 1,
        description: data.description || null,
        isActive: true,
      },
    });
  }

  async updateDesignation(tenantId: string, id: string, data: any) {
    return this.prisma.designation.update({
      where: { id },
      data: {
        title: data.title || data.name,
        level: data.level ? parseInt(String(data.level), 10) : undefined,
        description: data.description,
      },
    });
  }

  async deleteDesignation(tenantId: string, id: string) {
    return this.prisma.designation.update({
      where: { id },
      data: { isActive: false },
    });
  }
}
