import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import {
  User,
  Briefcase,
  Clock,
  Calendar,
  Banknote,
  FileText,
  ShieldCheck,
  History,
  Phone,
  Mail,
  MapPin,
  Building,
  Upload,
  Download,
  Edit2,
  CheckCircle2,
  CalendarCheck,
  Check,
  X,
} from 'lucide-react';

export const EmployeeDetailPage: React.FC = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const [employee, setEmployee] = useState({
    id: id || 'emp-101',
    employeeNumber: 'EMP-2026-001',
    firstName: 'Ananya',
    lastName: 'Sharma',
    email: 'ananya.sharma@dasatech.com',
    phone: '+91 98765 43210',
    department: 'Software Engineering & AI',
    designation: 'Principal Architect',
    branch: 'Bangalore HQ (Campus 1)',
    reportingManager: 'Karthik Subramanian (VP Engineering)',
    joiningDate: '15-Apr-2023',
    confirmationDate: '15-Oct-2023',
    status: 'CONFIRMED',
    gender: 'Female',
    dob: '28-Aug-1992',
    bloodGroup: 'O+ Positive',
    pan: 'ABCDE1234F',
    uan: '100987654321',
    esi: 'Exempt (Above Statutory Ceiling)',
    bankAccount: 'HDFC Bank ••••••4589 (IFSC: HDFC0001234)',
    ctc: '₹ 38,50,000 / annum',
    grossMonthly: '₹ 3,20,833 / month',
    noticePeriod: '90 Days',
    probationMonths: '6 Months (Completed)',
    employmentType: 'Full-time Permanent',
  });

  const [documents, setDocuments] = useState([
    {
      id: 'doc-1',
      name: 'Signed Employment Contract.pdf',
      date: '15-Apr-2023',
      size: '2.4 MB',
      status: 'VERIFIED',
    },
    {
      id: 'doc-2',
      name: 'Identity Proof (Aadhaar & PAN).pdf',
      date: '15-Apr-2023',
      size: '1.8 MB',
      status: 'VERIFIED',
    },
    {
      id: 'doc-3',
      name: 'Master of Technology Degree Certificate.pdf',
      date: '16-Apr-2023',
      size: '3.1 MB',
      status: 'VERIFIED',
    },
  ]);

  // Edit Profile Modal
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    firstName: employee.firstName,
    lastName: employee.lastName,
    email: employee.email,
    phone: employee.phone,
    department: employee.department,
    designation: employee.designation,
    branch: employee.branch,
    reportingManager: employee.reportingManager,
    status: employee.status,
    ctc: employee.ctc,
  });

  // Upload Document Modal
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    docType: 'EDUCATION',
    docName: '',
  });

  const handleOpenEdit = () => {
    setEditForm({
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email,
      phone: employee.phone,
      department: employee.department,
      designation: employee.designation,
      branch: employee.branch,
      reportingManager: employee.reportingManager,
      status: employee.status,
      ctc: employee.ctc,
    });
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmployee((prev) => ({
      ...prev,
      ...editForm,
    }));
    setIsEditModalOpen(false);
    showToast(`Employee profile updated successfully.`);
  };

  const handleUploadDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadForm.docName.trim()) {
      alert('Please enter document title.');
      return;
    }
    const newDoc = {
      id: `doc-${Date.now()}`,
      name: uploadForm.docName.endsWith('.pdf') ? uploadForm.docName : `${uploadForm.docName}.pdf`,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      size: '1.5 MB',
      status: 'VERIFIED',
    };
    setDocuments((prev) => [newDoc, ...prev]);
    setIsUploadModalOpen(false);
    setUploadForm({ docType: 'EDUCATION', docName: '' });
    showToast(`Document "${newDoc.name}" uploaded to secure vault.`);
  };

  const handleDownloadDoc = (docName: string) => {
    const dummyContent = `Enterprise Vault Document: ${docName}\nOwner: ${employee.firstName} ${employee.lastName} (${employee.employeeNumber})\nSecurity Signature: SHA256-DASA-VERIFIED-${Date.now()}`;
    const blob = new Blob([dummyContent], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = docName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${docName}`);
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'employment', label: 'Employment Details', icon: Briefcase },
    { id: 'attendance', label: 'Attendance & Leaves', icon: Clock },
    { id: 'payroll', label: 'Compensation & Bank', icon: Banknote },
    { id: 'documents', label: 'Document Vault', icon: FileText },
    { id: 'history', label: 'Career Timeline', icon: History },
  ];

  return (
    <div>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-3 border border-slate-700 animate-slide-up">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      <PageHeader
        title={`${employee.firstName} ${employee.lastName}`}
        description={`${employee.designation} • ${employee.employeeNumber} • ${employee.department}`}
        breadcrumbs={[
          { label: 'Core HR', href: '/employees' },
          { label: 'Employee Master', href: '/employees' },
          { label: employee.employeeNumber },
        ]}
        actions={
          <div className="flex items-center gap-2">
            <Badge variant="success" className="px-3 py-1 text-xs">
              {employee.status}
            </Badge>
            <Button variant="outline" size="sm" onClick={handleOpenEdit}>
              <Edit2 className="w-3.5 h-3.5 mr-1.5" />
              Edit Profile
            </Button>
          </div>
        }
      />

      {/* Profile Overview Card */}
      <Card className="mb-6 p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary-600 text-white font-bold text-xl flex items-center justify-center shadow-md">
              {employee.firstName[0]}
              {employee.lastName[0]}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                {employee.firstName} {employee.lastName}
              </h2>
              <p className="text-xs font-semibold text-primary-600 dark:text-primary-400 mt-0.5">
                {employee.designation} • Grade L6
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-2">
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5" /> {employee.email}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" /> {employee.phone}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {employee.branch}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Tabs Navigation */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 mb-6 gap-2 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Panels */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              Personal Information
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Date of Birth:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{employee.dob}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Gender:</span>
                <span className="font-medium">{employee.gender}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Blood Group:</span>
                <span className="font-medium">{employee.bloodGroup}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Nationality:</span>
                <span className="font-medium">Indian</span>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              Corporate & Reporting Hierarchy
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Department:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{employee.department}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Reporting Manager:</span>
                <span className="font-medium text-primary-600">{employee.reportingManager}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Date of Joining:</span>
                <span className="font-medium font-mono">{employee.joiningDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Confirmation Date:</span>
                <span className="font-medium font-mono">{employee.confirmationDate}</span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'employment' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              Contract & Engagement Terms
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Employment Type:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{employee.employmentType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Notice Period:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{employee.noticePeriod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Probation Period:</span>
                <span className="font-medium text-emerald-600">{employee.probationMonths}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Work Shift:</span>
                <span className="font-medium text-primary-600">General Corporate Shift (09:00 - 18:00)</span>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              Work Location & Governance
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Legal Entity:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">Dasa Technologies India Pvt Ltd</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Base Branch:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{employee.branch}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Attendance Method:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">Biometric / GPS Geofenced (250m)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Employment Status:</span>
                <Badge variant="success">{employee.status}</Badge>
              </div>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'attendance' && (
        <div className="space-y-6">
          {/* Leave Quota Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <Card className="p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
              <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">Privilege Leave (PL)</p>
              <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-200 mt-1">14.0 Days</p>
              <p className="text-[10px] text-emerald-600 mt-1">Accrued 1.75/month • Available</p>
            </Card>
            <Card className="p-4 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
              <p className="text-xs font-bold text-blue-800 dark:text-blue-300">Casual Leave (CL)</p>
              <p className="text-2xl font-bold text-blue-700 dark:text-blue-200 mt-1">6.0 Days</p>
              <p className="text-[10px] text-blue-600 mt-1">Non-encashable annual pool</p>
            </Card>
            <Card className="p-4 bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800">
              <p className="text-xs font-bold text-purple-800 dark:text-purple-300">Sick / Medical Leave (SL)</p>
              <p className="text-2xl font-bold text-purple-700 dark:text-purple-200 mt-1">8.0 Days</p>
              <p className="text-[10px] text-purple-600 mt-1">Requires medical certificate {'>'} 2d</p>
            </Card>
            <Card className="p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
              <p className="text-xs font-bold text-amber-800 dark:text-amber-300">Compensatory Off</p>
              <p className="text-2xl font-bold text-amber-700 dark:text-amber-200 mt-1">2.0 Days</p>
              <p className="text-[10px] text-amber-600 mt-1">Valid 60 days from weekend work</p>
            </Card>
          </div>

          {/* Recent Attendance Logs */}
          <Card className="p-0 overflow-hidden">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Recent Daily Attendance & Punch History (November 2026)
              </h3>
            </div>
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase">
                  <th className="py-2.5 px-4">Date</th>
                  <th className="py-2.5 px-4">Check-In</th>
                  <th className="py-2.5 px-4">Check-Out</th>
                  <th className="py-2.5 px-4">Work Hours</th>
                  <th className="py-2.5 px-4">Method</th>
                  <th className="py-2.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {[
                  { date: '27-Nov-2026', in: '09:05 AM', out: '06:12 PM', hrs: '9h 07m', method: 'Biometric Face ID', status: 'Present' },
                  { date: '26-Nov-2026', in: '08:58 AM', out: '06:15 PM', hrs: '9h 17m', method: 'Biometric Face ID', status: 'Present' },
                  { date: '25-Nov-2026', in: '09:12 AM', out: '06:05 PM', hrs: '8h 53m', method: 'GPS Geofenced Web', status: 'Present' },
                  { date: '24-Nov-2026', in: '09:02 AM', out: '06:30 PM', hrs: '9h 28m', method: 'Biometric Face ID', status: 'Present' },
                  { date: '21-Nov-2026', in: '—', out: '—', hrs: '0h 00m', method: 'Leave Portal', status: 'Approved CL' },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-850/50">
                    <td className="py-2.5 px-4 font-mono font-medium">{row.date}</td>
                    <td className="py-2.5 px-4 font-mono text-emerald-600">{row.in}</td>
                    <td className="py-2.5 px-4 font-mono text-blue-600">{row.out}</td>
                    <td className="py-2.5 px-4 font-mono font-bold">{row.hrs}</td>
                    <td className="py-2.5 px-4 text-slate-500">{row.method}</td>
                    <td className="py-2.5 px-4">
                      <Badge variant={row.status.includes('Present') ? 'success' : 'info'}>
                        {row.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      )}

      {activeTab === 'payroll' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              Compensation Structure
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Annual CTC:</span>
                <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">{employee.ctc}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Gross Monthly:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{employee.grossMonthly}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">PF Universal Account (UAN):</span>
                <span className="font-mono font-medium">{employee.uan}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">PAN Card:</span>
                <span className="font-mono font-medium">{employee.pan}</span>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              Salary Bank Account Details
            </h3>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
              <p className="font-bold text-slate-900 dark:text-slate-100">{employee.bankAccount}</p>
              <Badge variant="success">Account Verified & Active</Badge>
              <p className="text-[11px] text-slate-500 pt-2">
                Automated NEFT/RTGS bank disbursement file mapped.
              </p>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'documents' && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Document Vault (Encrypted & Pre-Signed)
            </h3>
            <Button size="sm" variant="outline" onClick={() => setIsUploadModalOpen(true)}>
              <Upload className="w-3.5 h-3.5 mr-1.5" />
              Upload Document
            </Button>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {documents.map((doc) => (
              <div key={doc.id} className="py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary-600" />
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{doc.name}</p>
                    <p className="text-[11px] text-slate-400">
                      {doc.date} • {doc.size}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="success">{doc.status}</Badge>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-primary-600 hover:text-primary-700 flex items-center gap-1"
                    onClick={() => handleDownloadDoc(doc.name)}
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeTab === 'history' && (
        <Card>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-6">
            Career Movement & Promotion History
          </h3>
          <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
            <div className="relative">
              <div className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-primary-600 ring-4 ring-primary-100 dark:ring-primary-950"></div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                Promotion to Principal Architect
              </p>
              <p className="text-[11px] text-slate-400">
                01-Apr-2025 • Grade L6 elevation recommended by Karthik Subramanian
              </p>
            </div>
            <div className="relative">
              <div className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700"></div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Probation Confirmation</p>
              <p className="text-[11px] text-slate-400">15-Oct-2023 • Formal confirmation as Lead Architect</p>
            </div>
            <div className="relative">
              <div className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700"></div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Joined Dasa Technologies</p>
              <p className="text-[11px] text-slate-400">15-Apr-2023 • Onboarded at Bangalore HQ</p>
            </div>
          </div>
        </Card>
      )}

      {/* EDIT PROFILE MODAL */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Employee Profile"
        maxWidth="xl"
      >
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                First Name *
              </label>
              <input
                type="text"
                required
                value={editForm.firstName}
                onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Last Name *
              </label>
              <input
                type="text"
                required
                value={editForm.lastName}
                onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Work Email *
              </label>
              <input
                type="email"
                required
                value={editForm.email}
                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={editForm.phone}
                onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Department
              </label>
              <select
                value={editForm.department}
                onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
              >
                <option value="Software Engineering & AI">Software Engineering & AI</option>
                <option value="Manufacturing & Operations">Manufacturing & Operations</option>
                <option value="Global Enterprise Sales">Global Enterprise Sales</option>
                <option value="Human Capital & Governance">Human Capital & Governance</option>
                <option value="Quality Assurance & ISO Compliance">Quality Assurance & ISO Compliance</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Designation Title
              </label>
              <input
                type="text"
                value={editForm.designation}
                onChange={(e) => setEditForm({ ...editForm, designation: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Branch Location
              </label>
              <input
                type="text"
                value={editForm.branch}
                onChange={(e) => setEditForm({ ...editForm, branch: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Employment Status
              </label>
              <select
                value={editForm.status}
                onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
              >
                <option value="CONFIRMED">CONFIRMED</option>
                <option value="ACTIVE">ACTIVE</option>
                <option value="PROBATION">PROBATION</option>
                <option value="NOTICE_PERIOD">NOTICE PERIOD</option>
                <option value="SEPARATED">SEPARATED</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>

      {/* UPLOAD DOCUMENT MODAL */}
      <Modal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        title="Upload Verification Document"
        maxWidth="md"
      >
        <form onSubmit={handleUploadDocument} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Document Category *
            </label>
            <select
              value={uploadForm.docType}
              onChange={(e) => setUploadForm({ ...uploadForm, docType: e.target.value })}
              className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
            >
              <option value="EDUCATION">Education Degree / Marksheet</option>
              <option value="GOVERNMENT_ID">Government Identity (Passport, PAN, Aadhaar)</option>
              <option value="PREVIOUS_EXPERIENCE">Relieving Letter / Experience Certificate</option>
              <option value="TAX_DECLARATION">Tax Proof (Form 12BB / 80C Investment)</option>
              <option value="OTHER">Other Compliance Document</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Document Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Previous Employer Relieving Letter.pdf"
              value={uploadForm.docName}
              onChange={(e) => setUploadForm({ ...uploadForm, docName: e.target.value })}
              className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
            />
          </div>

          <div className="p-4 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl text-center">
            <Upload className="w-8 h-8 text-primary-500 mx-auto mb-2" />
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Drag and drop files here, or browse
            </p>
            <p className="text-[10px] text-slate-400 mt-1">
              Supported formats: PDF, PNG, JPG (Encrypted AES-256 upon ingestion)
            </p>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsUploadModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Upload & Verify
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
