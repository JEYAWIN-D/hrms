import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { StatCard } from '../../components/ui/StatCard';
import {
  Banknote,
  Lock,
  Play,
  RotateCcw,
  CheckCircle,
  FileSpreadsheet,
  AlertCircle,
  Download,
} from 'lucide-react';
import { PayrollStatus } from '@hrms/shared-types';

export const PayrollProcessingPage: React.FC = () => {
  const [selectedMonth, setSelectedMonth] = useState('November');
  const [selectedYear, setSelectedYear] = useState('2026');
  const [payrollStatus, setPayrollStatus] = useState<PayrollStatus>('VERIFIED');
  const [isProcessing, setIsProcessing] = useState(false);

  const [payrollEmployees] = useState([
    {
      id: 'pr-1',
      empId: 'EMP-2026-001',
      name: 'Ananya Sharma',
      designation: 'Principal Architect',
      workDays: 30,
      lopDays: 0,
      basic: '₹ 1,60,416.00',
      hra: '₹ 80,208.00',
      special: '₹ 80,209.00',
      gross: '₹ 3,20,833.00',
      epf: '₹ 1,800.00',
      pt: '₹ 200.00',
      tds: '₹ 42,500.00',
      totalDeductions: '₹ 44,500.00',
      netPay: '₹ 2,76,333.00',
    },
    {
      id: 'pr-2',
      empId: 'EMP-2026-002',
      name: 'Vikramaditya Rathore',
      designation: 'Production Line Lead',
      workDays: 30,
      lopDays: 0,
      basic: '₹ 45,000.00',
      hra: '₹ 22,500.00',
      special: '₹ 22,500.00',
      gross: '₹ 90,000.00',
      epf: '₹ 1,800.00',
      pt: '₹ 200.00',
      tds: '₹ 5,200.00',
      totalDeductions: '₹ 7,200.00',
      netPay: '₹ 82,800.00',
    },
    {
      id: 'pr-3',
      empId: 'EMP-2026-003',
      name: 'Priya Sundaram',
      designation: 'Account Director',
      workDays: 28,
      lopDays: 2,
      basic: '₹ 93,333.00',
      hra: '₹ 46,666.00',
      special: '₹ 46,667.00',
      gross: '₹ 1,86,666.00',
      epf: '₹ 1,800.00',
      pt: '₹ 200.00',
      tds: '₹ 18,400.00',
      totalDeductions: '₹ 20,400.00',
      netPay: '₹ 1,66,266.00',
    },
  ]);

  const handleSimulate = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setPayrollStatus('SIMULATED');
      setIsProcessing(false);
    }, 1000);
  };

  const handleLock = () => {
    setPayrollStatus('LOCKED');
  };

  return (
    <div>
      <PageHeader
        title="Compensation & Monthly Payroll Engine"
        description="Exact decimal financial engine with attendance and leave synchronization, statutory calculations (EPF/ESI/PT/TDS), and audit-locked runs."
        breadcrumbs={[{ label: 'Financial Operations' }, { label: 'Payroll Processing' }]}
        actions={
          <>
            <Button variant="outline" size="sm">
              <FileSpreadsheet className="w-4 h-4 mr-1.5" />
              Bank Payout File (NEFT)
            </Button>
            {payrollStatus !== 'LOCKED' ? (
              <Button size="sm" onClick={handleLock} className="bg-amber-600 hover:bg-amber-700">
                <Lock className="w-4 h-4 mr-1.5" />
                Lock Payroll Run
              </Button>
            ) : (
              <Badge variant="success" className="px-3 py-1.5 text-xs font-bold">
                PAYROLL AUDIT-LOCKED
              </Badge>
            )}
          </>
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
                <Badge variant={payrollStatus === 'LOCKED' ? 'success' : 'warning'}>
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
              disabled={payrollStatus === 'LOCKED'}
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
              Recalculate Simulation
            </Button>
            <Button size="sm" disabled={payrollStatus === 'LOCKED'}>
              <Play className="w-3.5 h-3.5 mr-1.5" />
              Finalize Payouts
            </Button>
          </div>
        </div>
      </Card>

      {/* Financial Aggregates */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Gross Earnings" value="₹ 2,82,45,000.00" icon={Banknote} />
        <StatCard title="Statutory Deductions (EPF/PT)" value="₹ 8,14,200.00" icon={AlertCircle} />
        <StatCard title="Income Tax (TDS)" value="₹ 28,95,000.00" icon={CheckCircle} />
        <StatCard title="Net Bank Disbursement" value="₹ 2,45,35,800.00" icon={Banknote} isPositive={true} />
      </div>

      {/* Itemized Payroll Breakdown Table */}
      <Card className="p-0 overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Employee Salary Breakdown ({selectedMonth} {selectedYear})
          </h3>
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
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {payrollEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50 dark:hover:bg-slate-850/50">
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-slate-900 dark:text-slate-100">{emp.name}</p>
                    <p className="font-mono text-[11px] text-slate-400">{emp.empId} • {emp.designation}</p>
                  </td>
                  <td className="py-3.5 px-4 font-mono font-medium text-slate-700 dark:text-slate-300">
                    {emp.workDays}d / {emp.lopDays > 0 ? <span className="text-rose-600 font-bold">{emp.lopDays} LOP</span> : '0 LOP'}
                  </td>
                  <td className="py-3.5 px-4 font-mono">{emp.basic}</td>
                  <td className="py-3.5 px-4 font-mono">{emp.hra}</td>
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-900 dark:text-slate-100">{emp.gross}</td>
                  <td className="py-3.5 px-4 font-mono text-rose-600">-{emp.totalDeductions}</td>
                  <td className="py-3.5 px-4 font-mono font-bold text-emerald-600 text-right text-sm">{emp.netPay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
