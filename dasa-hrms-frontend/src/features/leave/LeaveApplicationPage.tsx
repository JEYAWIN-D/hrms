import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import {
  CalendarDays,
  Plus,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Download,
  Filter,
  Check,
  X,
  FileText,
} from 'lucide-react';

export interface LeaveBalanceItem {
  type: string;
  code: string;
  total: number;
  availed: number;
  balance: number;
  sandwichRule: boolean;
}

export interface LeaveApplicationItem {
  id: string;
  employeeName: string;
  employeeCode: string;
  leaveType: string;
  leaveTypeCode: string;
  from: string;
  to: string;
  days: number;
  reason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED';
  submittedOn: string;
  sandwichDaysCount?: number;
}

export const LeaveApplicationPage: React.FC = () => {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Toast
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 3500);
  };

  const [leaveBalances, setLeaveBalances] = useState<LeaveBalanceItem[]>([
    { type: 'Privilege / Earned Leave (PL)', code: 'PL', total: 18, availed: 4, balance: 14, sandwichRule: false },
    { type: 'Casual Leave (CL)', code: 'CL', total: 12, availed: 2, balance: 10, sandwichRule: false },
    { type: 'Sick / Medical Leave (SL)', code: 'SL', total: 10, availed: 1, balance: 9, sandwichRule: true },
    { type: 'Compensatory Off (Comp-Off)', code: 'COMP', total: 3, availed: 1, balance: 2, sandwichRule: false },
  ]);

  const [leaveApplications, setLeaveApplications] = useState<LeaveApplicationItem[]>([
    {
      id: 'app-1',
      employeeName: 'Ananya Sharma',
      employeeCode: 'EMP-2026-001',
      leaveType: 'Privilege / Earned Leave (PL)',
      leaveTypeCode: 'PL',
      from: '2026-12-01',
      to: '2026-12-03',
      days: 3,
      reason: 'Attending annual family convocation ceremony.',
      status: 'PENDING',
      submittedOn: '25-Nov-2026',
    },
    {
      id: 'app-2',
      employeeName: 'Vikramaditya Rathore',
      employeeCode: 'EMP-2026-002',
      leaveType: 'Casual Leave (CL)',
      leaveTypeCode: 'CL',
      from: '2026-11-18',
      to: '2026-11-18',
      days: 1,
      reason: 'Urgent domestic personal errand.',
      status: 'APPROVED',
      submittedOn: '14-Nov-2026',
    },
    {
      id: 'app-3',
      employeeName: 'Priya Sundaram',
      employeeCode: 'EMP-2026-003',
      leaveType: 'Sick / Medical Leave (SL)',
      leaveTypeCode: 'SL',
      from: '2026-11-06',
      to: '2026-11-09',
      days: 4,
      reason: 'Viral fever and prescribed medical rest (Weekend included).',
      status: 'APPROVED',
      submittedOn: '05-Nov-2026',
      sandwichDaysCount: 2,
    },
  ]);

  const [newApplication, setNewApplication] = useState({
    employeeName: 'Enterprise Administrator (You)',
    leaveTypeCode: 'PL',
    from: '2026-12-05',
    to: '2026-12-06',
    session: 'FULL_DAY',
    reason: '',
    contactDuringLeave: '+91 98450 11000',
  });

  // Calculate day count & Sandwich Rule
  const computeLeaveDays = (fromStr: string, toStr: string, leaveCode: string) => {
    if (!fromStr || !toStr) return { days: 1, isSandwich: false };
    const from = new Date(fromStr);
    const to = new Date(toStr);
    if (to < from) return { days: 1, isSandwich: false };

    let totalDays = 0;
    let weekendDays = 0;
    const cur = new Date(from);

    while (cur <= to) {
      const day = cur.getDay();
      if (day === 0 || day === 6) {
        weekendDays++;
      }
      totalDays++;
      cur.setDate(cur.getDate() + 1);
    }

    const targetType = leaveBalances.find((b) => b.code === leaveCode);
    const isSandwich = targetType?.sandwichRule && weekendDays > 0;
    const effectiveDays = isSandwich ? totalDays : totalDays - weekendDays;

    return { days: Math.max(1, effectiveDays), isSandwich, weekendDays };
  };

  const calculated = computeLeaveDays(newApplication.from, newApplication.to, newApplication.leaveTypeCode);

  // Apply Leave Handler
  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newApplication.from || !newApplication.to || !newApplication.reason) {
      alert('Please fill in required fields: Dates and Reason.');
      return;
    }

    const targetBalance = leaveBalances.find((b) => b.code === newApplication.leaveTypeCode);
    if (!targetBalance) return;

    if (calculated.days > targetBalance.balance) {
      alert(`Insufficient balance! You requested ${calculated.days} days, but only ${targetBalance.balance} days are available.`);
      return;
    }

    // Deduct from Balance
    setLeaveBalances((prev) =>
      prev.map((b) =>
        b.code === newApplication.leaveTypeCode
          ? { ...b, availed: b.availed + calculated.days, balance: b.balance - calculated.days }
          : b
      )
    );

    // Add Application
    const newAppItem: LeaveApplicationItem = {
      id: `app-${Date.now()}`,
      employeeName: newApplication.employeeName,
      employeeCode: 'EMP-2026-000',
      leaveType: targetBalance.type,
      leaveTypeCode: targetBalance.code,
      from: newApplication.from,
      to: newApplication.to,
      days: calculated.days,
      reason: newApplication.reason,
      status: 'PENDING',
      submittedOn: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      sandwichDaysCount: calculated.isSandwich ? calculated.weekendDays : 0,
    };

    setLeaveApplications((prev) => [newAppItem, ...prev]);
    setIsApplyModalOpen(false);
    showToast(`Leave application for ${calculated.days} day(s) submitted! Balance updated.`);
  };

  // Manager Approve Action
  const handleApprove = (id: string, emp: string) => {
    setLeaveApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: 'APPROVED' } : app))
    );
    showToast(`Leave application for ${emp} has been approved.`);
  };

  // Manager / Employee Cancel Action (Restores balance)
  const handleCancel = (id: string, emp: string, leaveCode: string, days: number) => {
    if (confirm(`Withdraw/Reject this leave request and restore ${days} day(s) to ${emp}'s balance?`)) {
      setLeaveApplications((prev) =>
        prev.map((app) => (app.id === id ? { ...app, status: 'CANCELLED' } : app))
      );
      setLeaveBalances((prev) =>
        prev.map((b) =>
          b.code === leaveCode ? { ...b, availed: b.availed - days, balance: b.balance + days } : b
        )
      );
      showToast(`Leave request cancelled. ${days} day(s) restored to ${leaveCode} balance.`);
    }
  };

  // Export Leave Register CSV
  const handleExportLeaves = () => {
    const headers = ['Employee Name', 'Employee Code', 'Leave Type', 'From Date', 'To Date', 'Days Count', 'Status', 'Submitted Date', 'Reason'];
    const rows = leaveApplications.map((a) => [
      a.employeeName,
      a.employeeCode,
      a.leaveType,
      a.from,
      a.to,
      a.days,
      a.status,
      a.submittedOn,
      a.reason,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.map((val) => `"${val}"`).join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Dasa_Leave_Applications_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Leave register exported to CSV!');
  };

  const filteredApps = leaveApplications.filter((a) => statusFilter === 'ALL' || a.status === statusFilter);

  return (
    <div>
      {/* Toast Notification */}
      {successToast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-xl text-xs font-semibold animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-4 h-4" />
          <span>{successToast}</span>
        </div>
      )}

      <PageHeader
        title="Leave Management & Accrual Ledger"
        description="Apply for leaves, track prorated balance ledgers, manage sandwich policy deductions, and approve time-off requests."
        breadcrumbs={[{ label: 'Workforce Operations' }, { label: 'Leave Applications' }]}
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleExportLeaves}>
              <Download className="w-4 h-4 mr-1.5" />
              Export Register (CSV)
            </Button>
            <Button size="sm" onClick={() => setIsApplyModalOpen(true)}>
              <Plus className="w-4 h-4 mr-1.5" />
              Apply For Leave
            </Button>
          </div>
        }
      />

      {/* Leave Balances Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {leaveBalances.map((item) => (
          <Card key={item.code} className="p-4 flex flex-col justify-between hover:shadow-xs transition-shadow">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                  {item.code}
                </span>
                {item.sandwichRule && (
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 font-semibold" title="Sandwich Policy Active">
                    Sandwich Rule
                  </span>
                )}
              </div>
              <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-1 truncate" title={item.type}>
                {item.type}
              </h4>
            </div>

            <div className="flex items-baseline justify-between mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div>
                <span className="text-2xl font-bold text-primary-600 dark:text-primary-400 font-mono">
                  {item.balance}
                </span>
                <span className="text-[11px] text-slate-400 ml-1">Days Left</span>
              </div>
              <span className="text-[11px] text-slate-500 font-medium font-mono">
                Quota: {item.total} | Availed: {item.availed}
              </span>
            </div>
          </Card>
        ))}
      </div>

      {/* Leave Applications Table */}
      <Card className="p-0 overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-850/30">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Leave Applications & Approvals Queue</h3>
            <p className="text-xs text-slate-500 mt-0.5">Approve, reject, or track employee time-off requests.</p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1 text-slate-700 dark:text-slate-300"
            >
              <option value="ALL">All Requests</option>
              <option value="PENDING">Pending Only</option>
              <option value="APPROVED">Approved Only</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-4">Employee</th>
                <th className="py-3 px-4">Leave Head</th>
                <th className="py-3 px-4">Period</th>
                <th className="py-3 px-4 text-center">Days</th>
                <th className="py-3 px-4">Reason</th>
                <th className="py-3 px-4">Submitted</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-center">Manager Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredApps.map((app) => (
                <tr key={app.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-850/40 transition-colors">
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-slate-900 dark:text-slate-100 block">{app.employeeName}</span>
                    <span className="font-mono text-[10px] text-slate-400 block">{app.employeeCode}</span>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-slate-800 dark:text-slate-200">
                    {app.leaveType}
                    {app.sandwichDaysCount ? (
                      <span className="block text-[10px] text-amber-600 font-mono">
                        (Includes {app.sandwichDaysCount} sandwich weekend days)
                      </span>
                    ) : null}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-600 dark:text-slate-400">
                    {app.from} &rarr; {app.to}
                  </td>
                  <td className="py-3.5 px-4 text-center font-bold text-slate-800 dark:text-slate-200 font-mono">
                    {app.days} Day(s)
                  </td>
                  <td className="py-3.5 px-4 max-w-xs truncate text-slate-600 dark:text-slate-400" title={app.reason}>
                    {app.reason}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-400">{app.submittedOn}</td>
                  <td className="py-3.5 px-4 text-center">
                    <Badge variant={app.status === 'APPROVED' ? 'success' : app.status === 'PENDING' ? 'warning' : 'neutral'}>
                      {app.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    {app.status === 'PENDING' ? (
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => handleApprove(app.id, app.employeeName)}
                          className="p-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-xs font-semibold flex items-center gap-1"
                          title="Approve Leave"
                        >
                          <Check className="w-3.5 h-3.5" /> Approve
                        </button>
                        <button
                          onClick={() => handleCancel(app.id, app.employeeName, app.leaveTypeCode, app.days)}
                          className="p-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-lg text-xs font-semibold flex items-center gap-1"
                          title="Reject / Withdraw"
                        >
                          <X className="w-3.5 h-3.5" /> Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-[11px] text-slate-400 italic">Actioned</span>
                    )}
                  </td>
                </tr>
              ))}

              {filteredApps.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-8 text-slate-400 text-xs">
                    No leave applications matching this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* APPLY LEAVE MODAL */}
      <Modal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        title="Submit Leave Application (Zoho People Standard)"
        description="Select category, dates, session type, and preview balance deduction."
        maxWidth="lg"
      >
        <form onSubmit={handleApply} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Leave Category <span className="text-rose-500">*</span>
            </label>
            <select
              value={newApplication.leaveTypeCode}
              onChange={(e) => setNewApplication({ ...newApplication, leaveTypeCode: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-medium"
            >
              {leaveBalances.map((b) => (
                <option key={b.code} value={b.code}>
                  {b.type} — Available Balance: {b.balance} Day(s) {b.sandwichRule ? '(Sandwich Rule Active)' : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                From Date <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                required
                value={newApplication.from}
                onChange={(e) => setNewApplication({ ...newApplication, from: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                To Date <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                required
                value={newApplication.to}
                onChange={(e) => setNewApplication({ ...newApplication, to: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-200 dark:border-slate-750 flex items-center justify-between">
            <div>
              <span className="font-bold text-slate-900 dark:text-slate-100 block">
                Calculated Leave Consumption: <span className="text-primary-600 font-mono text-sm">{calculated.days} Day(s)</span>
              </span>
              {calculated.isSandwich && (
                <p className="text-[11px] text-amber-600 mt-0.5">
                  ⚠️ Notice: Includes {calculated.weekendDays} weekend days per statutory Sandwich deduction policy.
                </p>
              )}
            </div>
            <span className="text-xs text-slate-500 font-mono">
              Net Balance Post-Approval:{' '}
              <strong className="text-slate-800 dark:text-slate-200">
                {Math.max(0, (leaveBalances.find((b) => b.code === newApplication.leaveTypeCode)?.balance || 0) - calculated.days)} Days
              </strong>
            </span>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Reason for Absence <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={3}
              required
              value={newApplication.reason}
              onChange={(e) => setNewApplication({ ...newApplication, reason: e.target.value })}
              placeholder="State clear business context for reporting manager..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Contact Number During Leave</label>
            <input
              type="tel"
              value={newApplication.contactDuringLeave}
              onChange={(e) => setNewApplication({ ...newApplication, contactDuringLeave: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <Button type="button" variant="outline" onClick={() => setIsApplyModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Submit Leave Request
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
export default LeaveApplicationPage;
