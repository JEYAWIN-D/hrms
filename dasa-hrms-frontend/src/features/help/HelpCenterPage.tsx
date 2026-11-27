import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import {
  HelpCircle,
  Search,
  BookOpen,
  FileText,
  Clock,
  Banknote,
  Users,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';

export const HelpCenterPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    {
      title: 'Getting Started & Onboarding',
      icon: BookOpen,
      articles: [
        { title: 'Quickstart Guide for New HR Administrators', time: '5 min read' },
        { title: 'Understanding Tenant vs. Company vs. Branch Isolation', time: '7 min read' },
        { title: 'Navigating the 16-Step Enterprise Setup Wizard', time: '10 min read' },
      ],
    },
    {
      title: 'Attendance & Biometrics',
      icon: Clock,
      articles: [
        { title: 'Integrating Biometric & Face Recognition Terminals', time: '8 min read' },
        { title: 'How to Submit and Review Attendance Regularizations', time: '4 min read' },
        { title: 'Configuring Geofenced Mobile GPS Punches', time: '6 min read' },
      ],
    },
    {
      title: 'Compensation & Payroll',
      icon: Banknote,
      articles: [
        { title: 'Configuring Exact Decimal Salary Components & CTC Slabs', time: '12 min read' },
        { title: 'Monthly Payroll Simulation, Audit Locking & Full Settlement', time: '9 min read' },
        { title: 'India Statutory Compliance: EPF, ESIC & State PT Slabs', time: '15 min read' },
      ],
    },
    {
      title: 'Leave & Absence Management',
      icon: FileText,
      articles: [
        { title: 'Setting Up Leave Types, Prorated Accruals & Carry Forwards', time: '6 min read' },
        { title: 'Configuring the Weekend Sandwich Rule Policy', time: '5 min read' },
        { title: 'Compensatory Off Conversion for Holiday Duty', time: '4 min read' },
      ],
    },
  ];

  return (
    <div>
      <PageHeader
        title="Knowledge Base & Enterprise Help Centre"
        description="Searchable documentation, step-by-step configuration guides, compliance explanations, and video walkthroughs."
        breadcrumbs={[{ label: 'Support & Knowledge' }, { label: 'Help Centre' }]}
      />

      {/* Hero Search Box */}
      <Card className="mb-8 p-8 bg-gradient-to-r from-primary-900 to-indigo-950 text-white text-center">
        <h2 className="text-2xl font-bold mb-2">How can we assist your enterprise today?</h2>
        <p className="text-xs text-primary-200 mb-6 max-w-xl mx-auto">
          Explore comprehensive guides for configuring multi-company policies, running exact decimal payroll, and setting up biometric attendance.
        </p>

        <div className="relative max-w-xl mx-auto">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search articles, guides, statutory rules (e.g. EPF slabs, shift swap)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white text-slate-900 rounded-xl text-sm font-medium focus:outline-none shadow-lg placeholder:text-slate-400"
          />
        </div>
      </Card>

      {/* Categorized Documentation Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <Card key={idx} className="p-6">
              <div className="flex items-center gap-3 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
                <div className="p-2.5 bg-primary-50 dark:bg-primary-950 text-primary-600 rounded-xl">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{cat.title}</h3>
              </div>

              <div className="space-y-3">
                {cat.articles.map((art, aIdx) => (
                  <div
                    key={aIdx}
                    className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg flex items-center justify-between hover:bg-primary-50/50 dark:hover:bg-primary-950/30 transition-colors cursor-pointer group"
                    onClick={() => alert(`Opening Guide: ${art.title}`)}
                  >
                    <div>
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-primary-600 transition-colors">
                        {art.title}
                      </p>
                      <span className="text-[11px] text-slate-400 font-mono">{art.time}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-primary-600 transition-transform group-hover:translate-x-0.5" />
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
