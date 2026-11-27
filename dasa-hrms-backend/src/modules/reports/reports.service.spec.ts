import { Test, TestingModule } from '@nestjs/testing';
import { ReportsService } from './reports.service';
import { PrismaService } from '../../database/prisma.service';

describe('ReportsService', () => {
  let service: ReportsService;
  let prismaMock: any;

  beforeEach(async () => {
    prismaMock = {
      employee: {
        findMany: jest.fn().mockResolvedValue([
          {
            employeeNumber: 'EMP-001',
            profile: { firstName: 'Ananya', lastName: 'Sharma', gender: 'FEMALE' },
            department: { name: 'Engineering' },
            designation: { title: 'Architect' },
            branch: { name: 'Bangalore HQ' },
            status: 'ACTIVE',
            joiningDate: new Date('2023-01-01'),
          },
        ]),
      },
      employeeDocument: { findMany: jest.fn() },
      employeeLoan: { findMany: jest.fn() },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReportsService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<ReportsService>(ReportsService);
  });

  it('should return catalog of standard reports', async () => {
    const catalog = await service.getStandardReportsCatalog();
    expect(catalog.length).toBeGreaterThanOrEqual(5);
    expect(catalog.some((c) => c.key === 'REPORT_EMPLOYEE_HEADCOUNT')).toBe(true);
  });

  it('should execute headcount report and format rows and CSV content', async () => {
    const result = await service.executeReport('tenant-1', 'REPORT_EMPLOYEE_HEADCOUNT', {}, 'CSV');
    expect(result.totalRecords).toBe(1);
    expect(result.rows[0].employeeNumber).toBe('EMP-001');
    expect(result.csvContent).toContain('Ananya Sharma');
    expect(result.csvContent).toContain('Bangalore HQ');
  });
});
