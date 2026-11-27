import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Briefcase, Plus, Users, Layers } from 'lucide-react';

export const DepartmentListPage: React.FC = () => {
  const [departments] = useState([
    {
      id: '1',
      code: 'ENG',
      name: 'Software Engineering & AI',
      head: 'Karthik Subramanian',
      costCentre: 'CC-TECH-01',
      employeeCount: 145,
      activeRoles: 18,
    },
    {
      id: '2',
      code: 'OPS',
      name: 'Manufacturing & Operations',
      head: 'Sunil Patil',
      costCentre: 'CC-OPS-02',
      employeeCount: 98,
      activeRoles: 12,
    },
    {
      id: '3',
      code: 'SLS',
      name: 'Global Enterprise Sales',
      head: 'Rohan Mehra',
      costCentre: 'CC-COMM-03',
      employeeCount: 62,
      activeRoles: 8,
    },
    {
      id: '4',
      code: 'PPL',
      name: 'Human Capital & Governance',
      head: 'Meera Iyer',
      costCentre: 'CC-CORP-04',
      employeeCount: 28,
      activeRoles: 6,
    },
    {
      id: '5',
      code: 'QAC',
      name: 'Quality Assurance & ISO Compliance',
      head: 'Alok Nath',
      costCentre: 'CC-QUAL-05',
      employeeCount: 42,
      activeRoles: 7,
    },
  ]);

  return (
    <div>
      <PageHeader
        title="Department Hierarchy & Role Designations"
        description="Structured business units, cost centers, approval hierarchies, and standardized job levels."
        breadcrumbs={[
          { label: 'Organization' },
          { label: 'Departments & Designations' },
        ]}
        actions={
          <Button size="sm">
            <Plus className="w-4 h-4 mr-1.5" />
            Create Department
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map((dept) => (
          <Card key={dept.id} className="hover:border-primary-200 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 bg-primary-50 dark:bg-primary-950/50 rounded-lg text-primary-600">
                <Briefcase className="w-5 h-5" />
              </div>
              <Badge variant="neutral">{dept.costCentre}</Badge>
            </div>

            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{dept.name}</h3>
            <p className="text-xs text-slate-500 mt-0.5">Head: <span className="font-medium text-slate-700 dark:text-slate-300">{dept.head}</span></p>

            <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Headcount</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1 mt-0.5">
                  <Users className="w-3.5 h-3.5 text-primary-600" />
                  {dept.employeeCount} Members
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Designations</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1 mt-0.5">
                  <Layers className="w-3.5 h-3.5 text-indigo-600" />
                  {dept.activeRoles} Roles
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
