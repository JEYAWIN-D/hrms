import { Injectable, NotFoundException, ConflictException, BadRequestException, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Injectable()
export class EmployeesService {
  private readonly logger = new Logger(EmployeesService.name);

  constructor(private readonly prisma: PrismaService) {}

  async create(tenantId: string, dto: CreateEmployeeDto, actorId?: string) {
    // 1. Duplicate employee number check within tenant
    const existing = await this.prisma.employee.findFirst({
      where: {
        tenantId,
        employeeNumber: dto.employeeNumber,
      },
    });

    if (existing) {
      throw new ConflictException(`Employee number "${dto.employeeNumber}" already exists in this tenant.`);
    }

    // 2. Execute transactional creation
    return this.prisma.$transaction(async (tx) => {
      // Create core Employee record
      const employee = await tx.employee.create({
        data: {
          tenantId,
          companyId: dto.companyId,
          branchId: dto.branchId,
          departmentId: dto.departmentId,
          designationId: dto.designationId,
          employeeNumber: dto.employeeNumber,
          joiningDate: new Date(dto.joiningDate),
          employmentType: dto.employmentType || 'PERMANENT',
          workLocationType: dto.workLocationType || 'OFFICE',
          reportingManagerId: dto.reportingManagerId || null,
          status: 'PROBATION',
        },
      });

      // Create Profile
      await tx.employeeProfile.create({
        data: {
          employeeId: employee.id,
          firstName: dto.firstName,
          middleName: dto.middleName || null,
          lastName: dto.lastName,
          gender: dto.gender as any,
          dateOfBirth: new Date(dto.dateOfBirth),
          maritalStatus: dto.maritalStatus || null,
          bloodGroup: dto.bloodGroup || null,
          nationality: dto.nationality || 'Indian',
        },
      });

      // Create Contacts: Current & Emergency
      await tx.employeeContact.create({
        data: {
          employeeId: employee.id,
          type: 'CURRENT',
          phone: dto.phone,
          email: dto.workEmail,
          addressLine1: dto.currentAddress.addressLine1,
          addressLine2: dto.currentAddress.addressLine2 || null,
          city: dto.currentAddress.city,
          state: dto.currentAddress.state,
          postalCode: dto.currentAddress.postalCode,
          country: dto.currentAddress.country || 'India',
          isPrimary: true,
        },
      });

      await tx.employeeContact.create({
        data: {
          employeeId: employee.id,
          type: 'EMERGENCY',
          contactName: dto.emergencyContact.contactName,
          relationship: dto.emergencyContact.relationship,
          phone: dto.emergencyContact.phone,
          isPrimary: false,
        },
      });

      // Create Statutory details
      await tx.employeeStatutory.create({
        data: {
          employeeId: employee.id,
          panNumber: dto.panNumber || null,
          aadhaarNumber: dto.aadhaarNumber || null,
          uanNumber: dto.uanNumber || null,
          isPfEligible: dto.isPfEligible ?? true,
          isEsiEligible: dto.isEsiEligible ?? true,
          isPtEligible: dto.isPtEligible ?? true,
        },
      });

      // Create Bank account
      await tx.employeeBank.create({
        data: {
          employeeId: employee.id,
          accountHolder: dto.bankDetails.accountHolder,
          bankName: dto.bankDetails.bankName,
          accountNumber: dto.bankDetails.accountNumber,
          ifscCode: dto.bankDetails.ifscCode,
          accountType: dto.bankDetails.accountType || 'SALARY',
          isPrimary: true,
        },
      });

      // Optional: Education records
      if (dto.education && dto.education.length > 0) {
        await tx.employeeEducation.createMany({
          data: dto.education.map((edu) => ({
            employeeId: employee.id,
            degree: edu.degree,
            institution: edu.institution,
            fieldOfStudy: edu.fieldOfStudy,
            startYear: edu.startYear,
            endYear: edu.endYear,
            gradeOrGpa: edu.gradeOrGpa || null,
          })),
        });
      }

      // Optional: Experience records
      if (dto.experience && dto.experience.length > 0) {
        await tx.employeeExperience.createMany({
          data: dto.experience.map((exp) => ({
            employeeId: employee.id,
            companyName: exp.companyName,
            designation: exp.designation,
            startDate: new Date(exp.startDate),
            endDate: new Date(exp.endDate),
            lastDrawnCtc: exp.lastDrawnCtc || null,
            reasonForLeaving: exp.reasonForLeaving || null,
          })),
        });
      }

      // Optional: Family records
      if (dto.family && dto.family.length > 0) {
        await tx.employeeFamily.createMany({
          data: dto.family.map((fam) => ({
            employeeId: employee.id,
            fullName: fam.fullName,
            relationship: fam.relationship,
            dateOfBirth: fam.dateOfBirth ? new Date(fam.dateOfBirth) : null,
            isDependent: fam.isDependent ?? true,
          })),
        });
      }

      // Optional: Salary Assignment if CTC provided
      if (dto.salaryStructureId && dto.ctcAnnual) {
        const grossMonthly = dto.ctcAnnual / 12;
        await tx.employeeSalary.create({
          data: {
            tenantId,
            employeeId: employee.id,
            salaryStructureId: dto.salaryStructureId,
            ctcAnnual: dto.ctcAnnual,
            grossMonthly,
            netMonthly: grossMonthly * 0.85, // estimated initial net
            effectiveFrom: new Date(dto.joiningDate),
            isActive: true,
          },
        });
      }

      // Audit Log
      await tx.auditLog.create({
        data: {
          tenantId,
          userId: actorId || null,
          action: 'CREATE',
          entityType: 'EMPLOYEE',
          entityId: employee.id,
          newValues: {
            employeeNumber: employee.employeeNumber,
            name: `${dto.firstName} ${dto.lastName}`,
            departmentId: dto.departmentId,
            designationId: dto.designationId,
          },
        },
      });

      this.logger.log(`Created employee ${employee.employeeNumber} (ID: ${employee.id}) for tenant ${tenantId}`);

      return this.findById(tenantId, employee.id, tx);
    });
  }

  async findAll(
    tenantId: string,
    query: {
      search?: string;
      departmentId?: string;
      branchId?: string;
      status?: string;
      page?: number;
      limit?: number;
    }
  ) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(query.limit) || 20));
    const skip = (page - 1) * limit;

    const where: any = { tenantId };

    if (query.departmentId) {
      where.departmentId = query.departmentId;
    }

    if (query.branchId) {
      where.branchId = query.branchId;
    }

    if (query.status && query.status !== 'ALL') {
      where.status = query.status;
    }

    if (query.search) {
      const term = query.search.trim();
      where.OR = [
        { employeeNumber: { contains: term, mode: 'insensitive' } },
        { profile: { firstName: { contains: term, mode: 'insensitive' } } },
        { profile: { lastName: { contains: term, mode: 'insensitive' } } },
      ];
    }

    const [items, total] = await Promise.all([
      this.prisma.employee.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          profile: true,
          department: { select: { id: true, name: true, code: true } },
          designation: { select: { id: true, title: true, level: true } },
          branch: { select: { id: true, name: true, city: true } },
          reportingManager: {
            select: {
              id: true,
              employeeNumber: true,
              profile: { select: { firstName: true, lastName: true } },
            },
          },
          salaryAssignments: {
            where: { isActive: true },
            take: 1,
            select: { ctcAnnual: true, grossMonthly: true },
          },
        },
      }),
      this.prisma.employee.count({ where }),
    ]);

    return {
      items,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findById(tenantId: string, id: string, txClient?: any) {
    const client = txClient || this.prisma;
    const employee = await client.employee.findFirst({
      where: { id, tenantId },
      include: {
        profile: true,
        department: true,
        designation: true,
        branch: true,
        company: true,
        reportingManager: {
          include: {
            profile: true,
            designation: true,
          },
        },
        reportees: {
          include: {
            profile: true,
            designation: true,
          },
        },
        contacts: true,
        statutory: true,
        bankDetails: true,
        education: true,
        experience: true,
        family: true,
        documents: {
          orderBy: { uploadedAt: 'desc' },
        },
        salaryAssignments: {
          where: { isActive: true },
          include: {
            structure: true,
            components: { include: { component: true } },
          },
        },
        leaveBalances: {
          include: { leaveType: true },
        },
      },
    });

    if (!employee) {
      throw new NotFoundException(`Employee with ID "${id}" not found.`);
    }

    return employee;
  }

  async update(tenantId: string, id: string, dto: UpdateEmployeeDto, actorId?: string) {
    const existing = await this.findById(tenantId, id);

    return this.prisma.$transaction(async (tx) => {
      // 1. Update basic employee table
      const updated = await tx.employee.update({
        where: { id },
        data: {
          companyId: dto.companyId,
          branchId: dto.branchId,
          departmentId: dto.departmentId,
          designationId: dto.designationId,
          reportingManagerId: dto.reportingManagerId !== undefined ? dto.reportingManagerId : existing.reportingManagerId,
          employmentType: dto.employmentType,
          workLocationType: dto.workLocationType,
          status: (dto.status as any) || existing.status,
        },
      });

      // 2. Update profile if names or personal details supplied
      if (dto.firstName || dto.lastName || dto.dateOfBirth || dto.gender || dto.maritalStatus) {
        await tx.employeeProfile.update({
          where: { employeeId: id },
          data: {
            firstName: dto.firstName,
            middleName: dto.middleName,
            lastName: dto.lastName,
            gender: dto.gender as any,
            dateOfBirth: dto.dateOfBirth ? new Date(dto.dateOfBirth) : undefined,
            maritalStatus: dto.maritalStatus,
            bloodGroup: dto.bloodGroup,
          },
        });
      }

      // Audit Log
      await tx.auditLog.create({
        data: {
          tenantId,
          userId: actorId || null,
          action: 'UPDATE',
          entityType: 'EMPLOYEE',
          entityId: id,
          previousValues: {
            departmentId: existing.departmentId,
            designationId: existing.designationId,
            status: existing.status,
          },
          newValues: {
            departmentId: updated.departmentId,
            designationId: updated.designationId,
            status: updated.status,
            reason: dto.updateReason,
          },
        },
      });

      return this.findById(tenantId, id, tx);
    });
  }

  async archive(tenantId: string, id: string, reason?: string, actorId?: string) {
    const employee = await this.findById(tenantId, id);

    // Business check: If active in payroll, prevent hard delete; perform archival
    await this.prisma.employee.update({
      where: { id },
      data: { status: 'ARCHIVED' as any },
    });

    await this.prisma.auditLog.create({
      data: {
        tenantId,
        userId: actorId || null,
        action: 'DELETE',
        entityType: 'EMPLOYEE',
        entityId: id,
        previousValues: { status: employee.status },
        newValues: { status: 'ARCHIVED', reason },
      },
    });

    return { success: true, message: `Employee ${employee.employeeNumber} archived successfully.` };
  }
}
