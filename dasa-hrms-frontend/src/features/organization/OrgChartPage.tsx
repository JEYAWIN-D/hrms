import React from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Compass, Users, ChevronDown } from 'lucide-react';

export const OrgChartPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        title="Interactive Organization Chart"
        description="Visual enterprise reporting hierarchy, direct and indirect reporting trees, and structural governance."
        breadcrumbs={[
          { label: 'Organization' },
          { label: 'Org Chart' },
        ]}
      />

      <Card className="min-h-[500px] flex flex-col items-center justify-center p-8 overflow-x-auto">
        {/* CEO Level */}
        <div className="flex flex-col items-center">
          <div className="w-64 p-4 rounded-xl border-2 border-primary-500 bg-primary-50/50 dark:bg-primary-950/40 text-center shadow-md">
            <div className="w-12 h-12 rounded-full bg-primary-600 text-white font-bold flex items-center justify-center mx-auto mb-2 text-sm">
              AK
            </div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Arjun Krishnamurthy</h4>
            <p className="text-xs text-primary-600 font-semibold">Managing Director & CEO</p>
            <p className="text-[11px] text-slate-400 mt-1">Dasa Technologies Group</p>
          </div>

          {/* Vertical Branch Line */}
          <div className="w-0.5 h-8 bg-slate-300 dark:bg-slate-700"></div>
          <div className="w-96 h-0.5 bg-slate-300 dark:bg-slate-700"></div>

          {/* Executive VP Level */}
          <div className="flex gap-8 mt-0 pt-0">
            {/* VP Engineering */}
            <div className="flex flex-col items-center">
              <div className="w-0.5 h-6 bg-slate-300 dark:bg-slate-700"></div>
              <div className="w-56 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center shadow-sm">
                <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center mx-auto mb-1 text-xs">
                  KS
                </div>
                <h5 className="font-bold text-xs text-slate-800 dark:text-slate-200">Karthik Subramanian</h5>
                <p className="text-[11px] text-slate-500">VP, Engineering</p>
                <Badge variant="info" className="mt-2 text-[10px]">145 Reportees</Badge>
              </div>
            </div>

            {/* VP Operations */}
            <div className="flex flex-col items-center">
              <div className="w-0.5 h-6 bg-slate-300 dark:bg-slate-700"></div>
              <div className="w-56 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center shadow-sm">
                <div className="w-9 h-9 rounded-full bg-amber-100 text-amber-700 font-bold flex items-center justify-center mx-auto mb-1 text-xs">
                  SP
                </div>
                <h5 className="font-bold text-xs text-slate-800 dark:text-slate-200">Sunil Patil</h5>
                <p className="text-[11px] text-slate-500">VP, Operations</p>
                <Badge variant="info" className="mt-2 text-[10px]">98 Reportees</Badge>
              </div>
            </div>

            {/* VP People / HR */}
            <div className="flex flex-col items-center">
              <div className="w-0.5 h-6 bg-slate-300 dark:bg-slate-700"></div>
              <div className="w-56 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center shadow-sm">
                <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center mx-auto mb-1 text-xs">
                  MI
                </div>
                <h5 className="font-bold text-xs text-slate-800 dark:text-slate-200">Meera Iyer</h5>
                <p className="text-[11px] text-slate-500">Chief Human Resources Officer</p>
                <Badge variant="info" className="mt-2 text-[10px]">28 Reportees</Badge>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
