import React from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import {
  User,
  Clock,
  Calendar,
  Banknote,
  FileText,
  AlertCircle,
  HelpCircle,
  Download,
  Send,
} from 'lucide-react';
import { useAuthStore } from '../../stores/auth.store';

export const EmployeeSelfServicePage: React.FC = () => {
  const { user } = useAuthStore();

  return (
    <div>
      <PageHeader
        title="Employee Self-Service (ESS)"
        description="Unified portal for viewing your personal profile, attendance records, leaves, payslips, assets, and submitting requests."
        breadcrumbs={[{ label: 'Self Service' }, { label: 'My Workspace' }]}
      />

      {/* Greeting Banner */}
      <Card className="mb-6 p-6 bg-gradient-to-r from-primary-900 to-slate-900 text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">Welcome back, {user?.firstName || 'Colleague'}!</h2>
            <p className="text-xs text-slate-300 mt-1">
              Your workspace is up to date with zero pending requests.
            </p>
          </div>
          <div className="flex gap-2">
            <Button size="sm" className="bg-white text-slate-900 hover:bg-slate-100">
              Download Latest Payslip
            </Button>
          </div>
        </div>
      </Card>

      {/* Quick Action Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="p-4 hover:border-primary-400 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary-50 dark:bg-primary-950 text-primary-600 rounded-xl">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Attendance Punch</p>
              <p className="text-[11px] text-slate-400">Not punched in</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 hover:border-primary-400 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 rounded-xl">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Leave Balance</p>
              <p className="text-[11px] text-slate-400">0 Days Available</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 hover:border-primary-400 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 rounded-xl">
              <Banknote className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Latest Salary</p>
              <p className="text-[11px] text-slate-400">No payslips published</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 hover:border-primary-400 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-50 dark:bg-amber-950 text-amber-600 rounded-xl">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Help & Grievance</p>
              <p className="text-[11px] text-slate-400">Confidential Desk</p>
            </div>
          </div>
        </Card>
      </div>

      {/* ESS Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
            Assigned Company Assets
          </h3>
          <div className="p-6 text-center text-slate-400 text-xs">
            <p>No company hardware assets currently assigned to your custody.</p>
          </div>
        </Card>

        <Card>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
            Recent Expense & Travel Claims
          </h3>
          <div className="p-6 text-center text-slate-400 text-xs">
            <p>No expense or travel claims submitted yet.</p>
          </div>
        </Card>
      </div>
    </div>
  );
};
