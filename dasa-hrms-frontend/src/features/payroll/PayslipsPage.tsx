import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { useEntityStorage } from '../../lib/storage';
import { Download, FileText, CheckCircle2 } from 'lucide-react';

export const PayslipsPage: React.FC = () => {
  const { items: payslips } = useEntityStorage<any>('payslips');

  return (
    <div>
      <PageHeader
        title="Payslip Registry & Digital Signatures"
        description="Published employee monthly payslips with exact statutory deduction breakdowns and pre-signed PDF downloads."
        breadcrumbs={[{ label: 'Financial Operations' }, { label: 'Payslip Register' }]}
      />

      <Card className="p-0 overflow-hidden border border-slate-200 dark:border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">Payslip Number</th>
                <th className="py-3 px-4">Employee</th>
                <th className="py-3 px-4">Month / Cycle</th>
                <th className="py-3 px-4">Gross Earned</th>
                <th className="py-3 px-4">Net Paid</th>
                <th className="py-3 px-4">Published Date</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {payslips.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center">
                    <EmptyState
                      icon={FileText}
                      title="No Published Payslips in Registry"
                      description="The salary registry is clean. Finalize monthly payroll processing in the Payroll Engine to publish employee payslips."
                    />
                  </td>
                </tr>
              ) : (
                payslips.map((ps) => (
                  <tr key={ps.id} className="hover:bg-slate-50 dark:hover:bg-slate-850/50">
                    <td className="py-3.5 px-4 font-mono font-medium text-primary-600">{ps.number}</td>
                    <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-slate-100">{ps.employeeName}</td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">{ps.monthYear}</td>
                    <td className="py-3.5 px-4 font-mono">{ps.gross}</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-emerald-600">{ps.net}</td>
                    <td className="py-3.5 px-4 font-mono text-slate-500">{ps.publishedAt}</td>
                    <td className="py-3.5 px-4 text-right">
                      <Button size="sm" variant="outline" className="text-xs py-1">
                        <Download className="w-3.5 h-3.5 mr-1" />
                        Download PDF
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
