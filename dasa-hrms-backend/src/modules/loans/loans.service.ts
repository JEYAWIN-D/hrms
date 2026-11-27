import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class LoansService {
  private readonly logger = new Logger(LoansService.name);

  constructor(private readonly prisma: PrismaService) {}

  // Calculate monthly EMI using requested interest method
  calculateEmi(principal: number, annualRate: number, tenureMonths: number, method: string): { monthlyEmi: number; totalInterest: number } {
    if (method === 'ZERO_INTEREST' || annualRate === 0) {
      const emi = Math.round((principal / tenureMonths) * 100) / 100;
      return { monthlyEmi: emi, totalInterest: 0 };
    }

    if (method === 'FLAT') {
      const totalInterest = Math.round((principal * (annualRate / 100) * (tenureMonths / 12)) * 100) / 100;
      const emi = Math.round(((principal + totalInterest) / tenureMonths) * 100) / 100;
      return { monthlyEmi: emi, totalInterest };
    }

    // Reducing balance formula: [P * r * (1+r)^N] / [(1+r)^N - 1]
    const monthlyRate = annualRate / (12 * 100);
    const emi =
      Math.round(
        ((principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
          (Math.pow(1 + monthlyRate, tenureMonths) - 1)) *
          100
      ) / 100;
    const totalRepayable = emi * tenureMonths;
    const totalInterest = Math.round((totalRepayable - principal) * 100) / 100;

    return { monthlyEmi: emi, totalInterest };
  }

  async apply(
    tenantId: string,
    employeeId: string,
    data: {
      loanType: string;
      principalAmount: number;
      interestMethod?: string;
      interestRate?: number;
      tenureMonths: number;
      reason: string;
    }
  ) {
    const method = data.interestMethod || 'ZERO_INTEREST';
    const rate = data.interestRate || 0;
    const { monthlyEmi, totalInterest } = this.calculateEmi(
      data.principalAmount,
      rate,
      data.tenureMonths,
      method
    );

    const loanNumber = `LN-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date();
    let startMonth = now.getMonth() + 2; // Next month start
    let startYear = now.getFullYear();
    if (startMonth > 12) {
      startMonth = 1;
      startYear += 1;
    }

    return this.prisma.$transaction(async (tx) => {
      const loan = await tx.employeeLoan.create({
        data: {
          tenantId,
          employeeId,
          loanType: data.loanType,
          principalAmount: data.principalAmount,
          interestRate: rate,
          tenureMonths: data.tenureMonths,
          monthlyEmi,
          outstanding: data.principalAmount + totalInterest,
          status: 'PENDING',
        },
      });

      // Generate Amortization Repayment Schedule
      let curMonth = startMonth;
      let curYear = startYear;

      for (let i = 1; i <= data.tenureMonths; i++) {
        await tx.loanRepaymentSchedule.create({
          data: {
            employeeLoanId: loan.id,
            installmentNumber: i,
            dueMonth: curMonth,
            dueYear: curYear,
            principalComponent: Math.round((data.principalAmount / data.tenureMonths) * 100) / 100,
            interestComponent: Math.round((totalInterest / data.tenureMonths) * 100) / 100,
            totalInstallment: monthlyEmi,
            status: 'PENDING',
          },
        });

        curMonth += 1;
        if (curMonth > 12) {
          curMonth = 1;
          curYear += 1;
        }
      }

      this.logger.log(`Created loan ${loanNumber} for employee ${employeeId}`);
      return loan;
    });
  }

  async approve(tenantId: string, loanId: string, approverUserId: string, action: 'APPROVED' | 'REJECTED') {
    const loan = await this.prisma.employeeLoan.findFirst({
      where: { id: loanId, tenantId },
    });

    if (!loan) throw new NotFoundException(`Loan ${loanId} not found.`);

    return this.prisma.employeeLoan.update({
      where: { id: loanId },
      data: {
        status: action === 'APPROVED' ? 'APPROVED' : 'REJECTED',
        disbursedDate: action === 'APPROVED' ? new Date() : null,
      },
    });
  }

  async foreclose(tenantId: string, loanId: string, actorUserId: string) {
    const loan = await this.prisma.employeeLoan.findFirst({
      where: { id: loanId, tenantId },
      include: { schedules: true },
    });

    if (!loan) throw new NotFoundException(`Loan ${loanId} not found.`);

    return this.prisma.$transaction(async (tx) => {
      // Mark all remaining pending installments as FORECLOSED
      await tx.loanRepaymentSchedule.updateMany({
        where: { employeeLoanId: loanId, status: 'PENDING' },
        data: { status: 'FORECLOSED', paidAt: new Date() },
      });

      const updated = await tx.employeeLoan.update({
        where: { id: loanId },
        data: { status: 'FORECLOSED' as any, outstanding: 0 },
      });

      await tx.auditLog.create({
        data: {
          tenantId,
          userId: actorUserId,
          action: 'FORECLOSE_LOAN',
          entityType: 'LOAN',
          entityId: loanId,
          newValues: { status: 'FORECLOSED' },
        },
      });

      return updated;
    });
  }

  async getEmployeeLoans(tenantId: string, employeeId: string) {
    return this.prisma.employeeLoan.findMany({
      where: { tenantId, employeeId },
      include: { schedules: { orderBy: { installmentNumber: 'asc' } } },
      orderBy: { createdAt: 'desc' },
    });
  }
}
