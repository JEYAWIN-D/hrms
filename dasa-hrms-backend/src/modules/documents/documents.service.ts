import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class DocumentsService {
  private readonly logger = new Logger(DocumentsService.name);

  constructor(private readonly prisma: PrismaService) {}

  async getVerificationQueue(
    tenantId: string,
    query: {
      status?: string;
      departmentId?: string;
      page?: number;
      limit?: number;
    }
  ) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(query.limit) || 20));
    const skip = (page - 1) * limit;

    const where: any = {
      employee: {
        tenantId,
        ...(query.departmentId ? { departmentId: query.departmentId } : {}),
      },
    };

    if (query.status && query.status !== 'ALL') {
      where.verificationStatus = query.status;
    }

    const [items, total] = await Promise.all([
      this.prisma.employeeDocument.findMany({
        where,
        skip,
        take: limit,
        orderBy: { uploadedAt: 'desc' },
        include: {
          employee: {
            select: {
              id: true,
              employeeNumber: true,
              profile: {
                select: { firstName: true, lastName: true },
              },
              department: {
                select: { id: true, name: true },
              },
            },
          },
        },
      }),
      this.prisma.employeeDocument.count({ where }),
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

  async verify(
    tenantId: string,
    documentId: string,
    dto: { status: 'VERIFIED' | 'REJECTED'; rejectionReason?: string },
    verifierUserId: string
  ) {
    const doc = await this.prisma.employeeDocument.findFirst({
      where: {
        id: documentId,
        employee: { tenantId },
      },
      include: { employee: true },
    });

    if (!doc) {
      throw new NotFoundException(`Document with ID "${documentId}" not found in this tenant.`);
    }

    if (dto.status === 'REJECTED' && !dto.rejectionReason) {
      throw new BadRequestException('A rejection reason is mandatory when rejecting verification.');
    }

    const updated = await this.prisma.$transaction(async (tx) => {
      const result = await tx.employeeDocument.update({
        where: { id: documentId },
        data: {
          verificationStatus: dto.status,
          isVerified: dto.status === 'VERIFIED',
          verifiedByUserId: verifierUserId,
          verifiedAt: new Date(),
          rejectionReason: dto.status === 'REJECTED' ? dto.rejectionReason : null,
        },
      });

      await tx.auditLog.create({
        data: {
          tenantId,
          userId: verifierUserId,
          action: 'VERIFY_DOCUMENT',
          entityType: 'DOCUMENT',
          entityId: documentId,
          previousValues: { status: doc.verificationStatus },
          newValues: { status: dto.status, reason: dto.rejectionReason },
        },
      });

      return result;
    });

    this.logger.log(`Document ${documentId} verification updated to ${dto.status} by user ${verifierUserId}`);
    return updated;
  }

  async getExpiring(tenantId: string, daysAhead = 60) {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + Number(daysAhead));

    return this.prisma.employeeDocument.findMany({
      where: {
        employee: { tenantId },
        expiryDate: {
          lte: targetDate,
          gte: new Date(),
        },
      },
      include: {
        employee: {
          select: {
            id: true,
            employeeNumber: true,
            profile: { select: { firstName: true, lastName: true } },
            department: { select: { name: true } },
          },
        },
      },
      orderBy: { expiryDate: 'asc' },
    });
  }

  async uploadMetadata(
    tenantId: string,
    employeeId: string,
    payload: {
      documentType: string;
      fileName: string;
      fileSize: number;
      mimeType: string;
      expiryDate?: string;
    }
  ) {
    const employee = await this.prisma.employee.findFirst({
      where: { id: employeeId, tenantId },
    });

    if (!employee) {
      throw new NotFoundException(`Employee ${employeeId} not found.`);
    }

    const s3Key = `tenants/${tenantId}/employees/${employeeId}/${Date.now()}_${payload.fileName}`;

    const doc = await this.prisma.employeeDocument.create({
      data: {
        employeeId,
        documentType: payload.documentType,
        fileName: payload.fileName,
        fileSize: payload.fileSize,
        mimeType: payload.mimeType,
        s3Key,
        expiryDate: payload.expiryDate ? new Date(payload.expiryDate) : null,
        verificationStatus: 'PENDING',
        isVerified: false,
      },
    });

    return {
      document: doc,
      uploadUrl: `https://mock-s3.local.dasa/${s3Key}?presigned=true&expires=900`,
    };
  }
}
