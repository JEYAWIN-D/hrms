import React from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Download, FileText, CheckCircle2 } from 'lucide-react';

export const PayslipsPage: React.FC = () => {
  const payslips = [
    {
      id: 'ps-1',
      number: 'PAY-2026-11-001',
      employeeName: 'Ananya Sharma',
      monthYear: 'November 2026',
      gross: '₹ 3,20,833.00',
      net: '₹ 2,76,333.00',
      publishedAt: '27-Nov-2026',
      status: 'PUBLISHED',
    },
    {
      id: 'ps-2',
      number: 'PAY-2026-11-002',
      employeeName: 'Vikramaditya Rathore',
      monthYear: 'November 2026',
      gross: '₹ 90,000.00',
      net: '₹ 82,800.00',
      publishedAt: '27-Nov-2026',
      status: 'PUBLISHED',
    },
    {
      id: 'ps-3',
      number: 'PAY-2026-11-003',
      employeeName: 'Priya Sundaram',
      monthYear: 'November 2026',
      gross: '₹ 1,86,666.00',
      net: '₹ 1,66,266.00',
      publishedAt: '27-Nov-2026',
      status: 'PUBLISHED',
    },
  ];

  return (
    <div>
      <PageHeader
        title="Payslip Registry & Digital Signatures"
        description="Published employee monthly payslips with exact statutory deduction breakdowns and pre-signed PDF downloads."
        breadcrumbs={[{ label: 'Financial Operations' }, { label: 'Payslip Register' }]}
      />

      <Card className="p-0 overflow-hidden">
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
              {payslips.map((ps) => (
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
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
