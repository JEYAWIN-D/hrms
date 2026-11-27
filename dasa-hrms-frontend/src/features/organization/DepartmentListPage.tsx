import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import {
  Briefcase,
  Plus,
  Users,
  Layers,
  Edit2,
  Trash2,
  CheckCircle2,
  Shield,
  Award,
  ChevronRight,
} from 'lucide-react';

export interface DesignationItem {
  id: string;
  departmentId: string;
  code: string;
  title: string;
  level: number; // 1 to 6
  minExperienceYears: number;
  salaryBand: string;
  headcount: number;
}

export interface DepartmentItem {
  id: string;
  code: string;
  name: string;
  head: string;
  costCentre: string;
  parentDepartment?: string;
  targetBudgetHeadcount: number;
  employeeCount: number;
  activeRoles: number;
  description?: string;
}

export const DepartmentListPage: React.FC = () => {
  const [departments, setDepartments] = useState<DepartmentItem[]>([
    {
      id: 'dept-1',
      code: 'ENG',
      name: 'Software Engineering & AI',
      head: 'Karthik Subramanian',
      costCentre: 'CC-TECH-01',
      parentDepartment: 'Technology & Digital Platforms',
      targetBudgetHeadcount: 160,
      employeeCount: 145,
      activeRoles: 18,
      description: 'Core platform engineering, cloud architectures, AI models, and infrastructure.',
    },
    {
      id: 'dept-2',
      code: 'OPS',
      name: 'Manufacturing & Operations',
      head: 'Sunil Patil',
      costCentre: 'CC-OPS-02',
      parentDepartment: 'Operations & Supply Chain',
      targetBudgetHeadcount: 110,
      employeeCount: 98,
      activeRoles: 12,
      description: 'Plant production lines, shop-floor automation, logistics, and quality assurance.',
    },
    {
      id: 'dept-3',
      code: 'SLS',
      name: 'Global Enterprise Sales',
      head: 'Rohan Mehra',
      costCentre: 'CC-COMM-03',
      parentDepartment: 'Revenue & Growth',
      targetBudgetHeadcount: 75,
      employeeCount: 62,
      activeRoles: 8,
      description: 'Enterprise account management, partner channels, presales, and international expansion.',
    },
    {
      id: 'dept-4',
      code: 'PPL',
      name: 'Human Capital & Governance',
      head: 'Meera Iyer',
      costCentre: 'CC-CORP-04',
      targetBudgetHeadcount: 32,
      employeeCount: 28,
      activeRoles: 6,
      description: 'Talent acquisition, employee lifecycle, compensation, benefits, and statutory compliance.',
    },
    {
      id: 'dept-5',
      code: 'QAC',
      name: 'Quality Assurance & ISO Compliance',
      head: 'Alok Nath',
      costCentre: 'CC-QUAL-05',
      parentDepartment: 'Software Engineering & AI',
      targetBudgetHeadcount: 50,
      employeeCount: 42,
      activeRoles: 7,
      description: 'Automated test frameworks, security reviews, ISO 9001 certifications, and reliability engineering.',
    },
  ]);

  const [designations, setDesignations] = useState<DesignationItem[]>([
    { id: 'des-1', departmentId: 'dept-1', code: 'SE-1', title: 'Associate Software Engineer', level: 1, minExperienceYears: 0, salaryBand: '₹4.5 - ₹7.5 LPA', headcount: 45 },
    { id: 'des-2', departmentId: 'dept-1', code: 'SE-2', title: 'Senior Software Engineer', level: 2, minExperienceYears: 3, salaryBand: '₹12.0 - ₹18.0 LPA', headcount: 60 },
    { id: 'des-3', departmentId: 'dept-1', code: 'TECH-LEAD', title: 'Staff Lead Engineer', level: 3, minExperienceYears: 6, salaryBand: '₹22.0 - ₹32.0 LPA', headcount: 25 },
    { id: 'des-4', departmentId: 'dept-1', code: 'ARCH-PRIN', title: 'Principal Architect', level: 5, minExperienceYears: 10, salaryBand: '₹38.0 - ₹55.0 LPA', headcount: 15 },
    { id: 'des-5', departmentId: 'dept-2', code: 'PLANT-ENG', title: 'PLC Automation Plant Engineer', level: 2, minExperienceYears: 2, salaryBand: '₹5.5 - ₹8.5 LPA', headcount: 40 },
    { id: 'des-6', departmentId: 'dept-2', code: 'PROD-LEAD', title: 'Production Shift Lead', level: 3, minExperienceYears: 5, salaryBand: '₹9.0 - ₹14.0 LPA', headcount: 35 },
    { id: 'des-7', departmentId: 'dept-4', code: 'HR-EXEC', title: 'Talent Acquisition Executive', level: 2, minExperienceYears: 2, salaryBand: '₹5.0 - ₹8.0 LPA', headcount: 12 },
    { id: 'des-8', departmentId: 'dept-4', code: 'HR-MGR', title: 'Senior People Partner & Manager', level: 4, minExperienceYears: 7, salaryBand: '₹16.0 - ₹24.0 LPA', headcount: 8 },
  ]);

  // Toast
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 3500);
  };

  // Department Modal State
  const [isDeptModalOpen, setIsDeptModalOpen] = useState(false);
  const [editingDept, setEditingDept] = useState<DepartmentItem | null>(null);
  const [deptFormData, setDeptFormData] = useState<Partial<DepartmentItem>>({
    name: '',
    code: '',
    head: '',
    costCentre: '',
    parentDepartment: '',
    targetBudgetHeadcount: 20,
    description: '',
  });

  // Manage Roles Modal State
  const [selectedDeptForRoles, setSelectedDeptForRoles] = useState<DepartmentItem | null>(null);
  const [isRoleFormOpen, setIsRoleFormOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<DesignationItem | null>(null);
  const [roleFormData, setRoleFormData] = useState<Partial<DesignationItem>>({
    title: '',
    code: '',
    level: 2,
    minExperienceYears: 2,
    salaryBand: '₹8.0 - ₹14.0 LPA',
  });

  // Open Create Department
  const handleOpenCreateDept = () => {
    setEditingDept(null);
    setDeptFormData({
      name: '',
      code: `DPT-${Date.now().toString().slice(-3)}`,
      head: '',
      costCentre: `CC-DPT-${Date.now().toString().slice(-2)}`,
      parentDepartment: '',
      targetBudgetHeadcount: 25,
      description: '',
    });
    setIsDeptModalOpen(true);
  };

  // Open Edit Department
  const handleOpenEditDept = (dept: DepartmentItem) => {
    setEditingDept(dept);
    setDeptFormData({ ...dept });
    setIsDeptModalOpen(true);
  };

  // Save Department
  const handleSaveDept = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deptFormData.name || !deptFormData.code) return;

    if (editingDept) {
      setDepartments((prev) =>
        prev.map((d) => (d.id === editingDept.id ? ({ ...d, ...deptFormData } as DepartmentItem) : d))
      );
      showToast(`Department "${deptFormData.name}" updated!`);
    } else {
      const newDept: DepartmentItem = {
        id: `dept-${Date.now()}`,
        code: deptFormData.code!,
        name: deptFormData.name!,
        head: deptFormData.head || 'Unassigned',
        costCentre: deptFormData.costCentre || `CC-${deptFormData.code}`,
        parentDepartment: deptFormData.parentDepartment || '',
        targetBudgetHeadcount: deptFormData.targetBudgetHeadcount || 20,
        employeeCount: 0,
        activeRoles: 0,
        description: deptFormData.description || '',
      };
      setDepartments((prev) => [...prev, newDept]);
      showToast(`Department "${newDept.name}" created!`);
    }
    setIsDeptModalOpen(false);
  };

  // Delete Department
  const handleDeleteDept = (id: string, name: string) => {
    if (confirm(`Remove department "${name}" and all associated role templates?`)) {
      setDepartments((prev) => prev.filter((d) => d.id !== id));
      setDesignations((prev) => prev.filter((r) => r.departmentId !== id));
      showToast(`Department "${name}" deleted.`);
    }
  };

  // Open Manage Roles
  const handleOpenManageRoles = (dept: DepartmentItem) => {
    setSelectedDeptForRoles(dept);
    setIsRoleFormOpen(false);
  };

  // Open Add Role Sub-form
  const handleOpenAddRole = () => {
    setEditingRole(null);
    setRoleFormData({
      title: '',
      code: `ROLE-${Date.now().toString().slice(-3)}`,
      level: 2,
      minExperienceYears: 2,
      salaryBand: '₹8.0 - ₹14.0 LPA',
    });
    setIsRoleFormOpen(true);
  };

  // Open Edit Role
  const handleOpenEditRole = (role: DesignationItem) => {
    setEditingRole(role);
    setRoleFormData({ ...role });
    setIsRoleFormOpen(true);
  };

  // Save Role
  const handleSaveRole = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roleFormData.title || !roleFormData.code || !selectedDeptForRoles) return;

    if (editingRole) {
      setDesignations((prev) =>
        prev.map((r) => (r.id === editingRole.id ? ({ ...r, ...roleFormData } as DesignationItem) : r))
      );
      showToast(`Designation "${roleFormData.title}" updated!`);
    } else {
      const newRole: DesignationItem = {
        id: `des-${Date.now()}`,
        departmentId: selectedDeptForRoles.id,
        code: roleFormData.code!,
        title: roleFormData.title!,
        level: Number(roleFormData.level) || 2,
        minExperienceYears: Number(roleFormData.minExperienceYears) || 0,
        salaryBand: roleFormData.salaryBand || 'Standard Band',
        headcount: 0,
      };
      setDesignations((prev) => [...prev, newRole]);
      // Update department active roles count
      setDepartments((prev) =>
        prev.map((d) =>
          d.id === selectedDeptForRoles.id ? { ...d, activeRoles: d.activeRoles + 1 } : d
        )
      );
      showToast(`Role "${newRole.title}" created under ${selectedDeptForRoles.name}!`);
    }
    setIsRoleFormOpen(false);
  };

  // Delete Role
  const handleDeleteRole = (id: string, title: string) => {
    if (confirm(`Remove designation "${title}"?`)) {
      setDesignations((prev) => prev.filter((r) => r.id !== id));
      if (selectedDeptForRoles) {
        setDepartments((prev) =>
          prev.map((d) =>
            d.id === selectedDeptForRoles.id ? { ...d, activeRoles: Math.max(0, d.activeRoles - 1) } : d
          )
        );
      }
      showToast(`Designation "${title}" removed.`);
    }
  };

  const currentDeptRoles = designations.filter((r) => r.departmentId === selectedDeptForRoles?.id);

  return (
    <div>
      {/* Toast Notification */}
      {successToast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-xl text-xs font-semibold animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-4 h-4" />
          <span>{successToast}</span>
        </div>
      )}

      <PageHeader
        title="Department Hierarchy & Role Designations"
        description="Structured business units, cost centers, approval hierarchies, and standardized job levels."
        breadcrumbs={[{ label: 'Organization' }, { label: 'Departments & Designations' }]}
        actions={
          <Button size="sm" onClick={handleOpenCreateDept}>
            <Plus className="w-4 h-4 mr-1.5" />
            Create Department
          </Button>
        }
      />

      {/* Departments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map((dept) => (
          <Card key={dept.id} className="hover:border-primary-200 transition-colors flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between mb-3">
                <div className="p-2.5 bg-primary-50 dark:bg-primary-950/50 rounded-lg text-primary-600">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-1">
                  <Badge variant="neutral">{dept.costCentre}</Badge>
                  <button
                    onClick={() => handleOpenEditDept(dept)}
                    className="p-1 text-slate-400 hover:text-slate-700 rounded-md hover:bg-slate-100"
                    title="Edit Department"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDeleteDept(dept.id, dept.name)}
                    className="p-1 text-slate-400 hover:text-rose-600 rounded-md hover:bg-rose-50"
                    title="Delete Department"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{dept.name}</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Head: <span className="font-medium text-slate-700 dark:text-slate-300">{dept.head}</span>
              </p>
              {dept.description && (
                <p className="text-[11px] text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                  {dept.description}
                </p>
              )}

              <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Headcount</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1 mt-0.5">
                    <Users className="w-3.5 h-3.5 text-primary-600" />
                    {dept.employeeCount} / {dept.targetBudgetHeadcount}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Designations</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1 mt-0.5">
                    <Layers className="w-3.5 h-3.5 text-indigo-600" />
                    {designations.filter((r) => r.departmentId === dept.id).length} Roles
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleOpenManageRoles(dept)}
                className="w-full text-xs font-semibold text-primary-600 border-primary-200 hover:bg-primary-50 dark:hover:bg-primary-950/40"
              >
                Manage Roles & Bands ({designations.filter((r) => r.departmentId === dept.id).length})
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* MODAL 1: CREATE / EDIT DEPARTMENT */}
      <Modal
        isOpen={isDeptModalOpen}
        onClose={() => setIsDeptModalOpen(false)}
        title={editingDept ? `Edit Department: ${editingDept.name}` : 'Create Business Department'}
        description="Establish organizational reporting hierarchy, cost centers, and headcount budgets."
        maxWidth="lg"
      >
        <form onSubmit={handleSaveDept} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Department Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Software Engineering & AI"
                value={deptFormData.name || ''}
                onChange={(e) => setDeptFormData({ ...deptFormData, name: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Department Code <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. ENG"
                value={deptFormData.code || ''}
                onChange={(e) => setDeptFormData({ ...deptFormData, code: e.target.value.toUpperCase() })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono uppercase"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Department Head</label>
              <input
                type="text"
                placeholder="Select or enter Head of Department"
                value={deptFormData.head || ''}
                onChange={(e) => setDeptFormData({ ...deptFormData, head: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Cost Centre Code</label>
              <input
                type="text"
                placeholder="e.g. CC-TECH-01"
                value={deptFormData.costCentre || ''}
                onChange={(e) => setDeptFormData({ ...deptFormData, costCentre: e.target.value.toUpperCase() })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Parent Business Unit</label>
              <input
                type="text"
                placeholder="Optional parent group / division"
                value={deptFormData.parentDepartment || ''}
                onChange={(e) => setDeptFormData({ ...deptFormData, parentDepartment: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Target Headcount Budget</label>
              <input
                type="number"
                placeholder="e.g. 50"
                value={deptFormData.targetBudgetHeadcount || 20}
                onChange={(e) => setDeptFormData({ ...deptFormData, targetBudgetHeadcount: parseInt(e.target.value) })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Purpose / Scope</label>
            <textarea
              rows={3}
              placeholder="Operational responsibilities and team mandate..."
              value={deptFormData.description || ''}
              onChange={(e) => setDeptFormData({ ...deptFormData, description: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <Button variant="outline" type="button" onClick={() => setIsDeptModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {editingDept ? 'Update Department' : 'Create Department'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* MODAL 2: MANAGE DESIGNATIONS / ROLES */}
      <Modal
        isOpen={!!selectedDeptForRoles}
        onClose={() => setSelectedDeptForRoles(null)}
        title={`Standardized Roles: ${selectedDeptForRoles?.name || ''}`}
        description="Configure job titles, seniority levels (1-6), minimum experience, and compensation bands."
        maxWidth="2xl"
      >
        <div className="space-y-6 text-xs">
          <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-850 p-3 rounded-xl border border-slate-200 dark:border-slate-750">
            <div>
              <span className="font-bold text-slate-900 dark:text-slate-100">
                {currentDeptRoles.length} Job Designations Configured
              </span>
              <p className="text-[11px] text-slate-500">Standardized roles map directly to payroll salary structures and approval limits.</p>
            </div>
            {!isRoleFormOpen && (
              <Button size="sm" onClick={handleOpenAddRole}>
                <Plus className="w-3.5 h-3.5 mr-1" />
                Add Designation
              </Button>
            )}
          </div>

          {/* Sub-form: Add / Edit Role */}
          {isRoleFormOpen && (
            <form onSubmit={handleSaveRole} className="p-4 bg-primary-50/40 dark:bg-primary-950/20 border border-primary-200 dark:border-primary-800 rounded-xl space-y-3">
              <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                {editingRole ? `Edit Designation: ${editingRole.title}` : 'New Designation Specification'}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Designation Title <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Principal Architect"
                    value={roleFormData.title || ''}
                    onChange={(e) => setRoleFormData({ ...roleFormData, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Designation Code <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ARCH-PRIN"
                    value={roleFormData.code || ''}
                    onChange={(e) => setRoleFormData({ ...roleFormData, code: e.target.value.toUpperCase() })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Level / Band</label>
                  <select
                    value={roleFormData.level || 2}
                    onChange={(e) => setRoleFormData({ ...roleFormData, level: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-medium"
                  >
                    <option value={1}>Level 1 - Junior / Associate</option>
                    <option value={2}>Level 2 - Mid / Senior Associate</option>
                    <option value={3}>Level 3 - Lead / Specialist</option>
                    <option value={4}>Level 4 - Manager / Staff</option>
                    <option value={5}>Level 5 - Director / Principal</option>
                    <option value={6}>Level 6 - VP / C-Suite Executive</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Min Experience (Yrs)</label>
                  <input
                    type="number"
                    value={roleFormData.minExperienceYears || 0}
                    onChange={(e) => setRoleFormData({ ...roleFormData, minExperienceYears: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Benchmark CTC Band</label>
                  <input
                    type="text"
                    placeholder="e.g. ₹25.0 - ₹35.0 LPA"
                    value={roleFormData.salaryBand || ''}
                    onChange={(e) => setRoleFormData({ ...roleFormData, salaryBand: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <Button variant="outline" size="sm" type="button" onClick={() => setIsRoleFormOpen(false)}>
                  Cancel
                </Button>
                <Button size="sm" type="submit">
                  {editingRole ? 'Update Role' : 'Add Role'}
                </Button>
              </div>
            </form>
          )}

          {/* Roles Table */}
          <div className="space-y-3">
            {currentDeptRoles.map((role) => (
              <div
                key={role.id}
                className="p-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center font-bold text-indigo-600 text-xs">
                    L{role.level}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-slate-100">{role.title}</span>
                      <span className="font-mono text-[10px] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-slate-500">
                        {role.code}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-500 mt-1 text-[11px]">
                      <span>Seniority: Level {role.level}</span>
                      <span>• Min Exp: {role.minExperienceYears}+ yrs</span>
                      <span>• Benchmark: <span className="font-semibold text-slate-700 dark:text-slate-300">{role.salaryBand}</span></span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleOpenEditRole(role)}
                    className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
                    title="Edit Designation"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDeleteRole(role.id, role.title)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                    title="Delete Designation"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}

            {currentDeptRoles.length === 0 && (
              <div className="text-center py-6 text-slate-400">
                <Layers className="w-8 h-8 mx-auto mb-2 opacity-40" />
                <p>No job designations created for this department yet.</p>
                <Button size="sm" variant="outline" className="mt-3" onClick={handleOpenAddRole}>
                  <Plus className="w-3.5 h-3.5 mr-1" /> Add Primary Role
                </Button>
              </div>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
};
export default DepartmentListPage;
