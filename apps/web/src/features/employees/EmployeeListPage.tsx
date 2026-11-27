import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { EmployeeCreateModal } from './EmployeeCreateModal';
import { useNavigate } from 'react-router-dom';
import {
  UserPlus,
  Search,
  Filter,
  Download,
  Eye,
  MoreVertical,
  Briefcase,
  MapPin,
  Calendar,
} from 'lucide-react';
import { EmploymentStatus } from '@hrms/shared-types';

export const EmployeeListPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const [employees, setEmployees] = useState([
    {
      id: 'emp-101',
      employeeNumber: 'EMP-2026-001',
      firstName: 'Ananya',
      lastName: 'Sharma',
      email: 'ananya.sharma@dasatech.com',
      department: 'Software Engineering & AI',
      designation: 'Principal Architect',
      branch: 'Bangalore HQ',
      reportingManager: 'Karthik Subramanian',
      employmentType: 'PERMANENT',
      joiningDate: '2023-04-15',
      status: 'CONFIRMED' as EmploymentStatus,
      avatarInitials: 'AS',
    },
    {
      id: 'emp-102',
      employeeNumber: 'EMP-2026-002',
      firstName: 'Vikramaditya',
      lastName: 'Rathore',
      email: 'vikram.rathore@dasatech.com',
      department: 'Manufacturing & Operations',
      designation: 'Production Line Lead',
      branch: 'Chennai Plant',
      reportingManager: 'Sunil Patil',
      employmentType: 'PERMANENT',
      joiningDate: '2024-02-01',
      status: 'ACTIVE' as EmploymentStatus,
      avatarInitials: 'VR',
    },
    {
      id: 'emp-103',
      employeeNumber: 'EMP-2026-003',
      firstName: 'Priya',
      lastName: 'Sundaram',
      email: 'priya.sundaram@dasatech.com',
      department: 'Global Enterprise Sales',
      designation: 'Account Director',
      branch: 'Mumbai Hub',
      reportingManager: 'Rohan Mehra',
      employmentType: 'PERMANENT',
      joiningDate: '2025-08-10',
      status: 'PROBATION' as EmploymentStatus,
      avatarInitials: 'PS',
    },
    {
      id: 'emp-104',
      employeeNumber: 'EMP-2026-004',
      firstName: 'Rahul',
      lastName: 'Nambiar',
      email: 'rahul.nambiar@dasatech.com',
      department: 'Quality Assurance & ISO',
      designation: 'Lead SDET',
      branch: 'Bangalore HQ',
      reportingManager: 'Alok Nath',
      employmentType: 'PERMANENT',
      joiningDate: '2024-11-20',
      status: 'CONFIRMED' as EmploymentStatus,
      avatarInitials: 'RN',
    },
    {
      id: 'emp-105',
      employeeNumber: 'EMP-2026-005',
      firstName: 'Deepak',
      lastName: 'Choudhary',
      email: 'deepak.c@dasatech.com',
      department: 'Human Capital & Governance',
      designation: 'Payroll Specialist',
      branch: 'Bangalore HQ',
      reportingManager: 'Meera Iyer',
      employmentType: 'PERMANENT',
      joiningDate: '2026-01-05',
      status: 'PROBATION' as EmploymentStatus,
      avatarInitials: 'DC',
    },
  ]);

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.employeeNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || emp.status === statusFilter;
    return matchesSearch && matchesStatus;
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

  const handleEmployeeCreated = (newEmp: any) => {
    setEmployees((prev) => [newEmp, ...prev]);
    setIsCreateModalOpen(false);
  };

  return (
    <div>
      <PageHeader
        title="Employee Information Master"
        description="Comprehensive enterprise workforce directory with lifecycle tracking, role assignments, and personal records."
        breadcrumbs={[{ label: 'Core HR' }, { label: 'Employee Master' }]}
        actions={
          <>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-1.5" />
              Export Directory
            </Button>
            <Button size="sm" onClick={() => setIsCreateModalOpen(true)}>
              <UserPlus className="w-4 h-4 mr-1.5" />
              Add Employee
            </Button>
          </>
        }
      />

      {/* Filter and Search Bar */}
      <Card className="p-4 mb-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, employee ID, department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-slate-800 dark:text-slate-200"
            />
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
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
      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Employee</th>
                <th className="py-3.5 px-4">ID & Role</th>
                <th className="py-3.5 px-4">Department & Branch</th>
                <th className="py-3.5 px-4">Reporting Manager</th>
                <th className="py-3.5 px-4">Joining Date</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {filteredEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-850/50 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary-100 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300 font-bold text-xs flex items-center justify-center shrink-0">
                        {emp.avatarInitials}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-slate-100">{emp.firstName} {emp.lastName}</p>
                        <p className="text-[11px] text-slate-500">{emp.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-mono font-medium text-slate-700 dark:text-slate-300">{emp.employeeNumber}</p>
                    <p className="text-[11px] text-slate-500">{emp.designation}</p>
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-medium text-slate-800 dark:text-slate-200">{emp.department}</p>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" /> {emp.branch}
                    </p>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="text-slate-700 dark:text-slate-300">{emp.reportingManager}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-mono text-slate-600 dark:text-slate-400">{emp.joiningDate}</span>
                  </td>
                  <td className="py-3.5 px-4">{getStatusBadge(emp.status)}</td>
                  <td className="py-3.5 px-4 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(`/employees/${emp.id}`)}
                      title="View Full Profile"
                      className="px-2"
                    >
                      <Eye className="w-4 h-4 text-primary-600" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <EmployeeCreateModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreated={handleEmployeeCreated}
      />
    </div>
  );
};
