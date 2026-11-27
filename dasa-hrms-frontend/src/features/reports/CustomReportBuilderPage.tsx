import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import {
  FileSpreadsheet,
  Download,
  Filter,
  Layers,
  ArrowRight,
  CheckCircle2,
  Printer,
  Table,
} from 'lucide-react';

export const CustomReportBuilderPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedModule, setSelectedModule] = useState('EMPLOYEE');
  const [reportTitle, setReportTitle] = useState('Custom Q4 Workforce & Salary Distribution Report');
  
  const [availableFields, setAvailableFields] = useState<Record<string, boolean>>({
    'employeeNumber': true,
    'employeeName': true,
    'department': true,
    'designation': true,
    'branch': true,
    'joiningDate': true,
    'grossSalary': true,
    'status': true,
    'reportingManager': false,
    'panNumber': false,
    'bankAccount': false,
  });

  const [filterDepartment, setFilterDepartment] = useState('ALL');
  const [groupBy, setGroupBy] = useState('department');
  const [sortBy, setSortBy] = useState('joiningDate');
  const [sortOrder, setSortOrder] = useState('desc');

  const previewData = [
    {
      employeeNumber: 'EMP-2026-001',
      employeeName: 'Ananya Sharma',
      department: 'Software Engineering & AI',
      designation: 'Principal Architect',
      branch: 'Bangalore HQ',
      joiningDate: '15-Apr-2023',
      grossSalary: '₹ 3,20,833.00',
      status: 'CONFIRMED',
    },
    {
      employeeNumber: 'EMP-2026-002',
      employeeName: 'Vikramaditya Rathore',
      department: 'Manufacturing & Operations',
      designation: 'Production Line Lead',
      branch: 'Chennai Plant',
      joiningDate: '01-Feb-2024',
      grossSalary: '₹ 90,000.00',
      status: 'ACTIVE',
    },
    {
      employeeNumber: 'EMP-2026-003',
      employeeName: 'Priya Sundaram',
      department: 'Global Enterprise Sales',
      designation: 'Account Director',
      branch: 'Mumbai Hub',
      joiningDate: '10-Aug-2025',
      grossSalary: '₹ 1,86,666.00',
      status: 'PROBATION',
    },
  ];

  const handleFieldToggle = (fieldKey: string) => {
    setAvailableFields((prev) => ({ ...prev, [fieldKey]: !prev[fieldKey] }));
  };

  const handleExport = (format: 'PDF' | 'EXCEL' | 'CSV') => {
    alert(`Generating and downloading ${format} report for "${reportTitle}" with authenticated tenant scope.`);
  };

  return (
    <div>
      <PageHeader
        title="Custom Report Builder & Query Designer"
        description="Build multi-dimensional reports without writing SQL. Select parameters, parameterized filters, aggregations, and export to PDF/Excel."
        breadcrumbs={[{ label: 'Executive Insights', href: '/reports' }, { label: 'Custom Report Builder' }]}
        actions={
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={() => handleExport('EXCEL')}>
              <FileSpreadsheet className="w-4 h-4 mr-1.5 text-emerald-600" />
              Export Excel (.xlsx)
            </Button>
            <Button size="sm" variant="outline" onClick={() => handleExport('PDF')}>
              <Download className="w-4 h-4 mr-1.5 text-rose-600" />
              Export PDF
            </Button>
            <Button size="sm" onClick={() => alert('Custom Report Saved to Template Registry!')}>
              Save Report Template
            </Button>
          </div>
        }
      />

      {/* Step Progress Indicator */}
      <div className="grid grid-cols-4 gap-2 mb-6 text-xs font-semibold">
        {[
          { step: 1, label: '1. Select Module & Fields' },
          { step: 2, label: '2. Filter & Parameterize' },
          { step: 3, label: '3. Grouping & Sorting' },
          { step: 4, label: '4. Preview & Export' },
        ].map((item) => (
          <button
            key={item.step}
            onClick={() => setCurrentStep(item.step)}
            className={`p-3 rounded-xl border text-center transition-all ${
              currentStep === item.step
                ? 'bg-primary-600 text-white border-primary-600 shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Step 1: Module & Fields */}
      {currentStep === 1 && (
        <Card className="p-6">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
            Select Data Source Module & Exposure Columns
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase">
                Primary Module
              </label>
              <select
                value={selectedModule}
                onChange={(e) => setSelectedModule(e.target.value)}
                className="w-full px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm font-medium focus:outline-none"
              >
                <option value="EMPLOYEE">Employees & Headcount Master</option>
                <option value="ATTENDANCE">Attendance & Biometric Punches</option>
                <option value="LEAVE">Leave Ledger & Utilization</option>
                <option value="PAYROLL">Payroll Periods & Gross/Net Payouts</option>
                <option value="ASSET">Assets & Hardware Allocations</option>
                <option value="EXPENSE">Expense Claims & Reimbursements</option>
              </select>
            </div>

            <Input
              label="Report Template Title"
              value={reportTitle}
              onChange={(e) => setReportTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">
              Included Columns (Authorized Fields Only)
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs">
              {Object.keys(availableFields).map((fieldKey) => (
                <label
                  key={fieldKey}
                  className={`flex items-center gap-2.5 p-3 rounded-lg border cursor-pointer transition-all ${
                    availableFields[fieldKey]
                      ? 'bg-primary-50 dark:bg-primary-950/40 border-primary-300 dark:border-primary-800 text-primary-900 dark:text-primary-200'
                      : 'bg-slate-50 dark:bg-slate-850 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={availableFields[fieldKey]}
                    onChange={() => handleFieldToggle(fieldKey)}
                    className="rounded text-primary-600 focus:ring-primary-500"
                  />
                  <span className="font-medium capitalize">{fieldKey.replace(/([A-Z])/g, ' $1')}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
            <Button size="sm" onClick={() => setCurrentStep(2)}>
              Next: Add Filters <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </Card>
      )}

      {/* Step 2: Filters */}
      {currentStep === 2 && (
        <Card className="p-6">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
            Add Parameterized Query Filters (SQL Injection Safe)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs mb-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase">
                Department Scope
              </label>
              <select
                value={filterDepartment}
                onChange={(e) => setFilterDepartment(e.target.value)}
                className="w-full px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none"
              >
                <option value="ALL">All Departments</option>
                <option value="ENG">Software Engineering & AI</option>
                <option value="OPS">Manufacturing & Operations</option>
                <option value="SLS">Global Enterprise Sales</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase">
                Employment Status
              </label>
              <select className="w-full px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none">
                <option value="ALL">All Statuses</option>
                <option value="ACTIVE">Active & Confirmed</option>
                <option value="PROBATION">Probation Only</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase">
                Date Range Preset
              </label>
              <select className="w-full px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none">
                <option value="CY">Current Financial Year (FY26)</option>
                <option value="Q3">Current Quarter (Q3)</option>
                <option value="CM">Current Month</option>
              </select>
            </div>
          </div>

          <div className="flex justify-between mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
            <Button size="sm" variant="outline" onClick={() => setCurrentStep(1)}>
              Previous
            </Button>
            <Button size="sm" onClick={() => setCurrentStep(3)}>
              Next: Grouping & Sorting <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </Card>
      )}

      {/* Step 3: Grouping & Sorting */}
      {currentStep === 3 && (
        <Card className="p-6">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
            Grouping, Ordering & Summary Totals
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs mb-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase">
                Group Results By
              </label>
              <select
                value={groupBy}
                onChange={(e) => setGroupBy(e.target.value)}
                className="w-full px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none"
              >
                <option value="department">Department</option>
                <option value="branch">Branch Location</option>
                <option value="designation">Designation / Role</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase">
                Primary Sort Column
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none"
              >
                <option value="joiningDate">Joining Date</option>
                <option value="employeeName">Employee Name</option>
                <option value="grossSalary">Gross Salary</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase">
                Sort Direction
              </label>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none"
              >
                <option value="desc">Descending (Newest / Highest First)</option>
                <option value="asc">Ascending (A-Z / Lowest First)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-between mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
            <Button size="sm" variant="outline" onClick={() => setCurrentStep(2)}>
              Previous
            </Button>
            <Button size="sm" onClick={() => setCurrentStep(4)}>
              Preview Report <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </Card>
      )}

      {/* Step 4: Preview & Export */}
      {currentStep === 4 && (
        <Card className="p-0 overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{reportTitle}</h3>
              <p className="text-xs text-slate-500">Live Preview • Grouped by {groupBy} • Sorted by {sortBy} ({sortOrder})</p>
            </div>
            <Badge variant="success">Query Validated</Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-4">Employee ID</th>
                  <th className="py-3 px-4">Full Name</th>
                  <th className="py-3 px-4">Department</th>
                  <th className="py-3 px-4">Designation</th>
                  <th className="py-3 px-4">Branch</th>
                  <th className="py-3 px-4">Joining Date</th>
                  <th className="py-3 px-4">Gross Salary</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {previewData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-850/50">
                    <td className="py-3 px-4 font-mono font-bold text-primary-600">{row.employeeNumber}</td>
                    <td className="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">{row.employeeName}</td>
                    <td className="py-3 px-4">{row.department}</td>
                    <td className="py-3 px-4 text-slate-500">{row.designation}</td>
                    <td className="py-3 px-4">{row.branch}</td>
                    <td className="py-3 px-4 font-mono text-slate-500">{row.joiningDate}</td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-800 dark:text-slate-200">{row.grossSalary}</td>
                    <td className="py-3 px-4">
                      <Badge variant="success">{row.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-850 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">Record Count: 3 (Aggregated Total Salary: ₹ 5,97,499.00)</span>
            <Button size="sm" variant="outline" onClick={() => setCurrentStep(1)}>
              Modify Query Parameters
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};
