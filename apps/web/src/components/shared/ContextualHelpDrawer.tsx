import React from 'react';
import { X, BookOpen, ExternalLink, Lightbulb } from 'lucide-react';
import { Button } from '../ui/Button';

interface ContextualHelpDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  pageContext: string;
}

export const ContextualHelpDrawer: React.FC<ContextualHelpDrawerProps> = ({
  isOpen,
  onClose,
  pageContext,
}) => {
  if (!isOpen) return null;

  const contextGuides: Record<string, { title: string; tips: string[]; links: string[] }> = {
    attendance: {
      title: 'Daily Attendance & Biometrics Guide',
      tips: [
        'Raw biometric punch events are immutable append-only records stored with timestamps.',
        'Attendance regularizations do not overwrite raw punch telemetry; they create an audited summary adjustment.',
        'Locking payroll cutoff on the 25th freezes attendance calculations for the calendar month.',
      ],
      links: [
        'How to map biometric devices to physical branches',
        'Configuring late coming grace periods and overtime rules',
      ],
    },
    payroll: {
      title: 'Exact Decimal Payroll Processing Guide',
      tips: [
        'All calculations use PostgreSQL NUMERIC(15,2) exact arithmetic with zero binary floating-point drift.',
        'Loss of Pay (LOP) days are automatically prorated against the employee monthly CTC structure.',
        'Statutory EPF is calculated at 12% of Basic Pay, capped at statutory wage ceilings where configured.',
      ],
      links: [
        'Simulating payroll runs before final locking',
        'Generating bank disbursement NEFT/RTGS payment files',
      ],
    },
    leave: {
      title: 'Leave Policies & Accrual Ledger Guide',
      tips: [
        'Prorated monthly accruals run automatically on the 1st of each calendar month.',
        'Sandwich rule policy checks if weekend leaves fall between consecutive applied leaves.',
        'Unapproved leave applications do not deduct current available balance until manager authorization.',
      ],
      links: [
        'Setting up annual carry-forward and encashment ceilings',
        'Configuring multi-level leave approval hierarchies',
      ],
    },
    default: {
      title: 'Module Operational Overview',
      tips: [
        'All actions are scoped to your authenticated tenant and role permissions.',
        'Use the export menus to download filtered data tables in Excel (.xlsx) and PDF formats.',
      ],
      links: ['Visit the complete Help Centre knowledge base'],
    },
  };

  const guide = contextGuides[pageContext] || contextGuides.default;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl p-6 overflow-y-auto animate-in slide-in-from-right duration-200">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary-600" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{guide.title}</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="my-6 space-y-4">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs">
            <h4 className="font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1.5 mb-2">
              <Lightbulb className="w-4 h-4 text-amber-600" />
              Key Operational Guidelines
            </h4>
            <ul className="space-y-2 list-disc list-inside text-amber-800 dark:text-amber-200">
              {guide.tips.map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
              Related Knowledge Base Articles
            </h4>
            <div className="space-y-2 text-xs">
              {guide.links.map((link, idx) => (
                <a
                  key={idx}
                  href="/help"
                  className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-850 hover:bg-slate-100 text-primary-600 font-medium"
                >
                  <span>{link}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
          <Button onClick={onClose} variant="outline" className="w-full text-xs">
            Close Contextual Help
          </Button>
        </div>
      </div>
    </div>
  );
};
