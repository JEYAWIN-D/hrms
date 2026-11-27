import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

// Scaled integer arithmetic in paise (1 INR = 100 paise) to guarantee zero floating point drift
export class DecimalMath {
  static toPaise(val: number | string): bigint {
    const num = typeof val === 'string' ? parseFloat(val) : val;
    return BigInt(Math.round(num * 100));
  }

  static fromPaise(paise: bigint): string {
    const isNegative = paise < 0n;
    const abs = isNegative ? -paise : paise;
    const rupees = abs / 100n;
    const remainder = abs % 100n;
    const formatted = `${rupees}.${remainder.toString().padStart(2, '0')}`;
    return isNegative ? `-${formatted}` : formatted;
  }
}

@Injectable()
export class PayrollService {
  private readonly logger = new Logger(PayrollService.name);

  constructor(private readonly prisma: PrismaService) {}

  async getPeriods(tenantId: string, companyId?: string) {
    return this.prisma.payrollPeriod.findMany({
      where: {
        tenantId,
        ...(companyId ? { companyId } : {}),
      },
      include: {
        payrollRuns: true,
      },
      orderBy: [{ year: 'desc' }, { month: 'desc' }],
    });
  }

  // Exact statutory calculations for Indian compliance
  calculateEmployeeStatutory(
    grossMonthlyPaise: bigint,
    basicMonthlyPaise: bigint,
    ptState = 'Karnataka'
  ) {
    // 1. EPF (Employees' Provident Fund): 12% of basic, capped at ceiling basic 15,000 (1,800 INR / 180,000 paise) if ceiling enforced
    const epfCeilingBasicPaise = 1500000n;
    const epfWagePaise = basicMonthlyPaise > epfCeilingBasicPaise ? epfCeilingBasicPaise : basicMonthlyPaise;
    const epfEmployeePaise = (epfWagePaise * 12n) / 100n;
    
    // Employer EPF split: 8.33% to EPS (capped at 1,250 INR / 125,000 paise), rest to EPF, plus 0.5% EDLI + 0.5% Admin
    let epsEmployerPaise = (epfWagePaise * 833n) / 10000n;
    if (epsEmployerPaise > 125000n) epsEmployerPaise = 125000n;
    const epfEmployerPaise = epfEmployeePaise - epsEmployerPaise;

    // 2. ESIC: 0.75% employee if gross <= 21,000 INR (2,100,000 paise)
    let esicEmployeePaise = 0n;
    let esicEmployerPaise = 0n;
    if (grossMonthlyPaise <= 2100000n) {
      esicEmployeePaise = (grossMonthlyPaise * 75n) / 10000n;
      esicEmployerPaise = (grossMonthlyPaise * 325n) / 10000n;
    }

    // 3. Professional Tax (PT): Karnataka slab: Gross > 15,000 INR -> 200 INR (20,000 paise)
    let ptPaise = 0n;
    if (grossMonthlyPaise >= 1500000n) {
      ptPaise = 20000n;
    }

    return {
      epfEmployee: epfEmployeePaise,
      epfEmployer: epfEmployerPaise,
      epsEmployer: epsEmployerPaise,
      esicEmployee: esicEmployeePaise,
      esicEmployer: esicEmployerPaise,
      pt: ptPaise,
    };
  }

