import { Test, TestingModule } from '@nestjs/testing';
import { ComplianceService } from './compliance.service';
import { PrismaService } from '../../database/prisma.service';

describe('ComplianceService', () => {
  let service: ComplianceService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ComplianceService,
        {
          provide: PrismaService,
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<ComplianceService>(ComplianceService);
  });

  it('should compute compliance health score and license alerts', async () => {
    const dashboard = await service.getComplianceDashboard('tenant-1');
    expect(dashboard.healthScore).toBeGreaterThanOrEqual(50);
    expect(dashboard.licenseExpiryAlerts.length).toBe(3);
    expect(dashboard.summary.totalObligations).toBeGreaterThan(0);
  });

  it('should verify minimum wages accurately for Karnataka Skilled category', async () => {
    const pass = await service.verifyMinimumWage('Karnataka', 'SKILLED', 22000);
    expect(pass.compliant).toBe(true);
    expect(pass.shortfall).toBe(0);

    const fail = await service.verifyMinimumWage('Karnataka', 'SKILLED', 15000);
    expect(fail.compliant).toBe(false);
    expect(fail.shortfall).toBe(3005);
  });

  it('should filter filings by category', async () => {
    const epfOnly = await service.getFilings('tenant-1', { category: 'EPF' });
    expect(epfOnly.length).toBe(1);
    expect(epfOnly[0].category).toBe('EPF');
  });
});
