import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Users,
  Building2,
  FileCheck,
  BarChart3,
  BookOpen,
  ArrowRight,
  X,
} from 'lucide-react';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchItem {
  id: string;
  category: 'Employees' | 'Organization' | 'Approvals' | 'Reports' | 'Help';
  title: string;
  subtitle: string;
  url: string;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const allItems: SearchItem[] = [
    { id: '1', category: 'Employees', title: 'Ananya Sharma', subtitle: 'EMP-2026-001 • Principal Architect • Engineering', url: '/employees/emp-101' },
    { id: '2', category: 'Employees', title: 'Vikramaditya Rathore', subtitle: 'EMP-2026-002 • Production Line Lead • Operations', url: '/employees/emp-102' },
    { id: '3', category: 'Employees', title: 'Priya Sundaram', subtitle: 'EMP-2026-003 • Account Director • Sales', url: '/employees/emp-103' },
    { id: '4', category: 'Organization', title: 'Bangalore Technology Campus', subtitle: 'BLR-HQ • Headquarters Branch', url: '/organization/companies' },
    { id: '5', category: 'Organization', title: 'Software Engineering & AI', subtitle: 'Department • Cost Centre CC-TECH-01', url: '/organization/departments' },
    { id: '6', category: 'Approvals', title: 'Pending Leave Approval: Ananya Sharma', subtitle: 'REQ-2026-001 • 3 Days Privilege Leave', url: '/workflow/approvals' },
    { id: '7', category: 'Reports', title: 'EPF Electronic Challan Cum Return (ECR)', subtitle: 'Statutory Government Compliance File', url: '/reports' },
    { id: '8', category: 'Reports', title: 'Monthly Payroll Register & Variance', subtitle: 'Financial Compensation Breakdown', url: '/payroll' },
    { id: '9', category: 'Help', title: 'Configuring Exact Decimal Salary Slabs', subtitle: 'Knowledge Base Article', url: '/help' },
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // Toggle search modal
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredItems = query.trim()
    ? allItems.filter(
        (i) =>
          i.title.toLowerCase().includes(query.toLowerCase()) ||
          i.subtitle.toLowerCase().includes(query.toLowerCase()) ||
          i.category.toLowerCase().includes(query.toLowerCase())
      )
    : allItems.slice(0, 5);

  const handleSelect = (url: string) => {
    onClose();
    navigate(url);
  };

  const getCategoryIcon = (category: SearchItem['category']) => {
    switch (category) {
      case 'Employees':
        return <Users className="w-4 h-4 text-primary-600" />;
      case 'Organization':
        return <Building2 className="w-4 h-4 text-indigo-600" />;
      case 'Approvals':
        return <FileCheck className="w-4 h-4 text-amber-600" />;
      case 'Reports':
        return <BarChart3 className="w-4 h-4 text-emerald-600" />;
      case 'Help':
        return <BookOpen className="w-4 h-4 text-sky-600" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-20 p-4">
      <div className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-100 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type to search employees, departments, approvals, reports... (Esc to exit)"
            className="w-full bg-transparent text-sm font-medium text-slate-900 dark:text-slate-100 focus:outline-none placeholder:text-slate-400"
          />
          <button onClick={onClose} className="p-1 rounded text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-3 space-y-1">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => handleSelect(item.url)}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-850 cursor-pointer group transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                    {getCategoryIcon(item.category)}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary-600 transition-colors">
                      {item.title}
                    </span>
                    <p className="text-[11px] text-slate-500 mt-0.5">{item.subtitle}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-primary-600 transition-transform group-hover:translate-x-0.5" />
              </div>
            ))
          ) : (
            <div className="py-8 text-center text-xs text-slate-400">
              No matching authorized enterprise records found for "{query}".
            </div>
          )}
        </div>

        {/* Command Helper Footer */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-850 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
          <span>Role-Scoped Global Indexer</span>
          <span>Press ESC to dismiss</span>
        </div>
      </div>
    </div>
  );
};
