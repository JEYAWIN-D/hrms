import React from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { StatCard } from '../../components/ui/StatCard';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { useTenantStore } from '../../stores/tenant.store';
import {
  Users,
  Clock,
  CheckCircle2,
  Banknote,
  UserPlus,
  Calendar,
  AlertCircle,
  FileCheck,
  TrendingUp,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

export const DashboardPage: React.FC = () => {
  const { activeIndustry } = useTenantStore();

  const attendanceTrendData = [
    { day: 'Mon', present: 94, absent: 4, leave: 2 },
    { day: 'Tue', present: 96, absent: 2, leave: 2 },
    { day: 'Wed', present: 95, absent: 3, leave: 2 },
    { day: 'Thu', present: 97, absent: 2, leave: 1 },
    { day: 'Fri', present: 92, absent: 5, leave: 3 },
    { day: 'Sat', present: 88, absent: 8, leave: 4 },
  ];

  const departmentDistribution = [
    { name: 'Engineering', count: 145 },
    { name: 'Operations', count: 98 },
    { name: 'Sales & Mktg', count: 62 },
    { name: 'HR & Finance', count: 28 },
    { name: 'QA & Testing', count: 42 },
  ];

  return (
    <div>
      <PageHeader
        title="Universal Executive Dashboard"
        description="Comprehensive real-time telemetry across multi-company workforce, operational attendance, and compensation."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Calendar className="w-4 h-4 mr-1.5" />
              This Month
            </Button>
            <Button size="sm">
              <UserPlus className="w-4 h-4 mr-1.5" />
              Onboard Employee
            </Button>
          </>
        }
      />

      {/* Industry Extension Callout */}
      <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-primary-900 to-indigo-950 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-primary-500/30 text-primary-200 border border-primary-400/20">
              Active Industry Extension
            </span>
            <span className="text-xs font-semibold text-slate-200">{activeIndustry.replace(/_/g, ' ')}</span>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            Dynamic business rules engaged: automated shift allowances, billable timesheet enforcement, and statutory state slabs active.
          </p>
        </div>
        <Badge variant="success" className="bg-emerald-500/20 text-emerald-300 border-emerald-400/30">
          Core Engine Synchronized
        </Badge>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Active Headcount"
          value="375"
          icon={Users}
          change="+12"
          isPositive={true}
          trendLabel="vs last month"
        />
        <StatCard
          title="Today's Attendance"
          value="96.4%"
          icon={Clock}
          change="+1.2%"
          isPositive={true}
          trendLabel="on-time check-in"
        />
        <StatCard
          title="Pending Approvals"
          value="18"
          icon={CheckCircle2}
          change="8 leaves, 10 claims"
          isPositive={false}
        />
        <StatCard
          title="Processed Payroll"
          value="₹ 2.45 Cr"
          icon={Banknote}
          change="Cycle Locked"
          isPositive={true}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Workforce Attendance Analytics</h3>
              <p className="text-xs text-slate-500">Weekly trend of check-ins, leaves, and absences</p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="flex items-center gap-1 text-primary-600 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-primary-600"></span> Present
              </span>
              <span className="flex items-center gap-1 text-slate-400">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300"></span> Leave
              </span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendanceTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPresent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} domain={[80, 100]} />
                <Tooltip />
                <Area type="monotone" dataKey="present" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorPresent)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Department Distribution</h3>
            <p className="text-xs text-slate-500">Employee count across key operational units</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentDistribution} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={80} />
                <Tooltip />
                <Bar dataKey="count" fill="#6366f1" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Actionable Approvals & Notifications Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-primary-600" />
              Pending Multi-Level Approvals
            </h3>
            <span className="text-xs text-primary-600 font-medium cursor-pointer hover:underline">View All (18)</span>
          </div>

          <div className="space-y-3">
            {[
              { id: '1', emp: 'Ananya Sharma', type: 'Privilege Leave', duration: '3 Days (01-03 Dec)', level: 'L1 Manager' },
              { id: '2', emp: 'Vikramaditya Rathore', type: 'Attendance Correction', duration: 'Check-in Missing (24 Nov)', level: 'HR Ops' },
              { id: '3', emp: 'Priya Sundaram', type: 'Expense Claim', duration: '₹ 14,850 (Client Travel)', level: 'Finance' },
            ].map((item) => (
              <div key={item.id} className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg flex items-center justify-between border border-slate-100 dark:border-slate-800">
                <div>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{item.emp}</p>
                  <p className="text-[11px] text-slate-500">{item.type} • {item.duration}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="warning">{item.level}</Badge>
                  <Button size="sm" variant="outline" className="text-xs py-1 px-2.5">Review</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              Compliance & Statutory Vigilance
            </h3>
            <Badge variant="info">India Jurisdiction</Badge>
          </div>

          <div className="space-y-3">
            <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg flex items-center justify-between border border-slate-100 dark:border-slate-800">
              <div>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">EPF ECR Return Filing</p>
                <p className="text-[11px] text-slate-500">Due on 15th of next calendar month</p>
              </div>
              <Badge variant="success">Reconciled</Badge>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg flex items-center justify-between border border-slate-100 dark:border-slate-800">
              <div>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">ESIC Monthly Contribution</p>
                <p className="text-[11px] text-slate-500">Gross ceiling check verified across all units</p>
              </div>
              <Badge variant="success">Ready</Badge>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg flex items-center justify-between border border-slate-100 dark:border-slate-800">
              <div>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">Professional Tax (PT) Slabs</p>
                <p className="text-[11px] text-slate-500">Karnataka & Maharashtra state returns</p>
              </div>
              <Badge variant="neutral">Auto-Calculated</Badge>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
