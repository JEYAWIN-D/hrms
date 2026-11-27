import React, { useState, useMemo } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import {
  PackageCheck,
  Plus,
  CheckCircle2,
  RefreshCw,
  Search,
  Filter,
  Download,
  Laptop,
  Monitor,
  Smartphone,
  Server,
  UserCheck,
  RotateCcw,
  Trash2,
  Edit2,
  AlertTriangle,
} from 'lucide-react';

export interface AssetItem {
  id: string;
  tag: string;
  category: string;
  name: string;
  serial: string;
  assignedTo: string;
  assignedEmpId: string;
  status: 'ALLOCATED' | 'AVAILABLE' | 'MAINTENANCE' | 'DECOMMISSIONED';
  condition: 'Brand New' | 'Excellent' | 'Good' | 'Fair' | 'Requires Repair';
  purchaseDate: string;
  purchaseCost: string;
  warrantyExpiry: string;
}

export const AssetsPage: React.FC = () => {
  const [assets, setAssets] = useState<AssetItem[]>([
    {
      id: 'ast-1',
      tag: 'AST-2024-089',
      category: 'Laptops & Workstations',
      name: 'Apple MacBook Pro 16" M3 Max (36GB/1TB)',
      serial: 'C02G99887766',
      assignedTo: 'Ananya Sharma',
      assignedEmpId: 'EMP-2026-001',
      status: 'ALLOCATED',
      condition: 'Excellent',
      purchaseDate: '2024-04-10',
      purchaseCost: '₹ 2,85,000',
      warrantyExpiry: '2027-04-09',
    },
    {
      id: 'ast-2',
      tag: 'AST-2024-112',
      category: 'Peripherals & Monitors',
      name: 'Dell UltraSharp 27" 4K USB-C Hub Monitor (U2723QE)',
      serial: 'CN-008984-742',
      assignedTo: 'Ananya Sharma',
      assignedEmpId: 'EMP-2026-001',
      status: 'ALLOCATED',
      condition: 'Good',
      purchaseDate: '2024-05-15',
      purchaseCost: '₹ 56,000',
      warrantyExpiry: '2027-05-14',
    },
    {
      id: 'ast-3',
      tag: 'AST-2025-015',
      category: 'Mobile Handsets & Tablets',
      name: 'Samsung Galaxy Tab S9 5G (Plant Operations)',
      serial: 'R52W881122K',
      assignedTo: 'Vikramaditya Rathore',
      assignedEmpId: 'EMP-2026-002',
      status: 'ALLOCATED',
      condition: 'Good',
      purchaseDate: '2025-02-18',
      purchaseCost: '₹ 72,000',
      warrantyExpiry: '2026-02-17',
    },
    {
      id: 'ast-4',
      tag: 'AST-2025-044',
      category: 'Laptops & Workstations',
      name: 'Lenovo ThinkPad X1 Carbon Gen 12 (Intel Ultra 7)',
      serial: 'PF-442299-X1',
      assignedTo: 'Unassigned (In IT Store)',
      assignedEmpId: '',
      status: 'AVAILABLE',
      condition: 'Brand New',
      purchaseDate: '2025-09-01',
      purchaseCost: '₹ 1,78,000',
      warrantyExpiry: '2028-08-31',
    },
    {
      id: 'ast-5',
      tag: 'AST-2025-061',
      category: 'Peripherals & Monitors',
      name: 'Poly Studio Focus 2 Wireless Headset',
      serial: 'PL-992144',
      assignedTo: 'Unassigned (Under Service)',
      assignedEmpId: '',
      status: 'MAINTENANCE',
      condition: 'Requires Repair',
      purchaseDate: '2024-11-12',
      purchaseCost: '₹ 18,500',
      warrantyExpiry: '2025-11-11',
    },
  ]);

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Create / Edit Modal State
  const [isAssetModalOpen, setIsAssetModalOpen] = useState(false);
  const [editingAssetId, setEditingAssetId] = useState<string | null>(null);
  const [assetForm, setAssetForm] = useState({
    tag: '',
    name: '',
    category: 'Laptops & Workstations',
    serial: '',
    purchaseDate: '2026-11-01',
    purchaseCost: '₹ 85,000',
    warrantyExpiry: '2029-10-31',
    condition: 'Brand New' as AssetItem['condition'],
    assignee: 'UNASSIGNED',
  });

  // Allocate Custodian Modal
  const [isAllocateModalOpen, setIsAllocateModalOpen] = useState(false);
  const [selectedAssetForAction, setSelectedAssetForAction] = useState<AssetItem | null>(null);
  const [allocateForm, setAllocateForm] = useState({
    empId: 'EMP-2026-003',
    empName: 'Priya Sundaram',
    handoverDate: '2026-11-27',
    notes: 'Issued with AC Adapter, power cable, and neoprene sleeve.',
  });

  // Return to Stock Modal
  const [isReturnModalOpen, setIsReturnModalOpen] = useState(false);
  const [returnForm, setReturnForm] = useState({
    returnReason: 'EXIT_CLEARANCE',
    conditionOnReturn: 'Good' as AssetItem['condition'],
    notes: 'Verified zero physical damage, factory reset completed.',
  });

  // Available employees for assignment
  const employeeDirectory = [
    { id: 'EMP-2026-001', name: 'Ananya Sharma', dept: 'Software Engineering & AI' },
    { id: 'EMP-2026-002', name: 'Vikramaditya Rathore', dept: 'Manufacturing & Operations' },
    { id: 'EMP-2026-003', name: 'Priya Sundaram', dept: 'Global Enterprise Sales' },
    { id: 'EMP-2026-004', name: 'Rahul Nambiar', dept: 'Quality Assurance & ISO Compliance' },
    { id: 'EMP-2026-005', name: 'Deepak Choudhary', dept: 'Human Capital & Governance' },
  ];

  // Filtered Assets
  const filteredAssets = useMemo(() => {
    return assets.filter((asset) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        q === '' ||
        asset.name.toLowerCase().includes(q) ||
        asset.tag.toLowerCase().includes(q) ||
        asset.serial.toLowerCase().includes(q) ||
        asset.assignedTo.toLowerCase().includes(q);

      const matchesCategory = categoryFilter === 'ALL' || asset.category === categoryFilter;
      const matchesStatus = statusFilter === 'ALL' || asset.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [assets, searchQuery, categoryFilter, statusFilter]);

  // Open Add Modal
  const handleOpenAddAsset = () => {
    setEditingAssetId(null);
    setAssetForm({
      tag: `AST-2026-${String(Math.floor(100 + Math.random() * 900))}`,
      name: '',
      category: 'Laptops & Workstations',
      serial: '',
      purchaseDate: '2026-11-01',
      purchaseCost: '₹ 85,000',
      warrantyExpiry: '2029-10-31',
      condition: 'Brand New',
      assignee: 'UNASSIGNED',
    });
    setIsAssetModalOpen(true);
  };

  // Open Edit Modal
  const handleOpenEditAsset = (asset: AssetItem) => {
    setEditingAssetId(asset.id);
    setAssetForm({
      tag: asset.tag,
      name: asset.name,
      category: asset.category,
      serial: asset.serial,
      purchaseDate: asset.purchaseDate,
      purchaseCost: asset.purchaseCost,
      warrantyExpiry: asset.warrantyExpiry,
      condition: asset.condition,
      assignee: asset.assignedEmpId || 'UNASSIGNED',
    });
    setIsAssetModalOpen(true);
  };

  // Save Asset Form (Create / Edit)
  const handleSaveAsset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assetForm.name.trim() || !assetForm.serial.trim()) {
      alert('Please fill in Device Name and Serial Number.');
      return;
    }

    const assignedEmp = employeeDirectory.find((emp) => emp.id === assetForm.assignee);
    const isAllocated = !!assignedEmp;

    if (editingAssetId) {
      setAssets((prev) =>
        prev.map((item) =>
          item.id === editingAssetId
            ? {
                ...item,
                tag: assetForm.tag,
                name: assetForm.name,
                category: assetForm.category,
                serial: assetForm.serial,
                purchaseDate: assetForm.purchaseDate,
                purchaseCost: assetForm.purchaseCost,
                warrantyExpiry: assetForm.warrantyExpiry,
                condition: assetForm.condition,
                assignedTo: isAllocated ? assignedEmp.name : 'Unassigned (In IT Store)',
                assignedEmpId: isAllocated ? assignedEmp.id : '',
                status: isAllocated ? 'ALLOCATED' : 'AVAILABLE',
              }
            : item
        )
      );
      showToast(`Asset ${assetForm.tag} updated.`);
    } else {
      const newAsset: AssetItem = {
        id: `ast-${Date.now()}`,
        tag: assetForm.tag,
        name: assetForm.name,
        category: assetForm.category,
        serial: assetForm.serial,
        purchaseDate: assetForm.purchaseDate,
        purchaseCost: assetForm.purchaseCost,
        warrantyExpiry: assetForm.warrantyExpiry,
        condition: assetForm.condition,
        assignedTo: isAllocated ? assignedEmp.name : 'Unassigned (In IT Store)',
        assignedEmpId: isAllocated ? assignedEmp.id : '',
        status: isAllocated ? 'ALLOCATED' : 'AVAILABLE',
      };
      setAssets((prev) => [newAsset, ...prev]);
      showToast(`Hardware asset ${newAsset.tag} registered in inventory.`);
    }
    setIsAssetModalOpen(false);
  };

  // Open Allocate Modal
  const handleOpenAllocate = (asset: AssetItem) => {
    setSelectedAssetForAction(asset);
    setAllocateForm({
      empId: 'EMP-2026-003',
      empName: 'Priya Sundaram',
      handoverDate: '2026-11-27',
      notes: 'Issued with accessories and checked out from store room.',
    });
    setIsAllocateModalOpen(true);
  };

  // Confirm Allocate
  const handleConfirmAllocate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssetForAction) return;

    const emp = employeeDirectory.find((e) => e.id === allocateForm.empId);
    if (!emp) return;

    setAssets((prev) =>
      prev.map((a) =>
        a.id === selectedAssetForAction.id
          ? {
              ...a,
              assignedTo: emp.name,
              assignedEmpId: emp.id,
              status: 'ALLOCATED',
            }
          : a
      )
    );

    setIsAllocateModalOpen(false);
    showToast(`Asset ${selectedAssetForAction.tag} handed over and assigned to ${emp.name}.`);
  };

  // Open Return Modal
  const handleOpenReturn = (asset: AssetItem) => {
    setSelectedAssetForAction(asset);
    setReturnForm({
      returnReason: 'EXIT_CLEARANCE',
      conditionOnReturn: 'Good',
      notes: 'Verified zero physical damage, factory reset completed.',
    });
    setIsReturnModalOpen(true);
  };

  // Confirm Return
  const handleConfirmReturn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssetForAction) return;

    setAssets((prev) =>
      prev.map((a) =>
        a.id === selectedAssetForAction.id
          ? {
              ...a,
              assignedTo: 'Unassigned (In IT Store)',
              assignedEmpId: '',
              status: returnForm.conditionOnReturn === 'Requires Repair' ? 'MAINTENANCE' : 'AVAILABLE',
              condition: returnForm.conditionOnReturn,
            }
          : a
      )
    );

    setIsReturnModalOpen(false);
    showToast(`Asset ${selectedAssetForAction.tag} returned to inventory pool.`);
  };

  // Delete Asset
  const handleDeleteAsset = (id: string, tag: string) => {
    if (confirm(`Are you sure you want to delete asset "${tag}" from the inventory register?`)) {
      setAssets((prev) => prev.filter((a) => a.id !== id));
      showToast(`Asset ${tag} removed from ledger.`);
    }
  };

  // Export CSV
  const handleExportCSV = () => {
    const headers = [
      'Asset Tag',
      'Device Name',
      'Category',
      'Serial Number',
      'Assigned Custodian',
      'Employee ID',
      'Condition',
      'Purchase Date',
      'Purchase Cost',
      'Warranty Expiry',
      'Status',
    ];

    const rows = filteredAssets.map((a) => [
      a.tag,
      `"${a.name.replace(/"/g, '""')}"`,
      `"${a.category}"`,
      a.serial,
      `"${a.assignedTo}"`,
      a.assignedEmpId || 'N/A',
      a.condition,
      a.purchaseDate,
      `"${a.purchaseCost}"`,
      a.warrantyExpiry,
      a.status,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `dasa_asset_register_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Asset register exported to CSV successfully.');
  };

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
        title="Asset Lifecycle & Inventory Allocation"
        description="Track hardware assets, equipment serial numbers, employee custodian assignments, and exit clearance verification."
        breadcrumbs={[{ label: 'Enterprise Operations' }, { label: 'Asset Management' }]}
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleExportCSV}>
              <Download className="w-4 h-4 mr-1.5" />
              Export Register (CSV)
            </Button>
            <Button size="sm" onClick={handleOpenAddAsset}>
              <Plus className="w-4 h-4 mr-1.5" />
              Add Hardware Asset
            </Button>
          </div>
        }
      />

      {/* Inventory Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase">Total Hardware Assets</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">{assets.length}</p>
          </div>
          <div className="p-3 bg-primary-50 dark:bg-primary-950/40 rounded-xl text-primary-600">
            <Laptop className="w-5 h-5" />
          </div>
        </Card>
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase">Allocated / In Use</p>
            <p className="text-2xl font-bold text-emerald-600 mt-1">
              {assets.filter((a) => a.status === 'ALLOCATED').length}
            </p>
          </div>
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl text-emerald-600">
            <UserCheck className="w-5 h-5" />
          </div>
        </Card>
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase">Available in Store</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">
              {assets.filter((a) => a.status === 'AVAILABLE').length}
            </p>
          </div>
          <div className="p-3 bg-blue-50 dark:bg-blue-950/40 rounded-xl text-blue-600">
            <PackageCheck className="w-5 h-5" />
          </div>
        </Card>
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase">Service & Maintenance</p>
            <p className="text-2xl font-bold text-amber-600 mt-1">
              {assets.filter((a) => a.status === 'MAINTENANCE').length}
            </p>
          </div>
          <div className="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-xl text-amber-600">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </Card>
      </div>

      {/* Search and Filters Bar */}
      <Card className="p-4 mb-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by tag, model, serial, or custodian..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="text-xs bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-1.5 text-slate-700 dark:text-slate-300"
              >
                <option value="ALL">All Categories</option>
                <option value="Laptops & Workstations">Laptops & Workstations</option>
                <option value="Peripherals & Monitors">Peripherals & Monitors</option>
                <option value="Mobile Handsets & Tablets">Mobile Handsets & Tablets</option>
                <option value="Networking & Servers">Networking & Servers</option>
              </select>
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-xs bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-1.5 text-slate-700 dark:text-slate-300"
            >
              <option value="ALL">All Statuses</option>
              <option value="ALLOCATED">Allocated</option>
              <option value="AVAILABLE">Available</option>
              <option value="MAINTENANCE">Maintenance</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Asset Table */}
      <Card className="p-0 overflow-hidden border border-slate-200 dark:border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">Asset Tag</th>
                <th className="py-3 px-4">Device Model</th>
                <th className="py-3 px-4">Serial Number</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Assigned Custodian</th>
                <th className="py-3 px-4">Condition</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {filteredAssets.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-500">
                    No hardware assets match your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredAssets.map((asset) => (
                  <tr key={asset.id} className="hover:bg-slate-50 dark:hover:bg-slate-850/50">
                    <td className="py-3.5 px-4 font-mono font-bold text-primary-600">{asset.tag}</td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">{asset.name}</p>
                      <p className="text-[10px] text-slate-400">
                        Purchased: {asset.purchaseDate} • Cost: {asset.purchaseCost}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-500">{asset.serial}</td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">{asset.category}</td>
                    <td className="py-3.5 px-4">
                      {asset.status === 'ALLOCATED' ? (
                        <div>
                          <p className="font-semibold text-slate-800 dark:text-slate-200">{asset.assignedTo}</p>
                          <span className="font-mono text-[10px] text-slate-400">{asset.assignedEmpId}</span>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic text-[11px]">{asset.assignedTo}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`text-[11px] font-medium px-2 py-0.5 rounded ${
                          asset.condition === 'Brand New' || asset.condition === 'Excellent'
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                            : asset.condition === 'Good'
                            ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300'
                            : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                        }`}
                      >
                        {asset.condition}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <Badge
                        variant={
                          asset.status === 'ALLOCATED'
                            ? 'success'
                            : asset.status === 'AVAILABLE'
                            ? 'info'
                            : 'warning'
                        }
                      >
                        {asset.status}
                      </Badge>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {asset.status === 'AVAILABLE' && (
                          <button
                            type="button"
                            onClick={() => handleOpenAllocate(asset)}
                            className="px-2 py-1 text-[11px] font-bold text-primary-600 bg-primary-50 dark:bg-primary-950/40 rounded hover:bg-primary-100 transition"
                            title="Allocate to Employee"
                          >
                            Allocate
                          </button>
                        )}
                        {asset.status === 'ALLOCATED' && (
                          <button
                            type="button"
                            onClick={() => handleOpenReturn(asset)}
                            className="px-2 py-1 text-[11px] font-bold text-amber-600 bg-amber-50 dark:bg-amber-950/40 rounded hover:bg-amber-100 transition"
                            title="Return to Stock / Exit Clearance"
                          >
                            Return
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleOpenEditAsset(asset)}
                          className="p-1 text-slate-400 hover:text-primary-600 rounded transition"
                          title="Edit Asset Details"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteAsset(asset.id, asset.tag)}
                          className="p-1 text-slate-400 hover:text-rose-600 rounded transition"
                          title="Delete from Register"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* ADD / EDIT ASSET MODAL */}
      <Modal
        isOpen={isAssetModalOpen}
        onClose={() => setIsAssetModalOpen(false)}
        title={editingAssetId ? 'Edit Hardware Asset' : 'Register New Hardware Asset'}
        maxWidth="xl"
      >
        <form onSubmit={handleSaveAsset} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Asset Tag Number *
              </label>
              <input
                type="text"
                required
                value={assetForm.tag}
                onChange={(e) => setAssetForm({ ...assetForm, tag: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-mono font-bold uppercase"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Asset Category *
              </label>
              <select
                value={assetForm.category}
                onChange={(e) => setAssetForm({ ...assetForm, category: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
              >
                <option value="Laptops & Workstations">Laptops & Workstations</option>
                <option value="Peripherals & Monitors">Peripherals & Monitors</option>
                <option value="Mobile Handsets & Tablets">Mobile Handsets & Tablets</option>
                <option value="Networking & Servers">Networking & Servers</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Device Make & Model *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Dell XPS 15 9530 (i9, 32GB RAM, 1TB SSD)"
              value={assetForm.name}
              onChange={(e) => setAssetForm({ ...assetForm, name: e.target.value })}
              className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Serial Number *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. SN-883311-DL"
                value={assetForm.serial}
                onChange={(e) => setAssetForm({ ...assetForm, serial: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-mono uppercase"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Current Condition
              </label>
              <select
                value={assetForm.condition}
                onChange={(e) =>
                  setAssetForm({ ...assetForm, condition: e.target.value as AssetItem['condition'] })
                }
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
              >
                <option value="Brand New">Brand New</option>
                <option value="Excellent">Excellent</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
                <option value="Requires Repair">Requires Repair</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Purchase Date
              </label>
              <input
                type="date"
                value={assetForm.purchaseDate}
                onChange={(e) => setAssetForm({ ...assetForm, purchaseDate: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Purchase Value
              </label>
              <input
                type="text"
                placeholder="₹ 1,20,000"
                value={assetForm.purchaseCost}
                onChange={(e) => setAssetForm({ ...assetForm, purchaseCost: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Warranty Expiry
              </label>
              <input
                type="date"
                value={assetForm.warrantyExpiry}
                onChange={(e) => setAssetForm({ ...assetForm, warrantyExpiry: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Initial Custodian Allocation
            </label>
            <select
              value={assetForm.assignee}
              onChange={(e) => setAssetForm({ ...assetForm, assignee: e.target.value })}
              className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
            >
              <option value="UNASSIGNED">Unassigned (Keep in IT Store)</option>
              {employeeDirectory.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name} ({emp.id}) - {emp.dept}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsAssetModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              {editingAssetId ? 'Save Changes' : 'Register Asset'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* ALLOCATE ASSET MODAL */}
      <Modal
        isOpen={isAllocateModalOpen}
        onClose={() => setIsAllocateModalOpen(false)}
        title={`Allocate Asset: ${selectedAssetForAction?.tag}`}
        maxWidth="md"
      >
        <form onSubmit={handleConfirmAllocate} className="space-y-4">
          <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg text-xs">
            <p className="font-bold text-slate-800 dark:text-slate-200">{selectedAssetForAction?.name}</p>
            <p className="text-slate-400 font-mono text-[11px] mt-0.5">SN: {selectedAssetForAction?.serial}</p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Select Employee Custodian *
            </label>
            <select
              value={allocateForm.empId}
              onChange={(e) => {
                const found = employeeDirectory.find((emp) => emp.id === e.target.value);
                setAllocateForm({
                  ...allocateForm,
                  empId: e.target.value,
                  empName: found ? found.name : '',
                });
              }}
              className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
            >
              {employeeDirectory.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name} ({emp.id}) - {emp.dept}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Handover Date *
            </label>
            <input
              type="date"
              required
              value={allocateForm.handoverDate}
              onChange={(e) => setAllocateForm({ ...allocateForm, handoverDate: e.target.value })}
              className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Handover Remarks & Accessories
            </label>
            <textarea
              rows={2}
              value={allocateForm.notes}
              onChange={(e) => setAllocateForm({ ...allocateForm, notes: e.target.value })}
              className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsAllocateModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Confirm Handover
            </Button>
          </div>
        </form>
      </Modal>

      {/* RETURN TO STOCK MODAL */}
      <Modal
        isOpen={isReturnModalOpen}
        onClose={() => setIsReturnModalOpen(false)}
        title={`Return Asset to Inventory: ${selectedAssetForAction?.tag}`}
        maxWidth="md"
      >
        <form onSubmit={handleConfirmReturn} className="space-y-4">
          <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg text-xs">
            <p className="font-bold text-slate-800 dark:text-slate-200">{selectedAssetForAction?.name}</p>
            <p className="text-slate-500 text-[11px] mt-0.5">
              Current Custodian: <strong>{selectedAssetForAction?.assignedTo}</strong>
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Return Reason *
            </label>
            <select
              value={returnForm.returnReason}
              onChange={(e) => setReturnForm({ ...returnForm, returnReason: e.target.value })}
              className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
            >
              <option value="EXIT_CLEARANCE">Employee Exit / Separation Clearance</option>
              <option value="HARDWARE_UPGRADE">Device Upgrade / Replacement</option>
              <option value="REPAIR_REQUIRED">Hardware Fault / Send for Repair</option>
              <option value="PROJECT_COMPLETION">Project Completion Handback</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Physical Condition Inspection *
            </label>
            <select
              value={returnForm.conditionOnReturn}
              onChange={(e) =>
                setReturnForm({
                  ...returnForm,
                  conditionOnReturn: e.target.value as AssetItem['condition'],
                })
              }
              className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
            >
              <option value="Excellent">Excellent (No defects or scratches)</option>
              <option value="Good">Good (Minor cosmetic wear)</option>
              <option value="Fair">Fair (Noticeable scratches)</option>
              <option value="Requires Repair">Requires Repair / Damaged Display / Defective</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Store In-Check Notes
            </label>
            <textarea
              rows={2}
              value={returnForm.notes}
              onChange={(e) => setReturnForm({ ...returnForm, notes: e.target.value })}
              className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsReturnModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm" className="bg-amber-600 hover:bg-amber-700 text-white">
              Process Return & Clear Custodian
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
