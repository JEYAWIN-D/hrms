import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { StatCard } from '../../components/ui/StatCard';
import { Sparkles, Target, Plus, CheckCircle, TrendingUp } from 'lucide-react';

export const PerformanceOkrPage: React.FC = () => {
  const [goals] = useState([
    {
      id: 'g-1',
      title: 'Architect Universal Multi-Tenant PostgreSQL Relational Engine',
      category: 'Key Result (KR1)',
      owner: 'Ananya Sharma',
      progress: 95,
      weight: '30%',
      cycle: 'FY 2026-27 Q3 Cycle',
      status: 'ON_TRACK',
    },
    {
      id: 'g-2',
      title: 'Optimize Core Payroll Processing Pipeline to sub-500ms',
      category: 'Key Result (KR2)',
      owner: 'Ananya Sharma',
      progress: 90,
      weight: '25%',
      cycle: 'FY 2026-27 Q3 Cycle',
      status: 'ON_TRACK',
    },
    {
      id: 'g-3',
      title: 'Achieve Zero Unverified Biometric Punches across Chennai Plant',
      category: 'Operational KRA',
      owner: 'Vikramaditya Rathore',
      progress: 100,
      weight: '40%',
      cycle: 'FY 2026-27 Q3 Cycle',
      status: 'ACHIEVED',
    },
  ]);

  return (
    <div>
      <PageHeader
        title="Performance Management, OKRs & Appraisal Cycles"
        description="Goal setting, key result tracking, weightage evaluation, 360-degree feedback, and calibration reviews."
        breadcrumbs={[{ label: 'Talent Management' }, { label: 'Performance & OKRs' }]}
        actions={
          <Button size="sm">
            <Plus className="w-4 h-4 mr-1.5" />
            Define Strategic Goal / OKR
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatCard title="Active Review Cycle" value="Q3 FY26" icon={Target} change="Calibration Phase" isPositive={true} />
        <StatCard title="Goals on Track" value="92%" icon={TrendingUp} change="+4% vs Q2" isPositive={true} />
        <StatCard title="Self-Assessments Done" value="348 / 375" icon={CheckCircle} change="92.8% completed" isPositive={true} />
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Active Strategic OKRs & KRAs</h3>
          <Badge variant="neutral">Cycle Closes 31-Dec-2026</Badge>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
          {goals.map((goal) => (
            <div key={goal.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-850/50">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 dark:text-slate-100">{goal.title}</span>
                    <Badge variant="neutral">{goal.category}</Badge>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Owner: <span className="font-medium text-slate-700 dark:text-slate-300">{goal.owner}</span> • Weight: {goal.weight} • {goal.cycle}
                  </p>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <div className="w-32">
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-slate-400">Progress</span>
                      <span className="font-bold font-mono">{goal.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                      <div className="bg-primary-600 h-full rounded-full transition-all duration-300" style={{ width: `${goal.progress}%` }}></div>
                    </div>
                  </div>
                  <Badge variant={goal.status === 'ACHIEVED' ? 'success' : 'info'}>
                    {goal.status}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
