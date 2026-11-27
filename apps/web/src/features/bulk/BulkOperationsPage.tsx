import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import {
  Upload,
  Download,
  FileSpreadsheet,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  FileCheck,
  RefreshCw,
} from 'lucide-react';

interface PreviewRow {
  rowNum: number;
  empId: string;
  name: string;
  dept: string;
  designation: string;
  status: 'VALID' | 'ERROR';
  errorMessage?: string;
}

export const BulkOperationsPage: React.FC = () => {
  const [operationType, setOperationType] = useState('EMPLOYEE_IMPORT');
  const [fileUploaded, setFileUploaded] = useState(false);
  const [fileName, setFileName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processCompleted, setProcessCompleted] = useState(false);

  const [previewRows, setPreviewRows] = useState<PreviewRow[]>([
    { rowNum: 1, empId: 'EMP-2026-006', name: 'Alok Nath', dept: 'Software Engineering & AI', designation: 'Staff Engineer', status: 'VALID' },
    { rowNum: 2, empId: 'EMP-2026-007', name: 'Tanvi Saxena', dept: 'Global Enterprise Sales', designation: 'Account Executive', status: 'VALID' },
    { rowNum: 3, empId: 'EMP-2026-001', name: 'Duplicate Record', dept: 'Engineering', designation: 'Architect', status: 'ERROR', errorMessage: 'Duplicate Employee ID (already exists in tenant)' },
    { rowNum: 4, empId: 'EMP-2026-008', name: 'Ritesh Deshmukh', dept: 'NonExistentDept', designation: 'Analyst', status: 'ERROR', errorMessage: 'Department code does not match company master' },
  ]);

  const handleSimulateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
      setFileUploaded(true);
      setProcessCompleted(false);
    }
  };

  const handleExecuteImport = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setProcessCompleted(true);
    }, 1500);
  };

  const validCount = previewRows.filter((r) => r.status === 'VALID').length;
  const errorCount = previewRows.filter((r) => r.status === 'ERROR').length;

  return (
    <div>
      <PageHeader
        title="Enterprise Bulk Operations & Import Engine"
        description="High-volume batch operations for bulk employee creation, shift rosters, leave allocations, and biometric punch data with row-level validation."
        breadcrumbs={[{ label: 'Administration' }, { label: 'Bulk Operations' }]}
        actions={
          <Button
            size="sm"
            variant="outline"
            onClick={() => alert('Downloading official enterprise CSV template with pre-validated headers.')}
          >
            <Download className="w-4 h-4 mr-1.5" />
            Download Excel / CSV Template
          </Button>
        }
      />

      {/* Operation Category Selector */}
      <Card className="mb-6 p-6">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
          Select Bulk Batch Operation
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold">
          {[
            { id: 'EMPLOYEE_IMPORT', title: 'Bulk Employee Onboarding', desc: 'Import profiles, contracts, and reporting lines' },
            { id: 'SHIFT_ROSTER', title: 'Bulk Shift & Roster Allocation', desc: 'Assign monthly department rotating schedules' },
            { id: 'ATTENDANCE_PUNCHES', title: 'Biometric Event Ingestion', desc: 'Upload historical device punch logs' },
          ].map((op) => (
            <div
              key={op.id}
              onClick={() => setOperationType(op.id)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                operationType === op.id
                  ? 'bg-primary-50 dark:bg-primary-950/40 border-primary-500 text-primary-900 dark:text-primary-200'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300'
              }`}
            >
              <h4 className="font-bold text-sm mb-1">{op.title}</h4>
              <p className="text-slate-500 dark:text-slate-400 font-normal">{op.desc}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* File Upload Zone */}
      <Card className="mb-6 p-8 text-center border-2 border-dashed border-slate-300 dark:border-slate-750">
        <div className="p-4 bg-primary-50 dark:bg-primary-950 text-primary-600 rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-3">
          <Upload className="w-7 h-7" />
        </div>
        <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1">
          Upload Spreadsheet or CSV Dataset
        </h4>
        <p className="text-xs text-slate-500 max-w-md mx-auto mb-4">
          Upload your validated Excel (.xlsx) or CSV file. Max file size: 50MB (up to 50,000 rows per batch).
        </p>

        <label className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold cursor-pointer shadow-sm transition-colors">
          Browse File to Validate
          <input type="file" accept=".csv,.xlsx" onChange={handleSimulateUpload} className="hidden" />
        </label>

        {fileUploaded && (
          <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-850 rounded-xl inline-flex items-center gap-2 text-xs font-mono text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>File Loaded: {fileName || 'employees_batch_november_2026.csv'}</span>
            <Badge variant="success">Schema Validated</Badge>
          </div>
        )}
      </Card>

      {/* Preview Table & Error Validation Summary */}
      {fileUploaded && (
        <Card className="p-0 overflow-hidden mb-6">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Pre-Execution Preview & Validation Diagnostics
              </h3>
              <p className="text-xs text-slate-500">
                Found {validCount} valid records, <span className="text-rose-600 font-bold">{errorCount} errors detected</span>.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {errorCount > 0 && (
                <Button
                  size="sm"
                  variant="outline"
                  className="text-rose-600 border-rose-300 hover:bg-rose-50"
                  onClick={() => alert('Downloading detailed row-by-row error report CSV.')}
                >
                  <Download className="w-3.5 h-3.5 mr-1" />
                  Download Error Report
                </Button>
              )}
              <Button
                size="sm"
                onClick={handleExecuteImport}
                isLoading={isProcessing}
                disabled={processCompleted}
              >
                <FileCheck className="w-4 h-4 mr-1.5" />
                Commit Valid Records ({validCount})
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-4">Row #</th>
                  <th className="py-3 px-4">Target Employee ID</th>
                  <th className="py-3 px-4">Full Name</th>
                  <th className="py-3 px-4">Department</th>
                  <th className="py-3 px-4">Designation</th>
                  <th className="py-3 px-4">Validation Status</th>
                  <th className="py-3 px-4">Diagnostic Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {previewRows.map((row) => (
                  <tr
                    key={row.rowNum}
                    className={row.status === 'ERROR' ? 'bg-rose-50/50 dark:bg-rose-950/20' : 'hover:bg-slate-50'}
                  >
                    <td className="py-3 px-4 font-mono font-bold text-slate-400">#{row.rowNum}</td>
                    <td className="py-3 px-4 font-mono font-semibold text-primary-600">{row.empId}</td>
                    <td className="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">{row.name}</td>
                    <td className="py-3 px-4">{row.dept}</td>
                    <td className="py-3 px-4 text-slate-500">{row.designation}</td>
                    <td className="py-3 px-4">
                      <Badge variant={row.status === 'VALID' ? 'success' : 'danger'}>
                        {row.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      {row.errorMessage ? (
                        <span className="text-rose-600 font-medium flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5" /> {row.errorMessage}
                        </span>
                      ) : (
                        <span className="text-emerald-600 font-medium flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Ready for commit
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {processCompleted && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border-t border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs flex items-center justify-between">
              <span className="font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Batch processing finished! {validCount} new records committed with full audit logs.
              </span>
              <Button size="sm" variant="outline" onClick={() => setFileUploaded(false)}>
                Process Another Batch
              </Button>
            </div>
          )}
        </Card>
      )}
    </div>
  );
};
