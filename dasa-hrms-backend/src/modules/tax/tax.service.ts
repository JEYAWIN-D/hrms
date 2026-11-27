import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class TaxService {
  private readonly logger = new Logger(TaxService.name);

  constructor(private readonly prisma: PrismaService) {}

  async getDeclaration(tenantId: string, employeeId: string, financialYear = '2026-2027') {
    return this.prisma.taxDeclaration.findUnique({
      where: {
        employeeId_financialYear: { employeeId, financialYear },
      },
      include: {
        items: true,
      },
    });
  }

  async saveDeclaration(
    tenantId: string,
    employeeId: string,
    data: {
      financialYear: string;
      regime: string;
      items: { sectionCode: string; declaredAmount: number; proofDocumentId?: string }[];
    }
  ) {
    const totalDeclared = data.items.reduce((sum, item) => sum + item.declaredAmount, 0);

    return this.prisma.$transaction(async (tx) => {
      const decl = await tx.taxDeclaration.upsert({
        where: {
          employeeId_financialYear: { employeeId, financialYear: data.financialYear },
        },
        update: {
          regime: data.regime,
          totalDeclaredAmount: totalDeclared,
          status: 'SUBMITTED',
        },
        create: {
          tenantId,
          employeeId,
          financialYear: data.financialYear,
          regime: data.regime,
          totalDeclaredAmount: totalDeclared,
          status: 'SUBMITTED',
        },
      });

      // Clear existing items and re-insert
      await tx.taxDeclarationItem.deleteMany({
        where: { taxDeclarationId: decl.id },
      });

      if (data.items.length > 0) {
        await tx.taxDeclarationItem.createMany({
          data: data.items.map((item) => ({
            taxDeclarationId: decl.id,
            sectionCode: item.sectionCode,
            declaredAmount: item.declaredAmount,
            proofDocumentId: item.proofDocumentId || null,
          })),
        });
      }

      return tx.taxDeclaration.findUnique({
        where: { id: decl.id },
        include: { items: true },
      });
    });
  }

  // Full and Final Settlement (F&F) Calculation Engine
  async calculateFullAndFinal(
    tenantId: string,
    employeeId: string,
    data: {
      resignationDate: string;
      lastWorkingDate: string;
      noticePeriodServedDays: number;
    }
  ) {
    const employee: any = await this.prisma.employee.findFirst({
      where: { id: employeeId, tenantId },
      include: {
        salaryAssignments: { where: { isActive: true }, take: 1 },
        leaveBalances: { where: { leaveType: { code: 'PL' } } },
        loans: { where: { status: 'APPROVED' as any } },
      },
    });

    if (!employee) throw new NotFoundException(`Employee ${employeeId} not found.`);

    const grossMonthly = employee.salaryAssignments[0] ? Number(employee.salaryAssignments[0].grossMonthly) : 50000;
    const basicMonthly = grossMonthly * 0.5;

    // 1. Notice period shortfall recovery
    const noticeRequired = employee.noticePeriodDays || 60;
    const shortfallDays = Math.max(0, noticeRequired - data.noticePeriodServedDays);
    const noticeRecovery = Math.round(((grossMonthly / 30) * shortfallDays) * 100) / 100;

    // 2. Leave encashment (Earned/Privilege Leave)
    const earnedLeaveBalance = employee.leaveBalances[0] ? Number(employee.leaveBalances[0].currentBalance) : 15;
    const leaveEncashment = Math.round(((basicMonthly / 30) * earnedLeaveBalance) * 100) / 100;

    // 3. Gratuity (Statutory formula: (15 * Basic * Service Years) / 26)
    const joiningDate = new Date(employee.joiningDate);
    const exitDate = new Date(data.lastWorkingDate);
    const serviceYears = Math.floor((exitDate.getTime() - joiningDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25));
    const gratuity = serviceYears >= 5 ? Math.round(((15 * basicMonthly * serviceYears) / 26) * 100) / 100 : 0;

    // 4. Pending loan recovery
    const loanRecovery = employee.loans.reduce((sum, l) => sum + Number(l.outstanding), 0);

    // 5. Net settlement amount
    const netSettlement = Math.round((leaveEncashment + gratuity - noticeRecovery - loanRecovery) * 100) / 100;

    return {
      employeeId,
      noticeShortfallDays: shortfallDays,
      noticeRecoveryAmount: noticeRecovery,
      leaveEncashmentDays: earnedLeaveBalance,
      leaveEncashmentAmount: leaveEncashment,
      serviceYears,
      gratuityAmount: gratuity,
      loanRecoveryAmount: loanRecovery,
      netSettlementAmount: netSettlement,
    };
  }
}
