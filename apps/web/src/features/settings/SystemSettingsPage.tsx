import React from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { ShieldCheck, Key, Users, Globe, Database, Bell } from 'lucide-react';

export const SystemSettingsPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        title="System Administration & Security Governance"
        description="Fine-grained Role-Based Access Control (RBAC), multi-tenant isolation policies, and audit configuration."
        breadcrumbs={[{ label: 'Administration' }, { label: 'System Settings' }]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center gap-3 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Cybersecurity & Tenant Isolation</h3>
          </div>
          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">PostgreSQL Tenant Scoping</p>
                <p className="text-[11px] text-slate-400">All queries bound to authenticated Tenant ID</p>
              </div>
              <Badge variant="success">Strict Enforced</Badge>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">Password Hashing</p>
                <p className="text-[11px] text-slate-400">Argon2id (m=65536, t=3, p=4)</p>
              </div>
              <Badge variant="success">Active</Badge>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">Refresh Token Rotation</p>
                <p className="text-[11px] text-slate-400">Automatic invalidation on reuse detection</p>
              </div>
              <Badge variant="success">Active</Badge>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
            <Globe className="w-5 h-5 text-primary-600" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Global Statutory & Localization</h3>
          </div>
          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">Default Jurisdiction</p>
                <p className="text-[11px] text-slate-400">India (EPF, ESIC, State PT, TDS)</p>
              </div>
              <Badge variant="info">Configured</Badge>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">Financial Calculation Engine</p>
                <p className="text-[11px] text-slate-400">PostgreSQL NUMERIC(15,2) Exact Arithmetic</p>
              </div>
              <Badge variant="success">Verified</Badge>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">Biometric Event Deduplication</p>
                <p className="text-[11px] text-slate-400">Idempotent append-only punch ledger</p>
              </div>
              <Badge variant="success">Active</Badge>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
