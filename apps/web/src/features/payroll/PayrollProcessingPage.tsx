import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { StatCard } from '../../components/ui/StatCard';
import { Modal } from '../../components/ui/Modal';
import {
  Banknote,
  Lock,
  Play,
  RotateCcw,
  CheckCircle,
  FileSpreadsheet,
  AlertCircle,
  Download,
  PlusCircle,
  Eye,
  FileText,
  DollarSign,
  TrendingUp,
  CreditCard,
  CheckCircle2,
  Printer,
  ShieldAlert,
} from 'lucide-react';
import { PayrollStatus } from '@dasa/hrms-contracts';

export interface PayrollEmployeeRecord {
  id: string;
  empId: string;
  name: string;
  designation: string;
  department: string;
  bankName: string;
  accountNumber: string;
  ifsc: string;
  pan: string;
  uan: string;
  workDays: number;
  lopDays: number;
  basic: number;
  hra: number;
  special: number;
  bonus: number;
  gross: number;
  epf: number;
  esic: number;
  pt: number;
  tds: number;
  totalDeductions: number;
  netPay: number;
}

export const PayrollProcessingPage: React.FC = () => {
  const [selectedMonth, setSelectedMonth] = useState('November');
  const [selectedYear, setSelectedYear] = useState('2026');
  const [payrollStatus, setPayrollStatus] = useState<PayrollStatus>(PayrollStatus.VERIFIED);
  const [isProcessing, setIsProcessing] = useState(false);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const [payrollEmployees, setPayrollEmployees] = useState<PayrollEmployeeRecord[]>([
    {
      id: 'pr-1',
      empId: 'EMP-2026-001',
      name: 'Ananya Sharma',
      designation: 'Principal Architect',
      department: 'Software Engineering & AI',
      bankName: 'HDFC Bank Ltd',
      accountNumber: '•••• •••• 9812',
      ifsc: 'HDFC0001234',
      pan: 'ABCDE1234F',
      uan: '100988776655',
      workDays: 30,
      lopDays: 0,
      basic: 160416,
      hra: 80208,
      special: 80209,
      bonus: 0,
      gross: 320833,
      epf: 1800,
      esic: 0,
      pt: 200,
      tds: 42500,
      totalDeductions: 44500,
      netPay: 276333,
    },
    {
      id: 'pr-2',
      empId: 'EMP-2026-002',
      name: 'Vikramaditya Rathore',
      designation: 'Production Line Lead',
      department: 'Manufacturing & Operations',
      bankName: 'State Bank of India',
      accountNumber: '•••• •••• 4421',
      ifsc: 'SBIN0004567',
      pan: 'BKPRT4455E',
      uan: '100988112233',
      workDays: 30,
      lopDays: 0,
      basic: 45000,
      hra: 22500,
      special: 22500,
      bonus: 0,
      gross: 90000,
      epf: 1800,
      esic: 0,
      pt: 200,
      tds: 5200,
      totalDeductions: 7200,
      netPay: 82800,
    },
    {
      id: 'pr-3',
      empId: 'EMP-2026-003',
      name: 'Priya Sundaram',
      designation: 'Account Director',
      department: 'Global Enterprise Sales',
      bankName: 'ICICI Bank Ltd',
      accountNumber: '•••• •••• 7734',
      ifsc: 'ICIC0000981',
      pan: 'CPSUN8899K',
      uan: '100988443322',
      workDays: 28,
      lopDays: 2,
      basic: 93333,
      hra: 46666,
      special: 46667,
      bonus: 0,
      gross: 186666,
      epf: 1800,
      esic: 0,
      pt: 200,
      tds: 18400,
      totalDeductions: 20400,
      netPay: 166266,
    },
    {
      id: 'pr-4',
      empId: 'EMP-2026-004',
      name: 'Rahul Nambiar',
      designation: 'Lead SDET',
      department: 'Quality Assurance & ISO Compliance',
      bankName: 'Axis Bank Ltd',
      accountNumber: '•••• •••• 3319',
      ifsc: 'UTIB0002100',
      pan: 'DLPRN9922M',
      uan: '100988998877',
      workDays: 30,
      lopDays: 0,
      basic: 70000,
      hra: 35000,
      special: 35000,
      bonus: 0,
      gross: 140000,
      epf: 1800,
      esic: 0,
      pt: 200,
      tds: 12000,
      totalDeductions: 14000,
      netPay: 126000,
    },
    {
      id: 'pr-5',
      empId: 'EMP-2026-005',
      name: 'Deepak Choudhary',
      designation: 'Payroll Specialist',
      department: 'Human Capital & Governance',
      bankName: 'Kotak Mahindra Bank',
      accountNumber: '•••• •••• 6652',
      ifsc: 'KKBK0001199',
      pan: 'FRKDC3311A',
      uan: '100988665544',
      workDays: 30,
      lopDays: 0,
      basic: 37500,
      hra: 18750,
      special: 18750,
      bonus: 0,
      gross: 75000,
      epf: 1800,
      esic: 0,
      pt: 200,
      tds: 3500,
      totalDeductions: 5500,
      netPay: 69500,
    },
  ]);

  // Aggregates
  const totalGross = payrollEmployees.reduce((acc, curr) => acc + curr.gross, 0);
  const totalStatutory = payrollEmployees.reduce((acc, curr) => acc + curr.epf + curr.pt + curr.esic, 0);
  const totalTds = payrollEmployees.reduce((acc, curr) => acc + curr.tds, 0);
  const totalNet = payrollEmployees.reduce((acc, curr) => acc + curr.netPay, 0);

  // Payslip 360 View Modal State
  const [selectedPayslipEmp, setSelectedPayslipEmp] = useState<PayrollEmployeeRecord | null>(null);
  const [isPayslipModalOpen, setIsPayslipModalOpen] = useState(false);

  // Salary Adjustment Modal State
  const [isAdjustmentModalOpen, setIsAdjustmentModalOpen] = useState(false);
  const [adjustmentForm, setAdjustmentForm] = useState({
    empId: 'EMP-2026-001',
    type: 'VARIABLE_BONUS',
    amount: 25000,
    remarks: 'Quarterly Architecture Delivery Incentive',
  });

  const handleSimulate = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setPayrollStatus(PayrollStatus.SIMULATED);
      setIsProcessing(false);
      showToast('Payroll engine simulation re-run complete with updated attendance data.');
    }, 800);
  };

  const handleLock = () => {
    setPayrollStatus(PayrollStatus.LOCKED);
    showToast(`Payroll for ${selectedMonth} ${selectedYear} locked and sealed for statutory audit.`);
  };

  const handleFinalize = () => {
    setPayrollStatus(PayrollStatus.DISBURSED);
    showToast(`Payroll finalized! NEFT bank payout generated and payslips published to ESS.`);
  };

  const handleOpenPayslip = (emp: PayrollEmployeeRecord) => {
    setSelectedPayslipEmp(emp);
    setIsPayslipModalOpen(true);
  };

  // Salary Adjustment Submission
  const handleSaveAdjustment = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(adjustmentForm.amount);
    if (!amount || amount <= 0) {
      alert('Please enter a valid adjustment amount.');
      return;
    }

    setPayrollEmployees((prev) =>
      prev.map((emp) => {
        if (emp.empId === adjustmentForm.empId) {
          const isEarning =
            adjustmentForm.type === 'VARIABLE_BONUS' ||
            adjustmentForm.type === 'INCENTIVE' ||
            adjustmentForm.type === 'REIMBURSEMENT';

          const newBonus = isEarning ? emp.bonus + amount : emp.bonus;
          const newGross = isEarning ? emp.gross + amount : emp.gross;
          const extraDeduction = !isEarning ? amount : 0;
          const newTotalDeductions = emp.totalDeductions + extraDeduction;
          const newNetPay = newGross - newTotalDeductions;

          return {
            ...emp,
            bonus: newBonus,
            gross: newGross,
            totalDeductions: newTotalDeductions,
            netPay: newNetPay,
          };
        }
        return emp;
      })
    );

    setIsAdjustmentModalOpen(false);
    showToast(`Applied ${adjustmentForm.type} of ₹ ${amount.toLocaleString('en-IN')} to ${adjustmentForm.empId}.`);
  };

  // Export Bank Payout File (NEFT)
  const handleExportBankNEFT = () => {
    const headers = [
      'Beneficiary Account Number',
      'Beneficiary Name',
      'IFSC Code',
      'Disbursement Amount (INR)',
      'Transaction Currency',
      'Payment Reference',
      'Narration / Purpose',
    ];

    const rows = payrollEmployees.map((emp, index) => [
      `"${emp.accountNumber.replace(/•/g, '9')}"`,
      `"${emp.name}"`,
      emp.ifsc,
      emp.netPay.toFixed(2),
      'INR',
      `PAY-${selectedYear}-${selectedMonth.slice(0, 3).toUpperCase()}-${String(index + 101)}`,
      `"Salary for ${selectedMonth} ${selectedYear} - ${emp.empId}"`,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `dasa_neft_bank_disbursement_${selectedMonth}_${selectedYear}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Bank NEFT payout file exported successfully.');
  };

  return (
    <div>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-3 border border-slate-700 animate-slide-up">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      <PageHeader
        title="Compensation & Monthly Payroll Engine"
        description="Exact decimal financial engine with attendance and leave synchronization, statutory calculations (EPF/ESI/PT/TDS), and audit-locked runs."
        breadcrumbs={[{ label: 'Financial Operations' }, { label: 'Payroll Processing' }]}
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsAdjustmentModalOpen(true)}>
              <PlusCircle className="w-4 h-4 mr-1.5" />
              Salary Adjustment
            </Button>
            <Button variant="outline" size="sm" onClick={handleExportBankNEFT}>
              <FileSpreadsheet className="w-4 h-4 mr-1.5" />
              Bank Payout File (NEFT)
            </Button>
            {payrollStatus !== 'LOCKED' && payrollStatus !== 'DISBURSED' ? (
              <Button size="sm" onClick={handleLock} className="bg-amber-600 hover:bg-amber-700 text-white">
                <Lock className="w-4 h-4 mr-1.5" />
                Lock Payroll Run
              </Button>
            ) : (
              <Badge variant="success" className="px-3 py-1.5 text-xs font-bold">
                {payrollStatus === 'DISBURSED' ? 'DISBURSED & FINALIZED' : 'PAYROLL AUDIT-LOCKED'}
              </Badge>
            )}
          </div>
        }
      />

      {/* Control Strip */}
      <Card className="p-4 mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400">Payroll Cycle</span>
              <div className="flex items-center gap-2 mt-0.5">
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-lg text-xs font-bold px-3 py-1.5 text-slate-800 dark:text-slate-200"
                >
                  <option value="November">November</option>
                  <option value="October">October</option>
                  <option value="December">December</option>
                </select>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-lg text-xs font-bold px-3 py-1.5 text-slate-800 dark:text-slate-200"
                >
                  <option value="2026">2026</option>
                  <option value="2025">2025</option>
                </select>
              </div>
            </div>

            <div className="pl-4 border-l border-slate-200 dark:border-slate-800">
              <span className="text-[10px] font-bold uppercase text-slate-400">Lifecycle State</span>
              <div className="mt-1">
                <Badge
                  variant={
                    payrollStatus === 'LOCKED' || payrollStatus === 'DISBURSED'
                      ? 'success'
                      : 'warning'
                  }
                >
                  {payrollStatus}
                </Badge>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleSimulate}
              isLoading={isProcessing}
              disabled={payrollStatus === 'LOCKED' || payrollStatus === 'DISBURSED'}
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
              Recalculate Simulation
            </Button>
            <Button
              size="sm"
              onClick={handleFinalize}
              disabled={payrollStatus === 'DISBURSED'}
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              <Play className="w-3.5 h-3.5 mr-1.5" />
              Finalize Payouts
            </Button>
          </div>
        </div>
      </Card>

      {/* Financial Aggregates */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Total Gross Earnings"
          value={`₹ ${totalGross.toLocaleString('en-IN')}.00`}
          icon={Banknote}
        />
        <StatCard
          title="Statutory Deductions (EPF/PT)"
          value={`₹ ${totalStatutory.toLocaleString('en-IN')}.00`}
          icon={AlertCircle}
        />
        <StatCard
          title="Income Tax (TDS Sec 192)"
          value={`₹ ${totalTds.toLocaleString('en-IN')}.00`}
          icon={CheckCircle}
        />
        <StatCard
          title="Net Bank Disbursement"
          value={`₹ ${totalNet.toLocaleString('en-IN')}.00`}
          icon={Banknote}
          isPositive={true}
        />
      </div>

      {/* Itemized Payroll Breakdown Table */}
      <Card className="p-0 overflow-hidden border border-slate-200 dark:border-slate-800">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Employee Salary Breakdown ({selectedMonth} {selectedYear})
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Click any employee row to open full Zoho People Payslip 360 Voucher</p>
          </div>
          <span className="text-xs text-slate-500 font-mono">Formula: Basic 50% + HRA 25% + Special 25%</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">Employee</th>
                <th className="py-3 px-4">Paid / LOP Days</th>
                <th className="py-3 px-4">Basic Pay</th>
                <th className="py-3 px-4">HRA</th>
                <th className="py-3 px-4">Gross Earnings</th>
                <th className="py-3 px-4">Deductions</th>
                <th className="py-3 px-4 text-right">Net Payable</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {payrollEmployees.map((emp) => (
                <tr
                  key={emp.id}
                  onClick={() => handleOpenPayslip(emp)}
                  className="hover:bg-slate-50 dark:hover:bg-slate-850/50 cursor-pointer transition"
                >
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-slate-900 dark:text-slate-100 hover:text-primary-600">
                      {emp.name}
                    </p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {emp.empId} • {emp.designation}
                    </p>
                  </td>
                  <td className="py-3.5 px-4 font-mono font-medium text-slate-700 dark:text-slate-300">
                    {emp.workDays}d /{' '}
                    {emp.lopDays > 0 ? (
                      <span className="text-rose-600 font-bold">{emp.lopDays} LOP</span>
                    ) : (
                      '0 LOP'
                    )}
                  </td>
                  <td className="py-3.5 px-4 font-mono">₹ {emp.basic.toLocaleString('en-IN')}</td>
                  <td className="py-3.5 px-4 font-mono">₹ {emp.hra.toLocaleString('en-IN')}</td>
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-900 dark:text-slate-100">
                    ₹ {emp.gross.toLocaleString('en-IN')}
                    {emp.bonus > 0 && (
                      <span className="block text-[10px] text-emerald-600 font-semibold">
                        +₹{emp.bonus.toLocaleString('en-IN')} adj.
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-rose-600">
                    -₹ {emp.totalDeductions.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-bold text-emerald-600 text-right text-sm">
                    ₹ {emp.netPay.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3.5 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => handleOpenPayslip(emp)}
                      className="px-2 py-1 text-[11px] font-bold text-primary-600 bg-primary-50 dark:bg-primary-950/40 rounded hover:bg-primary-100 transition inline-flex items-center gap-1"
                    >
                      <Eye className="w-3 h-3" />
                      Voucher
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* SALARY ADJUSTMENT MODAL */}
      <Modal
        isOpen={isAdjustmentModalOpen}
        onClose={() => setIsAdjustmentModalOpen(false)}
        title="Apply Salary Adjustment / Variable Incentive"
        maxWidth="md"
      >
        <form onSubmit={handleSaveAdjustment} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Select Employee *
            </label>
            <select
              value={adjustmentForm.empId}
              onChange={(e) => setAdjustmentForm({ ...adjustmentForm, empId: e.target.value })}
              className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
            >
              {payrollEmployees.map((emp) => (
                <option key={emp.empId} value={emp.empId}>
                  {emp.name} ({emp.empId}) - {emp.designation}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Adjustment Classification *
            </label>
            <select
              value={adjustmentForm.type}
              onChange={(e) => setAdjustmentForm({ ...adjustmentForm, type: e.target.value })}
              className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
            >
              <option value="VARIABLE_BONUS">Variable Bonus (Earnings)</option>
              <option value="INCENTIVE">Performance Incentive (Earnings)</option>
              <option value="REIMBURSEMENT">Tax-Free Expense Reimbursement (Earnings)</option>
              <option value="SALARY_ADVANCE_RECOVERY">Salary Advance Recovery (Deduction)</option>
              <option value="NOTICE_SHORTFALL">Notice Period Shortfall Recovery (Deduction)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Amount (INR ₹) *
            </label>
            <input
              type="number"
              required
              min="100"
              step="500"
              value={adjustmentForm.amount}
              onChange={(e) => setAdjustmentForm({ ...adjustmentForm, amount: Number(e.target.value) })}
              className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-mono font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Auditor Justification / Remarks *
            </label>
            <textarea
              required
              rows={2}
              value={adjustmentForm.remarks}
              onChange={(e) => setAdjustmentForm({ ...adjustmentForm, remarks: e.target.value })}
              className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsAdjustmentModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Apply to Cycle
            </Button>
          </div>
        </form>
      </Modal>

      {/* ZOHO PEOPLE PAYSLIP 360 VOUCHER MODAL */}
      <Modal
        isOpen={isPayslipModalOpen}
        onClose={() => setIsPayslipModalOpen(false)}
        title={`Payslip Voucher - ${selectedPayslipEmp?.name} (${selectedMonth} ${selectedYear})`}
        maxWidth="2xl"
      >
        {selectedPayslipEmp && (
          <div className="space-y-4">
            {/* Voucher Header */}
            <div className="p-4 bg-slate-900 text-white rounded-xl flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400 font-bold">Dasa Technologies India Pvt Ltd</p>
                <h2 className="text-lg font-bold text-white mt-0.5">{selectedPayslipEmp.name}</h2>
                <p className="text-xs text-slate-300 font-mono">
                  {selectedPayslipEmp.empId} • {selectedPayslipEmp.designation} ({selectedPayslipEmp.department})
                </p>
              </div>
              <div className="text-right">
                <Badge variant="success" className="mb-1">
                  PAID
                </Badge>
                <p className="text-xs font-mono text-slate-400">Cycle: {selectedMonth} {selectedYear}</p>
              </div>
            </div>

            {/* Bank and Statutory Details */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 bg-slate-50 dark:bg-slate-850 rounded-lg text-xs">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Bank Name</span>
                <p className="font-semibold text-slate-800 dark:text-slate-200">{selectedPayslipEmp.bankName}</p>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Account No</span>
                <p className="font-mono text-slate-800 dark:text-slate-200">{selectedPayslipEmp.accountNumber}</p>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">PAN No</span>
                <p className="font-mono text-slate-800 dark:text-slate-200">{selectedPayslipEmp.pan}</p>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">UAN / EPF</span>
                <p className="font-mono text-slate-800 dark:text-slate-200">{selectedPayslipEmp.uan}</p>
              </div>
            </div>

            {/* Attendance & Days Summary */}
            <div className="flex items-center justify-between px-3 py-2 border rounded-lg text-xs font-medium">
              <span className="text-slate-600 dark:text-slate-300">Days in Month: <strong>30</strong></span>
              <span className="text-slate-600 dark:text-slate-300">Paid Days: <strong className="text-emerald-600">{selectedPayslipEmp.workDays}</strong></span>
              <span className="text-slate-600 dark:text-slate-300">Loss of Pay (LOP): <strong className={selectedPayslipEmp.lopDays > 0 ? 'text-rose-600' : 'text-slate-600'}>{selectedPayslipEmp.lopDays}</strong></span>
            </div>

            {/* Earnings & Deductions Double Column Table */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Earnings */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
                <div className="bg-emerald-50 dark:bg-emerald-950/40 px-3 py-2 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  <span>Gross Earnings</span>
                  <span>Amount (₹)</span>
                </div>
                <div className="p-3 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Basic Salary (50%)</span>
                    <span className="font-mono">₹ {selectedPayslipEmp.basic.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">House Rent Allowance (HRA)</span>
                    <span className="font-mono">₹ {selectedPayslipEmp.hra.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Special Allowance</span>
                    <span className="font-mono">₹ {selectedPayslipEmp.special.toLocaleString('en-IN')}</span>
                  </div>
                  {selectedPayslipEmp.bonus > 0 && (
                    <div className="flex justify-between text-emerald-600 font-semibold">
                      <span>Performance Bonus / Incentive</span>
                      <span className="font-mono">+₹ {selectedPayslipEmp.bonus.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="pt-2 border-t flex justify-between font-bold text-slate-900 dark:text-slate-100">
                    <span>Total Gross</span>
                    <span className="font-mono">₹ {selectedPayslipEmp.gross.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              {/* Deductions */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
                <div className="bg-rose-50 dark:bg-rose-950/40 px-3 py-2 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs font-bold text-rose-800 dark:text-rose-300">
                  <span>Statutory & Tax Deductions</span>
                  <span>Amount (₹)</span>
                </div>
                <div className="p-3 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Provident Fund (EPF 12%)</span>
                    <span className="font-mono">₹ {selectedPayslipEmp.epf.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Professional Tax (PT)</span>
                    <span className="font-mono">₹ {selectedPayslipEmp.pt.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Tax Deducted at Source (TDS)</span>
                    <span className="font-mono">₹ {selectedPayslipEmp.tds.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="pt-2 border-t flex justify-between font-bold text-rose-600">
                    <span>Total Deductions</span>
                    <span className="font-mono">-₹ {selectedPayslipEmp.totalDeductions.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Payout Banner */}
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-xs uppercase font-bold text-emerald-800 dark:text-emerald-300 tracking-wider">
                  Net Salary Payable to Bank Account
                </span>
                <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-0.5">
                  Direct Deposit via NEFT to {selectedPayslipEmp.bankName}
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold font-mono text-emerald-700 dark:text-emerald-300">
                  ₹ {selectedPayslipEmp.netPay.toLocaleString('en-IN')}.00
                </p>
              </div>
            </div>

            {/* Print / Download Button */}
            <div className="flex justify-end gap-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  window.print();
                }}
              >
                <Printer className="w-4 h-4 mr-1.5" />
                Print / Download PDF Voucher
              </Button>
              <Button size="sm" onClick={() => setIsPayslipModalOpen(false)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
