import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { StatCard } from '../../components/ui/StatCard';
import { EmptyState } from '../../components/ui/EmptyState';
import { useEntityStorage } from '../../lib/storage';
import { Users, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export const ManagerSelfServicePage: React.FC = () => {
  const {
    items: approvals,
    update: updateApproval,
  } = useEntityStorage<any>('approvals');

  const { items: employees } = useEntityStorage<any>('employees');
  const { items: attendance } = useEntityStorage<any>('attendance');

  const handleAction = async (id: string, action: 'APPROVED' | 'REJECTED') => {
    await updateApproval(id, { status: action });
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
        <StatCard
          title="Direct Reportees"
          value={String(employees.length)}
          icon={Users}
          change={employees.length > 0 ? `${employees.length} Active in Team` : 'No Active Reportees'}
          isPositive={employees.length > 0}
        />
        <StatCard
          title="Team Present Today"
          value={`${attendance.length} / ${employees.length}`}
          icon={Clock}
          change={attendance.length > 0 ? `${attendance.length} Checked In` : 'No Scheduled Shifts'}
          isPositive={attendance.length > 0}
        />
        <StatCard
          title="Pending Team Approvals"
          value={approvals.filter((a) => a.status === 'PENDING').length}
          icon={AlertCircle}
          change={approvals.filter((a) => a.status === 'PENDING').length > 0 ? 'Action Required' : 'Inbox Clear'}
          isPositive={approvals.filter((a) => a.status === 'PENDING').length === 0}
        />
      </div>

      {/* Approvals Inbox */}
      <Card className="p-0 overflow-hidden border border-slate-200 dark:border-slate-800">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Team Approval Requests Inbox</h3>
          <Badge variant="neutral">Maker-Checker Multi-Level Workflow Active</Badge>
        </div>

        {approvals.length === 0 ? (
          <div className="p-8">
            <EmptyState
              icon={CheckCircle}
              title="No Pending Team Approvals"
              description="Your direct reportees' requests are all up to date. New leave, overtime, or attendance regularizations will appear here for review."
            />
          </div>
        ) : (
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
        )}
      </Card>
    </div>
  );
};
