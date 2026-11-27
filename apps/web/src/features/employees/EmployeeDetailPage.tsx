import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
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
} from 'lucide-react';

export const EmployeeDetailPage: React.FC = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');

  const employee = {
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
      <PageHeader
        title={`${employee.firstName} ${employee.lastName}`}
        description={`${employee.designation} • ${employee.employeeNumber} • ${employee.department}`}
        breadcrumbs={[
          { label: 'Core HR', href: '/employees' },
          { label: 'Employee Master', href: '/employees' },
          { label: employee.employeeNumber },
        ]}
        actions={
          <>
            <Badge variant="success" className="px-3 py-1 text-xs">
              {employee.status}
            </Badge>
            <Button variant="outline" size="sm">
              Edit Profile
            </Button>
          </>
        }
      />

      {/* Profile Overview Card */}
      <Card className="mb-6 p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary-600 text-white font-bold text-xl flex items-center justify-center shadow-md">
              {employee.firstName[0]}{employee.lastName[0]}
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
            <Button size="sm" variant="outline">Upload Document</Button>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {[
              { name: 'Signed Employment Contract.pdf', date: '15-Apr-2023', size: '2.4 MB', status: 'VERIFIED' },
              { name: 'Identity Proof (Aadhaar & PAN).pdf', date: '15-Apr-2023', size: '1.8 MB', status: 'VERIFIED' },
              { name: 'Master of Technology Degree Certificate.pdf', date: '16-Apr-2023', size: '3.1 MB', status: 'VERIFIED' },
            ].map((doc, idx) => (
              <div key={idx} className="py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary-600" />
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{doc.name}</p>
                    <p className="text-[11px] text-slate-400">{doc.date} • {doc.size}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="success">{doc.status}</Badge>
                  <Button size="sm" variant="ghost" className="text-primary-600">Download</Button>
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
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Promotion to Principal Architect</p>
              <p className="text-[11px] text-slate-400">01-Apr-2025 • Grade L6 elevation recommended by Karthik Subramanian</p>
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
    </div>
  );
};
