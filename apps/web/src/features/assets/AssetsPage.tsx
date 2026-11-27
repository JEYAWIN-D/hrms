import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { PackageCheck, Plus, CheckCircle, RefreshCw } from 'lucide-react';

export const AssetsPage: React.FC = () => {
  const [assets] = useState([
    {
      id: 'ast-1',
      tag: 'AST-2024-089',
      category: 'Laptops & Workstations',
      name: 'Apple MacBook Pro 16" M3 Max',
      serial: 'C02G99887766',
      assignedTo: 'Ananya Sharma (EMP-2026-001)',
      status: 'ALLOCATED',
      condition: 'Excellent',
    },
    {
      id: 'ast-2',
      tag: 'AST-2024-112',
      category: 'Peripherals & Monitors',
      name: 'Dell UltraSharp 27" 4K Monitor',
      serial: 'CN-00898',
      assignedTo: 'Ananya Sharma (EMP-2026-001)',
      status: 'ALLOCATED',
      condition: 'Good',
    },
    {
      id: 'ast-3',
      tag: 'AST-2025-015',
      category: 'Mobile Handsets & Tablets',
      name: 'Samsung Galaxy Tab S9 (Site Inspection)',
      serial: 'R52W881122',
      assignedTo: 'Vikramaditya Rathore (EMP-2026-002)',
      status: 'ALLOCATED',
      condition: 'Good',
    },
    {
      id: 'ast-4',
      tag: 'AST-2025-044',
      category: 'Laptops & Workstations',
      name: 'Lenovo ThinkPad X1 Carbon Gen 12',
      serial: 'PF-442299',
      assignedTo: 'Unassigned',
      status: 'AVAILABLE',
      condition: 'Brand New',
    },
  ]);

  return (
    <div>
      <PageHeader
        title="Asset Lifecycle & Inventory Allocation"
        description="Track hardware assets, equipment serial numbers, employee custodian assignments, and exit clearance verification."
        breadcrumbs={[{ label: 'Enterprise Operations' }, { label: 'Asset Management' }]}
        actions={
          <Button size="sm">
            <Plus className="w-4 h-4 mr-1.5" />
            Add Hardware Asset
          </Button>
        }
      />

      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">Asset Tag</th>
                <th className="py-3 px-4">Device Name</th>
                <th className="py-3 px-4">Serial Number</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Assigned Custodian</th>
                <th className="py-3 px-4">Condition</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {assets.map((asset) => (
                <tr key={asset.id} className="hover:bg-slate-50 dark:hover:bg-slate-850/50">
                  <td className="py-3.5 px-4 font-mono font-bold text-primary-600">{asset.tag}</td>
                  <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-slate-100">{asset.name}</td>
                  <td className="py-3.5 px-4 font-mono text-slate-500">{asset.serial}</td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">{asset.category}</td>
                  <td className="py-3.5 px-4 font-medium text-slate-800 dark:text-slate-200">{asset.assignedTo}</td>
                  <td className="py-3.5 px-4">{asset.condition}</td>
                  <td className="py-3.5 px-4">
                    <Badge variant={asset.status === 'ALLOCATED' ? 'success' : 'neutral'}>
                      {asset.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
