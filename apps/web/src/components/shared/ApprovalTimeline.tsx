import React from 'react';
import { CheckCircle2, Clock, XCircle, AlertCircle, User, ArrowRight } from 'lucide-react';
import { Badge } from '../ui/Badge';

export interface TimelineStep {
  id: string;
  level: number;
  title: string;
  approverName: string;
  approverRole: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'SENT_BACK' | 'SKIPPED';
  timestamp?: string;
  comments?: string;
}

interface ApprovalTimelineProps {
  steps: TimelineStep[];
  currentLevel: number;
  className?: string;
}

export const ApprovalTimeline: React.FC<ApprovalTimelineProps> = ({
  steps,
  currentLevel,
  className = '',
}) => {
  const getStatusIcon = (status: TimelineStep['status'], isCurrent: boolean) => {
    switch (status) {
      case 'APPROVED':
        return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
      case 'REJECTED':
        return <XCircle className="w-5 h-5 text-rose-500" />;
      case 'SENT_BACK':
        return <AlertCircle className="w-5 h-5 text-amber-500" />;
      default:
        return isCurrent ? (
          <Clock className="w-5 h-5 text-primary-600 animate-pulse" />
        ) : (
          <div className="w-3.5 h-3.5 rounded-full bg-slate-300 dark:bg-slate-700" />
        );
    }
  };

  const getStatusBadge = (status: TimelineStep['status']) => {
    switch (status) {
      case 'APPROVED':
        return <Badge variant="success">Approved</Badge>;
      case 'REJECTED':
        return <Badge variant="danger">Rejected</Badge>;
      case 'SENT_BACK':
        return <Badge variant="warning">Sent Back for Correction</Badge>;
      default:
        return <Badge variant="neutral">Pending Review</Badge>;
    }
  };

  return (
    <div className={`relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800 ${className}`}>
      {steps.map((step, idx) => {
        const isCurrent = step.level === currentLevel && step.status === 'PENDING';

        return (
          <div key={step.id || idx} className="relative group">
            {/* Step Node Marker */}
            <div className="absolute -left-6 top-0.5 flex items-center justify-center w-6 h-6 rounded-full bg-white dark:bg-slate-900">
              {getStatusIcon(step.status, isCurrent)}
            </div>

            <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800 transition-all hover:border-slate-300 dark:hover:border-slate-750">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      Level {step.level}: {step.title}
                    </span>
                    {getStatusBadge(step.status)}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                    <User className="w-3 h-3" />
                    <span>{step.approverName}</span>
                    <span className="text-slate-300 dark:text-slate-700">•</span>
                    <span>{step.approverRole}</span>
                  </p>
                </div>
                {step.timestamp && (
                  <span className="text-[11px] font-mono text-slate-400">
                    {step.timestamp}
                  </span>
                )}
              </div>

              {step.comments && (
                <div className="mt-2.5 p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300">
                  <span className="font-semibold text-slate-500 block text-[10px] uppercase tracking-wider mb-0.5">
                    Approver Remarks
                  </span>
                  "{step.comments}"
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
