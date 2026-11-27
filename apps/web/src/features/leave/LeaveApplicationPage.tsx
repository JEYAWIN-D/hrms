import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { CalendarDays, Plus, Clock, CheckCircle2, History } from 'lucide-react';

export const LeaveApplicationPage: React.FC = () => {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  const [leaveBalances] = useState([
    { type: 'Privilege / Earned Leave (PL)', code: 'PL', total: 18, availed: 4, balance: 14 },
    { type: 'Casual Leave (CL)', code: 'CL', total: 12, availed: 2, balance: 10 },
    { type: 'Sick / Medical Leave (SL)', code: 'SL', total: 10, availed: 1, balance: 9 },
    { type: 'Compensatory Off (Comp-Off)', code: 'COMP', total: 3, availed: 1, balance: 2 },
  ]);

  const [leaveApplications, setLeaveApplications] = useState([
    {
      id: 'app-1',
      employeeName: 'Ananya Sharma',
      leaveType: 'Privilege Leave',
      from: '01-Dec-2026',
      to: '03-Dec-2026',
      days: 3,
      reason: 'Attending annual family convocation ceremony.',
      status: 'PENDING',
      submittedOn: '25-Nov-2026',
    },
    {
      id: 'app-2',
      employeeName: 'Vikramaditya Rathore',
      leaveType: 'Casual Leave',
      from: '18-Nov-2026',
      to: '18-Nov-2026',
      days: 1,
      reason: 'Urgent domestic personal errand.',
      status: 'APPROVED',
      submittedOn: '14-Nov-2026',
    },
  ]);

  const [newApplication, setNewApplication] = useState({
    leaveType: 'Privilege Leave',
    from: '',
    to: '',
    days: 1,
    reason: '',
  });

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setLeaveApplications((prev) => [
      {
        id: `app-${Date.now()}`,
        employeeName: 'Ananya Sharma',
        leaveType: newApplication.leaveType,
        from: newApplication.from,
        to: newApplication.to,
        days: Number(newApplication.days),
        reason: newApplication.reason,
        status: 'PENDING',
        submittedOn: new Date().toLocaleDateString('en-GB'),
      },
      ...prev,
    ]);
    setIsApplyModalOpen(false);
  };

  return (
    <div>
      <PageHeader
        title="Leave Management & Accrual Ledger"
        description="Apply for leaves, track prorated balance ledgers, manage sandwich policy deductions, and approve time-off requests."
        breadcrumbs={[{ label: 'Workforce Operations' }, { label: 'Leave Applications' }]}
        actions={
          <Button size="sm" onClick={() => setIsApplyModalOpen(true)}>
            <Plus className="w-4 h-4 mr-1.5" />
            Apply For Leave
          </Button>
        }
      />

      {/* Leave Balances Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {leaveBalances.map((item) => (
          <Card key={item.code} className="p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{item.code}</span>
            <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5 truncate">{item.type}</h4>
            <div className="flex items-baseline justify-between mt-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">{item.balance}</span>
              <span className="text-xs text-slate-400 font-medium">Quota: {item.total} (Availed: {item.availed})</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Leave Applications Table */}
      <Card className="p-0 overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Leave Applications & Approvals</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">Employee</th>
                <th className="py-3 px-4">Leave Type</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4">Total Days</th>
                <th className="py-3 px-4">Reason</th>
                <th className="py-3 px-4">Submitted</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {leaveApplications.map((app) => (
                <tr key={app.id} className="hover:bg-slate-50 dark:hover:bg-slate-850/50">
                  <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-slate-100">{app.employeeName}</td>
                  <td className="py-3.5 px-4 font-medium text-slate-700 dark:text-slate-300">{app.leaveType}</td>
                  <td className="py-3.5 px-4 font-mono text-slate-600 dark:text-slate-400">{app.from} to {app.to}</td>
                  <td className="py-3.5 px-4 font-bold text-slate-800 dark:text-slate-200">{app.days} Day(s)</td>
                  <td className="py-3.5 px-4 max-w-xs truncate text-slate-500">{app.reason}</td>
                  <td className="py-3.5 px-4 font-mono text-slate-500">{app.submittedOn}</td>
                  <td className="py-3.5 px-4">
                    <Badge variant={app.status === 'APPROVED' ? 'success' : 'warning'}>
                      {app.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Apply Leave Modal */}
      <Modal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} title="Submit Leave Application">
        <form onSubmit={handleApply} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide">
              Leave Category
            </label>
            <select
              value={newApplication.leaveType}
              onChange={(e) => setNewApplication({ ...newApplication, leaveType: e.target.value })}
              className="w-full px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm focus:outline-none"
            >
              <option value="Privilege Leave">Privilege Leave (Balance: 14)</option>
              <option value="Casual Leave">Casual Leave (Balance: 10)</option>
              <option value="Sick Leave">Sick Leave (Balance: 9)</option>
              <option value="Compensatory Off">Compensatory Off (Balance: 2)</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="From Date"
              type="date"
              value={newApplication.from}
              onChange={(e) => setNewApplication({ ...newApplication, from: e.target.value })}
              required
            />
            <Input
              label="To Date"
              type="date"
              value={newApplication.to}
              onChange={(e) => setNewApplication({ ...newApplication, to: e.target.value })}
              required
            />
          </div>

          <Input
            label="Total Days Count"
            type="number"
            value={newApplication.days}
            onChange={(e) => setNewApplication({ ...newApplication, days: Number(e.target.value) })}
            min={0.5}
            step={0.5}
            required
          />

          <Input
            label="Reason for Absence"
            value={newApplication.reason}
            onChange={(e) => setNewApplication({ ...newApplication, reason: e.target.value })}
            placeholder="Detailed reason..."
            required
          />

          <div className="flex justify-end gap-3 pt-3">
            <Button type="button" variant="outline" onClick={() => setIsApplyModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Submit Request
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
