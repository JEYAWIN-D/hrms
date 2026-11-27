import { Test, TestingModule } from '@nestjs/testing';
import { EmployeesService } from './employees.service';
import { PrismaService } from '../../database/prisma.service';
import { ConflictException, NotFoundException } from '@nestjs/common';

describe('EmployeesService', () => {
  let service: EmployeesService;
  let prismaMock: any;

  beforeEach(async () => {
    prismaMock = {
      employee: {
        findFirst: jest.fn(),
        findMany: jest.fn(),
        count: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
      },
      employeeProfile: { create: jest.fn(), update: jest.fn() },
      employeeContact: { create: jest.fn() },
      employeeStatutory: { create: jest.fn() },
      employeeBank: { create: jest.fn() },
      employeeEducation: { createMany: jest.fn() },
      employeeExperience: { createMany: jest.fn() },
      employeeFamily: { createMany: jest.fn() },
      employeeSalary: { create: jest.fn() },
      auditLog: { create: jest.fn() },
      $transaction: jest.fn((callback) => callback(prismaMock)),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EmployeesService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<EmployeesService>(EmployeesService);
  });

  it('should prevent creating employee with duplicate employeeNumber in tenant', async () => {
    prismaMock.employee.findFirst.mockResolvedValue({ id: 'existing-id', employeeNumber: 'EMP-001' });

    await expect(
      service.create('tenant-1', {
        employeeNumber: 'EMP-001',
        companyId: 'comp-1',
        branchId: 'br-1',
        departmentId: 'dept-1',
        designationId: 'des-1',
        joiningDate: '2026-04-01',
        firstName: 'Amit',
        lastName: 'Sharma',
        gender: 'MALE',
        dateOfBirth: '1992-01-01',
        workEmail: 'amit@test.com',
        phone: '9876543210',
        currentAddress: { addressLine1: 'Road 1', city: 'Blr', state: 'KA', postalCode: '560001' },
        emergencyContact: { contactName: 'Raj', relationship: 'Father', phone: '9876543211' },
        bankDetails: { accountHolder: 'Amit', bankName: 'HDFC', accountNumber: '123456', ifscCode: 'HDFC0001' },
      })
    ).rejects.toThrow(ConflictException);
  });

  it('should successfully create employee profile, contacts, bank and statutory in a transaction', async () => {
    prismaMock.employee.findFirst.mockResolvedValue(null);
    prismaMock.employee.create.mockResolvedValue({ id: 'new-emp-id', employeeNumber: 'EMP-002', status: 'PROBATION' });

    // Mock findById return after creation
    prismaMock.employee.findFirst.mockImplementation((args: any) => {
      if (args?.where?.id === 'new-emp-id') {
        return Promise.resolve({
          id: 'new-emp-id',
          employeeNumber: 'EMP-002',
          profile: { firstName: 'Sita', lastName: 'Raman' },
        });
      }
      return Promise.resolve(null);
    });

    const result = await service.create('tenant-1', {
      employeeNumber: 'EMP-002',
      companyId: 'comp-1',
      branchId: 'br-1',
      departmentId: 'dept-1',
      designationId: 'des-1',
      joiningDate: '2026-04-01',
      firstName: 'Sita',
      lastName: 'Raman',
      gender: 'FEMALE',
      dateOfBirth: '1995-02-15',
      workEmail: 'sita@test.com',
      phone: '9876543212',
      currentAddress: { addressLine1: 'Road 2', city: 'Chennai', state: 'TN', postalCode: '600001' },
      emergencyContact: { contactName: 'Raman', relationship: 'Spouse', phone: '9876543213' },
      bankDetails: { accountHolder: 'Sita Raman', bankName: 'ICICI', accountNumber: '654321', ifscCode: 'ICIC0001' },
    });

    expect(result.id).toBe('new-emp-id');
    expect(prismaMock.employeeProfile.create).toHaveBeenCalled();
    expect(prismaMock.employeeStatutory.create).toHaveBeenCalled();
    expect(prismaMock.employeeBank.create).toHaveBeenCalled();
    expect(prismaMock.auditLog.create).toHaveBeenCalled();
  });

  it('should soft delete employee by setting status to ARCHIVED', async () => {
    prismaMock.employee.findFirst.mockResolvedValue({
      id: 'emp-to-archive',
      employeeNumber: 'EMP-009',
      status: 'ACTIVE',
    });
    prismaMock.employee.update.mockResolvedValue({ id: 'emp-to-archive', status: 'ARCHIVED' });

    const result = await service.archive('tenant-1', 'emp-to-archive', 'Left company');
    expect(result.success).toBe(true);
    expect(prismaMock.employee.update).toHaveBeenCalledWith({
      where: { id: 'emp-to-archive' },
      data: { status: 'ARCHIVED' },
    });
  });
});
