import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import {
  CalendarDays,
  Plus,
  Clock,
  Check,
  X,
  Edit2,
  Trash2,
  Users,
  Moon,
  Sun,
  Calendar,
  AlertCircle,
  CheckCircle2,
  RotateCw,
} from 'lucide-react';

export interface ShiftItem {
  id: string;
  code: string;
  name: string;
  timing: string;
  startTime: string;
  endTime: string;
  breakMin: number;
  graceMin: number;
  isNight: boolean;
  nightAllowance: boolean;
  allocatedEmployees: number;
  workDays: string[];
  minFullDayHours: number;
  minHalfDayHours: number;
}

export const ShiftRosterPage: React.FC = () => {
  const [shifts, setShifts] = useState<ShiftItem[]>([
    {
      id: 'sh-1',
      code: 'GEN-01',
      name: 'General Corporate Shift',
      timing: '09:00 - 18:00',
      startTime: '09:00',
      endTime: '18:00',
      breakMin: 60,
      graceMin: 15,
      isNight: false,
      nightAllowance: false,
      allocatedEmployees: 260,
      workDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      minFullDayHours: 8.0,
      minHalfDayHours: 4.5,
    },
    {
      id: 'sh-2',
      code: 'PROD-A',
      name: 'Manufacturing Morning Shift (Line 1 & 2)',
      timing: '06:00 - 14:30',
      startTime: '06:00',
      endTime: '14:30',
      breakMin: 30,
      graceMin: 10,
      isNight: false,
      nightAllowance: false,
      allocatedEmployees: 55,
      workDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      minFullDayHours: 8.0,
      minHalfDayHours: 4.0,
    },
    {
      id: 'sh-3',
      code: 'PROD-B',
      name: 'Manufacturing Evening Shift (Line 1 & 2)',
      timing: '14:30 - 23:00',
      startTime: '14:30',
      endTime: '23:00',
      breakMin: 30,
      graceMin: 10,
      isNight: false,
      nightAllowance: true,
      allocatedEmployees: 40,
      workDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      minFullDayHours: 8.0,
      minHalfDayHours: 4.0,
    },
    {
      id: 'sh-4',
      code: 'GRAVE-NIGHT',
      name: 'Continuous Operations Graveyard Shift',
      timing: '23:00 - 07:00',
      startTime: '23:00',
      endTime: '07:00',
      breakMin: 45,
      graceMin: 15,
      isNight: true,
      nightAllowance: true,
      allocatedEmployees: 20,
      workDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      minFullDayHours: 7.5,
      minHalfDayHours: 4.0,
    },
  ]);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Create / Edit Shift Modal State
  const [isShiftModalOpen, setIsShiftModalOpen] = useState(false);
  const [editingShiftId, setEditingShiftId] = useState<string | null>(null);
  const [shiftForm, setShiftForm] = useState({
    name: '',
    code: '',
    startTime: '09:00',
    endTime: '18:00',
    breakMin: 60,
    graceMin: 15,
    isNight: false,
    nightAllowance: false,
    workDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    minFullDayHours: 8.0,
    minHalfDayHours: 4.5,
  });

  // Assign Roster Modal State
  const [isRosterModalOpen, setIsRosterModalOpen] = useState(false);
  const [selectedShiftForRoster, setSelectedShiftForRoster] = useState<ShiftItem | null>(null);
  const [rosterForm, setRosterForm] = useState({
    targetType: 'DEPARTMENT',
    department: 'Software Engineering & AI',
    employee: 'Ananya Sharma (EMP-2026-001)',
    effectiveFrom: '2026-12-01',
    effectiveTo: '2026-12-31',
    rotationCycle: 'WEEKLY',
  });

  const handleOpenAddShift = () => {
    setEditingShiftId(null);
    setShiftForm({
      name: '',
      code: '',
      startTime: '09:00',
      endTime: '18:00',
      breakMin: 60,
      graceMin: 15,
      isNight: false,
      nightAllowance: false,
      workDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      minFullDayHours: 8.0,
      minHalfDayHours: 4.5,
    });
    setIsShiftModalOpen(true);
  };

  const handleOpenEditShift = (shift: ShiftItem) => {
    setEditingShiftId(shift.id);
    setShiftForm({
      name: shift.name,
      code: shift.code,
      startTime: shift.startTime,
      endTime: shift.endTime,
      breakMin: shift.breakMin,
      graceMin: shift.graceMin,
      isNight: shift.isNight,
      nightAllowance: shift.nightAllowance,
      workDays: [...shift.workDays],
      minFullDayHours: shift.minFullDayHours,
      minHalfDayHours: shift.minHalfDayHours,
    });
    setIsShiftModalOpen(true);
  };

  const handleSaveShift = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shiftForm.name.trim() || !shiftForm.code.trim()) {
      alert('Please fill in Shift Name and Shift Code.');
      return;
    }

    const timingStr = `${shiftForm.startTime} - ${shiftForm.endTime}`;

    if (editingShiftId) {
      setShifts((prev) =>
        prev.map((s) =>
          s.id === editingShiftId
            ? {
                ...s,
                name: shiftForm.name,
                code: shiftForm.code.toUpperCase(),
                timing: timingStr,
                startTime: shiftForm.startTime,
                endTime: shiftForm.endTime,
                breakMin: Number(shiftForm.breakMin),
                graceMin: Number(shiftForm.graceMin),
                isNight: shiftForm.isNight,
                nightAllowance: shiftForm.nightAllowance,
                workDays: shiftForm.workDays,
                minFullDayHours: Number(shiftForm.minFullDayHours),
                minHalfDayHours: Number(shiftForm.minHalfDayHours),
              }
            : s
        )
      );
      showToast(`Shift "${shiftForm.name}" updated successfully.`);
    } else {
      const newShift: ShiftItem = {
        id: `sh-${Date.now()}`,
        name: shiftForm.name,
        code: shiftForm.code.toUpperCase(),
        timing: timingStr,
        startTime: shiftForm.startTime,
        endTime: shiftForm.endTime,
        breakMin: Number(shiftForm.breakMin),
        graceMin: Number(shiftForm.graceMin),
        isNight: shiftForm.isNight,
        nightAllowance: shiftForm.nightAllowance,
        allocatedEmployees: 0,
        workDays: shiftForm.workDays,
        minFullDayHours: Number(shiftForm.minFullDayHours),
        minHalfDayHours: Number(shiftForm.minHalfDayHours),
      };
      setShifts((prev) => [newShift, ...prev]);
      showToast(`Shift "${newShift.name}" created and added to master register.`);
    }
    setIsShiftModalOpen(false);
  };

  const handleDeleteShift = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete shift definition "${name}"? Active allocations will need reassignment.`)) {
      setShifts((prev) => prev.filter((s) => s.id !== id));
      showToast(`Shift "${name}" removed.`);
    }
  };

  const handleOpenAssignRoster = (shift: ShiftItem) => {
    setSelectedShiftForRoster(shift);
    setIsRosterModalOpen(true);
  };

  const handleSaveRoster = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedShiftForRoster) return;

    // Increment allocation count for demo realism
    const addedCount = rosterForm.targetType === 'DEPARTMENT' ? 24 : 1;
    setShifts((prev) =>
      prev.map((s) =>
        s.id === selectedShiftForRoster.id
          ? { ...s, allocatedEmployees: s.allocatedEmployees + addedCount }
          : s
      )
    );

    setIsRosterModalOpen(false);
    showToast(
      `Assigned ${rosterForm.targetType === 'DEPARTMENT' ? rosterForm.department : rosterForm.employee} to "${selectedShiftForRoster.name}" (Effective: ${rosterForm.effectiveFrom} to ${rosterForm.effectiveTo}).`
    );
  };

  const toggleWorkDay = (day: string) => {
    setShiftForm((prev) => {
      const exists = prev.workDays.includes(day);
      if (exists) {
        return { ...prev, workDays: prev.workDays.filter((d) => d !== day) };
      } else {
        return { ...prev, workDays: [...prev.workDays, day] };
      }
    });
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
        title="Shift Master & Rotational Rosters"
        description="Configure standard work shifts, break intervals, night allowances, and multi-week rotating patterns."
        breadcrumbs={[{ label: 'Workforce Operations' }, { label: 'Shifts & Rosters' }]}
        actions={
          <Button size="sm" onClick={handleOpenAddShift}>
            <Plus className="w-4 h-4 mr-1.5" />
            Add Shift Definition
          </Button>
        }
      />

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase">Total Shift Templates</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">{shifts.length}</p>
          </div>
          <div className="p-3 bg-primary-50 dark:bg-primary-950/40 rounded-xl text-primary-600">
            <Clock className="w-5 h-5" />
          </div>
        </Card>
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase">Day Shifts</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">
              {shifts.filter((s) => !s.isNight).length}
            </p>
          </div>
          <div className="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-xl text-amber-600">
            <Sun className="w-5 h-5" />
          </div>
        </Card>
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase">Night / Graveyard</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">
              {shifts.filter((s) => s.isNight).length}
            </p>
          </div>
          <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 rounded-xl text-indigo-600">
            <Moon className="w-5 h-5" />
          </div>
        </Card>
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase">Total Scheduled Staff</p>
            <p className="text-2xl font-bold text-emerald-600 mt-1">
              {shifts.reduce((acc, curr) => acc + curr.allocatedEmployees, 0)}
            </p>
          </div>
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl text-emerald-600">
            <Users className="w-5 h-5" />
          </div>
        </Card>
      </div>

      {/* Shifts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {shifts.map((shift) => (
          <Card key={shift.id} className="relative group border border-slate-200 dark:border-slate-800">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{shift.name}</h3>
                <span className="font-mono text-xs text-slate-500 uppercase font-semibold">{shift.code}</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={shift.isNight ? 'warning' : 'neutral'}>
                  {shift.isNight ? 'Overnight Shift' : 'Day Shift'}
                </Badge>
                {shift.nightAllowance && (
                  <Badge variant="success">Night Allowance</Badge>
                )}
              </div>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg flex items-center justify-between my-3 text-xs">
              <div className="flex items-center gap-2 font-mono font-bold text-slate-800 dark:text-slate-200">
                <Clock className="w-4 h-4 text-primary-600" />
                {shift.timing}
              </div>
              <span className="text-slate-500 font-medium">
                Break: {shift.breakMin}m • Grace: {shift.graceMin}m
              </span>
            </div>

            {/* Working days pill list */}
            <div className="flex items-center gap-1.5 mb-3 flex-wrap">
              <span className="text-[11px] text-slate-400 font-medium mr-1">Working Days:</span>
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => {
                const isActive = shift.workDays.includes(day);
                return (
                  <span
                    key={day}
                    className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      isActive
                        ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300'
                        : 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-600'
                    }`}
                  >
                    {day}
                  </span>
                );
              })}
            </div>

            <div className="flex items-center justify-between text-xs pt-3 border-t border-slate-100 dark:border-slate-800">
              <span className="text-slate-600 dark:text-slate-400 font-medium flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-primary-500" />
                <strong className="text-slate-900 dark:text-slate-100">{shift.allocatedEmployees}</strong> Active Staff
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleOpenEditShift(shift)}
                  className="p-1.5 text-slate-500 hover:text-primary-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition"
                  title="Edit Shift"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteShift(shift.id, shift.name)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded transition"
                  title="Delete Shift"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-xs py-1"
                  onClick={() => handleOpenAssignRoster(shift)}
                >
                  Assign Roster
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* CREATE / EDIT SHIFT MODAL */}
      <Modal
        isOpen={isShiftModalOpen}
        onClose={() => setIsShiftModalOpen(false)}
        title={editingShiftId ? 'Edit Shift Configuration' : 'Add New Shift Definition'}
        maxWidth="xl"
      >
        <form onSubmit={handleSaveShift} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Shift Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. US Support Shift"
                value={shiftForm.name}
                onChange={(e) => setShiftForm({ ...shiftForm, name: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Shift Code *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. SH-US-NIGHT"
                value={shiftForm.code}
                onChange={(e) => setShiftForm({ ...shiftForm, code: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-mono uppercase"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Start Time *
              </label>
              <input
                type="time"
                required
                value={shiftForm.startTime}
                onChange={(e) => setShiftForm({ ...shiftForm, startTime: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                End Time *
              </label>
              <input
                type="time"
                required
                value={shiftForm.endTime}
                onChange={(e) => setShiftForm({ ...shiftForm, endTime: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Break Duration (Minutes)
              </label>
              <input
                type="number"
                min="0"
                max="180"
                value={shiftForm.breakMin}
                onChange={(e) => setShiftForm({ ...shiftForm, breakMin: Number(e.target.value) })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Grace Period for Late In (Minutes)
              </label>
              <input
                type="number"
                min="0"
                max="60"
                value={shiftForm.graceMin}
                onChange={(e) => setShiftForm({ ...shiftForm, graceMin: Number(e.target.value) })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
              />
            </div>
          </div>

          {/* Working Days Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Scheduled Work Days
            </label>
            <div className="flex gap-2 flex-wrap">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => {
                const checked = shiftForm.workDays.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleWorkDay(day)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition ${
                      checked
                        ? 'bg-primary-600 text-white border-primary-600'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Special policies */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={shiftForm.isNight}
                onChange={(e) => setShiftForm({ ...shiftForm, isNight: e.target.checked })}
                className="w-4 h-4 text-primary-600 rounded"
              />
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Spans past midnight (Overnight / Graveyard shift)
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={shiftForm.nightAllowance}
                onChange={(e) => setShiftForm({ ...shiftForm, nightAllowance: e.target.checked })}
                className="w-4 h-4 text-primary-600 rounded"
              />
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Eligible for Statutory Night Shift Allowance per payroll policy
              </span>
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsShiftModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              {editingShiftId ? 'Save Changes' : 'Create Shift'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* ASSIGN ROSTER MODAL */}
      <Modal
        isOpen={isRosterModalOpen}
        onClose={() => setIsRosterModalOpen(false)}
        title={`Assign Shift Roster - ${selectedShiftForRoster?.name}`}
        maxWidth="lg"
      >
        <form onSubmit={handleSaveRoster} className="space-y-4">
          <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg text-xs flex items-center justify-between">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Shift Timings: {selectedShiftForRoster?.timing}
            </span>
            <Badge variant="neutral">{selectedShiftForRoster?.code}</Badge>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Assignment Scope *
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRosterForm({ ...rosterForm, targetType: 'DEPARTMENT' })}
                className={`py-2 text-xs font-bold rounded-lg border text-center transition ${
                  rosterForm.targetType === 'DEPARTMENT'
                    ? 'bg-primary-50 border-primary-500 text-primary-700 dark:bg-primary-950/40 dark:text-primary-300'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600'
                }`}
              >
                Department / Team
              </button>
              <button
                type="button"
                onClick={() => setRosterForm({ ...rosterForm, targetType: 'INDIVIDUAL' })}
                className={`py-2 text-xs font-bold rounded-lg border text-center transition ${
                  rosterForm.targetType === 'INDIVIDUAL'
                    ? 'bg-primary-50 border-primary-500 text-primary-700 dark:bg-primary-950/40 dark:text-primary-300'
                    : 'border-slate-200 dark:border-slate-800 text-slate-600'
                }`}
              >
                Individual Employee
              </button>
            </div>
          </div>

          {rosterForm.targetType === 'DEPARTMENT' ? (
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Select Department
              </label>
              <select
                value={rosterForm.department}
                onChange={(e) => setRosterForm({ ...rosterForm, department: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
              >
                <option value="Software Engineering & AI">Software Engineering & AI</option>
                <option value="Manufacturing & Operations">Manufacturing & Operations</option>
                <option value="Global Enterprise Sales">Global Enterprise Sales</option>
                <option value="Human Capital & Governance">Human Capital & Governance</option>
                <option value="Quality Assurance & ISO Compliance">Quality Assurance & ISO Compliance</option>
              </select>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Select Employee
              </label>
              <select
                value={rosterForm.employee}
                onChange={(e) => setRosterForm({ ...rosterForm, employee: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
              >
                <option value="Ananya Sharma (EMP-2026-001)">Ananya Sharma (EMP-2026-001) - Software Engineering</option>
                <option value="Vikramaditya Rathore (EMP-2026-002)">Vikramaditya Rathore (EMP-2026-002) - Manufacturing</option>
                <option value="Priya Sundaram (EMP-2026-003)">Priya Sundaram (EMP-2026-003) - Sales</option>
                <option value="Rahul Nambiar (EMP-2026-004)">Rahul Nambiar (EMP-2026-004) - QA</option>
                <option value="Deepak Choudhary (EMP-2026-005)">Deepak Choudhary (EMP-2026-005) - HR</option>
              </select>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Effective From *
              </label>
              <input
                type="date"
                required
                value={rosterForm.effectiveFrom}
                onChange={(e) => setRosterForm({ ...rosterForm, effectiveFrom: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Effective To
              </label>
              <input
                type="date"
                value={rosterForm.effectiveTo}
                onChange={(e) => setRosterForm({ ...rosterForm, effectiveTo: e.target.value })}
                className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Rotation Schedule
            </label>
            <select
              value={rosterForm.rotationCycle}
              onChange={(e) => setRosterForm({ ...rosterForm, rotationCycle: e.target.value })}
              className="w-full text-xs px-3 py-2 border rounded-lg dark:bg-slate-800 dark:border-slate-700"
            >
              <option value="FIXED">Fixed (No Rotation)</option>
              <option value="WEEKLY">Weekly Rotation (Every Monday)</option>
              <option value="FORTNIGHTLY">Fortnightly Rotation (Every 15 Days)</option>
              <option value="MONTHLY">Monthly Rotation (1st of Each Month)</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsRosterModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Confirm & Assign Roster
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
