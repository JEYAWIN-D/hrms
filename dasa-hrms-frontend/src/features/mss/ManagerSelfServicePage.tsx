import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { StatCard } from '../../components/ui/StatCard';
import { Users, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export const ManagerSelfServicePage: React.FC = () => {
  const [approvals, setApprovals] = useState([
    {
      id: 'app-1',
      employeeName: 'Ananya Sharma',
      type: 'Leave Application',
      details: 'Privilege Leave (3 Days: 01-03 Dec)',
      reason: 'Family convocation ceremony.',
      status: 'PENDING',
    },
    {
      id: 'app-2',
      employeeName: 'Rahul Nambiar',
      type: 'Attendance Regularization',
      details: 'Missing Out Punch (24 Nov 2026)',
      reason: 'Biometric reader network outage at Gate 2.',
      status: 'PENDING',
    },
    {
      id: 'app-3',
      employeeName: 'Deepak Choudhary',
      type: 'Overtime Request',
      details: '4 Hours Weekend Deployment Support',
      reason: 'Q4 Payroll software migration.',
      status: 'PENDING',
    },
  ]);

  const handleAction = (id: string, action: 'APPROVED' | 'REJECTED') => {
    setApprovals((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: action } : item))
    );
  };

  return (
    <div>
      <PageHeader
        title="Manager Self-Service (MSS) & Team Governance"
        description="Review direct and indirect reporting team attendance, roster assignments, and approve leave or overtime requests."
        breadcrumbs={[{ label: 'Self Service' }, { label: 'Manager Workspace' }]}
      />

      {/* Team Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatCard title="Direct Reportees" value="8" icon={Users} change="All Active" isPositive={true} />
        <StatCard title="Team Present Today" value="7 / 8" icon={Clock} change="1 on planned leave" isPositive={true} />
        <StatCard title="Pending Team Approvals" value={approvals.filter(a => a.status === 'PENDING').length} icon={AlertCircle} change="Action Required" isPositive={false} />
      </div>

      {/* Approvals Inbox */}
      <Card className="p-0 overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Team Approval Requests Inbox</h3>
          <Badge variant="neutral">Maker-Checker Multi-Level Workflow Active</Badge>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
          {approvals.map((req) => (
            <div key={req.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-850/50">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 dark:text-slate-100">{req.employeeName}</span>
                  <Badge variant="neutral">{req.type}</Badge>
                </div>
                <p className="text-slate-600 dark:text-slate-300 font-medium mt-1">{req.details}</p>
                <p className="text-slate-400 text-[11px] mt-0.5">Reason: {req.reason}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {req.status === 'PENDING' ? (
                  <>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleAction(req.id, 'REJECTED')}
                      className="text-rose-600 border-rose-200 hover:bg-rose-50"
                    >
                      <XCircle className="w-3.5 h-3.5 mr-1" />
                      Reject
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleAction(req.id, 'APPROVED')}
                      className="bg-emerald-600 hover:bg-emerald-700"
                    >
                      <CheckCircle className="w-3.5 h-3.5 mr-1" />
                      Approve
                    </Button>
                  </>
                ) : (
                  <Badge variant={req.status === 'APPROVED' ? 'success' : 'danger'}>
                    {req.status}
                  </Badge>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
