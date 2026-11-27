import React from 'react';
import { X, History, User, Clock, ArrowRight, ShieldCheck } from 'lucide-react';
import { Badge } from '../ui/Badge';

interface ActivityRecord {
  id: string;
  action: string;
  actorName: string;
  actorRole: string;
  timestamp: string;
  ipAddress: string;
  previousValue?: string;
  newValue?: string;
  reason?: string;
}

interface ActivityHistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entityName: string;
  entityId: string;
}

export const ActivityHistoryDrawer: React.FC<ActivityHistoryDrawerProps> = ({
  isOpen,
  onClose,
  entityName,
  entityId,
}) => {
  if (!isOpen) return null;

  const auditEvents: ActivityRecord[] = [
    {
      id: 'aud-1',
      action: 'SALARY_REVISION_APPROVED',
      actorName: 'Karthik Subramanian',
      actorRole: 'VP, Engineering',
      timestamp: '01-Apr-2025 09:30 AM',
      ipAddress: '192.168.1.104',
      previousValue: 'CTC: ₹ 32,00,000 / annum',
      newValue: 'CTC: ₹ 38,50,000 / annum',
      reason: 'Annual appraisal cycle promotion to Grade L6 (Principal Architect).',
    },
    {
      id: 'aud-2',
      action: 'DEPARTMENT_TRANSFER',
      actorName: 'Meera Iyer',
      actorRole: 'Chief Human Resources Officer',
      timestamp: '15-Oct-2023 02:15 PM',
      ipAddress: '192.168.1.45',
      previousValue: 'Dept: Platform Core',
      newValue: 'Dept: Software Engineering & AI',
      reason: 'Reorganization of AI & Cloud Architecture teams.',
    },
    {
      id: 'aud-3',
      action: 'EMPLOYEE_PROBATION_CONFIRMED',
      actorName: 'Karthik Subramanian',
      actorRole: 'VP, Engineering',
      timestamp: '15-Oct-2023 11:00 AM',
      ipAddress: '192.168.1.104',
      previousValue: 'Status: PROBATION',
      newValue: 'Status: CONFIRMED',
      reason: 'Probation review completed with exceptional performance rating.',
    },
    {
      id: 'aud-4',
      action: 'EMPLOYEE_RECORD_CREATED',
      actorName: 'Enterprise Administrator',
      actorRole: 'SUPER_ADMIN',
      timestamp: '15-Apr-2023 09:00 AM',
      ipAddress: '10.0.0.1',
      newValue: 'EMP-2026-001 (Ananya Sharma)',
      reason: 'Initial joining onboarding and asset allocation.',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col p-6 overflow-y-auto animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-primary-600" />
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Immutable Activity History</h3>
              <p className="text-[11px] text-slate-400 font-mono">Entity: {entityName} ({entityId})</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Timeline List */}
        <div className="flex-1 my-6 space-y-6 relative pl-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
          {auditEvents.map((event) => (
            <div key={event.id} className="relative">
              <div className="absolute -left-6 top-1 w-3 h-3 rounded-full bg-primary-600 ring-4 ring-primary-100 dark:ring-primary-950"></div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 text-xs">
                <div className="flex items-center justify-between mb-1.5">
                  <Badge variant="neutral" className="font-mono text-[10px]">
                    {event.action}
                  </Badge>
                  <span className="font-mono text-[10px] text-slate-400">{event.timestamp}</span>
                </div>

                <p className="text-[11px] text-slate-500 mb-2">
                  Actioned by <span className="font-semibold text-slate-800 dark:text-slate-200">{event.actorName}</span> ({event.actorRole})
                </p>

                {event.previousValue && event.newValue && (
                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 mb-2 font-mono text-[11px]">
                    <div className="text-rose-600 line-through">{event.previousValue}</div>
                    <div className="text-emerald-600 font-bold mt-0.5">{event.newValue}</div>
                  </div>
                )}

                {event.reason && (
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 italic">
                    Reason: "{event.reason}"
                  </p>
                )}

                <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-400 font-mono flex items-center justify-between">
                  <span>IP: {event.ipAddress}</span>
                  <span className="flex items-center gap-1 text-emerald-600">
                    <ShieldCheck className="w-3 h-3" /> Audit Signed
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
