import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { CalendarDays, Plus, Clock, Check, X } from 'lucide-react';

export const ShiftRosterPage: React.FC = () => {
  const [shifts] = useState([
    {
      id: 'sh-1',
      code: 'GEN-01',
      name: 'General Corporate Shift',
      timing: '09:00 - 18:00',
      breakMin: 60,
      graceMin: 15,
      isNight: false,
      allocatedEmployees: 260,
    },
    {
      id: 'sh-2',
      code: 'PROD-A',
      name: 'Manufacturing Morning Shift (Line 1 & 2)',
      timing: '06:00 - 14:30',
      breakMin: 30,
      graceMin: 10,
      isNight: false,
      allocatedEmployees: 55,
    },
    {
      id: 'sh-3',
      code: 'PROD-B',
      name: 'Manufacturing Evening Shift (Line 1 & 2)',
      timing: '14:30 - 23:00',
      breakMin: 30,
      graceMin: 10,
      isNight: false,
      allocatedEmployees: 40,
    },
    {
      id: 'sh-4',
      code: 'GRAVE-NIGHT',
      name: 'Continuous Operations Graveyard Shift',
      timing: '23:00 - 07:00',
      breakMin: 45,
      graceMin: 15,
      isNight: true,
      allocatedEmployees: 20,
    },
  ]);

  return (
    <div>
      <PageHeader
        title="Shift Master & Rotational Rosters"
        description="Configure standard work shifts, break intervals, night allowances, and multi-week rotating patterns."
        breadcrumbs={[{ label: 'Workforce Operations' }, { label: 'Shifts & Rosters' }]}
        actions={
          <Button size="sm">
            <Plus className="w-4 h-4 mr-1.5" />
            Add Shift Definition
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {shifts.map((shift) => (
          <Card key={shift.id}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{shift.name}</h3>
                <span className="font-mono text-xs text-slate-500 uppercase">{shift.code}</span>
              </div>
              <Badge variant={shift.isNight ? 'warning' : 'neutral'}>
                {shift.isNight ? 'Overnight Shift' : 'Day Shift'}
              </Badge>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg flex items-center justify-between my-3 text-xs">
              <div className="flex items-center gap-2 font-mono font-bold text-slate-800 dark:text-slate-200">
                <Clock className="w-4 h-4 text-primary-600" />
                {shift.timing}
              </div>
              <span className="text-slate-500">
                Break: {shift.breakMin}m • Grace: {shift.graceMin}m
              </span>
            </div>

            <div className="flex items-center justify-between text-xs pt-2">
              <span className="text-slate-500 font-medium">
                {shift.allocatedEmployees} Active Employees Assigned
              </span>
              <Button size="sm" variant="outline" className="text-xs py-1">
                Assign Roster
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
