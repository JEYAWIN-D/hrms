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
              You have 1 pending leave approval and your October 2026 payslip is ready for download.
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
              <p className="text-[11px] text-slate-400">09:05 AM In today</p>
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
              <p className="text-[11px] text-slate-400">14 Days PL Available</p>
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
              <p className="text-[11px] text-slate-400">Disbursed on 31 Oct</p>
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
          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg flex items-center justify-between">
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">Apple MacBook Pro 16" M3 Max</p>
                <p className="text-[11px] text-slate-400 font-mono">Tag: AST-2024-089 • S/N: C02G99887766</p>
              </div>
              <Badge variant="success">Allocated</Badge>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg flex items-center justify-between">
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">Dell UltraSharp 27" 4K Monitor</p>
                <p className="text-[11px] text-slate-400 font-mono">Tag: AST-2024-112 • S/N: CN-00898</p>
              </div>
              <Badge variant="success">Allocated</Badge>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
            Recent Expense & Travel Claims
          </h3>
          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg flex items-center justify-between">
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">Customer On-Site Workshop Travel</p>
                <p className="text-[11px] text-slate-400">Claim #CLM-2026-042 • ₹ 12,450</p>
              </div>
              <Badge variant="success">Reimbursed</Badge>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg flex items-center justify-between">
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">Broadband & Remote Work Allowance</p>
                <p className="text-[11px] text-slate-400">Claim #CLM-2026-055 • ₹ 2,000</p>
              </div>
              <Badge variant="warning">Under Review</Badge>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
