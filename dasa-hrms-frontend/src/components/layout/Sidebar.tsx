import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  Users,
  Clock,
  CalendarDays,
  Banknote,
  GraduationCap,
  Sparkles,
  PackageCheck,
  ShieldCheck,
  BarChart3,
  Settings,
  ChevronDown,
  ChevronRight,
  Briefcase,
  Compass,
  FileSpreadsheet,
  HelpCircle,
  UploadCloud,
  Workflow,
  Wand2,
  FileText,
  LifeBuoy,
  FileCheck2,
  Receipt,
  Calculator,
  Plane,
  Scale,
  UserCheck,
} from 'lucide-react';

interface SidebarProps {
  isMobileOpen: boolean;
  onMobileClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen, onMobileClose }) => {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    org: true,
    workforce: true,
    finance: true,
    talent: false,
    admin: true,
  });

  const toggleGroup = (key: string) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors ${
      isActive
        ? 'bg-primary-50 text-primary-600 dark:bg-primary-950/60 dark:text-primary-400 font-semibold'
        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-850 hover:text-slate-900 dark:hover:text-slate-100'
    }`;

  const navContent = (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 w-64 select-none">
      {/* Brand Header */}
      <div className="flex items-center gap-3 px-6 h-16 border-b border-slate-100 dark:border-slate-800">
        <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold text-base shadow-sm">
          D
        </div>
        <div>
          <span className="font-bold text-slate-900 dark:text-slate-100 text-sm tracking-tight">DASA TECH</span>
          <span className="block text-[10px] uppercase font-semibold text-primary-600 dark:text-primary-400 tracking-wider">Universal HRMS</span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
        <div>
          <NavLink to="/" end className={navLinkClass} onClick={onMobileClose}>
            <LayoutDashboard className="w-4 h-4" />
            <span>Executive Dashboard</span>
          </NavLink>
        </div>

        {/* Group: Organization & People */}
        <div className="space-y-1">
          <button
            onClick={() => toggleGroup('org')}
            className="flex items-center justify-between w-full px-2 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider hover:text-slate-600"
          >
            <span>Organization & Core HR</span>
            {openGroups['org'] ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>
          {openGroups['org'] && (
            <div className="space-y-0.5 mt-1">
              <NavLink to="/organization/companies" className={navLinkClass} onClick={onMobileClose}>
                <Building2 className="w-4 h-4" />
                <span>Companies & Branches</span>
              </NavLink>
              <NavLink to="/organization/departments" className={navLinkClass} onClick={onMobileClose}>
                <Briefcase className="w-4 h-4" />
                <span>Departments & Roles</span>
              </NavLink>
              <NavLink to="/organization/org-chart" className={navLinkClass} onClick={onMobileClose}>
                <Compass className="w-4 h-4" />
                <span>Organization Chart</span>
              </NavLink>
              <NavLink to="/employees" className={navLinkClass} onClick={onMobileClose}>
                <Users className="w-4 h-4" />
                <span>Employee Directory</span>
              </NavLink>
              <NavLink to="/documents/verify" className={navLinkClass} onClick={onMobileClose}>
                <FileCheck2 className="w-4 h-4" />
                <span>Document Verification</span>
              </NavLink>
              <NavLink to="/letters" className={navLinkClass} onClick={onMobileClose}>
                <FileText className="w-4 h-4" />
                <span>HR Letters Studio</span>
              </NavLink>
              <NavLink to="/contractors" className={navLinkClass} onClick={onMobileClose}>
                <UserCheck className="w-4 h-4" />
                <span>Contingent & Contractors</span>
              </NavLink>
              <NavLink to="/bulk/operations" className={navLinkClass} onClick={onMobileClose}>
                <UploadCloud className="w-4 h-4" />
                <span>Bulk Import & Batch</span>
              </NavLink>
            </div>
          )}
        </div>

        {/* Group: Workforce Operations */}
        <div className="space-y-1">
          <button
            onClick={() => toggleGroup('workforce')}
            className="flex items-center justify-between w-full px-2 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider hover:text-slate-600"
          >
            <span>Workforce Operations</span>
            {openGroups['workforce'] ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>
          {openGroups['workforce'] && (
            <div className="space-y-0.5 mt-1">
              <NavLink to="/attendance" className={navLinkClass} onClick={onMobileClose}>
                <Clock className="w-4 h-4" />
                <span>Attendance Tracking</span>
              </NavLink>
              <NavLink to="/attendance/shifts" className={navLinkClass} onClick={onMobileClose}>
                <CalendarDays className="w-4 h-4" />
                <span>Shifts & Rosters</span>
              </NavLink>
              <NavLink to="/leave" className={navLinkClass} onClick={onMobileClose}>
                <CalendarDays className="w-4 h-4" />
                <span>Leave & Absences</span>
              </NavLink>
              <NavLink to="/workflow/approvals" className={navLinkClass} onClick={onMobileClose}>
                <ShieldCheck className="w-4 h-4" />
                <span>Approval Inbox</span>
              </NavLink>
              <NavLink to="/helpdesk" className={navLinkClass} onClick={onMobileClose}>
                <LifeBuoy className="w-4 h-4" />
                <span>HR Helpdesk & Cases</span>
              </NavLink>
              <NavLink to="/ess" className={navLinkClass} onClick={onMobileClose}>
                <Users className="w-4 h-4" />
                <span>Employee Self-Service</span>
              </NavLink>
              <NavLink to="/mss" className={navLinkClass} onClick={onMobileClose}>
                <ShieldCheck className="w-4 h-4" />
                <span>Manager Self-Service</span>
              </NavLink>
            </div>
          )}
        </div>

        {/* Group: Financial Operations */}
        <div className="space-y-1">
          <button
            onClick={() => toggleGroup('finance')}
            className="flex items-center justify-between w-full px-2 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider hover:text-slate-600"
          >
            <span>Compensation & Payroll</span>
            {openGroups['finance'] ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>
          {openGroups['finance'] && (
            <div className="space-y-0.5 mt-1">
              <NavLink to="/payroll" className={navLinkClass} onClick={onMobileClose}>
                <Banknote className="w-4 h-4" />
                <span>Payroll Processing</span>
              </NavLink>
              <NavLink to="/payroll/payslips" className={navLinkClass} onClick={onMobileClose}>
                <Banknote className="w-4 h-4" />
                <span>Payslip Register</span>
              </NavLink>
              <NavLink to="/loans" className={navLinkClass} onClick={onMobileClose}>
                <Calculator className="w-4 h-4" />
                <span>Loans & Advances</span>
              </NavLink>
              <NavLink to="/tax/declarations" className={navLinkClass} onClick={onMobileClose}>
                <Receipt className="w-4 h-4" />
                <span>Tax (Form 12BB)</span>
              </NavLink>
              <NavLink to="/travel" className={navLinkClass} onClick={onMobileClose}>
                <Plane className="w-4 h-4" />
                <span>Corporate Travel Desk</span>
              </NavLink>
              <NavLink to="/compliance" className={navLinkClass} onClick={onMobileClose}>
                <Scale className="w-4 h-4" />
                <span>Statutory Compliance</span>
              </NavLink>
              <NavLink to="/assets" className={navLinkClass} onClick={onMobileClose}>
                <PackageCheck className="w-4 h-4" />
                <span>Assets & Clearance</span>
              </NavLink>
            </div>
          )}
        </div>

        {/* Group: Reports & Intelligence */}
        <div className="space-y-1">
          <button
            onClick={() => toggleGroup('talent')}
            className="flex items-center justify-between w-full px-2 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider hover:text-slate-600"
          >
            <span>Reports & BI Center</span>
            {openGroups['talent'] ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>
          {openGroups['talent'] && (
            <div className="space-y-0.5 mt-1">
              <NavLink to="/reports" className={navLinkClass} onClick={onMobileClose}>
                <BarChart3 className="w-4 h-4" />
                <span>Standard Registers</span>
              </NavLink>
              <NavLink to="/reports/builder" className={navLinkClass} onClick={onMobileClose}>
                <FileSpreadsheet className="w-4 h-4" />
                <span>Custom Report Builder</span>
              </NavLink>
              <NavLink to="/reports/schedules" className={navLinkClass} onClick={onMobileClose}>
                <Clock className="w-4 h-4" />
                <span>Scheduled Reports</span>
              </NavLink>
              <NavLink to="/performance" className={navLinkClass} onClick={onMobileClose}>
                <Sparkles className="w-4 h-4" />
                <span>Performance & OKRs</span>
              </NavLink>
              <NavLink to="/training" className={navLinkClass} onClick={onMobileClose}>
                <GraduationCap className="w-4 h-4" />
                <span>Skill Matrix & Training</span>
              </NavLink>
            </div>
          )}
        </div>

        {/* Group: Administration & Governance */}
        <div className="space-y-1">
          <button
            onClick={() => toggleGroup('admin')}
            className="flex items-center justify-between w-full px-2 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider hover:text-slate-600"
          >
            <span>System Administration</span>
            {openGroups['admin'] ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>
          {openGroups['admin'] && (
            <div className="space-y-0.5 mt-1">
              <NavLink to="/workflow/builder" className={navLinkClass} onClick={onMobileClose}>
                <Workflow className="w-4 h-4" />
                <span>Workflow Builder</span>
              </NavLink>
              <NavLink to="/settings" className={navLinkClass} onClick={onMobileClose}>
                <Settings className="w-4 h-4" />
                <span>Configuration Centre</span>
              </NavLink>
              <NavLink to="/setup/wizard" className={navLinkClass} onClick={onMobileClose}>
                <Wand2 className="w-4 h-4" />
                <span>16-Step Setup Wizard</span>
              </NavLink>
              <NavLink to="/help" className={navLinkClass} onClick={onMobileClose}>
                <HelpCircle className="w-4 h-4" />
                <span>Help & User Guides</span>
              </NavLink>
            </div>
          )}
        </div>
      </div>

      {/* Footer System Version */}
      <div className="px-6 py-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
        <span>v1.0.0-enterprise</span>
        <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block h-screen sticky top-0">{navContent}</aside>
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onMobileClose} />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white dark:bg-slate-900">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
};
