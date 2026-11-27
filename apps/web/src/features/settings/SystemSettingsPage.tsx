import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import {
  Building2,
  Users,
  Clock,
  Calendar,
  Banknote,
  ShieldCheck,
  Bell,
  Globe,
  Save,
  CheckCircle2,
  Lock,
  Layers,
} from 'lucide-react';

export const SystemSettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('org');
  const [isSaved, setIsSaved] = useState(false);

  // Settings state
  const [empIdPrefix, setEmpIdPrefix] = useState('EMP');
  const [empIdFormat, setEmpIdFormat] = useState('{PREFIX}-{YYYY}-{0000}');
  const [attendanceGraceMin, setAttendanceGraceMin] = useState(15);
  const [overtimeMinMinutes, setOvertimeMinMinutes] = useState(60);
  const [sandwichRuleEnabled, setSandwichRuleEnabled] = useState(false);
  const [mfaEnforced, setMfaEnforced] = useState(true);
  const [sessionTimeoutMin, setSessionTimeoutMin] = useState(30);

  const handleSaveAll = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const tabs = [
    { id: 'org', label: 'Organization & Branches', icon: Building2 },
    { id: 'employee', label: 'Employee & ID Formats', icon: Users },
    { id: 'attendance', label: 'Attendance & Devices', icon: Clock },
    { id: 'leave', label: 'Leave & Sandwich Rules', icon: Calendar },
    { id: 'payroll', label: 'Payroll & Statutory', icon: Banknote },
    { id: 'security', label: 'Cybersecurity & RBAC', icon: ShieldCheck },
    { id: 'notifications', label: 'Notification Templates', icon: Bell },
    { id: 'localization', label: 'System & Localization', icon: Globe },
  ];

  return (
    <div>
      <PageHeader
        title="Unified Enterprise Administration & Configuration Centre"
        description="Global system policies, employee ID formats, grace periods, statutory tax formulas, and fine-grained security controls."
        breadcrumbs={[{ label: 'Administration' }, { label: 'System Configuration' }]}
        actions={
          <Button size="sm" onClick={handleSaveAll}>
            <Save className="w-4 h-4 mr-1.5" />
            Save Configuration Changes
          </Button>
        }
      />

      {isSaved && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>All administrative configurations committed with audit trail.</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 mb-6 gap-2 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Organization */}
      {activeTab === 'org' && (
        <Card className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
            Multi-Company & Branch Governance
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <Input label="Primary Corporate Name" defaultValue="Dasa Technologies India Pvt Ltd" />
            <Input label="Corporate Code" defaultValue="DASA-IN" />
            <Input label="Registered CIN" defaultValue="U72200KA2020PTC123456" />
            <Input label="Primary Operating Currency" defaultValue="INR (₹)" />
          </div>
        </Card>
      )}

      {/* Tab 2: Employee Settings */}
      {activeTab === 'employee' && (
        <Card className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
            Employee Master Auto-Numbering & Statuses
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <Input
              label="Employee ID Prefix"
              value={empIdPrefix}
              onChange={(e) => setEmpIdPrefix(e.target.value)}
              helperText="e.g. EMP"
            />
            <Input
              label="Auto-Numbering Pattern"
              value={empIdFormat}
              onChange={(e) => setEmpIdFormat(e.target.value)}
              helperText="Generates EMP-2026-0001"
            />
          </div>
          <div className="pt-2">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-2">
              Configured Employment Statuses
            </span>
            <div className="flex flex-wrap gap-2">
              {['PROBATION', 'CONFIRMED', 'ACTIVE', 'NOTICE_PERIOD', 'SUSPENDED', 'EXITED'].map((st) => (
                <Badge key={st} variant="neutral">{st}</Badge>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* Tab 3: Attendance */}
      {activeTab === 'attendance' && (
        <Card className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
            Attendance Policies & Biometric Rules
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <Input
              label="Late Arrival Grace Period (Minutes)"
              type="number"
              value={attendanceGraceMin}
              onChange={(e) => setAttendanceGraceMin(Number(e.target.value))}
            />
            <Input
              label="Minimum Overtime Threshold (Minutes)"
              type="number"
              value={overtimeMinMinutes}
              onChange={(e) => setOvertimeMinMinutes(Number(e.target.value))}
            />
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 text-xs">
            <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-1">Raw Event Immutability Guarantee</h4>
            <p className="text-slate-500">
              Raw device telemetry is strictly append-only. Attendance regularizations create separate audited adjustment records.
            </p>
          </div>
        </Card>
      )}

      {/* Tab 4: Leave */}
      {activeTab === 'leave' && (
        <Card className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
            Leave Accrual & Sandwich Policy Rules
          </h3>
          <div className="space-y-3 text-xs">
            <label className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={sandwichRuleEnabled}
                onChange={() => setSandwichRuleEnabled(!sandwichRuleEnabled)}
                className="rounded text-primary-600 focus:ring-primary-500"
              />
              <div>
                <span className="font-bold text-slate-900 dark:text-slate-100 block">Enforce Weekend Sandwich Rule</span>
                <span className="text-[11px] text-slate-500">
                  Deducts intervening weekly off or holidays when leaves are taken on preceding Friday and subsequent Monday.
                </span>
              </div>
            </label>
          </div>
        </Card>
      )}

      {/* Tab 5: Payroll & Statutory */}
      {activeTab === 'payroll' && (
        <Card className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
            Exact Decimal Mathematical Formulas & Statutory Slabs
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <Input label="EPF Employee Contribution Rate" defaultValue="12.00%" disabled />
            <Input label="EPF Employer Contribution Rate" defaultValue="12.00%" disabled />
            <Input label="ESIC Employee Ceiling Limit" defaultValue="₹ 21,000.00 / month" disabled />
            <Input label="Professional Tax (PT) Slabs" defaultValue="State Specific (Auto-applied)" disabled />
          </div>
          <Badge variant="success">PostgreSQL NUMERIC(15,2) Exact Arithmetic Configured</Badge>
        </Card>
      )}

      {/* Tab 6: Security */}
      {activeTab === 'security' && (
        <Card className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
            Cybersecurity, Password Hashing & Access Policies
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <Input
              label="Session Inactivity Timeout (Minutes)"
              type="number"
              value={sessionTimeoutMin}
              onChange={(e) => setSessionTimeoutMin(Number(e.target.value))}
            />
            <Input label="Password Hashing Algorithm" defaultValue="Argon2id (m=65536, t=3, p=4)" disabled />
          </div>
          <div className="pt-2">
            <label className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer text-xs">
              <input
                type="checkbox"
                checked={mfaEnforced}
                onChange={() => setMfaEnforced(!mfaEnforced)}
                className="rounded text-primary-600 focus:ring-primary-500"
              />
              <div>
                <span className="font-bold text-slate-900 dark:text-slate-100 block">Enforce Multi-Factor Authentication (MFA)</span>
                <span className="text-[11px] text-slate-500">Requires TOTP / Authenticator App for all HR and Payroll roles.</span>
              </div>
            </label>
          </div>
        </Card>
      )}

      {/* Tab 7: Notifications */}
      {activeTab === 'notifications' && (
        <Card className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
            Event-Driven Notification Channels
          </h3>
          <div className="space-y-3 text-xs">
            {['Employee Joining & Probation Reminders', 'Leave Application & Approval Status', 'Monthly Payslip Publication Digest', 'Asset Warranty & Compliance Expiration Alerts'].map((notif, idx) => (
              <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="font-semibold text-slate-800 dark:text-slate-200">{notif}</span>
                <div className="flex gap-2">
                  <Badge variant="success">Email</Badge>
                  <Badge variant="info">In-App</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Tab 8: Localization */}
      {activeTab === 'localization' && (
        <Card className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
            System Defaults & Localization Settings
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <Input label="Canonical Timezone" defaultValue="Asia/Kolkata (IST +05:30)" />
            <Input label="Date Format Pattern" defaultValue="DD-MMM-YYYY (e.g. 27-Nov-2026)" />
            <Input label="Fiscal Year Start Month" defaultValue="April (Month 4)" />
            <Input label="Default Country Jurisdiction" defaultValue="India" />
          </div>
        </Card>
      )}
    </div>
  );
};
