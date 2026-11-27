export type PayrollStatus =
  | 'DRAFT'
  | 'SIMULATED'
  | 'VERIFIED'
  | 'APPROVED'
  | 'LOCKED'
  | 'DISBURSED';

export interface PayrollRunSummaryDTO {
  id: string;
  runNumber: string;
  month: number;
  year: number;
  status: PayrollStatus;
  totalEmployees: number;
  totalGross: string;
  totalDeductions: string;
  totalNet: string;
  createdAt: string;
  disbursedAt?: string;
}

export interface PayslipBreakdownDTO {
  earnings: Array<{
    code: string;
    name: string;
    amount: string;
  }>;
  deductions: Array<{
    code: string;
    name: string;
    amount: string;
  }>;
  grossAmount: string;
  totalDeductions: string;
  netAmount: string;
}
