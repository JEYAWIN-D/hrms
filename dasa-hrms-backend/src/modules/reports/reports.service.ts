import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

export interface ReportColumn {
  key: string;
  label: string;
}

export interface ReportResult {
  reportKey: string;
  title: string;
  columns: ReportColumn[];
  rows: Record<string, any>[];
  totalRecords: number;
  csvContent?: string;
}

@Injectable()
export class ReportsService {
  private readonly logger = new Logger(ReportsService.name);

  constructor(private readonly prisma: PrismaService) {}

  async getStandardReportsCatalog() {
    return [
      {
        key: 'REPORT_EMPLOYEE_HEADCOUNT',
        title: 'Workforce Headcount & Diversity Report',
        category: 'Core HR',
        description: 'Department, branch, gender, and designation distribution of active workforce.',
      },
      {
        key: 'REPORT_MONTHLY_ATTENDANCE',
        title: 'Monthly Attendance & LOP Summary',
        category: 'Attendance',
        description: 'Detailed monthly attendance register with present days, leaves, LOP, and overtime.',
      },
      {
        key: 'REPORT_PAYROLL_REGISTER',
        title: 'Master Salary & Statutory Register',
        category: 'Payroll',
        description: 'Complete salary disbursement breakdown with basic, HRA, EPF, ESIC, PT, TDS, and net pay.',
      },
      {
        key: 'REPORT_DOCUMENT_EXPIRY',
        title: 'Statutory Document Expiry Tracker',
        category: 'Compliance',
        description: 'Passports, visas, and legal contracts expiring within the next 30, 60, or 90 days.',
      },
      {
        key: 'REPORT_LOAN_RECOVERY',
        title: 'Loan Recovery & Amortization Ledger',
        category: 'Finance',
        description: 'Active employee loans, monthly EMI payroll recovery, and remaining outstanding balance.',
      },
      {
        key: 'REPORT_LEAVE_UTILIZATION',
        title: 'Annual Leave Accrual & Utilization',
        category: 'Leave',
        description: 'Opening balances, days accrued, availed, encashed, and current leave balance by type.',
      },
    ];
  }

