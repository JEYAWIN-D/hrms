import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { CalendarClock, Plus, Mail, CheckCircle2, FileText, ToggleLeft, ToggleRight } from 'lucide-react';

interface ScheduledReport {
  id: string;
  name: string;
  reportType: string;
  frequency: 'DAILY' | 'WEEKLY' | 'MONTHLY';
  recipients: string;
  format: 'PDF' | 'EXCEL' | 'CSV';
  nextRun: string;
  isActive: boolean;
}

export const ScheduledReportsPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [schedules, setSchedules] = useState<ScheduledReport[]>([
    {
      id: 'SCH-01',
      name: 'Daily Attendance Muster Roll & Absences',
      reportType: 'Attendance Daily Summary',
      frequency: 'DAILY',
      recipients: 'hr-operations@dasatech.com, plant-leads@dasatech.com',
      format: 'EXCEL',
      nextRun: '28-Nov-2026 06:00 AM',
      isActive: true,
    },
    {
      id: 'SCH-02',
      name: 'Weekly Pending Manager Approvals Digest',
      reportType: 'Approval SLA Audit',
      frequency: 'WEEKLY',
      recipients: 'department-heads@dasatech.com',
      format: 'PDF',
      nextRun: '01-Dec-2026 08:00 AM',
      isActive: true,
    },
    {
      id: 'SCH-03',
      name: 'Monthly Payroll Gross vs Net Reconciliation',
      reportType: 'Payroll Register & Tax Variance',
      frequency: 'MONTHLY',
      recipients: 'cfo@dasatech.com, finance-audit@dasatech.com',
      format: 'EXCEL',
      nextRun: '30-Nov-2026 11:59 PM',
      isActive: true,
    },
  ]);

  const [newSchedule, setNewSchedule] = useState({
    name: '',
    reportType: 'Attendance Daily Summary',
    frequency: 'WEEKLY' as 'DAILY' | 'WEEKLY' | 'MONTHLY',
    recipients: '',
    format: 'EXCEL' as 'PDF' | 'EXCEL' | 'CSV',
  });

  const toggleActive = (id: string) => {
    setSchedules((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isActive: !s.isActive } : s))
    );
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setSchedules((prev) => [
      ...prev,
      {
        id: `SCH-0${prev.length + 1}`,
        name: newSchedule.name,
        reportType: newSchedule.reportType,
        frequency: newSchedule.frequency,
        recipients: newSchedule.recipients,
        format: newSchedule.format,
        nextRun: '28-Nov-2026 09:00 AM',
        isActive: true,
      },
    ]);
    setIsModalOpen(false);
  };

  return (
    <div>
      <PageHeader
        title="Scheduled Automated Report Dispatches"
        description="Configure automated recurrent report generation dispatched via email or S3 storage with role-scoped recipient re-validation."
        breadcrumbs={[{ label: 'Executive Insights', href: '/reports' }, { label: 'Scheduled Reports' }]}
        actions={
          <Button size="sm" onClick={() => setIsModalOpen(true)}>
            <Plus className="w-4 h-4 mr-1.5" />
            Create Report Schedule
          </Button>
        }
      />

      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">Schedule ID & Name</th>
                <th className="py-3 px-4">Report Template</th>
                <th className="py-3 px-4">Recurrence</th>
                <th className="py-3 px-4">Format</th>
                <th className="py-3 px-4">Delivery Recipients</th>
                <th className="py-3 px-4">Next Trigger</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Toggle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {schedules.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-850/50">
                  <td className="py-3.5 px-4">
                    <p className="font-bold text-slate-900 dark:text-slate-100">{item.name}</p>
                    <p className="font-mono text-[11px] text-primary-600">{item.id}</p>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-slate-700 dark:text-slate-300">{item.reportType}</td>
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-800 dark:text-slate-200">{item.frequency}</td>
                  <td className="py-3.5 px-4 font-mono font-bold">{item.format}</td>
                  <td className="py-3.5 px-4 max-w-xs truncate text-slate-500">{item.recipients}</td>
                  <td className="py-3.5 px-4 font-mono text-slate-500">{item.nextRun}</td>
                  <td className="py-3.5 px-4">
                    <Badge variant={item.isActive ? 'success' : 'neutral'}>
                      {item.isActive ? 'ACTIVE' : 'PAUSED'}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => toggleActive(item.id)}
                      className="p-1 rounded hover:bg-slate-100 text-primary-600 font-semibold"
                    >
                      {item.isActive ? 'Pause' : 'Resume'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Configure Automated Schedule">
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Schedule Name"
            value={newSchedule.name}
            onChange={(e) => setNewSchedule({ ...newSchedule, name: e.target.value })}
            placeholder="e.g. Monthly Tax & EPF Compliance File"
            required
          />

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase">
              Report Template
            </label>
            <select
              value={newSchedule.reportType}
              onChange={(e) => setNewSchedule({ ...newSchedule, reportType: e.target.value })}
              className="w-full px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-xs"
            >
              <option value="Attendance Daily Summary">Attendance Daily Summary</option>
              <option value="Monthly Payroll Register">Monthly Payroll Register</option>
              <option value="Leave Liability Report">Leave Liability Report</option>
              <option value="Statutory EPF & ESI Return">Statutory EPF & ESI Return</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase">
                Frequency
              </label>
              <select
                value={newSchedule.frequency}
                onChange={(e) => setNewSchedule({ ...newSchedule, frequency: e.target.value as any })}
                className="w-full px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-xs"
              >
                <option value="DAILY">Daily</option>
                <option value="WEEKLY">Weekly</option>
                <option value="MONTHLY">Monthly</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase">
                File Format
              </label>
              <select
                value={newSchedule.format}
                onChange={(e) => setNewSchedule({ ...newSchedule, format: e.target.value as any })}
                className="w-full px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-xs"
              >
                <option value="EXCEL">Excel (.xlsx)</option>
                <option value="PDF">PDF</option>
                <option value="CSV">CSV</option>
              </select>
            </div>
          </div>

          <Input
            label="Recipient Emails (comma-separated)"
            value={newSchedule.recipients}
            onChange={(e) => setNewSchedule({ ...newSchedule, recipients: e.target.value })}
            placeholder="finance@dasatech.com, auditor@dasatech.com"
            required
          />

          <div className="flex justify-end gap-3 pt-3">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Save Schedule
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
