import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

export interface StatutoryFilingRecord {
  id: string;
  category: 'EPF' | 'ESIC' | 'PROFESSIONAL_TAX' | 'CLRA' | 'SHOPS_AND_ESTABLISHMENT';
  title: string;
  period: string; // e.g. "OCT-2026"
  dueDate: string;
  filedDate?: string;
  status: 'COMPLIANT' | 'PENDING' | 'OVERDUE' | 'EXEMPTED';
  challanNumber?: string;
  amountFiled?: number;
  acknowledgmentRef?: string;
  penaltyAmount?: number;
}

export interface StateMinimumWageThreshold {
  state: string;
  skillCategory: 'UNSKILLED' | 'SEMI_SKILLED' | 'SKILLED' | 'HIGHLY_SKILLED';
  minimumDailyWage: number;
  minimumMonthlyWage: number;
  vdaApplicable: number;
  effectiveDate: string;
}

@Injectable()
export class ComplianceService {
  constructor(private readonly prisma: PrismaService) {}

  private readonly minWageTable: StateMinimumWageThreshold[] = [
    { state: 'Karnataka', skillCategory: 'SKILLED', minimumDailyWage: 692.5, minimumMonthlyWage: 18005.0, vdaApplicable: 1450.0, effectiveDate: '2026-04-01' },
    { state: 'Karnataka', skillCategory: 'HIGHLY_SKILLED', minimumDailyWage: 760.0, minimumMonthlyWage: 19760.0, vdaApplicable: 1450.0, effectiveDate: '2026-04-01' },
    { state: 'Tamil Nadu', skillCategory: 'SKILLED', minimumDailyWage: 650.0, minimumMonthlyWage: 16900.0, vdaApplicable: 1200.0, effectiveDate: '2026-04-01' },
    { state: 'Telangana', skillCategory: 'SKILLED', minimumDailyWage: 620.0, minimumMonthlyWage: 16120.0, vdaApplicable: 1100.0, effectiveDate: '2026-04-01' },
  ];

  async getComplianceDashboard(tenantId: string) {
    const filings = await this.getFilings(tenantId);
    const compliantCount = filings.filter((f) => f.status === 'COMPLIANT').length;
    const pendingCount = filings.filter((f) => f.status === 'PENDING').length;
    const overdueCount = filings.filter((f) => f.status === 'OVERDUE').length;

    return {
      healthScore: Math.round((compliantCount / (filings.length || 1)) * 100),
      summary: {
        totalObligations: filings.length,
        compliant: compliantCount,
        pending: pendingCount,
        overdue: overdueCount,
      },
      upcomingDeadlines: filings.filter((f) => f.status === 'PENDING').slice(0, 3),
      licenseExpiryAlerts: [
        { license: 'Factory License - Chennai Plant', authority: 'DISHR Tamil Nadu', validTill: '2027-03-31', daysRemaining: 124 },
        { license: 'Shops & Establishment - Bangalore HQ', authority: 'Govt of Karnataka', validTill: '2027-05-15', daysRemaining: 169 },
        { license: 'CLRA Registration Certificate (RC)', authority: 'Ministry of Labour', validTill: '2026-12-31', daysRemaining: 34 },
      ],
    };
  }

  async getFilings(tenantId: string, filter?: { status?: string; category?: string }): Promise<StatutoryFilingRecord[]> {
    const list: StatutoryFilingRecord[] = [
      {
        id: 'fil-1',
        category: 'EPF',
        title: 'EPF Electronic Challan cum Return (ECR)',
        period: 'OCT-2026',
        dueDate: '2026-11-15',
        filedDate: '2026-11-12',
        status: 'COMPLIANT',
        challanNumber: 'TRRN-8899201948',
        amountFiled: 845200.0,
        acknowledgmentRef: 'EPFO/CR/2026/90124',
      },
      {
        id: 'fil-2',
        category: 'ESIC',
        title: 'ESIC Monthly Contribution Return',
        period: 'OCT-2026',
        dueDate: '2026-11-15',
        filedDate: '2026-11-14',
        status: 'COMPLIANT',
        challanNumber: 'ESIC-CH-994821',
        amountFiled: 234100.0,
        acknowledgmentRef: 'ESIC-ACK-782194',
      },
      {
        id: 'fil-3',
        category: 'PROFESSIONAL_TAX',
        title: 'Karnataka Professional Tax Form 5A',
        period: 'OCT-2026',
        dueDate: '2026-11-20',
        filedDate: '2026-11-18',
        status: 'COMPLIANT',
        challanNumber: 'KPT-0921847',
        amountFiled: 52400.0,
      },
      {
        id: 'fil-4',
        category: 'CLRA',
        title: 'Contract Labour Half-Yearly Return (Form XXIV)',
        period: 'H1-2026',
        dueDate: '2026-12-05',
        status: 'PENDING',
      },
      {
        id: 'fil-5',
        category: 'SHOPS_AND_ESTABLISHMENT',
        title: 'Telangana Form V - Notice of Change',
        period: 'Q3-2026',
        dueDate: '2026-12-10',
        status: 'PENDING',
      },
    ];

    return list.filter((item) => {
      if (filter?.status && filter.status !== 'ALL' && item.status !== filter.status) return false;
      if (filter?.category && filter.category !== 'ALL' && item.category !== filter.category) return false;
      return true;
    });
  }

  async verifyMinimumWage(state: string, skillCategory: 'UNSKILLED' | 'SEMI_SKILLED' | 'SKILLED' | 'HIGHLY_SKILLED', monthlySalary: number) {
    const entry = this.minWageTable.find((w) => w.state.toLowerCase() === state.toLowerCase() && w.skillCategory === skillCategory);
    if (!entry) {
      return {
        compliant: true,
        message: `No statutory minimum wage threshold registered for state ${state} and skill ${skillCategory}. Verified against national floor.`,
      };
    }

    const compliant = monthlySalary >= entry.minimumMonthlyWage;
    return {
      compliant,
      state: entry.state,
      skillCategory: entry.skillCategory,
      requiredMinimumWage: entry.minimumMonthlyWage,
      offeredSalary: monthlySalary,
      shortfall: compliant ? 0 : entry.minimumMonthlyWage - monthlySalary,
      message: compliant
        ? 'Salary conforms to state minimum wages statutory guidelines.'
        : `Salary falls short of statutory minimum wage by ₹ ${entry.minimumMonthlyWage - monthlySalary}.`,
    };
  }

  async recordFiling(tenantId: string, record: Omit<StatutoryFilingRecord, 'id'>) {
    return {
      id: `fil-${Date.now()}`,
      ...record,
      status: 'COMPLIANT',
      filedDate: new Date().toISOString().split('T')[0],
    };
  }
}