  async executeReport(
    tenantId: string,
    reportKey: string,
    params: Record<string, any> = {},
    format = 'JSON'
  ): Promise<ReportResult> {
    switch (reportKey) {
      case 'REPORT_EMPLOYEE_HEADCOUNT': {
        const employees = await this.prisma.employee.findMany({
          where: {
            tenantId,
            ...(params.departmentId ? { departmentId: params.departmentId } : {}),
            status: { in: ['ACTIVE', 'CONFIRMED', 'PROBATION'] },
          },
          include: {
            profile: true,
            department: true,
            designation: true,
            branch: true,
          },
        });

        const columns: ReportColumn[] = [
          { key: 'employeeNumber', label: 'Employee ID' },
          { key: 'name', label: 'Full Name' },
          { key: 'gender', label: 'Gender' },
          { key: 'department', label: 'Department' },
          { key: 'designation', label: 'Designation' },
          { key: 'branch', label: 'Branch / Campus' },
          { key: 'status', label: 'Employment Status' },
          { key: 'joiningDate', label: 'Date of Joining' },
        ];

        const rows = employees.map((e) => ({
          employeeNumber: e.employeeNumber,
          name: `${e.profile?.firstName || ''} ${e.profile?.lastName || ''}`.trim(),
          gender: e.profile?.gender || 'N/A',
          department: e.department?.name || 'N/A',
          designation: e.designation?.title || 'N/A',
          branch: e.branch?.name || 'N/A',
          status: e.status,
          joiningDate: e.joiningDate ? new Date(e.joiningDate).toISOString().split('T')[0] : 'N/A',
        }));

        const csvContent = this.generateCsv(columns, rows);
        return {
          reportKey,
          title: 'Workforce Headcount & Diversity Report',
          columns,
          rows,
          totalRecords: rows.length,
          csvContent: format === 'CSV' ? csvContent : undefined,
        };
      }

      case 'REPORT_DOCUMENT_EXPIRY': {
        const targetDays = Number(params.daysAhead) || 90;
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + targetDays);

        const docs = await this.prisma.employeeDocument.findMany({
          where: {
            employee: { tenantId },
            expiryDate: {
              lte: targetDate,
              gte: new Date(),
            },
          },
          include: {
            employee: {
              include: { profile: true, department: true },
            },
          },
          orderBy: { expiryDate: 'asc' },
        });

        const columns: ReportColumn[] = [
          { key: 'employeeNumber', label: 'Employee ID' },
          { key: 'name', label: 'Employee Name' },
          { key: 'department', label: 'Department' },
          { key: 'documentType', label: 'Document Type' },
          { key: 'fileName', label: 'File Name' },
          { key: 'expiryDate', label: 'Expiration Date' },
          { key: 'status', label: 'Verification Status' },
        ];

        const rows = docs.map((d) => ({
          employeeNumber: d.employee.employeeNumber,
          name: `${d.employee.profile?.firstName} ${d.employee.profile?.lastName}`,
          department: d.employee.department?.name || 'N/A',
          documentType: d.documentType,
          fileName: d.fileName,
          expiryDate: d.expiryDate ? new Date(d.expiryDate).toISOString().split('T')[0] : 'N/A',
          status: d.verificationStatus,
        }));

        const csvContent = this.generateCsv(columns, rows);
        return {
          reportKey,
          title: 'Statutory Document Expiry Tracker',
          columns,
          rows,
          totalRecords: rows.length,
          csvContent: format === 'CSV' ? csvContent : undefined,
        };
      }

      case 'REPORT_LOAN_RECOVERY': {
        const loans = await this.prisma.employeeLoan.findMany({
          where: {
            tenantId,
            status: 'APPROVED',
          },
          include: {
            employee: {
              include: { profile: true, department: true },
            },
          },
        });

        const columns: ReportColumn[] = [
          { key: 'loanNumber', label: 'Loan Reference' },
          { key: 'employeeNumber', label: 'Employee ID' },
          { key: 'name', label: 'Employee Name' },
          { key: 'loanType', label: 'Loan Category' },
          { key: 'principal', label: 'Principal (INR)' },
          { key: 'monthlyEmi', label: 'Monthly EMI (INR)' },
          { key: 'outstanding', label: 'Remaining Balance (INR)' },
          { key: 'status', label: 'Recovery Status' },
        ];

        const rows = loans.map((l: any) => ({
          loanNumber: `LN-${l.id.substring(0, 8)}`,
          employeeNumber: l.employee?.employeeNumber || 'N/A',
          name: `${l.employee?.profile?.firstName || ''} ${l.employee?.profile?.lastName || ''}`.trim(),
          loanType: l.loanType,
          principal: Number(l.principalAmount).toFixed(2),
          monthlyEmi: Number(l.monthlyEmi).toFixed(2),
          outstanding: Number(l.outstanding).toFixed(2),
          status: l.status,
        }));

        const csvContent = this.generateCsv(columns, rows);
        return {
          reportKey,
          title: 'Loan Recovery & Amortization Ledger',
          columns,
          rows,
          totalRecords: rows.length,
          csvContent: format === 'CSV' ? csvContent : undefined,
        };
      }

      default:
        throw new BadRequestException(`Report template "${reportKey}" is not recognized.`);
    }
  }

  // Convert columns and rows into formatted CSV string
  private generateCsv(columns: ReportColumn[], rows: Record<string, any>[]): string {
    const headerLine = columns.map((c) => `"${c.label}"`).join(',');
    const rowLines = rows.map((r) =>
      columns.map((c) => `"${String(r[c.key] ?? '').replace(/"/g, '""')}"`).join(',')
    );
    return [headerLine, ...rowLines].join('\n');
  }
}
