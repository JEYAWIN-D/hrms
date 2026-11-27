import React from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { BarChart3, Download, FileSpreadsheet, Printer } from 'lucide-react';

export const EnterpriseReportsPage: React.FC = () => {
  const reportCategories = [
    {
      title: 'Statutory & Government Compliance',
      reports: [
        { name: 'EPF Electronic Challan Cum Return (ECR)', format: 'TXT / CSV', cycle: 'Monthly' },
        { name: 'ESIC Monthly Contribution Return', format: 'Excel / CSV', cycle: 'Monthly' },
        { name: 'Professional Tax (PT) Form 5 / 5A', format: 'PDF / Excel', cycle: 'State-wise' },
        { name: 'Form 16 & Form 24Q Quarterly TDS Register', format: 'Government Portal TXT', cycle: 'Quarterly' },
      ],
    },
    {
      title: 'Workforce Operations & Attendance',
      reports: [
        { name: 'Master Attendance Muster Roll (Form 25)', format: 'PDF / Print', cycle: 'Monthly' },
        { name: 'Late Arrival & Early Exit Exception Summary', format: 'Excel', cycle: 'Daily / Weekly' },
        { name: 'Leave Balance & Encashment Liability Register', format: 'Excel', cycle: 'Annual' },
        { name: 'Approved Overtime & Comp-Off Ledger', format: 'CSV', cycle: 'Cycle-wise' },
      ],
    },
    {
      title: 'Executive Financial & Cost Intelligence',
      reports: [
        { name: 'Department-wise Headcount Cost & Payroll Variance', format: 'Excel / BI', cycle: 'Monthly' },
        { name: 'Bank Payout Disbursement File (NEFT/RTGS)', format: 'HDFC / ICICI Encrypted', cycle: 'Cycle-wise' },
        { name: 'Workforce Attrition Trends & Exit Analysis', format: 'Analytics PDF', cycle: 'Annual' },
      ],
    },
  ];

  return (
    <div>
      <PageHeader
        title="Enterprise Reporting & Business Intelligence"
        description="Comprehensive audit-compliant statutory registers, workforce analytics, payroll variance files, and executive summaries."
        breadcrumbs={[{ label: 'Executive Insights' }, { label: 'Reports & Registers' }]}
        actions={
          <Button size="sm">
            <Download className="w-4 h-4 mr-1.5" />
            Bulk Export All Registers
          </Button>
        }
      />

      <div className="space-y-6">
        {reportCategories.map((cat, idx) => (
          <Card key={idx}>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-primary-600" />
              {cat.title}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cat.reports.map((rep, rIdx) => (
                <div
                  key={rIdx}
                  className="p-3.5 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between"
                >
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">{rep.name}</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5 font-mono">{rep.format} • Cycle: {rep.cycle}</p>
                  </div>
                  <Button size="sm" variant="outline" className="text-xs py-1 px-2.5">
                    <Download className="w-3.5 h-3.5 mr-1" />
                    Generate
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
