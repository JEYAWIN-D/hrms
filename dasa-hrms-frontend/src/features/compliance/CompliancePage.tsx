import React, { useState } from 'react';
import {
  ShieldAlert,
  FileCheck,
  AlertTriangle,
  Building,
  CheckCircle2,
  Calendar,
  Download,
  Calculator,
  Clock,
  ExternalLink,
} from 'lucide-react';

interface FilingRecord {
  id: string;
  category: 'EPF' | 'ESIC' | 'PROFESSIONAL_TAX' | 'CLRA' | 'SHOPS_AND_ESTABLISHMENT';
  title: string;
  period: string;
  dueDate: string;
  filedDate?: string;
  status: 'COMPLIANT' | 'PENDING' | 'OVERDUE';
  challanNumber?: string;
  amountFiled?: number;
}

export const CompliancePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'filings' | 'wages' | 'licenses'>('filings');
  const [calcState, setCalcState] = useState('Karnataka');
  const [calcSkill, setCalcSkill] = useState<'SKILLED' | 'HIGHLY_SKILLED'>('SKILLED');
  const [calcSalary, setCalcSalary] = useState('22000');

  const filings: FilingRecord[] = [
    {
      id: 'fil-1',
      category: 'EPF',
      title: 'EPF Electronic Challan cum Return (ECR)',
      period: 'OCT-2026',
      dueDate: '15 Nov 2026',
      filedDate: '12 Nov 2026',
      status: 'COMPLIANT',
      challanNumber: 'TRRN-8899201948',
      amountFiled: 845200,
    },
    {
      id: 'fil-2',
      category: 'ESIC',
      title: 'ESIC Monthly Contribution Return',
      period: 'OCT-2026',
      dueDate: '15 Nov 2026',
      filedDate: '14 Nov 2026',
      status: 'COMPLIANT',
      challanNumber: 'ESIC-CH-994821',
      amountFiled: 234100,
    },
    {
      id: 'fil-3',
      category: 'PROFESSIONAL_TAX',
      title: 'Karnataka Professional Tax Form 5A',
      period: 'OCT-2026',
      dueDate: '20 Nov 2026',
      filedDate: '18 Nov 2026',
      status: 'COMPLIANT',
      challanNumber: 'KPT-0921847',
      amountFiled: 52400,
    },
    {
      id: 'fil-4',
      category: 'CLRA',
      title: 'Contract Labour Half-Yearly Return (Form XXIV)',
      period: 'H1-2026',
      dueDate: '05 Dec 2026',
      status: 'PENDING',
    },
    {
      id: 'fil-5',
      category: 'SHOPS_AND_ESTABLISHMENT',
      title: 'Telangana Form V - Notice of Change',
      period: 'Q3-2026',
      dueDate: '10 Dec 2026',
      status: 'PENDING',
    },
  ];

  // Minimum wage calculation logic
  const minWageThresholds: Record<string, { SKILLED: number; HIGHLY_SKILLED: number }> = {
    Karnataka: { SKILLED: 18005, HIGHLY_SKILLED: 19760 },
    'Tamil Nadu': { SKILLED: 16900, HIGHLY_SKILLED: 18500 },
    Telangana: { SKILLED: 16120, HIGHLY_SKILLED: 17800 },
  };

  const currentThreshold = minWageThresholds[calcState]?.[calcSkill] || 18000;
  const isSalaryCompliant = Number(calcSalary) >= currentThreshold;
  const wageShortfall = isSalaryCompliant ? 0 : currentThreshold - Number(calcSalary);

  return (
    <div className="space-y-6">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Statutory Compliance & Legal Governance
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Tracking Indian statutory obligations: EPF, ESIC, Professional Tax, CLRA, Shops & Establishments, and Minimum Wages.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5" /> Compliance Score: 92%
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Total Obligations</span>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">18 Tracked</p>
          <span className="text-xs text-emerald-600 font-medium mt-1 inline-block">100% On-Time H1 FY26</span>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Upcoming Filings</span>
          <p className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">2 Pending</p>
          <span className="text-xs text-slate-500 mt-1 inline-block">Next due: 05 Dec 2026 (CLRA)</span>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Factory / Shop Licenses</span>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">3 Active</p>
          <span className="text-xs text-emerald-600 font-medium mt-1 inline-block">All valid &gt; 30 days</span>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Statutory Tax Paid (YTD)</span>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">₹ 89.2 Lakhs</p>
          <span className="text-xs text-slate-500 mt-1 inline-block">EPF + ESIC + PT reconciled</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 space-x-6 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('filings')}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'filings'
              ? 'border-primary-600 text-primary-600 dark:text-primary-400'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <FileCheck className="w-4 h-4" />
          <span>Statutory Filings & Challans</span>
        </button>
        <button
          onClick={() => setActiveTab('wages')}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'wages'
              ? 'border-primary-600 text-primary-600 dark:text-primary-400'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>State Minimum Wages Verifier</span>
        </button>
        <button
          onClick={() => setActiveTab('licenses')}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'licenses'
              ? 'border-primary-600 text-primary-600 dark:text-primary-400'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <Building className="w-4 h-4" />
          <span>Establishment Licenses & Renewals</span>
        </button>
      </div>

      {/* Tab: Statutory Filings */}
      {activeTab === 'filings' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Monthly & Periodic Statutory Challans</h3>
            <span className="text-xs text-slate-500">Auto-synced with Payroll runs</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600 dark:text-slate-400">
              <thead className="bg-slate-50 dark:bg-slate-850 text-slate-400 uppercase font-semibold text-[10px]">
                <tr>
                  <th className="py-3 px-4">Statutory Head</th>
                  <th className="py-3 px-4">Return Title</th>
                  <th className="py-3 px-4">Period</th>
                  <th className="py-3 px-4">Due Date</th>
                  <th className="py-3 px-4">Challan / TRRN</th>
                  <th className="py-3 px-4 text-right">Amount (₹)</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filings.map((f) => (
                  <tr key={f.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
                    <td className="py-3 px-4 font-bold text-slate-900 dark:text-slate-100">{f.category}</td>
                    <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{f.title}</td>
                    <td className="py-3 px-4">{f.period}</td>
                    <td className="py-3 px-4">{f.dueDate}</td>
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-500">{f.challanNumber || '—'}</td>
                    <td className="py-3 px-4 text-right font-mono font-medium text-slate-900 dark:text-slate-100">
                      {f.amountFiled ? f.amountFiled.toLocaleString('en-IN') : '—'}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                          f.status === 'COMPLIANT'
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                            : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400'
                        }`}
                      >
                        {f.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      {f.challanNumber ? (
                        <button className="text-primary-600 hover:text-primary-700 font-semibold inline-flex items-center gap-1">
                          <Download className="w-3.5 h-3.5" /> Challan
                        </button>
                      ) : (
                        <button className="text-slate-500 hover:text-slate-700 font-medium">Record</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Minimum Wages Verifier */}
      {activeTab === 'wages' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4">Minimum Wages Statutory Calculator</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">State / Jurisdiction</label>
                <select
                  value={calcState}
                  onChange={(e) => setCalcState(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2"
                >
                  <option value="Karnataka">Karnataka (Bangalore Campus)</option>
                  <option value="Tamil Nadu">Tamil Nadu (Chennai Plant)</option>
                  <option value="Telangana">Telangana (Hyderabad Center)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Skill Classification</label>
                <select
                  value={calcSkill}
                  onChange={(e) => setCalcSkill(e.target.value as any)}
                  className="w-full text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2"
                >
                  <option value="SKILLED">Skilled Worker / Associate</option>
                  <option value="HIGHLY_SKILLED">Highly Skilled / Specialist</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Proposed Monthly Gross (₹)</label>
                <input
                  type="number"
                  value={calcSalary}
                  onChange={(e) => setCalcSalary(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2"
                  placeholder="e.g. 20000"
                />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs flex flex-col justify-center">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Statutory Verification Result</h3>
            <div
              className={`p-4 rounded-xl border ${
                isSalaryCompliant
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/30 dark:border-emerald-800 dark:text-emerald-300'
                  : 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/30 dark:border-rose-800 dark:text-rose-300'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm">
                {isSalaryCompliant ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                <span>{isSalaryCompliant ? 'Statutorily Compliant' : 'Minimum Wage Non-Compliance Alert'}</span>
              </div>
              <p className="text-xs mt-2 leading-relaxed">
                {isSalaryCompliant
                  ? `The proposed compensation of ₹ ${Number(calcSalary).toLocaleString('en-IN')} satisfies the ${calcState} statutory floor of ₹ ${currentThreshold.toLocaleString('en-IN')}.`
                  : `Violation: Proposed compensation is short by ₹ ${wageShortfall.toLocaleString('en-IN')} against the statutory minimum of ₹ ${currentThreshold.toLocaleString('en-IN')}.`}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Licenses */}
      {activeTab === 'licenses' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs">
            <span className="text-[10px] font-bold text-primary-600 uppercase">Manufacturing Hub</span>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1">Factory License (Tamil Nadu)</h4>
            <p className="text-xs text-slate-500 mt-2">Authority: DISHR Tamil Nadu</p>
            <p className="text-xs text-slate-500">License #: TN-FAC-2023-9948</p>
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs">
              <span className="text-emerald-600 font-semibold">Valid till: 31 Mar 2027</span>
              <button className="text-primary-600 hover:text-primary-700 font-medium">View PDF</button>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs">
            <span className="text-[10px] font-bold text-primary-600 uppercase">Corporate Tech Campus</span>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1">Shops & Establishment (Karnataka)</h4>
            <p className="text-xs text-slate-500 mt-2">Authority: Dept of Labour, GoK</p>
            <p className="text-xs text-slate-500">Registration #: KA-BLR-SE-2021-0081</p>
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs">
              <span className="text-emerald-600 font-semibold">Valid till: 15 May 2027</span>
              <button className="text-primary-600 hover:text-primary-700 font-medium">View PDF</button>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs">
            <span className="text-[10px] font-bold text-primary-600 uppercase">Contract Labour Regulatory</span>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1">CLRA Registration Certificate</h4>
            <p className="text-xs text-slate-500 mt-2">Authority: Central Labour Commissioner</p>
            <p className="text-xs text-slate-500">RC #: CLRA-RC-2022-7712</p>
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs">
              <span className="text-amber-600 font-semibold">Renewal due: 31 Dec 2026</span>
              <button className="text-primary-600 hover:text-primary-700 font-medium">Renew</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default CompliancePage;
