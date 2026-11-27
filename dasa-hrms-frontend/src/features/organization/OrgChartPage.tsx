import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';
import { useEntityStorage } from '../../lib/storage';
import {
  Users,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  Download,
  Share2,
  UserPlus,
  ArrowDown,
  Building2,
  Briefcase,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';

export interface OrgChartNode {
  id: string;
  name: string;
  title: string;
  department: string;
  email?: string;
  parentId: string | null; // null for top-level root
  avatarInitials: string;
  reporteesCount: number;
  status: 'ACTIVE' | 'LEAVE' | 'PROBATION';
}

export const OrgChartPage: React.FC = () => {
  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Org Chart Nodes State (stored and persisted across reloads)
  const {
    items: nodes,
    add: addNode,
    update: updateNode,
    remove: removeNode,
    setAll: setAllNodes,
  } = useEntityStorage<OrgChartNode>('orgChart');

  // Modal State
  const [isNodeModalOpen, setIsNodeModalOpen] = useState(false);
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null);
  const [nodeForm, setNodeForm] = useState({
    name: '',
    title: '',
    department: 'Software Engineering & AI',
    parentId: '' as string,
    reporteesCount: 0,
    status: 'ACTIVE' as OrgChartNode['status'],
  });

  // Open Add Modal
  const handleOpenAddNode = (preselectedParentId?: string) => {
    setEditingNodeId(null);
    setNodeForm({
      name: '',
      title: '',
      department: 'Software Engineering & AI',
      parentId: preselectedParentId || (nodes.length > 0 ? nodes[0].id : ''),
      reporteesCount: 0,
      status: 'ACTIVE',
    });
    setIsNodeModalOpen(true);
  };

  // Open Edit Modal
  const handleOpenEditNode = (node: OrgChartNode) => {
    setEditingNodeId(node.id);
    setNodeForm({
      name: node.name,
      title: node.title,
      department: node.department,
      parentId: node.parentId || '',
      reporteesCount: node.reporteesCount,
      status: node.status,
    });
    setIsNodeModalOpen(true);
  };

  // Save Node (Create / Edit)
  const handleSaveNode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nodeForm.name.trim() || !nodeForm.title.trim()) {
      alert('Please fill in Employee Name and Job Title.');
      return;
    }

    const initials = nodeForm.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const isFirstNode = nodes.length === 0;
    const resolvedParentId = isFirstNode ? null : nodeForm.parentId ? nodeForm.parentId : null;

    if (editingNodeId) {
      await updateNode(editingNodeId, {
        name: nodeForm.name,
        title: nodeForm.title,
        department: nodeForm.department,
        parentId: resolvedParentId,
        avatarInitials: initials,
        reporteesCount: Number(nodeForm.reporteesCount),
        status: nodeForm.status,
      });
      showToast(`Position "${nodeForm.name}" updated successfully.`);
    } else {
      const newNode: OrgChartNode = {
        id: `node-${Date.now()}`,
        name: nodeForm.name,
        title: nodeForm.title,
        department: nodeForm.department,
        parentId: resolvedParentId,
        avatarInitials: initials,
        reporteesCount: Number(nodeForm.reporteesCount),
        status: nodeForm.status,
      };
      await addNode(newNode);
      showToast(`Position "${newNode.name}" added to organization tree.`);
    }
    setIsNodeModalOpen(false);
  };

  // Delete Node
  const handleDeleteNode = async (id: string, name: string) => {
    if (confirm(`Remove position "${name}" from the organization chart?`)) {
      const deletedNode = nodes.find((n) => n.id === id);
      const fallbackParent = deletedNode ? deletedNode.parentId : null;
      const updatedNodes = nodes
        .filter((n) => n.id !== id)
        .map((n) => (n.parentId === id ? { ...n, parentId: fallbackParent } : n));
      setAllNodes(updatedNodes);
      showToast(`Position "${name}" removed.`);
    }
  };

  // Auto-generate Template Hierarchy
  const handleGenerateTemplate = () => {
    const templateNodes: OrgChartNode[] = [
      {
        id: 'node-ceo',
        name: 'Arjun Krishnamurthy',
        title: 'Managing Director & CEO',
        department: 'Executive Leadership',
        parentId: null,
        avatarInitials: 'AK',
        reporteesCount: 271,
        status: 'ACTIVE',
      },
      {
        id: 'node-eng',
        name: 'Karthik Subramanian',
        title: 'VP, Engineering & AI',
        department: 'Software Engineering & AI',
        parentId: 'node-ceo',
        avatarInitials: 'KS',
        reporteesCount: 145,
        status: 'ACTIVE',
      },
      {
        id: 'node-ops',
        name: 'Sunil Patil',
        title: 'VP, Manufacturing & Operations',
        department: 'Manufacturing & Operations',
        parentId: 'node-ceo',
        avatarInitials: 'SP',
        reporteesCount: 98,
        status: 'ACTIVE',
      },
      {
        id: 'node-hr',
        name: 'Meera Iyer',
        title: 'Chief Human Resources Officer',
        department: 'Human Capital & Governance',
        parentId: 'node-ceo',
        avatarInitials: 'MI',
        reporteesCount: 28,
        status: 'ACTIVE',
      },
    ];
    setAllNodes(templateNodes);
    showToast('Corporate leadership hierarchy template populated.');
  };

  // Clear Chart
  const handleClearAll = () => {
    if (confirm('Are you sure you want to remove all positions and clean the organization chart?')) {
      setAllNodes([]);
      showToast('Organization chart cleared to clean state.');
    }
  };

  // Export Org Chart JSON
  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(nodes, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `dasa_org_chart_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Organization hierarchy exported.');
  };

  // Hierarchy levels
  const rootNodes = nodes.filter((n) => n.parentId === null);
  const getChildren = (parentId: string) => nodes.filter((n) => n.parentId === parentId);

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
        title="Interactive Organization Chart"
        description="Visual enterprise reporting hierarchy, direct and indirect reporting trees, and structural governance."
        breadcrumbs={[{ label: 'Organization' }, { label: 'Org Chart' }]}
        actions={
          <div className="flex items-center gap-2">
            {nodes.length > 0 && (
              <>
                <Button variant="outline" size="sm" onClick={handleExportJSON}>
                  <Download className="w-4 h-4 mr-1.5" />
                  Export Chart
                </Button>
                <Button variant="outline" size="sm" onClick={handleClearAll} className="text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30">
                  <RotateCcw className="w-4 h-4 mr-1.5" />
                  Clear All
                </Button>
              </>
            )}
            <Button size="sm" onClick={() => handleOpenAddNode()}>
              <Plus className="w-4 h-4 mr-1.5" />
              {nodes.length === 0 ? 'Create Organization Root' : 'Add Position'}
            </Button>
          </div>
        }
      />

      {/* Main Visual Hierarchy Card */}
      <Card className="min-h-[500px] flex flex-col items-center justify-center p-8 overflow-x-auto border border-slate-200 dark:border-slate-800">
        {nodes.length === 0 ? (
          <div className="py-12">
            <EmptyState
              icon={Users}
              title="No Organization Chart Configured"
              description="The corporate organization hierarchy is completely clean and empty. Create your top-level executive (CEO / Managing Director) or populate standard leadership tiers."
              actionLabel="+ Create Organization Root"
              onAction={() => handleOpenAddNode()}
            />
            <div className="text-center mt-4">
              <button
                type="button"
                onClick={handleGenerateTemplate}
                className="text-xs font-semibold text-primary-600 hover:text-primary-700 underline"
              >
                Or populate standard Corporate Leadership Template
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center w-full min-w-[700px]">
            {/* ROOT LEVEL (e.g. CEO) */}
            {rootNodes.map((root) => {
              const directReports = getChildren(root.id);

              return (
                <div key={root.id} className="flex flex-col items-center w-full">
                  {/* Root Executive Card */}
                  <div className="relative group w-72 p-4 rounded-xl border-2 border-primary-500 bg-primary-50/50 dark:bg-primary-950/40 text-center shadow-md">
                    <div className="w-14 h-14 rounded-full bg-primary-600 text-white font-bold flex items-center justify-center mx-auto mb-2 text-base shadow-sm">
                      {root.avatarInitials}
                    </div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">{root.name}</h4>
                    <p className="text-xs text-primary-600 dark:text-primary-400 font-semibold mt-0.5">{root.title}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{root.department}</p>
                    <div className="flex items-center justify-center gap-1.5 mt-2">
                      <Badge variant="info" className="text-[10px]">
                        {root.reporteesCount > 0 ? `${root.reporteesCount} Total Staff` : `${directReports.length} Direct Reportees`}
                      </Badge>
                    </div>

                    {/* Quick Action buttons */}
                    <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleOpenAddNode(root.id)}
                        className="p-1 bg-white dark:bg-slate-800 rounded text-primary-600 shadow hover:bg-primary-50"
                        title="Add Direct Subordinate"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleOpenEditNode(root)}
                        className="p-1 bg-white dark:bg-slate-800 rounded text-slate-600 shadow hover:bg-slate-100"
                        title="Edit Position"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteNode(root.id, root.name)}
                        className="p-1 bg-white dark:bg-slate-800 rounded text-rose-600 shadow hover:bg-rose-50"
                        title="Delete Position"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Connecting Branch Lines */}
                  {directReports.length > 0 && (
                    <>
                      <div className="w-0.5 h-8 bg-slate-300 dark:bg-slate-700"></div>
                      {directReports.length > 1 && (
                        <div
                          className="h-0.5 bg-slate-300 dark:bg-slate-700"
                          style={{
                            width: `${Math.min(95, directReports.length * 28)}%`,
                          }}
                        ></div>
                      )}

                      {/* LEVEL 1: DIRECT REPORTS */}
                      <div className="flex flex-wrap justify-center gap-8 mt-0 pt-0 w-full">
                        {directReports.map((exec) => {
                          const subReports = getChildren(exec.id);

                          return (
                            <div key={exec.id} className="flex flex-col items-center">
                              <div className="w-0.5 h-6 bg-slate-300 dark:bg-slate-700"></div>
                              <div className="relative group w-60 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center shadow-sm hover:shadow transition-shadow">
                                <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 font-bold flex items-center justify-center mx-auto mb-1.5 text-xs">
                                  {exec.avatarInitials}
                                </div>
                                <h5 className="font-bold text-xs text-slate-800 dark:text-slate-200">{exec.name}</h5>
                                <p className="text-[11px] text-slate-500 font-medium">{exec.title}</p>
                                <p className="text-[10px] text-slate-400 mt-0.5">{exec.department}</p>
                                <Badge variant="neutral" className="mt-2 text-[10px]">
                                  {exec.reporteesCount > 0 ? `${exec.reporteesCount} Reportees` : `${subReports.length} Subordinates`}
                                </Badge>

                                {/* Action Buttons */}
                                <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <button
                                    onClick={() => handleOpenAddNode(exec.id)}
                                    className="p-1 bg-white dark:bg-slate-800 rounded text-primary-600 shadow hover:bg-primary-50"
                                    title="Add Subordinate"
                                  >
                                    <UserPlus className="w-3 h-3" />
                                  </button>
                                  <button
                                    onClick={() => handleOpenEditNode(exec)}
                                    className="p-1 bg-white dark:bg-slate-800 rounded text-slate-600 shadow hover:bg-slate-100"
                                    title="Edit Position"
                                  >
                                    <Edit2 className="w-3 h-3" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteNode(exec.id, exec.name)}
                                    className="p-1 bg-white dark:bg-slate-800 rounded text-rose-600 shadow hover:bg-rose-50"
                                    title="Delete Position"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>

                              {/* LEVEL 2: SUBORDINATES (if any) */}
                              {subReports.length > 0 && (
                                <div className="flex flex-col items-center mt-0">
                                  <div className="w-0.5 h-6 bg-slate-300 dark:bg-slate-700"></div>
                                  <div className="flex gap-4">
                                    {subReports.map((sub) => (
                                      <div
                                        key={sub.id}
                                        className="relative group w-44 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 text-center shadow-xs"
                                      >
                                        <p className="font-bold text-[11px] text-slate-800 dark:text-slate-200">{sub.name}</p>
                                        <p className="text-[10px] text-slate-500 truncate">{sub.title}</p>
                                        <Badge variant="neutral" className="mt-1 text-[9px]">{sub.department}</Badge>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {/* CREATE / EDIT POSITION MODAL */}
      <Modal
        isOpen={isNodeModalOpen}
        onClose={() => setIsNodeModalOpen(false)}
        title={editingNodeId ? 'Edit Organization Position' : nodes.length === 0 ? 'Create Organization Top Executive' : 'Add Position to Org Chart'}
        maxWidth="md"
      >
        <form onSubmit={handleSaveNode} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Leader / Employee Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Arjun Krishnamurthy"
              value={nodeForm.name}
              onChange={(e) => setNodeForm({ ...nodeForm, name: e.target.value })}
              className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Job Designation / Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Managing Director & CEO, VP Engineering"
              value={nodeForm.title}
              onChange={(e) => setNodeForm({ ...nodeForm, title: e.target.value })}
              className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Department *
            </label>
            <select
              value={nodeForm.department}
              onChange={(e) => setNodeForm({ ...nodeForm, department: e.target.value })}
              className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
            >
              <option value="Executive Leadership">Executive Leadership / Board</option>
              <option value="Software Engineering & AI">Software Engineering & AI</option>
              <option value="Manufacturing & Operations">Manufacturing & Operations</option>
              <option value="Global Enterprise Sales">Global Enterprise Sales</option>
              <option value="Human Capital & Governance">Human Capital & Governance</option>
              <option value="Quality Assurance & ISO Compliance">Quality Assurance & ISO Compliance</option>
            </select>
          </div>

          {nodes.length > 0 && (
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Reporting Manager / Parent Node
              </label>
              <select
                value={nodeForm.parentId}
                onChange={(e) => setNodeForm({ ...nodeForm, parentId: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
              >
                <option value="">No Reporting Manager (Top Executive / Root Node)</option>
                {nodes
                  .filter((n) => n.id !== editingNodeId)
                  .map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.name} — {n.title} ({n.department})
                    </option>
                  ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Estimated Total Subordinates / Reportees
            </label>
            <input
              type="number"
              min="0"
              value={nodeForm.reporteesCount}
              onChange={(e) => setNodeForm({ ...nodeForm, reporteesCount: Number(e.target.value) })}
              className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsNodeModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              {editingNodeId ? 'Save Changes' : 'Add to Org Tree'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