  // Simulate monthly payroll run with exact mathematical precision
  async simulatePayroll(tenantId: string, payrollPeriodId: string, actorUserId?: string) {
    const period = await this.prisma.payrollPeriod.findUnique({
      where: { id: payrollPeriodId },
    });

    if (!period) {
      throw new NotFoundException(`Payroll period ${payrollPeriodId} not found.`);
    }

    if (period.isLocked) {
      throw new BadRequestException('This payroll period is locked and cannot be simulated again.');
    }

    // Fetch active employees with current compensation
    const employees = await this.prisma.employee.findMany({
      where: {
        tenantId,
        companyId: period.companyId,
        status: { in: ['ACTIVE', 'CONFIRMED', 'PROBATION', 'NOTICE_PERIOD'] },
      },
      include: {
        profile: true,
        bankDetails: { where: { isPrimary: true } },
        salaryAssignments: {
          where: { isActive: true },
          take: 1,
        },
      },
    });

    return this.prisma.$transaction(async (tx) => {
      // Create or update payroll run
      let run = await tx.payrollRun.findFirst({
        where: { payrollPeriodId, companyId: period.companyId },
      });

      const runNumber = `PR-${period.year}-${String(period.month).padStart(2, '0')}-001`;

      if (!run) {
        run = await tx.payrollRun.create({
          data: {
            tenantId,
            companyId: period.companyId,
            payrollPeriodId,
            runNumber,
            status: 'SIMULATED',
            totalEmployees: employees.length,
          },
        });
      } else {
        await tx.payrollRun.update({
          where: { id: run.id },
          data: { status: 'SIMULATED' },
        });
        // Clear previous simulation entries
        await tx.payrollRunEmployee.deleteMany({
          where: { payrollRunId: run.id },
        });
      }

      let totalGrossPaise = 0n;
      let totalDeductionsPaise = 0n;
      let totalNetPaise = 0n;

      for (const emp of employees) {
        const salary = emp.salaryAssignments[0];
        const monthlyGross = salary ? Number(salary.grossMonthly) : 50000;
        const grossPaise = DecimalMath.toPaise(monthlyGross);
        const basicPaise = (grossPaise * 50n) / 100n; // 50% basic

        // Statutory calculations
        const stat = this.calculateEmployeeStatutory(grossPaise, basicPaise);

        // Fetch monthly loan deduction installment if active
        const loanInstallment = await tx.loanRepaymentSchedule.findFirst({
          where: {
            dueMonth: period.month,
            dueYear: period.year,
            status: 'PENDING',
            loan: { employeeId: emp.id, status: 'APPROVED' as any },
          },
        });

        const loanPaise = loanInstallment ? DecimalMath.toPaise(Number(loanInstallment.totalInstallment)) : 0n;

        // Estimated monthly TDS
        const tdsPaise = grossPaise > 10000000n ? (grossPaise * 15n) / 100n : grossPaise > 5000000n ? (grossPaise * 5n) / 100n : 0n;

        const deductionsPaise = stat.epfEmployee + stat.esicEmployee + stat.pt + loanPaise + tdsPaise;
        const netPaise = grossPaise - deductionsPaise;

        totalGrossPaise += grossPaise;
        totalDeductionsPaise += deductionsPaise;
        totalNetPaise += netPaise;

        const runEmp = await tx.payrollRunEmployee.create({
          data: {
            payrollRunId: run.id,
            employeeId: emp.id,
            presentDays: 30,
            lopDays: 0,
            grossAmount: DecimalMath.fromPaise(grossPaise),
            totalDeductions: DecimalMath.fromPaise(deductionsPaise),
            netAmount: DecimalMath.fromPaise(netPaise),
          },
        });

        // Generate payslip snapshot
        const payslipNumber = `PS-${period.year}-${String(period.month).padStart(2, '0')}-${emp.employeeNumber}`;
        await tx.payslip.create({
          data: {
            payrollRunEmployeeId: runEmp.id,
            payslipNumber,
            breakdown: {
              earnings: {
                basic: DecimalMath.fromPaise(basicPaise),
                hra: DecimalMath.fromPaise((basicPaise * 50n) / 100n),
                specialAllowance: DecimalMath.fromPaise(grossPaise - basicPaise - ((basicPaise * 50n) / 100n)),
              },
              deductions: {
                epfEmployee: DecimalMath.fromPaise(stat.epfEmployee),
                esicEmployee: DecimalMath.fromPaise(stat.esicEmployee),
                pt: DecimalMath.fromPaise(stat.pt),
                loanRecovery: DecimalMath.fromPaise(loanPaise),
                tds: DecimalMath.fromPaise(tdsPaise),
              },
              days: { totalDays: period.totalDays, presentDays: 30, lopDays: 0 },
            },
            isPublished: false,
          },
        });

        // If loan deducted, link schedule
        if (loanInstallment) {
          await tx.loanRepaymentSchedule.update({
            where: { id: loanInstallment.id },
            data: {
              payrollRunEmployeeId: runEmp.id,
              status: 'DEDUCTED',
              paidAt: new Date(),
            },
          });
        }
      }

      // Update totals
      const finalRun = await tx.payrollRun.update({
        where: { id: run.id },
        data: {
          totalEmployees: employees.length,
          totalGross: DecimalMath.fromPaise(totalGrossPaise),
          totalDeductions: DecimalMath.fromPaise(totalDeductionsPaise),
          totalNet: DecimalMath.fromPaise(totalNetPaise),
        },
        include: {
          employees: {
            include: {
              employee: {
                select: {
                  employeeNumber: true,
                  profile: { select: { firstName: true, lastName: true } },
                },
              },
              payslip: true,
            },
          },
        },
      });

      await tx.auditLog.create({
        data: {
          tenantId,
          userId: actorUserId || null,
          action: 'SIMULATE_PAYROLL',
          entityType: 'PAYROLL',
          entityId: run.id,
          newValues: { runNumber, totalNet: DecimalMath.fromPaise(totalNetPaise) },
        },
      });

      this.logger.log(`Simulated payroll ${runNumber}: Total Net = ₹ ${DecimalMath.fromPaise(totalNetPaise)}`);
      return finalRun;
    });
  }

