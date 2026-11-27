import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Building2, Plus, MapPin, Globe } from 'lucide-react';

export const CompanyListPage: React.FC = () => {
  const [companies] = useState([
    {
      id: '1',
      code: 'DASA-HQ',
      name: 'Dasa Technologies India Pvt Ltd',
      legalName: 'Dasa Technologies India Private Limited',
      taxId: '29ABCDE1234F1Z5',
      pan: 'ABCDE1234F',
      branchesCount: 3,
      employeeCount: 285,
      timezone: 'Asia/Kolkata (IST)',
      currency: 'INR (₹)',
      status: 'Active',
    },
    {
      id: '2',
      code: 'DASA-GLOBAL',
      name: 'Dasa Global Solutions Inc',
      legalName: 'Dasa Global Solutions Incorporated',
      taxId: 'US-EIN-987654321',
      pan: 'NA',
      branchesCount: 2,
      employeeCount: 90,
      timezone: 'America/New_York (EST)',
      currency: 'USD ($)',
      status: 'Active',
    },
  ]);

  return (
    <div>
      <PageHeader
        title="Companies & Multi-Branch Governance"
        description="Configure corporate entities, regional subsidiaries, tax registrations, and operational branches."
        breadcrumbs={[
          { label: 'Organization' },
          { label: 'Companies & Branches' },
        ]}
        actions={
          <Button size="sm">
            <Plus className="w-4 h-4 mr-1.5" />
            Add Legal Entity
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {companies.map((company) => (
          <Card key={company.id} className="relative overflow-hidden">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary-50 dark:bg-primary-950/50 rounded-xl text-primary-600">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{company.name}</h3>
                  <span className="text-xs font-mono text-slate-500 uppercase">{company.code}</span>
                </div>
              </div>
              <Badge variant="success">{company.status}</Badge>
            </div>

            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400 py-2 border-y border-slate-100 dark:border-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-400">Legal Registration:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{company.legalName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">GSTIN / Tax ID:</span>
                <span className="font-mono font-medium">{company.taxId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Timezone & Base Currency:</span>
                <span className="font-medium">{company.timezone} • {company.currency}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 text-xs font-medium">
              <div className="flex items-center gap-3 text-slate-500">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {company.branchesCount} Branches
                </span>
                <span className="flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5" /> {company.employeeCount} Employees
                </span>
              </div>
              <Button variant="outline" size="sm" className="text-xs py-1">
                Manage Branches
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
