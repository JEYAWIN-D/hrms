import React, { useState } from 'react';
import {
  Plane,
  Briefcase,
  Calendar,
  CreditCard,
  CheckCircle2,
  Plus,
  Clock,
  Download,
  AlertCircle,
} from 'lucide-react';

interface TravelRequestItem {
  id: string;
  travelCode: string;
  employeeName: string;
  purpose: string;
  originCity: string;
  destinationCity: string;
  departureDate: string;
  returnDate: string;
  travelMode: 'FLIGHT' | 'TRAIN' | 'CAB';
  estimatedCost: number;
  advanceRequested: number;
  advanceDisbursed: number;
  actualSettledExpense?: number;
  balanceRefundOrPayable?: number;
  status: 'SUBMITTED' | 'APPROVED' | 'BOOKED' | 'SETTLED';
  perDiemLimit: number;
}

export const TravelDeskPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'requests' | 'policy' | 'settlement'>('requests');

  const travelRequests: TravelRequestItem[] = [
    {
      id: 'trv-201',
      travelCode: 'TRV-2026-081',
      employeeName: 'Ananya Sharma',
      purpose: 'Client Architectural Review & Data Pipeline Deployment',
      originCity: 'Bangalore',
      destinationCity: 'Hyderabad',
      departureDate: '05 Dec 2026',
      returnDate: '08 Dec 2026',
      travelMode: 'FLIGHT',
      estimatedCost: 28000,
      advanceRequested: 15000,
      advanceDisbursed: 15000,
      status: 'APPROVED',
      perDiemLimit: 5000,
    },
    {
      id: 'trv-202',
      travelCode: 'TRV-2026-074',
      employeeName: 'Rajesh Varma',
      purpose: 'Plant machinery sensor calibration and safety audit',
      originCity: 'Bangalore',
      destinationCity: 'Chennai',
      departureDate: '10 Nov 2026',
      returnDate: '12 Nov 2026',
      travelMode: 'TRAIN',
      estimatedCost: 12000,
      advanceRequested: 8000,
      advanceDisbursed: 8000,
      actualSettledExpense: 7450,
      balanceRefundOrPayable: -550,
      status: 'SETTLED',
      perDiemLimit: 2500,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Corporate Travel Desk & Advance Management
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Requisition approvals, flight/hotel booking desk, grade-based per diems, and expense settlement workflows.
          </p>
        </div>
        <button className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold shadow-xs">
          <Plus className="w-4 h-4" /> Raise Travel Requisition
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Active Travel Trips</span>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">4 Scheduled</p>
          <span className="text-xs text-emerald-600 font-medium mt-1 inline-block">All within policy limits</span>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Advances Disbursed</span>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">₹ 65,000</p>
          <span className="text-xs text-slate-500 mt-1 inline-block">Direct salary account NEFT</span>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Pending Settlements</span>
          <p className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">1 Voucher</p>
          <span className="text-xs text-slate-500 mt-1 inline-block">Vouchers &gt; 7 days post-travel</span>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Travel Spend YTD</span>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">₹ 14.8 Lakhs</p>
          <span className="text-xs text-emerald-600 font-medium mt-1 inline-block">8% under annual budget</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 space-x-6 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('requests')}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'requests'
              ? 'border-primary-600 text-primary-600 dark:text-primary-400'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <Plane className="w-4 h-4" />
          <span>Travel Requisitions</span>
        </button>
        <button
          onClick={() => setActiveTab('policy')}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'policy'
              ? 'border-primary-600 text-primary-600 dark:text-primary-400'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>Grade-Based Per Diem Policy</span>
        </button>
      </div>

      {/* Tab: Requests */}
      {activeTab === 'requests' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Business Travel Applications</h3>
            <span className="text-xs text-slate-500">Ticketing desk integration enabled</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600 dark:text-slate-400">
              <thead className="bg-slate-50 dark:bg-slate-850 text-slate-400 uppercase font-semibold text-[10px]">
                <tr>
                  <th className="py-3 px-4">Code</th>
                  <th className="py-3 px-4">Employee</th>
                  <th className="py-3 px-4">Route</th>
                  <th className="py-3 px-4">Dates</th>
                  <th className="py-3 px-4">Mode</th>
                  <th className="py-3 px-4 text-right">Estimated Cost</th>
                  <th className="py-3 px-4 text-right">Advance Paid</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {travelRequests.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
                    <td className="py-3 px-4 font-mono font-medium text-primary-600">{r.travelCode}</td>
                    <td className="py-3 px-4 font-bold text-slate-900 dark:text-slate-100">{r.employeeName}</td>
                    <td className="py-3 px-4 font-medium">
                      {r.originCity} &rarr; {r.destinationCity}
                    </td>
                    <td className="py-3 px-4 text-slate-500">
                      {r.departureDate} — {r.returnDate}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                        {r.travelMode}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-medium text-slate-900 dark:text-slate-100">
                      ₹ {r.estimatedCost.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-medium text-slate-900 dark:text-slate-100">
                      ₹ {r.advanceDisbursed.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                          r.status === 'SETTLED'
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                            : 'bg-primary-50 text-primary-700 dark:bg-primary-950/40 dark:text-primary-400'
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button className="text-primary-600 hover:text-primary-700 font-semibold">
                        {r.status === 'APPROVED' ? 'Settle Expense' : 'View Vouchers'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Policy */}
      {activeTab === 'policy' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Level 1 - 2 (Junior / Associate)</span>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1">Standard Operational Travel</h4>
            <div className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <p><strong>Daily Per Diem:</strong> ₹ 2,500 / day</p>
              <p><strong>Hotel Cap (Tier-1):</strong> ₹ 3,500 / night</p>
              <p><strong>Air Travel:</strong> Economy (Trips &gt; 6 hrs)</p>
              <p><strong>Train Travel:</strong> 2nd AC / 3rd AC</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs">
            <span className="text-[10px] font-bold text-primary-600 uppercase">Level 3 - 4 (Lead / Manager)</span>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1">Management & Client Onsite</h4>
            <div className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <p><strong>Daily Per Diem:</strong> ₹ 3,500 / day</p>
              <p><strong>Hotel Cap (Tier-1):</strong> ₹ 5,500 / night</p>
              <p><strong>Air Travel:</strong> Economy (Any distance)</p>
              <p><strong>Train Travel:</strong> 1st AC / Executive Chair Car</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs">
            <span className="text-[10px] font-bold text-purple-600 uppercase">Level 5 - 6 (Director / VP / Exec)</span>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1">Executive & Strategic Delegation</h4>
            <div className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <p><strong>Daily Per Diem:</strong> ₹ 5,000 / day</p>
              <p><strong>Hotel Cap (Tier-1):</strong> ₹ 9,000 / night</p>
              <p><strong>Air Travel:</strong> Economy / Premium Economy</p>
              <p><strong>Cab Allowance:</strong> Actuals against receipts</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default TravelDeskPage;
