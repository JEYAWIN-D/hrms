import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Building,
  MapPin,
  Briefcase,
  Users,
  Clock,
  Calendar,
  Banknote,
  ShieldCheck,
  Check,
  Sparkles,
} from 'lucide-react';

export const SetupWizardPage: React.FC = () => {
  const [activeStep, setActiveStep] = useState(1);
  const totalSteps = 16;

  const stepsList = [
    { num: 1, title: 'Company Information' },
    { num: 2, title: 'Legal Entity & Registrations' },
    { num: 3, title: 'Branch Locations & Geofence' },
    { num: 4, title: 'Department Structure' },
    { num: 5, title: 'Designations & Career Levels' },
    { num: 6, title: 'Employee Categories' },
    { num: 7, title: 'Employment Types' },
    { num: 8, title: 'Holiday Calendar' },
    { num: 9, title: 'Shift Configuration' },
    { num: 10, title: 'Leave Policies & Accruals' },
    { num: 11, title: 'Attendance & Grace Rules' },
    { num: 12, title: 'Salary Components & Formulas' },
    { num: 13, title: 'Approval Hierarchy' },
    { num: 14, title: 'User Roles & Permissions' },
    { num: 15, title: 'Employee Data Import' },
    { num: 16, title: 'Verification & Launch' },
  ];

  const completionPercentage = Math.round((activeStep / totalSteps) * 100);

  return (
    <div>
      <PageHeader
        title="Enterprise Tenant Guided Setup Wizard"
        description="Step-by-step corporate configuration assistant to initialize companies, branches, departments, policies, and statutory structures."
        breadcrumbs={[{ label: 'Administration' }, { label: 'Setup Wizard' }]}
      />

      {/* Progress Bar & Percentage */}
      <Card className="mb-6 p-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
              Setup Progress
            </span>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Step {activeStep} of {totalSteps}: {stepsList[activeStep - 1]?.title}
            </h3>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold font-mono text-primary-600">{completionPercentage}%</span>
            <span className="block text-[11px] text-slate-400">Completed</span>
          </div>
        </div>

        <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
          <div
            className="bg-primary-600 h-full rounded-full transition-all duration-300"
            style={{ width: `${completionPercentage}%` }}
          ></div>
        </div>
      </Card>

      {/* Wizard Content Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Step Navigation Sidebar */}
        <Card className="p-4 h-fit lg:col-span-1 space-y-1">
          {stepsList.map((s) => (
            <button
              key={s.num}
              onClick={() => setActiveStep(s.num)}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-2.5 transition-colors ${
                activeStep === s.num
                  ? 'bg-primary-50 text-primary-600 dark:bg-primary-950/60 dark:text-primary-400 font-bold'
                  : activeStep > s.num
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  activeStep > s.num
                    ? 'bg-emerald-600 text-white'
                    : activeStep === s.num
                    ? 'bg-primary-600 text-white'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {activeStep > s.num ? <Check className="w-3 h-3" /> : s.num}
              </div>
              <span className="truncate">{s.title}</span>
            </button>
          ))}
        </Card>

        {/* Step Form Container */}
        <Card className="p-6 lg:col-span-3">
          {activeStep === 1 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Step 1: Primary Company Profile</h3>
              <p className="text-xs text-slate-500">Provide basic branding and legal identity for your primary operating entity.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <Input label="Company Commercial Name" defaultValue="Dasa Technologies India Pvt Ltd" />
                <Input label="Company Code" defaultValue="DASA-IN" />
                <Input label="Corporate Website" defaultValue="https://dasatech.com" />
                <Input label="Primary Timezone" defaultValue="Asia/Kolkata (IST)" />
              </div>
            </div>
          )}

          {activeStep === 2 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Step 2: Legal Registrations & Tax IDs</h3>
              <p className="text-xs text-slate-500">Configure statutory registration identifiers required for payroll and government returns.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <Input label="GSTIN / VAT ID" defaultValue="29ABCDE1234F1Z5" />
                <Input label="Permanent Account Number (PAN)" defaultValue="ABCDE1234F" />
                <Input label="Corporate Identity Number (CIN)" defaultValue="U72200KA2020PTC123456" />
                <Input label="PF Establishment Code" defaultValue="KN/BLR/0012345" />
              </div>
            </div>
          )}

          {activeStep > 2 && activeStep < 16 && (
            <div className="space-y-4 py-8 text-center">
              <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center mx-auto">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {stepsList[activeStep - 1]?.title}
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Industry-specific default templates for {stepsList[activeStep - 1]?.title} are loaded and ready for validation.
              </p>
              <Badge variant="success">Auto-Populated with Standard Enterprise Defaults</Badge>
            </div>
          )}

          {activeStep === 16 && (
            <div className="space-y-4 py-8 text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Setup Verification & Production Ready</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                All 16 corporate configurations have been verified. Your tenant workspace is ready for daily workforce operations and payroll processing.
              </p>
              <Button size="lg" onClick={() => alert('HRMS Platform Launched Successfully!')}>
                Launch Enterprise HRMS
              </Button>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-4 border-t border-slate-100 dark:border-slate-800">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveStep((prev) => Math.max(1, prev - 1))}
              disabled={activeStep === 1}
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Previous Step
            </Button>

            <Button
              size="sm"
              onClick={() => setActiveStep((prev) => Math.min(totalSteps, prev + 1))}
              disabled={activeStep === totalSteps}
            >
              Save & Next Step
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
