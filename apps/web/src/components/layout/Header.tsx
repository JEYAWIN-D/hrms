import React, { useState } from 'react';
import { Menu, Bell, Search, LogOut, Building, Layers, HelpCircle, Sparkles } from 'lucide-react';
import { useAuthStore } from '../../stores/auth.store';
import { useTenantStore } from '../../stores/tenant.store';
import { GlobalSearchModal } from '../shared/GlobalSearchModal';
import { ContextualHelpDrawer } from '../shared/ContextualHelpDrawer';
import { HrAssistantDrawer } from '../shared/HrAssistantDrawer';
import { useLocation } from 'react-router-dom';

interface HeaderProps {
  onMobileMenuToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMobileMenuToggle }) => {
  const { user, logout } = useAuthStore();
  const { activeIndustry, setActiveIndustry } = useTenantStore();
  const location = useLocation();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  const getPageContext = () => {
    if (location.pathname.includes('attendance')) return 'attendance';
    if (location.pathname.includes('payroll')) return 'payroll';
    if (location.pathname.includes('leave')) return 'leave';
    return 'default';
  };

  const industries = [
    { id: 'IT_AND_SOFTWARE', label: 'IT & Software (Billable/Timesheets)' },
    { id: 'MANUFACTURING', label: 'Manufacturing & Garments (Lines/Piece-Rate)' },
    { id: 'HOSPITAL', label: 'Hospital & Healthcare (24/7 Ward Rotations)' },
    { id: 'EDUCATION', label: 'Education (Teaching Staff/Substitution)' },
    { id: 'RETAIL', label: 'Retail & FMCG (Store Shift Allocation)' },
    { id: 'CONSTRUCTION', label: 'Construction (Site Labor/Badges)' },
    { id: 'LOGISTICS', label: 'Logistics (Fleet Drivers/Trip Sheets)' },
  ];

  return (
    <>
      <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 flex items-center justify-between sticky top-0 z-40">
        {/* Left items */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMobileMenuToggle}
            className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Global Search Bar (Trigger) */}
          <div
            onClick={() => setIsSearchOpen(true)}
            className="relative hidden md:flex items-center gap-2 w-80 px-3 py-1.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-lg text-xs text-slate-400 cursor-pointer hover:border-primary-400 transition-colors"
          >
            <Search className="w-4 h-4 text-slate-400" />
            <span className="flex-1">Search records, employees, policies...</span>
            <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-750 text-[10px] font-mono font-semibold text-slate-600 dark:text-slate-300">
              Ctrl+K
            </kbd>
          </div>
        </div>

        {/* Right items */}
        <div className="flex items-center gap-2.5">
          {/* Industry Extension Selector */}
          <div className="hidden sm:flex items-center gap-2 bg-slate-50 dark:bg-slate-850 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-800">
            <Layers className="w-3.5 h-3.5 text-primary-600 dark:text-primary-400" />
            <select
              value={activeIndustry}
              onChange={(e) => setActiveIndustry(e.target.value)}
              className="bg-transparent text-xs font-medium text-slate-700 dark:text-slate-300 focus:outline-none cursor-pointer"
            >
              {industries.map((ind) => (
                <option key={ind.id} value={ind.id} className="dark:bg-slate-900">
                  {ind.label}
                </option>
              ))}
            </select>
          </div>

          {/* AI HR Assistant Button */}
          <button
            onClick={() => setIsAssistantOpen(true)}
            title="Ask HR Assistant"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400 rounded-lg text-xs font-semibold hover:bg-primary-100 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span className="hidden sm:inline">HR Assistant</span>
          </button>

          {/* Contextual Help Button */}
          <button
            onClick={() => setIsHelpOpen(true)}
            title="Contextual Module Help & Guidelines"
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          {/* Tenant Code Badge */}
          {user?.tenant && (
            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300">
              <Building className="w-3.5 h-3.5 text-slate-400" />
              <span>{user.tenant.code}</span>
            </div>
          )}

          {/* Notifications */}
          <button className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-600 rounded-full ring-2 ring-white dark:ring-slate-900" />
          </button>

          {/* User Profile */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
            <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-950 text-primary-700 dark:text-primary-300 font-semibold text-xs flex items-center justify-center">
              {user?.firstName?.[0] || 'U'}
              {user?.lastName?.[0] || ''}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-[10px] text-slate-500 font-medium">
                {user?.roles?.[0] || 'Enterprise User'}
              </p>
            </div>
            <button
              onClick={logout}
              title="Sign Out"
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Global Modals & Drawers */}
      <GlobalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <ContextualHelpDrawer isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} pageContext={getPageContext()} />
      <HrAssistantDrawer isOpen={isAssistantOpen} onClose={() => setIsAssistantOpen(false)} />
    </>
  );
};
