import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { ApprovalTimeline, TimelineStep } from '../../components/shared/ApprovalTimeline';
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileCheck,
  Send,
  UserCheck,
  Filter,
  Search,
  Eye,
  ArrowRight,
} from 'lucide-react';

interface ApprovalItem {
  id: string;
  requestType: 'LEAVE' | 'ATTENDANCE_REGULARIZATION' | 'EXPENSE' | 'OVERTIME' | 'RESIGNATION';
  employeeName: string;
  employeeId: string;
  department: string;
  summary: string;
  submittedOn: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'SENT_BACK';
  currentLevel: number;
  totalLevels: number;
  amountOrDays?: string;
  timeline: TimelineStep[];
}

export const ApprovalCenterPage: React.FC = () => {
  const [filterType, setFilterType] = useState('ALL');
  const [filterStatus, setFilterStatus] = useState('PENDING');
  const [selectedItem, setSelectedItem] = useState<ApprovalItem | null>(null);
  const [actionComments, setActionComments] = useState('');
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const [approvalList, setApprovalList] = useState<ApprovalItem[]>([
    {
      id: 'REQ-2026-001',
      requestType: 'LEAVE',
      employeeName: 'Ananya Sharma',
      employeeId: 'EMP-2026-001',
      department: 'Software Engineering & AI',
      summary: 'Privilege Leave application for 3 days (01-Dec-2026 to 03-Dec-2026)',
      submittedOn: '25-Nov-2026 10:14 AM',
      status: 'PENDING',
      currentLevel: 1,
      totalLevels: 2,
      amountOrDays: '3 Days',
      timeline: [
        {
          id: 'step-1',
          level: 1,
          title: 'Direct Reporting Manager Review',
          approverName: 'Karthik Subramanian',
          approverRole: 'VP, Engineering',
          status: 'PENDING',
        },
        {
          id: 'step-2',
          level: 2,
          title: 'HR Operations Final Approval',
          approverName: 'Meera Iyer',
          approverRole: 'CHRO',
          status: 'PENDING',
        },
      ],
    },
    {
      id: 'REQ-2026-002',
      requestType: 'EXPENSE',
      employeeName: 'Priya Sundaram',
      employeeId: 'EMP-2026-003',
      department: 'Global Enterprise Sales',
      summary: 'Client Q4 Strategic Roadmap Onsite Workshop & Lodging Expenses',
      submittedOn: '24-Nov-2026 04:30 PM',
      status: 'PENDING',
      currentLevel: 2,
      totalLevels: 3,
      amountOrDays: '₹ 24,850.00',
      timeline: [
        {
          id: 'step-1',
          level: 1,
          title: 'Direct Manager Approval',
          approverName: 'Rohan Mehra',
          approverRole: 'Director Sales',
          status: 'APPROVED',
          timestamp: '25-Nov-2026 09:20 AM',
          comments: 'Client meetings verified. Within budget limits.',
        },
        {
          id: 'step-2',
          level: 2,
          title: 'Finance & Accounts Verification',
          approverName: 'Gaurav Singhal',
          approverRole: 'Senior Finance Manager',
          status: 'PENDING',
        },
        {
          id: 'step-3',
          level: 3,
          title: 'CFO Final Disbursement Authorization',
          approverName: 'Alok Nath',
          approverRole: 'Chief Financial Officer',
          status: 'PENDING',
        },
      ],
    },
    {
      id: 'REQ-2026-003',
      requestType: 'ATTENDANCE_REGULARIZATION',
      employeeName: 'Vikramaditya Rathore',
      employeeId: 'EMP-2026-002',
      department: 'Manufacturing & Operations',
      summary: 'Missing Out-Punch Regularization for 22-Nov-2026 (Shift 08:30 - 17:30)',
      submittedOn: '23-Nov-2026 11:00 AM',
      status: 'APPROVED',
      currentLevel: 2,
      totalLevels: 2,
      amountOrDays: '1 Regularization',
      timeline: [
        {
          id: 'step-1',
          level: 1,
          title: 'Shift Supervisor Verification',
          approverName: 'Sunil Patil',
          approverRole: 'Operations Lead',
          status: 'APPROVED',
          timestamp: '23-Nov-2026 02:15 PM',
          comments: 'Confirmed on plant production line log.',
        },
        {
          id: 'step-2',
          level: 2,
          title: 'Plant HR Attendance Master Sync',
          approverName: 'Meera Iyer',
          approverRole: 'HR Ops',
          status: 'APPROVED',
          timestamp: '24-Nov-2026 10:00 AM',
          comments: 'Daily summary reconciled and synchronized.',
        },
      ],
    },
  ]);

  const handleOpenDetail = (item: ApprovalItem) => {
    setSelectedItem(item);
    setActionComments('');
    setIsDetailModalOpen(true);
  };

  const handleDecision = (decision: 'APPROVED' | 'REJECTED' | 'SENT_BACK') => {
    if (!selectedItem) return;

    setApprovalList((prev) =>
      prev.map((item) => {
        if (item.id === selectedItem.id) {
          const updatedTimeline = item.timeline.map((step) => {
            if (step.level === item.currentLevel) {
              return {
                ...step,
                status: decision,
                timestamp: new Date().toLocaleDateString('en-GB') + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                comments: actionComments || (decision === 'APPROVED' ? 'Approved through unified portal' : 'Rejected by authorized reviewer'),
              };
            }
            return step;
          });

          const isFullyApproved = decision === 'APPROVED' && item.currentLevel >= item.totalLevels;
          return {
            ...item,
            status: decision === 'APPROVED' ? (isFullyApproved ? 'APPROVED' : 'PENDING') : decision,
            currentLevel: decision === 'APPROVED' && !isFullyApproved ? item.currentLevel + 1 : item.currentLevel,
            timeline: updatedTimeline,
          };
        }
        return item;
      })
    );

    setIsDetailModalOpen(false);
  };

  const filteredItems = approvalList.filter((item) => {
    const matchesStatus = filterStatus === 'ALL' || item.status === filterStatus;
    const matchesType = filterType === 'ALL' || item.requestType === filterType;
    return matchesStatus && matchesType;
  });

  return (
    <div>
      <PageHeader
        title="Enterprise Approval Engine & Workflow Inbox"
        description="Unified corporate inbox for reviewing multi-level approval requests across leaves, expenses, attendance, and requisitions."
        breadcrumbs={[{ label: 'Administration' }, { label: 'Approval Engine' }]}
      />

      {/* Filter and Metrics Controls */}
      <Card className="p-4 mb-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 uppercase">Status:</span>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-lg text-xs font-medium px-3 py-1.5 text-slate-700 dark:text-slate-300 focus:outline-none"
              >
                <option value="ALL">All Statuses</option>
                <option value="PENDING">Pending Action</option>
                <option value="APPROVED">Fully Approved</option>
                <option value="REJECTED">Rejected</option>
                <option value="SENT_BACK">Sent Back</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 uppercase">Module:</span>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-lg text-xs font-medium px-3 py-1.5 text-slate-700 dark:text-slate-300 focus:outline-none"
              >
                <option value="ALL">All Modules</option>
                <option value="LEAVE">Leaves & Absences</option>
                <option value="EXPENSE">Expense Claims</option>
                <option value="ATTENDANCE_REGULARIZATION">Attendance Punches</option>
                <option value="OVERTIME">Overtime</option>
                <option value="RESIGNATION">Separation & Exit</option>
              </select>
            </div>
          </div>

          <Badge variant="neutral">
            Showing {filteredItems.length} of {approvalList.length} requests
          </Badge>
        </div>
      </Card>

      {/* Requests Table */}
      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">Request ID</th>
                <th className="py-3 px-4">Employee</th>
                <th className="py-3 px-4">Type & Details</th>
                <th className="py-3 px-4">Value / Metric</th>
                <th className="py-3 px-4">Submitted On</th>
                <th className="py-3 px-4">Workflow Level</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-850/50">
                  <td className="py-3.5 px-4 font-mono font-bold text-primary-600">{item.id}</td>
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-slate-900 dark:text-slate-100">{item.employeeName}</p>
                    <p className="text-[11px] text-slate-400 font-mono">{item.employeeId}</p>
                  </td>
                  <td className="py-3.5 px-4 max-w-sm">
                    <span className="font-bold text-slate-800 dark:text-slate-200 block">{item.requestType.replace('_', ' ')}</span>
                    <span className="text-[11px] text-slate-500 truncate block">{item.summary}</span>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-slate-100 font-mono">
                    {item.amountOrDays || '-'}
                  </td>
                  <td className="py-3.5 px-4 text-slate-500 font-mono">{item.submittedOn}</td>
                  <td className="py-3.5 px-4">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Level {item.currentLevel} of {item.totalLevels}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge
                      variant={
                        item.status === 'APPROVED'
                          ? 'success'
                          : item.status === 'REJECTED'
                          ? 'danger'
                          : item.status === 'SENT_BACK'
                          ? 'warning'
                          : 'neutral'
                      }
                    >
                      {item.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleOpenDetail(item)}
                      className="text-xs py-1 px-2.5"
                    >
                      <Eye className="w-3.5 h-3.5 mr-1" />
                      Review
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Detailed Review & Decision Modal */}
      {selectedItem && (
        <Modal
          isOpen={isDetailModalOpen}
          onClose={() => setIsDetailModalOpen(false)}
          title={`Review Request: ${selectedItem.id}`}
          description={`${selectedItem.employeeName} (${selectedItem.employeeId}) • ${selectedItem.department}`}
          maxWidth="2xl"
        >
          <div className="space-y-6">
            {/* Request Summary Box */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 text-xs">
              <div className="grid grid-cols-2 gap-3 mb-2">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase">Module Category</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{selectedItem.requestType}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase">Impact / Value</span>
                  <span className="font-bold font-mono text-primary-600 text-sm">{selectedItem.amountOrDays}</span>
                </div>
              </div>
              <p className="text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-200 dark:border-slate-800">
                {selectedItem.summary}
              </p>
            </div>

            {/* Visual Approval Timeline */}
            <div>
              <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">
                Multi-Level Approval Chain & Audit Trace
              </h4>
              <ApprovalTimeline steps={selectedItem.timeline} currentLevel={selectedItem.currentLevel} />
            </div>

            {/* Decision Controls (Enabled if current status is PENDING) */}
            {selectedItem.status === 'PENDING' && (
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Approver Comments & Instructions
                  </label>
                  <textarea
                    rows={2}
                    value={actionComments}
                    onChange={(e) => setActionComments(e.target.value)}
                    placeholder="Provide justification, audit notes, or reasons for rejection..."
                    className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => handleDecision('SENT_BACK')}
                    className="text-amber-600 border-amber-300 hover:bg-amber-50"
                  >
                    <AlertCircle className="w-3.5 h-3.5 mr-1" />
                    Send Back for Correction
                  </Button>

                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleDecision('REJECTED')}
                      className="text-rose-600 border-rose-300 hover:bg-rose-50"
                    >
                      <XCircle className="w-3.5 h-3.5 mr-1" />
                      Reject Request
                    </Button>
                    <Button
                      type="button"
                      onClick={() => handleDecision('APPROVED')}
                      className="bg-emerald-600 hover:bg-emerald-700"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                      Approve Level {selectedItem.currentLevel}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
};
