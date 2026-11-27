import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { EmployeeCreateModal } from './EmployeeCreateModal';
import { useNavigate } from 'react-router-dom';
import {
  UserPlus,
  Search,
  Filter,
  Download,
  Eye,
  Edit2,
  Trash2,
  CheckCircle2,
  Briefcase,
  MapPin,
  Calendar,
  Phone,
  Mail,
  CreditCard,
  ShieldCheck,
  User,
  Heart,
  FileText,
} from 'lucide-react';
import { EmploymentStatus } from '@dasa/hrms-contracts';

export interface EmployeeDirectoryItem {
  id: string;
  employeeNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  branch: string;
  reportingManager: string;
  employmentType: string;
  joiningDate: string;
  status: EmploymentStatus;
  avatarInitials: string;

  // Demographics
  dateOfBirth?: string;
  gender?: string;
  maritalStatus?: string;
  bloodGroup?: string;
  currentAddress?: string;
  permanentAddress?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;

  // Bank & Statutory
  pan?: string;
  aadhaar?: string;
  uan?: string;
  esic?: string;
  bankName?: string;
  accountNumber?: string;
  ifscCode?: string;
}

export const EmployeeListPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [departmentFilter, setDepartmentFilter] = useState('ALL');

  // Modals
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedEmployeeForView, setSelectedEmployeeForView] = useState<EmployeeDirectoryItem | null>(null);
  const [selectedEmployeeForEdit, setSelectedEmployeeForEdit] = useState<EmployeeDirectoryItem | null>(null);
  const [profileActiveTab, setProfileActiveTab] = useState<'work' | 'personal' | 'bank' | 'leave'>('work');

  // Toast
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 3500);
  };

  const [employees, setEmployees] = useState<EmployeeDirectoryItem[]>([
    {
      id: 'emp-101',
      employeeNumber: 'EMP-2026-001',
      firstName: 'Ananya',
      lastName: 'Sharma',
      email: 'ananya.sharma@dasatech.com',
      phone: '+91 98450 11001',
      department: 'Software Engineering & AI',
      designation: 'Principal Architect',
      branch: 'Bangalore HQ',
      reportingManager: 'Karthik Subramanian',
      employmentType: 'PERMANENT',
      joiningDate: '2023-04-15',
      status: 'CONFIRMED' as EmploymentStatus,
      avatarInitials: 'AS',
      dateOfBirth: '1992-06-18',
      gender: 'FEMALE',
      maritalStatus: 'MARRIED',
      bloodGroup: 'O_POSITIVE',
      currentAddress: 'Flat 402, Prestige Palms, Outer Ring Road, Bangalore - 560103',
      permanentAddress: 'Flat 402, Prestige Palms, Outer Ring Road, Bangalore - 560103',
      emergencyContactName: 'Deepak Sharma (Spouse)',
      emergencyContactPhone: '+91 98450 99001',
      pan: 'ABCDE1234F',
      aadhaar: 'XXXX-XXXX-4512',
      uan: '101099887711',
      bankName: 'HDFC Bank Ltd',
      accountNumber: '409988220001',
      ifscCode: 'HDFC0001234',
    },
    {
      id: 'emp-102',
      employeeNumber: 'EMP-2026-002',
      firstName: 'Vikramaditya',
      lastName: 'Rathore',
      email: 'vikram.rathore@dasatech.com',
      phone: '+91 94440 22002',
      department: 'Manufacturing & Operations',
      designation: 'Production Line Lead',
      branch: 'Chennai Plant',
      reportingManager: 'Sunil Patil',
      employmentType: 'PERMANENT',
      joiningDate: '2024-02-01',
      status: 'ACTIVE' as EmploymentStatus,
      avatarInitials: 'VR',
      dateOfBirth: '1989-11-24',
      gender: 'MALE',
      maritalStatus: 'MARRIED',
      bloodGroup: 'B_POSITIVE',
      currentAddress: 'Plot 45, Oragadam Industrial Road, Chennai - 602105',
      emergencyContactName: 'Meenakshi Rathore (Spouse)',
      emergencyContactPhone: '+91 94440 88002',
      pan: 'BCDEF2345G',
      aadhaar: 'XXXX-XXXX-8921',
      uan: '101099887722',
      bankName: 'ICICI Bank Ltd',
      accountNumber: '001122334455',
      ifscCode: 'ICIC0005678',
    },
    {
      id: 'emp-103',
      employeeNumber: 'EMP-2026-003',
      firstName: 'Priya',
      lastName: 'Sundaram',
      email: 'priya.sundaram@dasatech.com',
      phone: '+91 98200 33003',
      department: 'Global Enterprise Sales',
      designation: 'Account Director',
      branch: 'Mumbai Hub',
      reportingManager: 'Rohan Mehra',
      employmentType: 'PERMANENT',
      joiningDate: '2025-08-10',
      status: 'PROBATION' as EmploymentStatus,
      avatarInitials: 'PS',
      dateOfBirth: '1996-03-12',
      gender: 'FEMALE',
      maritalStatus: 'SINGLE',
      bloodGroup: 'A_POSITIVE',
      currentAddress: 'Bandra Kurla Complex, Bandra East, Mumbai - 400051',
      emergencyContactName: 'R. Sundaram (Father)',
      emergencyContactPhone: '+91 98200 77003',
      pan: 'CDEFG3456H',
      aadhaar: 'XXXX-XXXX-3341',
      uan: '101099887733',
      bankName: 'HDFC Bank Ltd',
      accountNumber: '409988220033',
      ifscCode: 'HDFC0001234',
    },
    {
      id: 'emp-104',
      employeeNumber: 'EMP-2026-004',
      firstName: 'Rahul',
      lastName: 'Nambiar',
      email: 'rahul.nambiar@dasatech.com',
      phone: '+91 98450 44004',
      department: 'Quality Assurance & ISO',
      designation: 'Lead SDET',
      branch: 'Bangalore HQ',
      reportingManager: 'Alok Nath',
      employmentType: 'PERMANENT',
      joiningDate: '2024-11-20',
      status: 'CONFIRMED' as EmploymentStatus,
      avatarInitials: 'RN',
      dateOfBirth: '1993-09-08',
      gender: 'MALE',
      maritalStatus: 'SINGLE',
      bloodGroup: 'AB_POSITIVE',
      currentAddress: 'HSR Layout Sector 2, Bangalore - 560102',
      emergencyContactName: 'K. Nambiar (Mother)',
      emergencyContactPhone: '+91 98450 66004',
      pan: 'DEFGH4567J',
      aadhaar: 'XXXX-XXXX-9912',
      uan: '101099887744',
      bankName: 'State Bank of India',
      accountNumber: '309988776655',
      ifscCode: 'SBIN0004567',
    },
    {
      id: 'emp-105',
      employeeNumber: 'EMP-2026-005',
      firstName: 'Deepak',
      lastName: 'Choudhary',
      email: 'deepak.c@dasatech.com',
      phone: '+91 98450 55005',
      department: 'Human Capital & Governance',
      designation: 'Payroll Specialist',
      branch: 'Bangalore HQ',
      reportingManager: 'Meera Iyer',
      employmentType: 'PERMANENT',
      joiningDate: '2026-01-05',
      status: 'PROBATION' as EmploymentStatus,
      avatarInitials: 'DC',
      dateOfBirth: '1997-12-04',
      gender: 'MALE',
      maritalStatus: 'SINGLE',
      bloodGroup: 'O_POSITIVE',
      currentAddress: 'Koramangala 4th Block, Bangalore - 560034',
      emergencyContactName: 'Anita Choudhary (Mother)',
      emergencyContactPhone: '+91 98450 88005',
      pan: 'EFGHI5678K',
      aadhaar: 'XXXX-XXXX-7721',
      uan: '101099887755',
      bankName: 'HDFC Bank Ltd',
      accountNumber: '409988220055',
      ifscCode: 'HDFC0001234',
    },
  ]);

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.employeeNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || emp.status === statusFilter;
    const matchesDept = departmentFilter === 'ALL' || emp.department === departmentFilter;
    return matchesSearch && matchesStatus && matchesDept;
  });

  const getStatusBadge = (status: EmploymentStatus) => {
    switch (status) {
      case 'CONFIRMED':
      case 'ACTIVE':
        return <Badge variant="success">{status}</Badge>;
      case 'PROBATION':
      case 'PRE_BOARDING':
        return <Badge variant="warning">{status}</Badge>;
      case 'RESIGNED':
      case 'NOTICE_PERIOD':
        return <Badge variant="info">{status}</Badge>;
      case 'TERMINATED':
      case 'EXITED':
        return <Badge variant="danger">{status}</Badge>;
      default:
        return <Badge variant="neutral">{status}</Badge>;
    }
  };

  // Add Employee Handler
  const handleEmployeeCreated = (newEmp: EmployeeDirectoryItem) => {
    setEmployees((prev) => [newEmp, ...prev]);
    setIsCreateModalOpen(false);
    showToast(`Employee ${newEmp.firstName} ${newEmp.lastName} (${newEmp.employeeNumber}) onboarded!`);
  };

  // Edit Employee Handler
  const handleSaveEditEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmployeeForEdit) return;

    setEmployees((prev) =>
      prev.map((emp) => (emp.id === selectedEmployeeForEdit.id ? selectedEmployeeForEdit : emp))
    );
    showToast(`Employee profile updated for ${selectedEmployeeForEdit.firstName} ${selectedEmployeeForEdit.lastName}!`);
    setSelectedEmployeeForEdit(null);
  };

  // Delete / Archive Handler
  const handleDeleteEmployee = (id: string, name: string) => {
    if (confirm(`Confirm separation / removal of ${name}?`)) {
      setEmployees((prev) => prev.filter((e) => e.id !== id));
      showToast(`Employee ${name} separated from directory.`);
    }
  };

  // Export Directory as Real CSV
  const handleExportDirectory = () => {
    const headers = [
      'Employee Code',
      'First Name',
      'Last Name',
      'Official Email',
      'Mobile Phone',
      'Department',
      'Designation',
      'Branch',
      'Reporting Manager',
      'Joining Date',
      'Employment Status',
      'PAN',
      'UAN',
      'Bank Name',
      'Account Number',
      'IFSC',
    ];

    const rows = employees.map((e) => [
      e.employeeNumber,
      e.firstName,
      e.lastName,
      e.email,
      e.phone,
      e.department,
      e.designation,
      e.branch,
      e.reportingManager,
      e.joiningDate,
      e.status,
      e.pan || '',
      e.uan || '',
      e.bankName || '',
      e.accountNumber || '',
      e.ifscCode || '',
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.map((val) => `"${val}"`).join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Dasa_Employee_Directory_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Employee directory CSV exported successfully!');
  };

  return (
    <div>
      {/* Toast Notification */}
      {successToast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-xl text-xs font-semibold animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-4 h-4" />
          <span>{successToast}</span>
        </div>
      )}

      <PageHeader
        title="Employee Information Master"
        description="Comprehensive enterprise workforce directory with lifecycle tracking, role assignments, and personal records."
        breadcrumbs={[{ label: 'Core HR' }, { label: 'Employee Master' }]}
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleExportDirectory}>
              <Download className="w-4 h-4 mr-1.5" />
              Export Directory (CSV)
            </Button>
            <Button size="sm" onClick={() => setIsCreateModalOpen(true)}>
              <UserPlus className="w-4 h-4 mr-1.5" />
              Add Employee
            </Button>
          </div>
        }
      />

      {/* Filter and Search Bar */}
      <Card className="p-4 mb-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, employee ID, role, department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-slate-800 dark:text-slate-200"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            {/* Department Filter */}
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-lg text-xs px-3 py-2 text-slate-700 dark:text-slate-300 focus:outline-none"
            >
              <option value="ALL">All Departments</option>
              <option value="Software Engineering & AI">Software Engineering & AI</option>
              <option value="Manufacturing & Operations">Manufacturing & Operations</option>
              <option value="Global Enterprise Sales">Global Enterprise Sales</option>
              <option value="Human Capital & Governance">Human Capital & Governance</option>
              <option value="Quality Assurance & ISO">Quality Assurance & ISO</option>
            </select>

            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-lg text-xs px-3 py-2 text-slate-700 dark:text-slate-300 focus:outline-none"
              >
                <option value="ALL">All Statuses</option>
                <option value="ACTIVE">Active</option>
                <option value="CONFIRMED">Confirmed</option>
                <option value="PROBATION">Probation</option>
                <option value="NOTICE_PERIOD">Notice Period</option>
              </select>
            </div>
            <span className="text-xs text-slate-500 font-medium">
              Showing {filteredEmployees.length} of {employees.length}
            </span>
          </div>
        </div>
      </Card>

      {/* Responsive Employee Table */}
      <Card className="p-0 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-850/50 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-4">Employee</th>
                <th className="py-3 px-4">ID & Role</th>
                <th className="py-3 px-4">Department & Branch</th>
                <th className="py-3 px-4">Reporting Manager</th>
                <th className="py-3 px-4">Joining Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredEmployees.map((emp) => (
                <tr
                  key={emp.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-850/50 transition-colors cursor-pointer group"
                  onClick={() => setSelectedEmployeeForView(emp)}
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-950/60 text-primary-700 dark:text-primary-400 font-bold text-xs flex items-center justify-center shrink-0 shadow-2xs">
                        {emp.avatarInitials}
                      </div>
                      <div>
                        <span className="font-bold text-slate-900 dark:text-slate-100 block group-hover:text-primary-600 transition-colors">
                          {emp.firstName} {emp.lastName}
                        </span>
                        <span className="text-[11px] text-slate-400 block">{emp.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-mono font-medium text-slate-900 dark:text-slate-100 block">
                      {emp.employeeNumber}
                    </span>
                    <span className="text-slate-500 block">{emp.designation}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-slate-800 dark:text-slate-200 font-medium block">{emp.department}</span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-slate-400" /> {emp.branch}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300 font-medium">
                    {emp.reportingManager}
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{emp.joiningDate}</td>
                  <td className="py-3 px-4">{getStatusBadge(emp.status)}</td>
                  <td className="py-3 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => setSelectedEmployeeForView(emp)}
                        className="p-1.5 text-slate-400 hover:text-primary-600 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-950/40"
                        title="View Full Profile 360"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setSelectedEmployeeForEdit({ ...emp })}
                        className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                        title="Edit Employee Information"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteEmployee(emp.id, `${emp.firstName} ${emp.lastName}`)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/30"
                        title="Separate / Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-slate-400 text-xs">
                    No employees matching the search filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* CREATE MODAL */}
      <EmployeeCreateModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreated={handleEmployeeCreated}
        onOpenFullWizard={() => {
          setIsCreateModalOpen(false);
          navigate('/employees/new');
        }}
      />

      {/* VIEW MODAL: ZOHO PEOPLE EMPLOYEE 360 */}
      <Modal
        isOpen={!!selectedEmployeeForView}
        onClose={() => setSelectedEmployeeForView(null)}
        title=""
        maxWidth="2xl"
      >
        {selectedEmployeeForView && (
          <div className="space-y-5 text-xs -mt-2">
            {/* Header Hero Banner */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-200 dark:border-slate-750">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-primary-600 text-white font-bold text-lg flex items-center justify-center shadow-md">
                  {selectedEmployeeForView.avatarInitials}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {selectedEmployeeForView.firstName} {selectedEmployeeForView.lastName}
                    </h3>
                    {getStatusBadge(selectedEmployeeForView.status)}
                  </div>
                  <p className="text-primary-600 font-semibold">{selectedEmployeeForView.designation}</p>
                  <p className="text-slate-500 font-mono text-[11px] mt-0.5">
                    {selectedEmployeeForView.employeeNumber} • {selectedEmployeeForView.department}
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const emp = selectedEmployeeForView;
                  setSelectedEmployeeForView(null);
                  setSelectedEmployeeForEdit({ ...emp });
                }}
              >
                <Edit2 className="w-3.5 h-3.5 mr-1" /> Edit Profile
              </Button>
            </div>

            {/* Profile Navigation Tabs */}
            <div className="flex border-b border-slate-200 dark:border-slate-800 space-x-6 font-semibold pb-2">
              <button
                onClick={() => setProfileActiveTab('work')}
                className={`pb-1 flex items-center gap-1.5 border-b-2 transition-colors ${
                  profileActiveTab === 'work' ? 'border-primary-600 text-primary-600' : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" /> Work Overview
              </button>
              <button
                onClick={() => setProfileActiveTab('personal')}
                className={`pb-1 flex items-center gap-1.5 border-b-2 transition-colors ${
                  profileActiveTab === 'personal' ? 'border-primary-600 text-primary-600' : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                <User className="w-3.5 h-3.5" /> Personal Details
              </button>
              <button
                onClick={() => setProfileActiveTab('bank')}
                className={`pb-1 flex items-center gap-1.5 border-b-2 transition-colors ${
                  profileActiveTab === 'bank' ? 'border-primary-600 text-primary-600' : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                <CreditCard className="w-3.5 h-3.5" /> Bank & Statutory
              </button>
              <button
                onClick={() => setProfileActiveTab('leave')}
                className={`pb-1 flex items-center gap-1.5 border-b-2 transition-colors ${
                  profileActiveTab === 'leave' ? 'border-primary-600 text-primary-600' : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" /> Leave & Attendance
              </button>
            </div>

            {/* TAB: WORK OVERVIEW */}
            {profileActiveTab === 'work' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                <div className="space-y-2">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Official Email</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100 flex items-center gap-1.5 mt-0.5">
                      <Mail className="w-3.5 h-3.5 text-primary-600" /> {selectedEmployeeForView.email}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Primary Contact Phone</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100 flex items-center gap-1.5 mt-0.5">
                      <Phone className="w-3.5 h-3.5 text-emerald-600" /> {selectedEmployeeForView.phone}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Operational Branch</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100 flex items-center gap-1.5 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-rose-500" /> {selectedEmployeeForView.branch}
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Reporting Manager</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100 mt-0.5 block">
                      {selectedEmployeeForView.reportingManager}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Date of Joining</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100 mt-0.5 block">
                      {selectedEmployeeForView.joiningDate}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Employment Agreement</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100 mt-0.5 block">
                      {selectedEmployeeForView.employmentType}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: PERSONAL DETAILS */}
            {profileActiveTab === 'personal' && (
              <div className="space-y-3 bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Date of Birth</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100 block mt-0.5">
                      {selectedEmployeeForView.dateOfBirth || '15 May 1995'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Gender</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100 block mt-0.5">
                      {selectedEmployeeForView.gender || 'MALE'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Blood Group</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100 block mt-0.5">
                      {selectedEmployeeForView.bloodGroup || 'O+'}
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Current Residence</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200 block mt-0.5">
                    {selectedEmployeeForView.currentAddress || 'Bellandur Outer Ring Road, Bangalore - 560103'}
                  </span>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Emergency Contact Person</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200 block mt-0.5">
                    {selectedEmployeeForView.emergencyContactName || 'Family Member'} ({selectedEmployeeForView.emergencyContactPhone || '+91 98450 99887'})
                  </span>
                </div>
              </div>
            )}

            {/* TAB: BANK & STATUTORY */}
            {profileActiveTab === 'bank' && (
              <div className="space-y-3 bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Income Tax PAN</span>
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 block mt-0.5">
                      {selectedEmployeeForView.pan || 'ABCDE1234F'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Aadhaar Token</span>
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 block mt-0.5">
                      {selectedEmployeeForView.aadhaar || 'XXXX-XXXX-9912'}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">EPF Universal Account (UAN)</span>
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 block mt-0.5">
                      {selectedEmployeeForView.uan || '101099887711'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Bank Name & Branch</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100 block mt-0.5">
                      {selectedEmployeeForView.bankName || 'HDFC Bank Ltd'}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Salary Account Number</span>
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 block mt-0.5">
                      {selectedEmployeeForView.accountNumber || '409988220011'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">IFSC Code</span>
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 block mt-0.5">
                      {selectedEmployeeForView.ifscCode || 'HDFC0001234'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: LEAVE & ATTENDANCE */}
            {profileActiveTab === 'leave' && (
              <div className="space-y-3 bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                <span className="font-bold text-slate-900 dark:text-slate-100 block">Annual Leave Balances (FY 2026-27)</span>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-lg">
                    <span className="text-[10px] font-bold text-emerald-700 uppercase">Privilege Leave</span>
                    <p className="text-lg font-bold text-emerald-800 mt-0.5">14 Days</p>
                    <span className="text-[10px] text-emerald-600">4 consumed / 18</span>
                  </div>
                  <div className="p-2.5 bg-primary-50 dark:bg-primary-950/40 border border-primary-200 dark:border-primary-800 rounded-lg">
                    <span className="text-[10px] font-bold text-primary-700 uppercase">Casual Leave</span>
                    <p className="text-lg font-bold text-primary-800 mt-0.5">10 Days</p>
                    <span className="text-[10px] text-primary-600">2 consumed / 12</span>
                  </div>
                  <div className="p-2.5 bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 rounded-lg">
                    <span className="text-[10px] font-bold text-purple-700 uppercase">Sick Leave</span>
                    <p className="text-lg font-bold text-purple-800 mt-0.5">9 Days</p>
                    <span className="text-[10px] text-purple-600">1 consumed / 10</span>
                  </div>
                </div>
                <div className="mt-2 p-2 bg-slate-50 dark:bg-slate-850 rounded border border-slate-200 dark:border-slate-750 text-slate-500 text-[11px] flex justify-between">
                  <span>Attendance Compliance: <strong>98.4% Present</strong></span>
                  <span>Average In-Time: <strong>09:08 AM</strong></span>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* EDIT EMPLOYEE MODAL */}
      <Modal
        isOpen={!!selectedEmployeeForEdit}
        onClose={() => setSelectedEmployeeForEdit(null)}
        title={`Edit Employee Profile: ${selectedEmployeeForEdit?.firstName || ''} ${selectedEmployeeForEdit?.lastName || ''}`}
        description="Update role designation, department hierarchy, reporting manager, and active employment status."
        maxWidth="lg"
      >
        {selectedEmployeeForEdit && (
          <form onSubmit={handleSaveEditEmployee} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">First Name</label>
                <input
                  type="text"
                  required
                  value={selectedEmployeeForEdit.firstName}
                  onChange={(e) => setSelectedEmployeeForEdit({ ...selectedEmployeeForEdit, firstName: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Last Name</label>
                <input
                  type="text"
                  required
                  value={selectedEmployeeForEdit.lastName}
                  onChange={(e) => setSelectedEmployeeForEdit({ ...selectedEmployeeForEdit, lastName: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Department</label>
                <select
                  value={selectedEmployeeForEdit.department}
                  onChange={(e) => setSelectedEmployeeForEdit({ ...selectedEmployeeForEdit, department: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  <option value="Software Engineering & AI">Software Engineering & AI</option>
                  <option value="Manufacturing & Operations">Manufacturing & Operations</option>
                  <option value="Global Enterprise Sales">Global Enterprise Sales</option>
                  <option value="Human Capital & Governance">Human Capital & Governance</option>
                  <option value="Quality Assurance & ISO">Quality Assurance & ISO</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Designation</label>
                <input
                  type="text"
                  value={selectedEmployeeForEdit.designation}
                  onChange={(e) => setSelectedEmployeeForEdit({ ...selectedEmployeeForEdit, designation: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Branch Campus</label>
                <select
                  value={selectedEmployeeForEdit.branch}
                  onChange={(e) => setSelectedEmployeeForEdit({ ...selectedEmployeeForEdit, branch: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  <option value="Bangalore HQ">Bangalore HQ</option>
                  <option value="Chennai Plant">Chennai Plant</option>
                  <option value="Hyderabad Tech">Hyderabad Tech</option>
                  <option value="Mumbai Hub">Mumbai Hub</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Reporting Manager</label>
                <input
                  type="text"
                  value={selectedEmployeeForEdit.reportingManager}
                  onChange={(e) => setSelectedEmployeeForEdit({ ...selectedEmployeeForEdit, reportingManager: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Mobile Phone</label>
                <input
                  type="tel"
                  value={selectedEmployeeForEdit.phone}
                  onChange={(e) => setSelectedEmployeeForEdit({ ...selectedEmployeeForEdit, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Employment Status</label>
                <select
                  value={selectedEmployeeForEdit.status}
                  onChange={(e) => setSelectedEmployeeForEdit({ ...selectedEmployeeForEdit, status: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-semibold"
                >
                  <option value="CONFIRMED">CONFIRMED (Permanent)</option>
                  <option value="ACTIVE">ACTIVE (Contract)</option>
                  <option value="PROBATION">PROBATION (Review pending)</option>
                  <option value="NOTICE_PERIOD">NOTICE PERIOD (Resignation in progress)</option>
                  <option value="EXITED">EXITED (Relieved)</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <Button variant="outline" type="button" onClick={() => setSelectedEmployeeForEdit(null)}>
                Cancel
              </Button>
              <Button type="submit">
                Save Employee Updates
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
export default EmployeeListPage;
