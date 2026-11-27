import { Test, TestingModule } from '@nestjs/testing';
import { PerformanceService } from './performance.service';

describe('PerformanceService', () => {
  let service: PerformanceService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PerformanceService],
    }).compile();

    service = module.get<PerformanceService>(PerformanceService);
  });

  it('should list appraisal cycles', async () => {
    const cycles = await service.getCycles();
    expect(cycles.length).toBeGreaterThan(0);
    expect(cycles[0].status).toBe('ACTIVE');
  });

  it('should retrieve strategic OKRs for employee', async () => {
    const okrs = await service.getOkrs('emp-1');
    expect(okrs.length).toBe(3);
    const totalWeight = okrs.reduce((sum, o) => sum + o.weightage, 0);
    expect(totalWeight).toBe(100);
  });
});
