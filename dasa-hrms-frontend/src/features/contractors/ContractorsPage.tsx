import React, { useState } from 'react';
import {
  Users,
  Building2,
  FileSpreadsheet,
  CheckCircle,
  Plus,
  ShieldCheck,
  Calculator,
  Search,
  Filter,
} from 'lucide-react';

interface ContractorItem {
  id: string;
  contractorCode: string;
  vendorName: string;
  fullName: string;
  primarySkill: string;
  department: string;
  dailyRate: number;
  startDate: string;
  endDate: string;
  status: 'ACTIVE' | 'COMPLETED' | 'TERMINATED';
  bgvStatus: 'CLEARED' | 'PENDING';
}

export const ContractorsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'roster' | 'agencies' | 'billing'>('roster');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Billing reconciliation states
  const [billedDays, setBilledDays] = useState('20');
  const [dailyRate, setDailyRate] = useState('3500');

  const contractors: ContractorItem[] = [
    {
      id: 'con-101',
      contractorCode: 'CNT-2026-001',
      vendorName: 'Adecco India Workforce Solutions',
      fullName: 'Ganesh Venkatraman',
      primarySkill: 'Full-Stack Node.js Developer',
      department: 'Software Engineering & AI',
      dailyRate: 3500,
      startDate: '01 May 2026',
      endDate: '30 Nov 2026',
      status: 'ACTIVE',
      bgvStatus: 'CLEARED',
    },
    {
      id: 'con-102',
      contractorCode: 'CNT-2026-002',
      vendorName: 'TeamLease Services Pvt Ltd',
      fullName: 'Selvaraj Murugan',
      primarySkill: 'PLC Automation Technician',
      department: 'Manufacturing & Operations',
      dailyRate: 2100,
      startDate: '15 Mar 2026',
      endDate: '14 Mar 2027',
      status: 'ACTIVE',
      bgvStatus: 'CLEARED',
    },
    {
      id: 'con-103',
      contractorCode: 'CNT-2026-003',
      vendorName: 'Quess Corp Ltd',
      fullName: 'Sunil Kumar Pillai',
      primarySkill: 'Data Quality Analyst',
      department: 'Quality Engineering & SRE',
      dailyRate: 2800,
      startDate: '01 Jul 2026',
      endDate: '31 Dec 2026',
      status: 'ACTIVE',
      bgvStatus: 'CLEARED',
    },
  ];

  const basePayable = Number(billedDays) * Number(dailyRate);
  const gst = basePayable * 0.18;
  const totalInvoice = basePayable + gst;

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Contingent Workforce & Staffing Agencies
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Contractor life-cycle, staffing vendor contracts, attendance-driven billing reconciliation, and CLRA compliance.
          </p>
        </div>
        <button className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold shadow-xs">
          <Plus className="w-4 h-4" /> Add Contractor
        </button>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Active Contractors</span>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">77 Onsite</p>
          <span className="text-xs text-emerald-600 font-medium mt-1 inline-block">100% BGV Cleared</span>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Partner Agencies</span>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">3 Vendors</p>
          <span className="text-xs text-slate-500 mt-1 inline-block">Adecco, TeamLease, Quess</span>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Monthly Billing (Oct)</span>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">₹ 44.8 Lakhs</p>
          <span className="text-xs text-slate-500 mt-1 inline-block">Verified with raw punches</span>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">CLRA Compliance</span>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">Form XXIV Ready</p>
          <span className="text-xs text-slate-500 mt-1 inline-block">All labor returns verified</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 space-x-6 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('roster')}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'roster'
              ? 'border-primary-600 text-primary-600 dark:text-primary-400'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Active Contractor Roster</span>
        </button>
        <button
          onClick={() => setActiveTab('agencies')}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'agencies'
              ? 'border-primary-600 text-primary-600 dark:text-primary-400'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Staffing Agencies & Vendors</span>
        </button>
        <button
          onClick={() => setActiveTab('billing')}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'billing'
              ? 'border-primary-600 text-primary-600 dark:text-primary-400'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>Attendance Billing Reconciliation</span>
        </button>
      </div>

      {/* Tab: Contractor Roster */}
      {activeTab === 'roster' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search contractor, vendor, or skill..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 pl-9 pr-3 py-2"
              />
            </div>
            <button className="inline-flex items-center gap-1.5 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300">
              <Filter className="w-3.5 h-3.5" /> Filter
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600 dark:text-slate-400">
              <thead className="bg-slate-50 dark:bg-slate-850 text-slate-400 uppercase font-semibold text-[10px]">
                <tr>
                  <th className="py-3 px-4">Code</th>
                  <th className="py-3 px-4">Contractor Name</th>
                  <th className="py-3 px-4">Staffing Agency</th>
                  <th className="py-3 px-4">Specialization</th>
                  <th className="py-3 px-4">Department</th>
                  <th className="py-3 px-4 text-right">Daily Rate</th>
                  <th className="py-3 px-4">Tenure Period</th>
                  <th className="py-3 px-4 text-center">BGV</th>
                  <th className="py-3 px-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {contractors.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
                    <td className="py-3 px-4 font-mono font-medium text-primary-600">{c.contractorCode}</td>
                    <td className="py-3 px-4 font-bold text-slate-900 dark:text-slate-100">{c.fullName}</td>
                    <td className="py-3 px-4">{c.vendorName}</td>
                    <td className="py-3 px-4 font-medium text-slate-700 dark:text-slate-300">{c.primarySkill}</td>
                    <td className="py-3 px-4">{c.department}</td>
                    <td className="py-3 px-4 text-right font-mono font-semibold text-slate-900 dark:text-slate-100">
                      ₹ {c.dailyRate.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4 text-slate-500">
                      {c.startDate} — {c.endDate}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600 font-semibold">
                        <CheckCircle className="w-3 h-3" /> {c.bgvStatus}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Staffing Agencies */}
      {activeTab === 'agencies' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Adecco India Workforce Solutions</h3>
                <p className="text-xs text-slate-500 mt-1">Vendor Code: VEND-ADECCO | GSTIN: 29AADCA1234F1Z1</p>
              </div>
              <span className="px-2.5 py-1 rounded text-xs font-bold bg-primary-50 text-primary-600">42 Contractors</span>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <p><strong>CLRA License:</strong> CLRA-KA-2024-8891 (Valid till 31 Mar 2027)</p>
              <p><strong>Primary Sourcing:</strong> Tech, Cloud Engineering & QA</p>
              <p><strong>Contact Person:</strong> Arun Kumar (+91 98450 11223)</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">TeamLease Services Pvt Ltd</h3>
                <p className="text-xs text-slate-500 mt-1">Vendor Code: VEND-TEAMLEASE | GSTIN: 33AABCT9981E1Z8</p>
              </div>
              <span className="px-2.5 py-1 rounded text-xs font-bold bg-primary-50 text-primary-600">35 Contractors</span>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <p><strong>CLRA License:</strong> CLRA-TN-2025-0145 (Valid till 30 Jun 2027)</p>
              <p><strong>Primary Sourcing:</strong> Industrial Automation & Plant Operations</p>
              <p><strong>Contact Person:</strong> Sowmya Nair (+91 94440 88776)</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Attendance Billing */}
      {activeTab === 'billing' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4">Invoice Verification Calculator</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Contractor</label>
                <input
                  type="text"
                  disabled
                  value="Ganesh Venkatraman (CNT-2026-001)"
                  className="w-full text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-850 px-3 py-2 text-slate-600 dark:text-slate-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Billed Working Days</label>
                <input
                  type="number"
                  value={billedDays}
                  onChange={(e) => setBilledDays(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2"
                  max="22"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Agreed Daily Billing Rate (₹)</label>
                <input
                  type="number"
                  value={dailyRate}
                  onChange={(e) => setDailyRate(e.target.value)}
                  className="w-full text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2"
                />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Reconciled Invoice Breakdown</h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500">Base Professional Fee:</span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">₹ {basePayable.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500">Applicable GST (18%):</span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">₹ {gst.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-2 border-t-2 border-slate-200 dark:border-slate-700 font-bold text-sm">
                  <span>Total Payable to Agency:</span>
                  <span className="font-mono text-primary-600">₹ {totalInvoice.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
            <button className="mt-4 w-full py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold text-xs rounded-lg shadow-xs">
              Approve Vendor Invoice for Payment
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default ContractorsPage;
