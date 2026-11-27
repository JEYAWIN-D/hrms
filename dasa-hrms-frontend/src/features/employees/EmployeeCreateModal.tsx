import React, { useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';
import { User, Briefcase, CreditCard, Shield, MapPin, Phone, Mail, Calendar, FileText } from 'lucide-react';

interface EmployeeCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (emp: any) => void;
  onOpenFullWizard?: () => void;
}

export const EmployeeCreateModal: React.FC<EmployeeCreateModalProps> = ({
  isOpen,
  onClose,
  onCreated,
  onOpenFullWizard,
}) => {
  const [activeTab, setActiveTab] = useState<'basic' | 'personal' | 'statutory'>('basic');

  const [formData, setFormData] = useState({
    // Basic & Work Info
    employeeNumber: `EMP-2026-${String(Math.floor(100 + Math.random() * 900))}`,
    salutation: 'Mr.',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: 'Software Engineering & AI',
    designation: 'Senior Full Stack Engineer',
    branch: 'Bangalore HQ',
    reportingManager: 'Ananya Sharma',
    employmentType: 'PERMANENT',
    joiningDate: new Date().toISOString().split('T')[0],
    status: 'ACTIVE',

    // Personal & Address
    dateOfBirth: '1995-05-15',
    gender: 'MALE',
    maritalStatus: 'SINGLE',
    bloodGroup: 'O_POSITIVE',
    currentAddress: 'Outer Ring Road, Bellandur, Bangalore, Karnataka - 560103',
    permanentAddress: 'Outer Ring Road, Bellandur, Bangalore, Karnataka - 560103',
    emergencyContactName: '',
    emergencyContactPhone: '',

    // Bank & Statutory
    pan: '',
    aadhaar: '',
    uan: '',
    esic: '',
    bankName: 'HDFC Bank Ltd',
    accountNumber: '',
    ifscCode: 'HDFC0001234',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email) {
      alert('Please fill in required fields: First Name, Last Name, and Work Email.');
      return;
    }

    onCreated({
      id: `emp-${Date.now()}`,
      employeeNumber: formData.employeeNumber,
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone || '+91 98450 12345',
      department: formData.department,
      designation: formData.designation,
      branch: formData.branch,
      reportingManager: formData.reportingManager,
      employmentType: formData.employmentType,
      joiningDate: formData.joiningDate,
      status: formData.status,
      avatarInitials: `${formData.firstName[0] || 'E'}${formData.lastName[0] || ''}`.toUpperCase(),
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender,
      maritalStatus: formData.maritalStatus,
      bloodGroup: formData.bloodGroup,
      currentAddress: formData.currentAddress,
      permanentAddress: formData.permanentAddress,
      pan: formData.pan || 'ABCDE1234F',
      aadhaar: formData.aadhaar || 'XXXX-XXXX-9912',
      uan: formData.uan || '101099887766',
      bankName: formData.bankName,
      accountNumber: formData.accountNumber || '409988220011',
      ifscCode: formData.ifscCode,
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Onboard New Employee (Zoho People Standard)"
      description="Gather primary work profile, personal demographics, bank account, and statutory tax identifiers."
      maxWidth="2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 space-x-6 font-semibold pb-2">
          <button
            type="button"
            onClick={() => setActiveTab('basic')}
            className={`pb-1.5 flex items-center gap-1.5 border-b-2 transition-colors ${
              activeTab === 'basic'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>1. Work & Identity</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('personal')}
            className={`pb-1.5 flex items-center gap-1.5 border-b-2 transition-colors ${
              activeTab === 'personal'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            <User className="w-4 h-4" />
            <span>2. Personal & Address</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('statutory')}
            className={`pb-1.5 flex items-center gap-1.5 border-b-2 transition-colors ${
              activeTab === 'statutory'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>3. Bank & Statutory IDs</span>
          </button>
        </div>

        {/* TAB 1: WORK & IDENTITY */}
        {activeTab === 'basic' && (
          <div className="space-y-3 pt-1">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Employee ID / Code <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  name="employeeNumber"
                  value={formData.employeeNumber}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Salutation</label>
                <select
                  name="salutation"
                  value={formData.salutation}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  <option value="Mr.">Mr.</option>
                  <option value="Ms.">Ms.</option>
                  <option value="Mrs.">Mrs.</option>
                  <option value="Dr.">Dr.</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Date of Joining <span className="text-rose-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  name="joiningDate"
                  value={formData.joiningDate}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  First Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Last Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Balakrishnan"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Official Email <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@dasatech.com"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Primary Mobile Number</label>
                <input
                  type="tel"
                  placeholder="+91 98450 12345"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Department</label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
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
                <select
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  <option value="Principal Architect">Principal Architect</option>
                  <option value="Staff Lead Engineer">Staff Lead Engineer</option>
                  <option value="Senior Full Stack Engineer">Senior Full Stack Engineer</option>
                  <option value="Associate Software Engineer">Associate Software Engineer</option>
                  <option value="Production Line Lead">Production Line Lead</option>
                  <option value="Payroll Specialist">Payroll Specialist</option>
                  <option value="Lead SDET">Lead SDET</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Work Location / Branch</label>
                <select
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  <option value="Bangalore HQ">Bangalore HQ Campus</option>
                  <option value="Chennai Plant">Chennai Manufacturing Plant</option>
                  <option value="Hyderabad Tech">Hyderabad Innovation Center</option>
                  <option value="Mumbai Hub">Mumbai Commercial Office</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Reporting Manager</label>
                <input
                  type="text"
                  name="reportingManager"
                  placeholder="e.g. Karthik Subramanian"
                  value={formData.reportingManager}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Employment Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  <option value="CONFIRMED">CONFIRMED (Permanent)</option>
                  <option value="PROBATION">PROBATION (New Hire)</option>
                  <option value="ACTIVE">ACTIVE (Contract)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PERSONAL & ADDRESS */}
        {activeTab === 'personal' && (
          <div className="space-y-3 pt-1">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Date of Birth</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="NON_BINARY">Non-Binary</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Marital Status</label>
                <select
                  name="maritalStatus"
                  value={formData.maritalStatus}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  <option value="SINGLE">Single</option>
                  <option value="MARRIED">Married</option>
                  <option value="DIVORCED">Divorced</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Current Residential Address</label>
              <textarea
                rows={2}
                name="currentAddress"
                value={formData.currentAddress}
                onChange={handleChange}
                placeholder="Apartment, Street, Landmark, City, State & PIN"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Permanent Home Address</label>
              <textarea
                rows={2}
                name="permanentAddress"
                value={formData.permanentAddress}
                onChange={handleChange}
                placeholder="Native place / permanent address for statutory records"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Emergency Contact Person</label>
                <input
                  type="text"
                  placeholder="e.g. S. Balakrishnan (Father)"
                  name="emergencyContactName"
                  value={formData.emergencyContactName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Emergency Contact Number</label>
                <input
                  type="tel"
                  placeholder="+91 94440 98765"
                  name="emergencyContactPhone"
                  value={formData.emergencyContactPhone}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: BANK & STATUTORY */}
        {activeTab === 'statutory' && (
          <div className="space-y-3 pt-1">
            <div className="p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg text-amber-900 dark:text-amber-200 text-[11px]">
              Statutory identifiers are securely stored and masked with Field-Level Security (FLS) per DPDP Act standards.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Income Tax PAN <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. ABCDE1234F"
                  name="pan"
                  value={formData.pan}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono uppercase"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Aadhaar Reference Token</label>
                <input
                  type="text"
                  placeholder="e.g. 9988-7766-5544"
                  name="aadhaar"
                  value={formData.aadhaar}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Universal Account Number (UAN / EPF)</label>
                <input
                  type="text"
                  placeholder="e.g. 101099887766"
                  name="uan"
                  value={formData.uan}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">ESIC Insurance Number (if applicable)</label>
                <input
                  type="text"
                  placeholder="e.g. 520099887700"
                  name="esic"
                  value={formData.esic}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono"
                />
              </div>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg border border-slate-200 dark:border-slate-750 space-y-3">
              <span className="font-bold text-slate-800 dark:text-slate-200 block">Salary Disbursement Bank Account</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-0.5">Bank Name</label>
                  <select
                    name="bankName"
                    value={formData.bankName}
                    onChange={handleChange}
                    className="w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                  >
                    <option value="HDFC Bank Ltd">HDFC Bank Ltd</option>
                    <option value="ICICI Bank Ltd">ICICI Bank Ltd</option>
                    <option value="State Bank of India">State Bank of India (SBI)</option>
                    <option value="Axis Bank Ltd">Axis Bank Ltd</option>
                    <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-0.5">Account Number</label>
                  <input
                    type="text"
                    placeholder="e.g. 409988220011"
                    name="accountNumber"
                    value={formData.accountNumber}
                    onChange={handleChange}
                    className="w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-0.5">IFSC Code</label>
                  <input
                    type="text"
                    placeholder="e.g. HDFC0001234"
                    name="ifscCode"
                    value={formData.ifscCode}
                    onChange={handleChange}
                    className="w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono text-xs uppercase"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
          <div>
            {onOpenFullWizard && (
              <button
                type="button"
                onClick={onOpenFullWizard}
                className="text-primary-600 hover:text-primary-700 font-semibold underline text-xs"
              >
                Or Open Comprehensive 9-Step Onboarding Studio &rarr;
              </button>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" type="button" onClick={onClose}>
              Cancel
            </Button>
            {activeTab !== 'statutory' ? (
              <Button
                type="button"
                onClick={() => setActiveTab(activeTab === 'basic' ? 'personal' : 'statutory')}
              >
                Next &rarr;
              </Button>
            ) : (
              <Button type="submit">
                Complete Onboarding & Save
              </Button>
            )}
          </div>
        </div>
      </form>
    </Modal>
  );
};
