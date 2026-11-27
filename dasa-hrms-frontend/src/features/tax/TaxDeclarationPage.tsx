import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import {
  FileText,
  Calculator,
  Upload,
  CheckCircle2,
  AlertTriangle,
  Info,
  Building,
  Heart,
  Home,
  Shield,
  Save,
} from 'lucide-react';

export const TaxDeclarationPage: React.FC = () => {
  const [regime, setRegime] = useState<'NEW' | 'OLD'>('NEW');
  const [financialYear, setFinancialYear] = useState('2026-2027');
  const [isSaved, setIsSaved] = useState(false);

  const [declarations, setDeclarations] = useState([
    {
      section: 'Section 80C',
      description: 'PPF, EPF, ELSS, Life Insurance, School Tuition Fees',
      maxLimit: '₹ 1,50,000',
      declared: 150000,
      verified: 150000,
      status: 'VERIFIED',
    },
    {
      section: 'Section 80D',
      description: 'Medical Health Insurance (Self & Dependent Parents)',
      maxLimit: '₹ 75,000',
      declared: 25000,
      verified: 25000,
      status: 'VERIFIED',
    },
    {
      section: 'Section 10(13A) - HRA',
      description: 'House Rent Allowance (Rental Receipts & Landlord PAN)',
      maxLimit: 'Actuals',
      declared: 240000,
      verified: 240000,
      status: 'VERIFIED',
    },
    {
      section: 'Section 24(b)',
      description: 'Interest on Home Loan (Self-Occupied Property)',
      maxLimit: '₹ 2,00,000',
      declared: 0,
      verified: 0,
      status: 'N/A',
    },
    {
      section: 'Section 80CCD(1B)',
      description: 'National Pension Scheme (NPS Tier 1 Additional)',
      maxLimit: '₹ 50,000',
      declared: 50000,
      verified: 50000,
      status: 'VERIFIED',
    },
  ]);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const totalDeductions = declarations.reduce((sum, d) => sum + d.declared, 0);

  return (
    <div>
      <PageHeader
        title="Income Tax Cycle & Form 12BB Investment Declarations"
        description="Statutory income tax compliance for FY 2026–27. Compare New vs Old Tax Regimes, declare Chapter VI-A deductions, upload investment proofs, and review monthly projected TDS worksheets."
        breadcrumbs={[{ label: 'Compensation', href: '/payroll' }, { label: 'Tax & Form 12BB' }]}
        actions={
          <Button size="sm" onClick={handleSave}>
            <Save className="w-4 h-4 mr-1.5" />
            {isSaved ? 'Declaration Saved!' : 'Save & Submit Form 12BB'}
          </Button>
        }
      />

      {/* Tax Regime Selector */}
      <Card className="p-4 mb-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center">
              <Calculator className="w-4 h-4 mr-1.5 text-primary-500" />
              Tax Regime Selection (Financial Year {financialYear})
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Select your preferred regime for monthly TDS deduction calculations.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setRegime('NEW')}
              className={`px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                regime === 'NEW'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              New Tax Regime (Sec 115BAC - Default)
            </button>
            <button
              onClick={() => setRegime('OLD')}
              className={`px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                regime === 'OLD'
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              Old Tax Regime (With Deductions)
            </button>
          </div>
        </div>

        {regime === 'NEW' ? (
          <div className="mt-3 p-3 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-lg text-xs text-emerald-800 dark:text-emerald-300">
            <Info className="w-4 h-4 inline mr-1.5 text-emerald-600 dark:text-emerald-400" />
            Under the revised New Tax Regime, you receive a standard deduction of ₹75,000. Income up to ₹7,00,000 has zero tax liability after rebate under Section 87A.
          </div>
        ) : (
          <div className="mt-3 p-3 bg-primary-50 dark:bg-primary-950/30 border border-primary-200 dark:border-primary-800 rounded-lg text-xs text-primary-800 dark:text-primary-300">
            <Info className="w-4 h-4 inline mr-1.5 text-primary-600 dark:text-primary-400" />
            Under the Old Tax Regime, you can claim Chapter VI-A deductions (80C, 80D, HRA rent, 80CCD NPS, and home loan interest) by submitting verified proof documents below.
          </div>
        )}
      </Card>

      {/* Declarations Breakdown */}
      <Card className="overflow-hidden mb-6">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
          <h3 className="text-xs font-bold text-slate-800 dark:text-slate-100">
            Itemized Investment Deductions (Form 12BB)
          </h3>
          <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Total Declared: <span className="text-emerald-600 dark:text-emerald-400">₹ {totalDeductions.toLocaleString('en-IN')}</span>
          </div>
        </div>
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-semibold">
              <th className="py-3 px-4">Section</th>
              <th className="py-3 px-4">Eligible Components</th>
              <th className="py-3 px-4">Statutory Ceiling</th>
              <th className="py-3 px-4">Declared Amount</th>
              <th className="py-3 px-4">Verified Proof Amount</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Proof Document</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {declarations.map((d, idx) => (
              <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/50">
                <td className="py-3 px-4 font-bold text-slate-800 dark:text-slate-200">{d.section}</td>
                <td className="py-3 px-4 text-slate-600 dark:text-slate-400 max-w-xs">{d.description}</td>
                <td className="py-3 px-4 font-mono text-slate-600 dark:text-slate-400">{d.maxLimit}</td>
                <td className="py-3 px-4 font-semibold text-slate-800 dark:text-slate-200">
                  ₹ {d.declared.toLocaleString('en-IN')}
                </td>
                <td className="py-3 px-4 font-semibold text-emerald-600 dark:text-emerald-400">
                  ₹ {d.verified.toLocaleString('en-IN')}
                </td>
                <td className="py-3 px-4">
                  {d.status === 'VERIFIED' ? (
                    <Badge variant="success">Verified</Badge>
                  ) : (
                    <Badge variant="neutral">Not Claimed</Badge>
                  )}
                </td>
                <td className="py-3 px-4 text-right">
                  <Button variant="outline" size="sm" className="text-[11px] h-7 px-2">
                    <Upload className="w-3 h-3 mr-1" />
                    Attach Proof
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
