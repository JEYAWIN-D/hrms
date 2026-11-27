import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import {
  Layers,
  Plus,
  Trash2,
  Save,
  CheckCircle2,
  Clock,
  ArrowDown,
  AlertTriangle,
} from 'lucide-react';

interface WorkflowLevel {
  levelNumber: number;
  title: string;
  approverType: 'DIRECT_MANAGER' | 'DEPARTMENT_HEAD' | 'HR_MANAGER' | 'FINANCE_DIRECTOR' | 'SPECIFIC_USER';
  specificUserId?: string;
  conditionAmountMin?: number;
  slaHours: number;
}

export const WorkflowBuilderPage: React.FC = () => {
  const [selectedModule, setSelectedModule] = useState('LEAVE');
  const [workflowName, setWorkflowName] = useState('Standard Leave Approval Hierarchy');
  const [levels, setLevels] = useState<WorkflowLevel[]>([
    {
      levelNumber: 1,
      title: 'Reporting Manager Review',
      approverType: 'DIRECT_MANAGER',
      slaHours: 24,
    },
    {
      levelNumber: 2,
      title: 'Department Head Escalation',
      approverType: 'DEPARTMENT_HEAD',
      conditionAmountMin: 5, // if leave > 5 days
      slaHours: 48,
    },
    {
      levelNumber: 3,
      title: 'HR Operations Final Authorization',
      approverType: 'HR_MANAGER',
      slaHours: 24,
    },
  ]);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleAddLevel = () => {
    const nextLevelNum = levels.length + 1;
    setLevels((prev) => [
      ...prev,
      {
        levelNumber: nextLevelNum,
        title: `Level ${nextLevelNum} Verification`,
        approverType: 'HR_MANAGER',
        slaHours: 24,
      },
    ]);
  };

  const handleRemoveLevel = (index: number) => {
    if (levels.length <= 1) return;
    setLevels((prev) =>
      prev
        .filter((_, idx) => idx !== index)
        .map((lvl, idx) => ({ ...lvl, levelNumber: idx + 1 }))
    );
  };

  const handleLevelChange = (index: number, field: keyof WorkflowLevel, value: any) => {
    setLevels((prev) =>
      prev.map((lvl, idx) => (idx === index ? { ...lvl, [field]: value } : lvl))
    );
  };

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div>
      <PageHeader
        title="Visual Workflow Builder & Maker-Checker Engine"
        description="Configure sequential and conditional approval hierarchies, SLA timers, amount thresholds, and automated escalations."
        breadcrumbs={[{ label: 'Administration' }, { label: 'Workflow Builder' }]}
        actions={
          <Button size="sm" onClick={handleSave}>
            <Save className="w-4 h-4 mr-1.5" />
            Save Workflow Configuration
          </Button>
        }
      />

      {savedSuccess && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Workflow policy versioned and activated successfully across all active tenants.</span>
        </div>
      )}

      {/* Target Module Configuration */}
      <Card className="mb-6 p-6">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
          Workflow Target Scope & Trigger Conditions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase">
              Operational Module
            </label>
            <select
              value={selectedModule}
              onChange={(e) => setSelectedModule(e.target.value)}
              className="w-full px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm font-medium focus:outline-none"
            >
              <option value="LEAVE">Leave & Absence Requests</option>
              <option value="EXPENSE">Expense Claims & Travel Allowances</option>
              <option value="ATTENDANCE">Attendance Regularization & Punches</option>
              <option value="OVERTIME">Overtime (OT) Multipliers</option>
              <option value="PAYROLL">Monthly Payroll Run Locking</option>
              <option value="RESIGNATION">Employee Resignation & Exit Clearance</option>
              <option value="MANPOWER">Manpower Headcount Requisition</option>
            </select>
          </div>

          <Input
            label="Workflow Name & Description"
            value={workflowName}
            onChange={(e) => setWorkflowName(e.target.value)}
            required
          />
        </div>
      </Card>

      {/* Sequential Levels Visual Builder */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Approval Chain Steps ({levels.length} Tiered Levels)
            </h3>
            <p className="text-xs text-slate-500">Sequential progression with conditional auto-escalation</p>
          </div>
          <Button size="sm" variant="outline" onClick={handleAddLevel}>
            <Plus className="w-4 h-4 mr-1.5" />
            Add Approval Tier
          </Button>
        </div>

        <div className="space-y-6">
          {levels.map((lvl, index) => (
            <React.Fragment key={lvl.levelNumber}>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-primary-600 text-white font-bold text-xs flex items-center justify-center">
                      {lvl.levelNumber}
                    </span>
                    <span className="font-bold text-sm text-slate-900 dark:text-slate-100">
                      Tier {lvl.levelNumber} Approver
                    </span>
                  </div>

                  {levels.length > 1 && (
                    <button
                      onClick={() => handleRemoveLevel(index)}
                      className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                      title="Remove Tier"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <Input
                    label="Tier Title / Label"
                    value={lvl.title}
                    onChange={(e) => handleLevelChange(index, 'title', e.target.value)}
                  />

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase">
                      Designated Approver Role
                    </label>
                    <select
                      value={lvl.approverType}
                      onChange={(e) => handleLevelChange(index, 'approverType', e.target.value)}
                      className="w-full px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-medium focus:outline-none"
                    >
                      <option value="DIRECT_MANAGER">Direct Reporting Manager</option>
                      <option value="DEPARTMENT_HEAD">Department Head (HOD)</option>
                      <option value="HR_MANAGER">Human Resources (HR) Officer</option>
                      <option value="FINANCE_DIRECTOR">Finance / Accounts Director</option>
                    </select>
                  </div>

                  <Input
                    label="Turnaround SLA (Hours)"
                    type="number"
                    value={lvl.slaHours}
                    onChange={(e) => handleLevelChange(index, 'slaHours', Number(e.target.value))}
                  />
                </div>
              </div>

              {index < levels.length - 1 && (
                <div className="flex justify-center -my-3">
                  <div className="p-1.5 bg-slate-200 dark:bg-slate-800 rounded-full text-slate-500">
                    <ArrowDown className="w-4 h-4" />
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </Card>
    </div>
  );
};
