import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import {
  FileCheck2,
  FileX2,
  Clock,
  AlertTriangle,
  Eye,
  CheckCircle2,
  XCircle,
  Filter,
  Download,
  Search,
  ExternalLink,
} from 'lucide-react';

interface VerificationDoc {
  id: string;
  empId: string;
  employeeName: string;
  department: string;
  documentType: string;
  fileName: string;
  fileSize: string;
  uploadedAt: string;
  expiryDate?: string;
  status: 'PENDING' | 'VERIFIED' | 'REJECTED';
  rejectionReason?: string;
}

export const DocumentVerificationPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ALL' | 'PENDING' | 'VERIFIED' | 'REJECTED' | 'EXPIRING'>('PENDING');
  const [selectedDoc, setSelectedDoc] = useState<VerificationDoc | null>(null);
  const [rejectReasonInput, setRejectReasonInput] = useState('');
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);

  const [documents, setDocuments] = useState<VerificationDoc[]>([
    {
      id: 'doc-101',
      empId: 'EMP-2026-001',
      employeeName: 'Ananya Sharma',
      department: 'Software Engineering & AI',
      documentType: 'PAN_CARD',
      fileName: 'ananya_pan_card.pdf',
      fileSize: '1.4 MB',
      uploadedAt: '2026-11-20',
      status: 'VERIFIED',
    },
    {
      id: 'doc-102',
      empId: 'EMP-2026-002',
      employeeName: 'Vikramaditya Rathore',
      department: 'Manufacturing Operations',
      documentType: 'DEGREE_CERTIFICATE',
      fileName: 'btech_degree_provisional.pdf',
      fileSize: '2.8 MB',
      uploadedAt: '2026-11-25',
      status: 'PENDING',
    },
    {
      id: 'doc-103',
      empId: 'EMP-2026-003',
      employeeName: 'Priya Sundaram',
      department: 'Sales & Client Accounts',
      documentType: 'PASSPORT',
      fileName: 'passport_scan_pages.pdf',
      fileSize: '3.1 MB',
      uploadedAt: '2026-11-22',
      expiryDate: '2027-01-15',
      status: 'VERIFIED',
    },
    {
      id: 'doc-104',
      empId: 'EMP-2026-004',
      employeeName: 'Rohan Deshmukh',
      department: 'Finance & Compliance',
      documentType: 'EXPERIENCE_LETTER',
      fileName: 'tcs_relieving_letter.pdf',
      fileSize: '950 KB',
      uploadedAt: '2026-11-26',
      status: 'PENDING',
    },
    {
      id: 'doc-105',
      empId: 'EMP-2026-005',
      employeeName: 'Sunita Rao',
      department: 'Quality Assurance',
      documentType: 'BANK_CHEQUE',
      fileName: 'cancelled_cheque_hdfc.jpg',
      fileSize: '420 KB',
      uploadedAt: '2026-11-24',
      status: 'REJECTED',
      rejectionReason: 'Account number blurry and illegible on photocopy.',
    },
  ]);

  const handleApprove = (docId: string) => {
    setDocuments((prev) =>
      prev.map((d) => (d.id === docId ? { ...d, status: 'VERIFIED', rejectionReason: undefined } : d))
    );
  };

  const handleOpenReject = (doc: VerificationDoc) => {
    setSelectedDoc(doc);
    setRejectReasonInput('');
    setIsRejectModalOpen(true);
  };

  const handleConfirmReject = () => {
    if (!selectedDoc || !rejectReasonInput) return;
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === selectedDoc.id
          ? { ...d, status: 'REJECTED', rejectionReason: rejectReasonInput }
          : d
      )
    );
    setIsRejectModalOpen(false);
    setSelectedDoc(null);
  };

  const filteredDocs = documents.filter((d) => {
    if (activeTab === 'ALL') return true;
    if (activeTab === 'EXPIRING') return !!d.expiryDate;
    return d.status === activeTab;
  });

  const pendingCount = documents.filter((d) => d.status === 'PENDING').length;

  return (
    <div>
      <PageHeader
        title="Document Verification & Vault Master"
        description="Maker-checker document verification queue with preview inspections, compliance sign-offs, rejection logs, and expiration alerts."
        breadcrumbs={[
          { label: 'Core HR', href: '/employees' },
          { label: 'Document Verification' },
        ]}
      />

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 border-b border-slate-200 dark:border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('PENDING')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${
            activeTab === 'PENDING'
              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          Pending Review
          <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-amber-200 text-amber-900 dark:bg-amber-900 dark:text-amber-200 font-bold">
            {pendingCount}
          </span>
        </button>
        <button
          onClick={() => setActiveTab('ALL')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
            activeTab === 'ALL'
              ? 'bg-primary-100 text-primary-800 dark:bg-primary-950/50 dark:text-primary-300'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
          }`}
        >
          All Documents ({documents.length})
        </button>
        <button
          onClick={() => setActiveTab('VERIFIED')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${
            activeTab === 'VERIFIED'
              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
          }`}
        >
          <FileCheck2 className="w-3.5 h-3.5" />
          Verified
        </button>
        <button
          onClick={() => setActiveTab('REJECTED')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${
            activeTab === 'REJECTED'
              ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
          }`}
        >
          <FileX2 className="w-3.5 h-3.5" />
          Rejected
        </button>
        <button
          onClick={() => setActiveTab('EXPIRING')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${
            activeTab === 'EXPIRING'
              ? 'bg-purple-100 text-purple-800 dark:bg-purple-950/50 dark:text-purple-300'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
          }`}
        >
          <AlertTriangle className="w-3.5 h-3.5" />
          Expiring Soon
        </button>
      </div>

      {/* Verification Queue Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-semibold">
                <th className="py-3 px-4">Employee</th>
                <th className="py-3 px-4">Document Type</th>
                <th className="py-3 px-4">File Name & Size</th>
                <th className="py-3 px-4">Uploaded Date</th>
                <th className="py-3 px-4">Verification Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredDocs.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/50">
                  <td className="py-3 px-4">
                    <div className="font-semibold text-slate-800 dark:text-slate-100">{doc.employeeName}</div>
                    <div className="text-[11px] text-slate-400">{doc.empId} • {doc.department}</div>
                  </td>
                  <td className="py-3 px-4 font-mono font-medium text-slate-700 dark:text-slate-300">
                    {doc.documentType}
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-slate-800 dark:text-slate-200 flex items-center gap-1">
                      {doc.fileName}
                      <ExternalLink className="w-3 h-3 text-slate-400" />
                    </div>
                    <div className="text-[11px] text-slate-400">{doc.fileSize}</div>
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                    {doc.uploadedAt}
                    {doc.expiryDate && (
                      <div className="text-[10px] text-purple-600 dark:text-purple-400">Exp: {doc.expiryDate}</div>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    {doc.status === 'VERIFIED' && <Badge variant="success">Verified</Badge>}
                    {doc.status === 'PENDING' && <Badge variant="warning">Pending Review</Badge>}
                    {doc.status === 'REJECTED' && (
                      <div>
                        <Badge variant="danger">Rejected</Badge>
                        {doc.rejectionReason && (
                          <div className="text-[10px] text-rose-500 max-w-xs truncate mt-0.5">
                            {doc.rejectionReason}
                          </div>
                        )}
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end space-x-1.5">
                      {doc.status === 'PENDING' ? (
                        <>
                          <Button
                            size="sm"
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] py-1 px-2.5 h-auto"
                            onClick={() => handleApprove(doc.id)}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-rose-600 border-rose-200 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-[11px] py-1 px-2.5 h-auto"
                            onClick={() => handleOpenReject(doc)}
                          >
                            <XCircle className="w-3.5 h-3.5 mr-1" />
                            Reject
                          </Button>
                        </>
                      ) : (
                        <Button variant="ghost" size="sm" className="text-xs">
                          <Eye className="w-3.5 h-3.5 mr-1" />
                          View
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Reject Modal with Mandatory Reason */}
      {isRejectModalOpen && selectedDoc && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="max-w-md w-full p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center text-rose-600">
              <FileX2 className="w-4 h-4 mr-2" />
              Reject Document Verification
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Rejecting verification for <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedDoc.fileName}</span> submitted by {selectedDoc.employeeName}.
            </p>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Mandatory Rejection Justification *
              </label>
              <textarea
                value={rejectReasonInput}
                onChange={(e) => setRejectReasonInput(e.target.value)}
                placeholder="Specify reason for employee correction (e.g. illegible photocopy, wrong name, expired)..."
                rows={3}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
              />
            </div>
            <div className="flex justify-end space-x-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <Button variant="outline" size="sm" onClick={() => setIsRejectModalOpen(false)}>
                Cancel
              </Button>
              <Button
                size="sm"
                className="bg-rose-600 hover:bg-rose-700 text-white"
                disabled={!rejectReasonInput.trim()}
                onClick={handleConfirmReject}
              >
                Confirm Rejection
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
