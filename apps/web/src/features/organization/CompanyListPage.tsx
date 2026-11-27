import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import {
  Building2,
  Plus,
  MapPin,
  Globe,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  Radio,
  FileText,
  DollarSign,
  Shield,
  Search,
} from 'lucide-react';

export interface BranchItem {
  id: string;
  companyId: string;
  code: string;
  name: string;
  isHeadquarters: boolean;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  geofenceRadius: number; // in meters
  attendancePolicy: 'BIOMETRIC' | 'GPS_MOBILE' | 'WEB_TERMINAL';
  employeeCount: number;
}

export interface CompanyItem {
  id: string;
  code: string;
  name: string;
  legalName: string;
  taxId: string; // GSTIN / VAT
  pan: string;
  cin: string;
  timezone: string;
  currency: string;
  status: 'Active' | 'Inactive';
  branchesCount: number;
  employeeCount: number;
  fiscalYearStart: string;
  registeredAddress: string;
  city: string;
  state: string;
  country: string;
}

export const CompanyListPage: React.FC = () => {
  const [companies, setCompanies] = useState<CompanyItem[]>([
    {
      id: 'comp-1',
      code: 'DASA-HQ',
      name: 'Dasa Technologies India Pvt Ltd',
      legalName: 'Dasa Technologies India Private Limited',
      taxId: '29ABCDE1234F1Z5',
      pan: 'ABCDE1234F',
      cin: 'U72200KA2020PTC123456',
      branchesCount: 3,
      employeeCount: 285,
      timezone: 'Asia/Kolkata (IST)',
      currency: 'INR (₹)',
      status: 'Active',
      fiscalYearStart: 'April',
      registeredAddress: 'Global Tech Park, Outer Ring Road, Bellandur',
      city: 'Bangalore',
      state: 'Karnataka',
      country: 'India',
    },
    {
      id: 'comp-2',
      code: 'DASA-GLOBAL',
      name: 'Dasa Global Solutions Inc',
      legalName: 'Dasa Global Solutions Incorporated',
      taxId: 'US-EIN-987654321',
      pan: 'NA',
      cin: 'DEL-CORP-992144',
      branchesCount: 2,
      employeeCount: 90,
      timezone: 'America/New_York (EST)',
      currency: 'USD ($)',
      status: 'Active',
      fiscalYearStart: 'January',
      registeredAddress: 'One World Trade Center, Suite 4400',
      city: 'New York',
      state: 'New York',
      country: 'United States',
    },
  ]);

  const [branches, setBranches] = useState<BranchItem[]>([
    {
      id: 'br-1',
      companyId: 'comp-1',
      code: 'BLR-HQ',
      name: 'Bangalore Technology Campus',
      isHeadquarters: true,
      address: 'Outer Ring Road, Bellandur',
      city: 'Bangalore',
      state: 'Karnataka',
      country: 'India',
      postalCode: '560103',
      latitude: 12.9279,
      longitude: 77.6833,
      geofenceRadius: 250,
      attendancePolicy: 'GPS_MOBILE',
      employeeCount: 180,
    },
    {
      id: 'br-2',
      companyId: 'comp-1',
      code: 'CHN-PLANT',
      name: 'Chennai Manufacturing Complex',
      isHeadquarters: false,
      address: 'Oragadam Industrial Corridor',
      city: 'Chennai',
      state: 'Tamil Nadu',
      country: 'India',
      postalCode: '602105',
      latitude: 12.8342,
      longitude: 79.9528,
      geofenceRadius: 500,
      attendancePolicy: 'BIOMETRIC',
      employeeCount: 75,
    },
    {
      id: 'br-3',
      companyId: 'comp-1',
      code: 'HYD-TECH',
      name: 'Hyderabad Innovation Center',
      isHeadquarters: false,
      address: 'Hitech City, Madhapur',
      city: 'Hyderabad',
      state: 'Telangana',
      country: 'India',
      postalCode: '500081',
      latitude: 17.4483,
      longitude: 78.3758,
      geofenceRadius: 200,
      attendancePolicy: 'WEB_TERMINAL',
      employeeCount: 30,
    },
    {
      id: 'br-4',
      companyId: 'comp-2',
      code: 'NYC-HQ',
      name: 'New York Global Headquarters',
      isHeadquarters: true,
      address: 'One World Trade Center',
      city: 'New York',
      state: 'NY',
      country: 'United States',
      postalCode: '10007',
      latitude: 40.7128,
      longitude: -74.006,
      geofenceRadius: 150,
      attendancePolicy: 'WEB_TERMINAL',
      employeeCount: 60,
    },
    {
      id: 'br-5',
      companyId: 'comp-2',
      code: 'SFO-RND',
      name: 'San Francisco R&D Labs',
      isHeadquarters: false,
      address: 'Market Street, SoMa',
      city: 'San Francisco',
      state: 'CA',
      country: 'United States',
      postalCode: '94103',
      latitude: 37.7749,
      longitude: -122.4194,
      geofenceRadius: 200,
      attendancePolicy: 'GPS_MOBILE',
      employeeCount: 30,
    },
  ]);

  // Company Form Modal State
  const [isCompanyModalOpen, setIsCompanyModalOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState<CompanyItem | null>(null);
  const [companyFormData, setCompanyFormData] = useState<Partial<CompanyItem>>({
    name: '',
    legalName: '',
    code: '',
    taxId: '',
    pan: '',
    cin: '',
    timezone: 'Asia/Kolkata (IST)',
    currency: 'INR (₹)',
    fiscalYearStart: 'April',
    registeredAddress: '',
    city: '',
    state: '',
    country: 'India',
    status: 'Active',
  });

  // Branch Management Modal State
  const [selectedCompanyForBranches, setSelectedCompanyForBranches] = useState<CompanyItem | null>(null);
  const [isBranchFormOpen, setIsBranchFormOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState<BranchItem | null>(null);
  const [branchFormData, setBranchFormData] = useState<Partial<BranchItem>>({
    name: '',
    code: '',
    isHeadquarters: false,
    address: '',
    city: '',
    state: '',
    country: 'India',
    postalCode: '',
    latitude: 12.9279,
    longitude: 77.6833,
    geofenceRadius: 200,
    attendancePolicy: 'GPS_MOBILE',
  });

  // Notifications / Feedback
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 3500);
  };

  // Open Add Company Modal
  const handleOpenAddCompany = () => {
    setEditingCompany(null);
    setCompanyFormData({
      name: '',
      legalName: '',
      code: `COMP-${Date.now().toString().slice(-4)}`,
      taxId: '',
      pan: '',
      cin: '',
      timezone: 'Asia/Kolkata (IST)',
      currency: 'INR (₹)',
      fiscalYearStart: 'April',
      registeredAddress: '',
      city: '',
      state: '',
      country: 'India',
      status: 'Active',
    });
    setIsCompanyModalOpen(true);
  };

  // Open Edit Company Modal
  const handleOpenEditCompany = (company: CompanyItem) => {
    setEditingCompany(company);
    setCompanyFormData({ ...company });
    setIsCompanyModalOpen(true);
  };

  // Save Company (Create / Update)
  const handleSaveCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyFormData.name || !companyFormData.code) {
      alert('Please fill in required fields: Company Name and Code.');
      return;
    }

    if (editingCompany) {
      setCompanies((prev) =>
        prev.map((c) =>
          c.id === editingCompany.id
            ? ({
                ...c,
                ...companyFormData,
              } as CompanyItem)
            : c
        )
      );
      showToast(`Company "${companyFormData.name}" updated successfully!`);
    } else {
      const newCompany: CompanyItem = {
        id: `comp-${Date.now()}`,
        code: companyFormData.code!,
        name: companyFormData.name!,
        legalName: companyFormData.legalName || companyFormData.name!,
        taxId: companyFormData.taxId || 'GST-PENDING',
        pan: companyFormData.pan || 'PAN-PENDING',
        cin: companyFormData.cin || 'CIN-PENDING',
        timezone: companyFormData.timezone || 'Asia/Kolkata (IST)',
        currency: companyFormData.currency || 'INR (₹)',
        status: companyFormData.status || 'Active',
        branchesCount: 0,
        employeeCount: 0,
        fiscalYearStart: companyFormData.fiscalYearStart || 'April',
        registeredAddress: companyFormData.registeredAddress || '',
        city: companyFormData.city || '',
        state: companyFormData.state || '',
        country: companyFormData.country || 'India',
      };
      setCompanies((prev) => [newCompany, ...prev]);
      showToast(`Legal entity "${newCompany.name}" registered successfully!`);
    }
    setIsCompanyModalOpen(false);
  };

  // Delete Company
  const handleDeleteCompany = (id: string, name: string) => {
    if (confirm(`Are you sure you want to deactivate and remove ${name}?`)) {
      setCompanies((prev) => prev.filter((c) => c.id !== id));
      showToast(`Company ${name} deleted.`);
    }
  };

  // Open Manage Branches
  const handleOpenManageBranches = (company: CompanyItem) => {
    setSelectedCompanyForBranches(company);
    setIsBranchFormOpen(false);
  };

  // Open Add Branch Sub-form
  const handleOpenAddBranch = () => {
    setEditingBranch(null);
    setBranchFormData({
      name: '',
      code: `BR-${Date.now().toString().slice(-3)}`,
      isHeadquarters: false,
      address: '',
      city: selectedCompanyForBranches?.city || '',
      state: selectedCompanyForBranches?.state || '',
      country: selectedCompanyForBranches?.country || 'India',
      postalCode: '',
      latitude: 12.9279,
      longitude: 77.6833,
      geofenceRadius: 200,
      attendancePolicy: 'GPS_MOBILE',
    });
    setIsBranchFormOpen(true);
  };

  // Open Edit Branch
  const handleOpenEditBranch = (branch: BranchItem) => {
    setEditingBranch(branch);
    setBranchFormData({ ...branch });
    setIsBranchFormOpen(true);
  };

  // Save Branch
  const handleSaveBranch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!branchFormData.name || !branchFormData.code || !selectedCompanyForBranches) return;

    if (editingBranch) {
      setBranches((prev) =>
        prev.map((b) =>
          b.id === editingBranch.id
            ? ({
                ...b,
                ...branchFormData,
              } as BranchItem)
            : b
        )
      );
      showToast(`Branch "${branchFormData.name}" updated!`);
    } else {
      const newBranch: BranchItem = {
        id: `br-${Date.now()}`,
        companyId: selectedCompanyForBranches.id,
        code: branchFormData.code!,
        name: branchFormData.name!,
        isHeadquarters: branchFormData.isHeadquarters || false,
        address: branchFormData.address || '',
        city: branchFormData.city || '',
        state: branchFormData.state || '',
        country: branchFormData.country || 'India',
        postalCode: branchFormData.postalCode || '',
        latitude: Number(branchFormData.latitude) || 12.9279,
        longitude: Number(branchFormData.longitude) || 77.6833,
        geofenceRadius: Number(branchFormData.geofenceRadius) || 200,
        attendancePolicy: branchFormData.attendancePolicy || 'GPS_MOBILE',
        employeeCount: 0,
      };
      setBranches((prev) => [...prev, newBranch]);
      // Update company branches count
      setCompanies((prev) =>
        prev.map((c) =>
          c.id === selectedCompanyForBranches.id ? { ...c, branchesCount: c.branchesCount + 1 } : c
        )
      );
      showToast(`Branch "${newBranch.name}" created under ${selectedCompanyForBranches.name}!`);
    }
    setIsBranchFormOpen(false);
  };

  // Delete Branch
  const handleDeleteBranch = (id: string, name: string) => {
    if (confirm(`Remove branch ${name}?`)) {
      setBranches((prev) => prev.filter((b) => b.id !== id));
      if (selectedCompanyForBranches) {
        setCompanies((prev) =>
          prev.map((c) =>
            c.id === selectedCompanyForBranches.id ? { ...c, branchesCount: Math.max(0, c.branchesCount - 1) } : c
          )
        );
      }
      showToast(`Branch ${name} removed.`);
    }
  };

  const companyBranches = branches.filter((b) => b.companyId === selectedCompanyForBranches?.id);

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
        title="Companies & Multi-Branch Governance"
        description="Configure legal entities, regional subsidiaries, tax registrations, and operational branches with geofence settings."
        breadcrumbs={[{ label: 'Organization' }, { label: 'Companies & Branches' }]}
        actions={
          <Button size="sm" onClick={handleOpenAddCompany}>
            <Plus className="w-4 h-4 mr-1.5" />
            Add Legal Entity
          </Button>
        }
      />

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {companies.map((company) => (
          <Card key={company.id} className="relative overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary-50 dark:bg-primary-950/50 rounded-xl text-primary-600">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{company.name}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs font-mono text-slate-500 uppercase">{company.code}</span>
                      <span className="text-[10px] text-slate-400">• {company.city}, {company.country}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <Badge variant={company.status === 'Active' ? 'success' : 'neutral'}>{company.status}</Badge>
                  <button
                    onClick={() => handleOpenEditCompany(company)}
                    className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                    title="Edit Legal Entity"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDeleteCompany(company.id, company.name)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/30"
                    title="Deactivate Company"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400 py-3 border-y border-slate-100 dark:border-slate-800">
                <div className="flex justify-between">
                  <span className="text-slate-400">Legal Registration:</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">{company.legalName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Tax ID / GSTIN:</span>
                  <span className="font-mono font-medium">{company.taxId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">PAN / CIN:</span>
                  <span className="font-mono font-medium">{company.pan} • {company.cin}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Timezone & Currency:</span>
                  <span className="font-medium">{company.timezone} • {company.currency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Registered Office:</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300 truncate max-w-[220px]" title={company.registeredAddress}>
                    {company.registeredAddress || `${company.city}, ${company.country}`}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 text-xs font-medium">
              <div className="flex items-center gap-3 text-slate-500">
                <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                  <MapPin className="w-3.5 h-3.5 text-primary-600" />
                  {branches.filter((b) => b.companyId === company.id).length} Branches
                </span>
                <span className="flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5" /> {company.employeeCount} Employees
                </span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleOpenManageBranches(company)}
                className="text-xs py-1.5 font-semibold text-primary-600 hover:text-primary-700 border-primary-200 hover:bg-primary-50 dark:hover:bg-primary-950/40"
              >
                Manage Branches ({branches.filter((b) => b.companyId === company.id).length})
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* MODAL 1: ADD / EDIT COMPANY */}
      <Modal
        isOpen={isCompanyModalOpen}
        onClose={() => setIsCompanyModalOpen(false)}
        title={editingCompany ? `Edit Company: ${editingCompany.name}` : 'Register New Legal Entity'}
        description="Configure corporate registration, tax IDs, base currency, and fiscal policies."
        maxWidth="xl"
      >
        <form onSubmit={handleSaveCompany} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Company Display Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Dasa Technologies India Pvt Ltd"
                value={companyFormData.name || ''}
                onChange={(e) => setCompanyFormData({ ...companyFormData, name: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-primary-500/20"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Legal / Registered Entity Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Official name on certificate of incorporation"
                value={companyFormData.legalName || ''}
                onChange={(e) => setCompanyFormData({ ...companyFormData, legalName: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-primary-500/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Entity Code <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. DASA-IN"
                value={companyFormData.code || ''}
                onChange={(e) => setCompanyFormData({ ...companyFormData, code: e.target.value.toUpperCase() })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-mono uppercase"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">GSTIN / Tax ID</label>
              <input
                type="text"
                placeholder="e.g. 29ABCDE1234F1Z5"
                value={companyFormData.taxId || ''}
                onChange={(e) => setCompanyFormData({ ...companyFormData, taxId: e.target.value.toUpperCase() })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-mono"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Corporate ID (CIN)</label>
              <input
                type="text"
                placeholder="e.g. U72200KA2020PTC123456"
                value={companyFormData.cin || ''}
                onChange={(e) => setCompanyFormData({ ...companyFormData, cin: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Base Currency</label>
              <select
                value={companyFormData.currency || 'INR (₹)'}
                onChange={(e) => setCompanyFormData({ ...companyFormData, currency: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200"
              >
                <option value="INR (₹)">INR - Indian Rupee (₹)</option>
                <option value="USD ($)">USD - US Dollar ($)</option>
                <option value="EUR (€)">EUR - Euro (€)</option>
                <option value="GBP (£)">GBP - British Pound (£)</option>
                <option value="AED (د.إ)">AED - UAE Dirham</option>
                <option value="SGD ($)">SGD - Singapore Dollar ($)</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Base Timezone</label>
              <select
                value={companyFormData.timezone || 'Asia/Kolkata (IST)'}
                onChange={(e) => setCompanyFormData({ ...companyFormData, timezone: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200"
              >
                <option value="Asia/Kolkata (IST)">Asia/Kolkata (IST +5:30)</option>
                <option value="America/New_York (EST)">America/New_York (EST/EDT)</option>
                <option value="America/Los_Angeles (PST)">America/Los_Angeles (PST/PDT)</option>
                <option value="Europe/London (GMT)">Europe/London (GMT/BST)</option>
                <option value="Asia/Dubai (GST)">Asia/Dubai (GST +4:00)</option>
                <option value="Asia/Singapore (SGT)">Asia/Singapore (SGT +8:00)</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Fiscal Year Start</label>
              <select
                value={companyFormData.fiscalYearStart || 'April'}
                onChange={(e) => setCompanyFormData({ ...companyFormData, fiscalYearStart: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200"
              >
                <option value="April">April (Indian / UK standard)</option>
                <option value="January">January (Calendar Year)</option>
                <option value="July">July (Australian standard)</option>
                <option value="October">October (US Federal standard)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Registered Office Address</label>
            <input
              type="text"
              placeholder="Building, street, tech park address"
              value={companyFormData.registeredAddress || ''}
              onChange={(e) => setCompanyFormData({ ...companyFormData, registeredAddress: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">City</label>
              <input
                type="text"
                placeholder="e.g. Bangalore"
                value={companyFormData.city || ''}
                onChange={(e) => setCompanyFormData({ ...companyFormData, city: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">State / Province</label>
              <input
                type="text"
                placeholder="e.g. Karnataka"
                value={companyFormData.state || ''}
                onChange={(e) => setCompanyFormData({ ...companyFormData, state: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Country</label>
              <input
                type="text"
                placeholder="e.g. India"
                value={companyFormData.country || 'India'}
                onChange={(e) => setCompanyFormData({ ...companyFormData, country: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <Button variant="outline" type="button" onClick={() => setIsCompanyModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {editingCompany ? 'Save Changes' : 'Register Legal Entity'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* MODAL 2: MANAGE BRANCHES DRAWER / MODAL */}
      <Modal
        isOpen={!!selectedCompanyForBranches}
        onClose={() => setSelectedCompanyForBranches(null)}
        title={`Operational Branches: ${selectedCompanyForBranches?.name || ''}`}
        description="Add, edit, or configure branch offices, factories, geofence coordinates, and attendance punch rules."
        maxWidth="2xl"
      >
        <div className="space-y-6 text-xs">
          {/* Header Action */}
          <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-850 p-3 rounded-xl border border-slate-200 dark:border-slate-750">
            <div>
              <span className="font-bold text-slate-900 dark:text-slate-100">
                {companyBranches.length} Branches Registered
              </span>
              <p className="text-[11px] text-slate-500">Each branch maintains its own geofence radius and punch policies.</p>
            </div>
            {!isBranchFormOpen && (
              <Button size="sm" onClick={handleOpenAddBranch}>
                <Plus className="w-3.5 h-3.5 mr-1" />
                Add Branch
              </Button>
            )}
          </div>

          {/* Sub-form: Add / Edit Branch */}
          {isBranchFormOpen && (
            <form onSubmit={handleSaveBranch} className="p-4 bg-primary-50/40 dark:bg-primary-950/20 border border-primary-200 dark:border-primary-800 rounded-xl space-y-3">
              <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                {editingBranch ? `Edit Branch: ${editingBranch.name}` : 'New Branch Setup'}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Branch Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bangalore Technology Campus"
                    value={branchFormData.name || ''}
                    onChange={(e) => setBranchFormData({ ...branchFormData, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Branch Code <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. BLR-HQ"
                    value={branchFormData.code || ''}
                    onChange={(e) => setBranchFormData({ ...branchFormData, code: e.target.value.toUpperCase() })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">City</label>
                  <input
                    type="text"
                    placeholder="e.g. Bangalore"
                    value={branchFormData.city || ''}
                    onChange={(e) => setBranchFormData({ ...branchFormData, city: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">State</label>
                  <input
                    type="text"
                    placeholder="e.g. Karnataka"
                    value={branchFormData.state || ''}
                    onChange={(e) => setBranchFormData({ ...branchFormData, state: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Postal Code</label>
                  <input
                    type="text"
                    placeholder="e.g. 560103"
                    value={branchFormData.postalCode || ''}
                    onChange={(e) => setBranchFormData({ ...branchFormData, postalCode: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Street Address</label>
                <input
                  type="text"
                  placeholder="e.g. Plot 12, Global Tech Park, Outer Ring Road"
                  value={branchFormData.address || ''}
                  onChange={(e) => setBranchFormData({ ...branchFormData, address: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
              </div>

              {/* Geofence & Punch Settings */}
              <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2">
                <span className="font-bold text-slate-800 dark:text-slate-200 block">
                  Geofence Coordinates & Mobile Verification
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-0.5">Latitude</label>
                    <input
                      type="number"
                      step="0.0001"
                      placeholder="12.9279"
                      value={branchFormData.latitude || 12.9279}
                      onChange={(e) => setBranchFormData({ ...branchFormData, latitude: parseFloat(e.target.value) })}
                      className="w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-0.5">Longitude</label>
                    <input
                      type="number"
                      step="0.0001"
                      placeholder="77.6833"
                      value={branchFormData.longitude || 77.6833}
                      onChange={(e) => setBranchFormData({ ...branchFormData, longitude: parseFloat(e.target.value) })}
                      className="w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-0.5">Radius (Meters)</label>
                    <input
                      type="number"
                      placeholder="250"
                      value={branchFormData.geofenceRadius || 200}
                      onChange={(e) => setBranchFormData({ ...branchFormData, geofenceRadius: parseInt(e.target.value) })}
                      className="w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 font-mono text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6 pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={branchFormData.isHeadquarters || false}
                    onChange={(e) => setBranchFormData({ ...branchFormData, isHeadquarters: e.target.checked })}
                    className="rounded text-primary-600 focus:ring-primary-500 w-4 h-4"
                  />
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Is Corporate Headquarters</span>
                </label>

                <div className="flex items-center gap-2">
                  <label className="font-semibold text-slate-700 dark:text-slate-300">Attendance Mode:</label>
                  <select
                    value={branchFormData.attendancePolicy || 'GPS_MOBILE'}
                    onChange={(e) => setBranchFormData({ ...branchFormData, attendancePolicy: e.target.value as any })}
                    className="px-2.5 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-medium text-xs"
                  >
                    <option value="GPS_MOBILE">Mobile GPS & Geofence</option>
                    <option value="BIOMETRIC">Biometric / Face Scanner</option>
                    <option value="WEB_TERMINAL">Web Punch Terminal</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <Button variant="outline" size="sm" type="button" onClick={() => setIsBranchFormOpen(false)}>
                  Cancel
                </Button>
                <Button size="sm" type="submit">
                  {editingBranch ? 'Update Branch' : 'Add Branch'}
                </Button>
              </div>
            </form>
          )}

          {/* Branches List */}
          <div className="space-y-3">
            {companyBranches.map((branch) => (
              <div
                key={branch.id}
                className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-between gap-4 hover:border-slate-300 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-700 dark:text-slate-300">
                    <MapPin className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">{branch.name}</span>
                      <span className="font-mono text-[10px] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-400">
                        {branch.code}
                      </span>
                      {branch.isHeadquarters && (
                        <Badge variant="success">Corporate HQ</Badge>
                      )}
                    </div>
                    <p className="text-slate-500 mt-1">
                      {branch.address}, {branch.city}, {branch.state} {branch.postalCode}
                    </p>
                    <div className="flex items-center gap-3 mt-1.5 text-[11px] text-slate-400 font-mono">
                      <span>GPS: {branch.latitude.toFixed(4)}, {branch.longitude.toFixed(4)}</span>
                      <span>• Radius: {branch.geofenceRadius}m</span>
                      <span>• Mode: {branch.attendancePolicy}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenEditBranch(branch)}
                    className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                    title="Edit Branch"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteBranch(branch.id, branch.name)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                    title="Delete Branch"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}

            {companyBranches.length === 0 && (
              <div className="text-center py-8 text-slate-400">
                <MapPin className="w-8 h-8 mx-auto mb-2 opacity-40" />
                <p>No operational branches configured for this legal entity yet.</p>
                <Button size="sm" variant="outline" className="mt-3" onClick={handleOpenAddBranch}>
                  <Plus className="w-3.5 h-3.5 mr-1" /> Add Primary Branch
                </Button>
              </div>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
};
export default CompanyListPage;