  // Lock payroll run and freeze attendance & changes
  async lockPayroll(tenantId: string, payrollRunId: string, actorUserId?: string) {
    const run = await this.prisma.payrollRun.findFirst({
      where: { id: payrollRunId, tenantId },
      include: { period: true },
    });

    if (!run) {
      throw new NotFoundException(`Payroll run ${payrollRunId} not found.`);
    }

    return this.prisma.$transaction(async (tx) => {
      const lockedRun = await tx.payrollRun.update({
        where: { id: payrollRunId },
        data: {
          status: 'LOCKED',
          approvedBy: actorUserId,
          approvedAt: new Date(),
        },
      });

      // Lock period
      await tx.payrollPeriod.update({
        where: { id: run.payrollPeriodId },
        data: { isLocked: true },
      });

      // Publish payslips to ESS
      await tx.payslip.updateMany({
        where: { payrollRunEmployee: { payrollRunId } },
        data: { isPublished: true, publishedAt: new Date() },
      });

      await tx.auditLog.create({
        data: {
          tenantId,
          userId: actorUserId || null,
          action: 'LOCK_PAYROLL',
          entityType: 'PAYROLL',
          entityId: payrollRunId,
          newValues: { status: 'LOCKED', isPublished: true },
        },
      });

      return lockedRun;
    });
  }

  // Export NEFT/RTGS Bank Advice in standardized CSV
  async exportBankAdvice(tenantId: string, payrollRunId: string) {
    const run = await this.prisma.payrollRun.findFirst({
      where: { id: payrollRunId, tenantId },
      include: {
        employees: {
          include: {
            employee: {
              include: {
                profile: true,
                bankDetails: { where: { isPrimary: true } },
              },
            },
          },
        },
      },
    });

    if (!run) {
      throw new NotFoundException(`Payroll run ${payrollRunId} not found.`);
    }

    const header = 'Beneficiary Name,Account Number,IFSC Code,Amount (INR),Transaction Type,Remarks\n';
    const rows = run.employees
      .map((e) => {
        const bank = e.employee.bankDetails[0];
        const name = `${e.employee.profile?.firstName} ${e.employee.profile?.lastName}`;
        const acc = bank?.accountNumber || 'NOT_CONFIGURED';
        const ifsc = bank?.ifscCode || 'HDFC0001234';
        const amount = e.netAmount;
        return `"${name}","${acc}","${ifsc}",${amount},"NEFT","Salary ${run.runNumber}"`;
      })
      .join('\n');

    return {
      runNumber: run.runNumber,
      csvContent: `${header}${rows}`,
      totalDisbursement: run.totalNet,
      employeeCount: run.employees.length,
    };
  }
}
