import React, { useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

interface EmployeeCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (emp: any) => void;
}

export const EmployeeCreateModal: React.FC<EmployeeCreateModalProps> = ({
  isOpen,
  onClose,
  onCreated,
}) => {
  const [formData, setFormData] = useState({
    employeeNumber: 'EMP-2026-006',
    firstName: '',
    lastName: '',
    email: '',
    department: 'Software Engineering & AI',
    designation: 'Senior Full Stack Engineer',
    branch: 'Bangalore HQ',
    joiningDate: new Date().toISOString().split('T')[0],
    gender: 'MALE',
    reportingManager: 'Ananya Sharma',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreated({
      id: `emp-${Date.now()}`,
      employeeNumber: formData.employeeNumber,
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      department: formData.department,
      designation: formData.designation,
      branch: formData.branch,
      reportingManager: formData.reportingManager,
      employmentType: 'PERMANENT',
      joiningDate: formData.joiningDate,
      status: 'PROBATION',
      avatarInitials: `${formData.firstName[0] || 'E'}${formData.lastName[0] || ''}`.toUpperCase(),
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Onboard New Employee" maxWidth="xl">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Employee ID / Number"
            name="employeeNumber"
            value={formData.employeeNumber}
            onChange={handleChange}
            required
          />
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide">
              Gender
            </label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 focus:outline-none"
            >
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="NON_BINARY">Non-Binary</option>
              <option value="PREFER_NOT_TO_SAY">Prefer Not to Say</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="First Name"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
          <Input
            label="Last Name"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </div>

        <Input
          label="Official Work Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide">
              Department
            </label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="w-full px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 focus:outline-none"
            >
              <option value="Software Engineering & AI">Software Engineering & AI</option>
              <option value="Manufacturing & Operations">Manufacturing & Operations</option>
              <option value="Global Enterprise Sales">Global Enterprise Sales</option>
              <option value="Human Capital & Governance">Human Capital & Governance</option>
              <option value="Quality Assurance & ISO">Quality Assurance & ISO</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wide">
              Branch Location
            </label>
            <select
              name="branch"
              value={formData.branch}
              onChange={handleChange}
              className="w-full px-3.5 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 focus:outline-none"
            >
              <option value="Bangalore HQ">Bangalore HQ</option>
              <option value="Chennai Plant">Chennai Plant</option>
              <option value="Mumbai Hub">Mumbai Hub</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Designation Title"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            required
          />
          <Input
            label="Joining Date"
            type="date"
            name="joiningDate"
            value={formData.joiningDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">
            Complete Onboarding
          </Button>
        </div>
      </form>
    </Modal>
  );
};
