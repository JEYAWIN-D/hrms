import { Injectable } from '@nestjs/common';

@Injectable()
export class PerformanceService {
  async getCycles() {
    return [
      {
        id: 'cycle-2026-q3',
        name: 'FY 2026-27 Mid-Year Appraisal Cycle',
        status: 'ACTIVE',
        selfReviewDeadline: '2026-12-15',
        managerReviewDeadline: '2026-12-31',
      },
    ];
  }

  async getOkrs(employeeId: string) {
    return [
      {
        id: 'okr-1',
        title: 'Scale Backend Throughput to 10k RPS',
        weightage: 40,
        progress: 75,
        status: 'ON_TRACK',
      },
      {
        id: 'okr-2',
        title: 'Achieve 99.95% API SLA & p95 < 200ms',
        weightage: 35,
        progress: 90,
        status: 'EXCEEDED',
      },
      {
        id: 'okr-3',
        title: 'Mentor 2 Junior Engineers in System Design',
        weightage: 25,
        progress: 50,
        status: 'ON_TRACK',
      },
    ];
  }
}
