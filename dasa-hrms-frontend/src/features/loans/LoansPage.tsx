import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import {
  Banknote,
  Calendar,
  CreditCard,
  PlusCircle,
  CheckCircle2,
  AlertCircle,
  Percent,
  TrendingDown,
  ArrowRight,
} from 'lucide-react';

export const LoansPage: React.FC = () => {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [loans, setLoans] = useState([
    {
      id: 'ln-101',
      loanNumber: 'LN-2026-0042',
      employeeName: 'Ananya Sharma',
      loanType: 'SALARY_ADVANCE',
      principal: 60000,
      monthlyEmi: 10000,
      interestMethod: 'ZERO_INTEREST',
      interestRate: 0,
      tenureMonths: 6,
      paidInstallments: 2,
      outstanding: 40000,
      status: 'DISBURSED',
      disbursedDate: '2026-10-01',
    },
    {
      id: 'ln-102',
      loanNumber: 'LN-2026-0089',
      employeeName: 'Vikramaditya Rathore',
      loanType: 'PERSONAL_LOAN',
      principal: 120000,
      monthlyEmi: 10661.85,
      interestMethod: 'REDUCING_BALANCE',
      interestRate: 12,
      tenureMonths: 12,
      paidInstallments: 0,
      outstanding: 127942.20,
      status: 'PENDING',
      disbursedDate: null,
    },
  ]);

  const [applyForm, setApplyForm] = useState({
    loanType: 'SALARY_ADVANCE',
    principalAmount: 50000,
    tenureMonths: 5,
    interestMethod: 'ZERO_INTEREST',
    interestRate: 0,
    reason: 'Medical emergency',
  });

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const monthlyEmi = Math.round(applyForm.principalAmount / applyForm.tenureMonths);
    const newLoan = {
      id: `ln-${Date.now()}`,
      loanNumber: `LN-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      employeeName: 'Current User',
      loanType: applyForm.loanType,
      principal: Number(applyForm.principalAmount),
      monthlyEmi,
      interestMethod: applyForm.interestMethod,
      interestRate: applyForm.interestRate,
      tenureMonths: Number(applyForm.tenureMonths),
      paidInstallments: 0,
      outstanding: Number(applyForm.principalAmount),
      status: 'PENDING',
      disbursedDate: null,
    };
    setLoans((prev) => [newLoan, ...prev]);
    setIsApplyModalOpen(false);
  };

  return (
    <div>
      <PageHeader
        title="Loans, Advances & Amortization Schedules"
        description="Employee loan applications, flexible interest calculations (zero interest, flat, reducing balance), automated payroll EMI recoveries, and early foreclosure settlements."
        breadcrumbs={[{ label: 'Compensation', href: '/payroll' }, { label: 'Loans & Advances' }]}
        actions={
          <Button size="sm" onClick={() => setIsApplyModalOpen(true)}>
            <PlusCircle className="w-4 h-4 mr-1.5" />
            Apply for Advance / Loan
          </Button>
        }
      />

      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="p-4">
          <div className="text-xs text-slate-500 font-medium">Active Disbursed Loans</div>
          <div className="text-xl font-bold text-slate-800 dark:text-slate-100 mt-1">₹ 1,80,000.00</div>
          <div className="text-[11px] text-emerald-600 mt-0.5">Automated payroll EMI active</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs text-slate-500 font-medium">Monthly Recovery Pipeline</div>
          <div className="text-xl font-bold text-slate-800 dark:text-slate-100 mt-1">₹ 20,661.85</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Next run: November 2026</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs text-slate-500 font-medium">Foreclosed & Settled</div>
          <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">14 Loans</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Zero default rate</div>
        </Card>
      </div>

      {/* Loans Table */}
      <Card className="overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-semibold">
              <th className="py-3 px-4">Loan Reference</th>
              <th className="py-3 px-4">Employee</th>
              <th className="py-3 px-4">Type & Interest Method</th>
              <th className="py-3 px-4">Principal Amount</th>
              <th className="py-3 px-4">Monthly EMI</th>
              <th className="py-3 px-4">Remaining Balance</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {loans.map((loan) => (
              <tr key={loan.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/50">
                <td className="py-3 px-4 font-mono font-medium text-slate-800 dark:text-slate-200">
                  {loan.loanNumber}
                </td>
                <td className="py-3 px-4 font-semibold text-slate-800 dark:text-slate-100">
                  {loan.employeeName}
                </td>
                <td className="py-3 px-4">
                  <div className="font-semibold text-slate-700 dark:text-slate-300">{loan.loanType}</div>
                  <div className="text-[10px] text-slate-400">
                    {loan.interestMethod} {loan.interestRate > 0 ? `(${loan.interestRate}% p.a.)` : ''}
                  </div>
                </td>
                <td className="py-3 px-4 font-semibold text-slate-800 dark:text-slate-200">
                  ₹ {loan.principal.toLocaleString('en-IN')}
                </td>
                <td className="py-3 px-4 font-semibold text-slate-800 dark:text-slate-200">
                  ₹ {loan.monthlyEmi.toLocaleString('en-IN')}
                  <div className="text-[10px] text-slate-400">
                    {loan.paidInstallments} of {loan.tenureMonths} EMIs
                  </div>
                </td>
                <td className="py-3 px-4 font-bold text-amber-600 dark:text-amber-400">
                  ₹ {loan.outstanding.toLocaleString('en-IN')}
                </td>
                <td className="py-3 px-4">
                  {loan.status === 'DISBURSED' && <Badge variant="success">Active Recovery</Badge>}
                  {loan.status === 'PENDING' && <Badge variant="warning">Pending Sanction</Badge>}
                  {loan.status === 'FORECLOSED' && <Badge variant="info">Foreclosed</Badge>}
                </td>
                <td className="py-3 px-4 text-right">
                  <Button variant="outline" size="sm" className="text-[11px] h-7 px-2">
                    Amortization
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Apply Loan Modal */}
      {isApplyModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="max-w-md w-full p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center">
              <Banknote className="w-4 h-4 mr-2 text-primary-500" />
              Apply for Advance / Loan
            </h3>
            <form onSubmit={handleApplySubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Loan Category *
                </label>
                <select
                  value={applyForm.loanType}
                  onChange={(e) => setApplyForm((prev) => ({ ...prev, loanType: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-lg text-xs"
                >
                  <option value="SALARY_ADVANCE">Salary Advance (Zero Interest)</option>
                  <option value="PERSONAL_LOAN">Personal Welfare Loan</option>
                  <option value="EMERGENCY_LOAN">Medical Emergency Loan</option>
                  <option value="EDUCATION_LOAN">Higher Education Loan</option>
                </select>
              </div>

              <Input
                label="Principal Amount (₹) *"
                type="number"
                value={applyForm.principalAmount}
                onChange={(e) => setApplyForm((prev) => ({ ...prev, principalAmount: Number(e.target.value) }))}
              />

              <Input
                label="Repayment Tenure (Months) *"
                type="number"
                value={applyForm.tenureMonths}
                onChange={(e) => setApplyForm((prev) => ({ ...prev, tenureMonths: Number(e.target.value) }))}
              />

              <Input
                label="Purpose / Reason *"
                value={applyForm.reason}
                onChange={(e) => setApplyForm((prev) => ({ ...prev, reason: e.target.value }))}
              />

              <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg text-xs text-slate-600 dark:text-slate-400">
                Estimated Monthly EMI: <span className="font-bold text-slate-800 dark:text-slate-200">₹ {Math.round(applyForm.principalAmount / applyForm.tenureMonths).toLocaleString('en-IN')}</span> per month deducted directly from payroll.
              </div>

              <div className="flex justify-end space-x-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                <Button variant="outline" size="sm" type="button" onClick={() => setIsApplyModalOpen(false)}>
                  Cancel
                </Button>
                <Button size="sm" type="submit">
                  Submit Application
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
};
