import { Test, TestingModule } from '@nestjs/testing';
import { DocumentsService } from './documents.service';
import { PrismaService } from '../../database/prisma.service';
import { BadRequestException, NotFoundException } from '@nestjs/common';

describe('DocumentsService', () => {
  let service: DocumentsService;
  let prismaMock: any;

  beforeEach(async () => {
    prismaMock = {
      employeeDocument: {
        findFirst: jest.fn(),
        findMany: jest.fn(),
        count: jest.fn(),
        update: jest.fn(),
        create: jest.fn(),
      },
      auditLog: { create: jest.fn() },
      $transaction: jest.fn((callback) => callback(prismaMock)),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DocumentsService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<DocumentsService>(DocumentsService);
  });

  it('should require a rejection reason when rejecting a document', async () => {
    prismaMock.employeeDocument.findFirst.mockResolvedValue({
      id: 'doc-1',
      verificationStatus: 'PENDING',
      employee: { tenantId: 'tenant-1' },
    });

    await expect(
      service.verify('tenant-1', 'doc-1', { status: 'REJECTED' }, 'hr-user-1')
    ).rejects.toThrow(BadRequestException);
  });

  it('should approve document and set isVerified=true and record audit log', async () => {
    prismaMock.employeeDocument.findFirst.mockResolvedValue({
      id: 'doc-2',
      verificationStatus: 'PENDING',
      employee: { tenantId: 'tenant-1' },
    });
    prismaMock.employeeDocument.update.mockResolvedValue({
      id: 'doc-2',
      verificationStatus: 'VERIFIED',
      isVerified: true,
    });

    const result = await service.verify('tenant-1', 'doc-2', { status: 'VERIFIED' }, 'hr-user-1');
    expect(result.verificationStatus).toBe('VERIFIED');
    expect(prismaMock.employeeDocument.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 'doc-2' },
        data: expect.objectContaining({ verificationStatus: 'VERIFIED', isVerified: true }),
      })
    );
    expect(prismaMock.auditLog.create).toHaveBeenCalled();
  });
});
