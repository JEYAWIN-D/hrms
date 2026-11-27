import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import {
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  LogIn,
  LogOut,
  Lock,
  Download,
  Filter,
  Plus,
  MapPin,
  Calendar,
  FileSpreadsheet,
} from 'lucide-react';
import { AttendanceStatus } from '@dasa/hrms-contracts';

export interface AttendanceRecordItem {
  id: string;
  employeeNumber: string;
  employeeName: string;
  date: string;
  firstIn: string;
  lastOut: string;
  workHours: string;
  lateMinutes: number;
  status: AttendanceStatus;
  source: string;
  geofenceVerified?: boolean;
}

export const AttendanceDashboardPage: React.FC = () => {
  const [punchedIn, setPunchedIn] = useState(false);
  const [punchTime, setPunchTime] = useState<string | null>(null);
  const [punchCheckInId, setPunchCheckInId] = useState<string | null>(null);

  // Statistics State
  const [stats, setStats] = useState({
    presentToday: 361,
    lateArrivals: 14,
    onLeave: 11,
    unexplainedAbsent: 3,
  });

  // Toast State
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 3500);
  };

  // Regularization Modal State
  const [isRegularizeModalOpen, setIsRegularizeModalOpen] = useState(false);
  const [regFormData, setRegFormData] = useState({
    employeeName: 'Ananya Sharma (EMP-2026-001)',
    date: '2026-11-26',
    requestedIn: '09:00',
    requestedOut: '18:15',
    reason: 'CLIENT_VISIT',
    remarks: 'Attended client architecture review at customer campus.',
  });

  // Payroll Lock Modal State
  const [isLockModalOpen, setIsLockModalOpen] = useState(false);
  const [isPayrollLocked, setIsPayrollLocked] = useState(false);

  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecordItem[]>([
    {
      id: 'att-1',
      employeeNumber: 'EMP-2026-001',
      employeeName: 'Ananya Sharma',
      date: '27-Nov-2026',
      firstIn: '09:05 AM',
      lastOut: '06:12 PM',
      workHours: '9h 07m',
      lateMinutes: 5,
      status: 'PRESENT' as AttendanceStatus,
      source: 'BIOMETRIC_PUNCH',
      geofenceVerified: true,
    },
    {
      id: 'att-2',
      employeeNumber: 'EMP-2026-002',
      employeeName: 'Vikramaditya Rathore',
      date: '27-Nov-2026',
      firstIn: '08:45 AM',
      lastOut: '05:30 PM',
      workHours: '8h 45m',
      lateMinutes: 0,
      status: 'PRESENT' as AttendanceStatus,
      source: 'FACE_SCANNER_PLANT',
      geofenceVerified: true,
    },
    {
      id: 'att-3',
      employeeNumber: 'EMP-2026-003',
      employeeName: 'Priya Sundaram',
      date: '27-Nov-2026',
      firstIn: '09:42 AM',
      lastOut: '06:45 PM',
      workHours: '9h 03m',
      lateMinutes: 42,
      status: 'PRESENT' as AttendanceStatus,
      source: 'MOBILE_GPS_GEO',
      geofenceVerified: true,
    },
    {
      id: 'att-4',
      employeeNumber: 'EMP-2026-004',
      employeeName: 'Rahul Nambiar',
      date: '27-Nov-2026',
      firstIn: '-',
      lastOut: '-',
      workHours: '0h 00m',
      lateMinutes: 0,
      status: 'ON_LEAVE' as AttendanceStatus,
      source: 'LEAVE_INTEGRATION',
    },
    {
      id: 'att-5',
      employeeNumber: 'EMP-2026-005',
      employeeName: 'Deepak Choudhary',
      date: '27-Nov-2026',
      firstIn: '09:10 AM',
      lastOut: '-',
      workHours: '4h 15m (Active)',
      lateMinutes: 10,
      status: 'PRESENT' as AttendanceStatus,
      source: 'WEB_ATTENDANCE',
      geofenceVerified: true,
    },
  ]);

  // Handle Punch In & Out toggle
  const handlePunchToggle = () => {
    const nowTimeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (!punchedIn) {
      // PUNCH CHECK-IN
      const newPunchId = `att-${Date.now()}`;
      setPunchedIn(true);
      setPunchTime(nowTimeStr);
      setPunchCheckInId(newPunchId);

      const newRecord: AttendanceRecordItem = {
        id: newPunchId,
        employeeNumber: 'EMP-2026-000',
        employeeName: 'Enterprise Administrator (You)',
        date: '27-Nov-2026',
        firstIn: nowTimeStr,
        lastOut: '-',
        workHours: 'Just started',
        lateMinutes: 0,
        status: AttendanceStatus.PRESENT,
        source: 'WEB_TERMINAL_GEOFENCE',
        geofenceVerified: true,
      };

      setAttendanceRecords((prev) => [newRecord, ...prev]);
      setStats((prev) => ({ ...prev, presentToday: prev.presentToday + 1 }));
      showToast(`Punch In recorded at ${nowTimeStr} (Bangalore HQ Campus - Geofence Verified)!`);
    } else {
      // PUNCH CHECK-OUT
      const checkOutTimeStr = nowTimeStr;
      setPunchedIn(false);

      if (punchCheckInId) {
        setAttendanceRecords((prev) =>
          prev.map((rec) =>
            rec.id === punchCheckInId
              ? {
                  ...rec,
                  lastOut: checkOutTimeStr,
                  workHours: 'Active Session Completed',
                }
              : rec
          )
        );
      }
      showToast(`Punch Out recorded at ${checkOutTimeStr}. Daily attendance finalized.`);
    }
  };

  // Submit Regularization
  const handleSaveRegularization = (e: React.FormEvent) => {
    e.preventDefault();
    const newRegRecord: AttendanceRecordItem = {
      id: `reg-${Date.now()}`,
      employeeNumber: 'EMP-2026-001',
      employeeName: regFormData.employeeName.split(' (')[0],
      date: regFormData.date,
      firstIn: `${regFormData.requestedIn} AM`,
      lastOut: `${regFormData.requestedOut} PM`,
      workHours: '9h 15m (Regularized)',
      lateMinutes: 0,
      status: AttendanceStatus.PRESENT,
      source: `MANUAL_REGULARIZATION (${regFormData.reason})`,
      geofenceVerified: true,
    };

    setAttendanceRecords((prev) => [newRegRecord, ...prev]);
    setIsRegularizeModalOpen(false);
    showToast(`Attendance regularization for ${regFormData.date} submitted and approved!`);
  };

  // Confirm Payroll Cutoff Lock
  const handleConfirmPayrollLock = () => {
    setIsPayrollLocked(true);
    setIsLockModalOpen(false);
    showToast('Attendance ledger for November 2026 has been locked for payroll calculation.');
  };

  // Export Attendance Register as Real CSV
  const handleExportAttendance = () => {
    const headers = [
      'Employee Code',
      'Employee Name',
      'Date',
      'First In',
      'Last Out',
      'Total Work Hours',
      'Late Minutes',
      'Attendance Status',
      'Source Device / Mode',
    ];

    const rows = attendanceRecords.map((r) => [
      r.employeeNumber,
      r.employeeName,
      r.date,
      r.firstIn,
      r.lastOut,
      r.workHours,
      r.lateMinutes,
      r.status,
      r.source,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.map((val) => `"${val}"`).join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Dasa_Attendance_Register_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Attendance register CSV exported successfully!');
  };

  const getStatusBadge = (status: AttendanceStatus) => {
    switch (status) {
      case 'PRESENT':
        return <Badge variant="success">Present</Badge>;
      case 'ABSENT':
        return <Badge variant="danger">Absent</Badge>;
      case 'HALF_DAY':
        return <Badge variant="warning">Half Day</Badge>;
      case 'ON_LEAVE':
        return <Badge variant="info">On Leave</Badge>;
      case 'HOLIDAY':
      case 'WEEKLY_OFF':
        return <Badge variant="neutral">{status}</Badge>;
      default:
        return <Badge variant="neutral">{status}</Badge>;
    }
  };

  return (
    <div>
      {/* Toast Notification */}
      {successToast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-xl text-xs font-semibold animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-4 h-4" />
          <span>{successToast}</span>
        </div>
      )}

      <PageHeader
        title="Attendance & Time Management"
        description="Shift-aware event ingestion, biometric device mapping, real-time geofence validations, and payroll cutoff lock."
        breadcrumbs={[{ label: 'Workforce Operations' }, { label: 'Daily Attendance' }]}
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsRegularizeModalOpen(true)}>
              <Plus className="w-4 h-4 mr-1.5" />
              Regularize Attendance
            </Button>
            <Button variant="outline" size="sm" onClick={handleExportAttendance}>
              <Download className="w-4 h-4 mr-1.5" />
              Attendance Register (CSV)
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsLockModalOpen(true)}
              className={isPayrollLocked ? 'text-emerald-600 border-emerald-200 bg-emerald-50' : 'text-rose-600 border-rose-200 hover:bg-rose-50'}
            >
              <Lock className="w-4 h-4 mr-1.5" />
              {isPayrollLocked ? 'Payroll Cutoff Locked' : 'Payroll Lock Cutoff'}
            </Button>
          </div>
        }
      />

      {/* Web Attendance Quick Punch Terminal Widget */}
      <Card className="mb-6 p-6 bg-gradient-to-r from-slate-900 to-indigo-950 text-white shadow-md">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary-300">
                Enterprise Web Punch Terminal
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-mono">
                <MapPin className="w-3 h-3" /> Bangalore HQ Campus (Within 250m)
              </span>
            </div>
            <h3 className="text-xl font-bold mt-1">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              {punchedIn ? (
                <span className="text-emerald-300 font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Currently Checked-in since {punchTime} (Active Shift: General 09:00 - 18:00)
                </span>
              ) : (
                'You are currently not checked in today. Click below to register your daily punch.'
              )}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={handlePunchToggle}
              variant={punchedIn ? 'danger' : 'primary'}
              className="px-6 py-2.5 font-semibold text-sm shadow-lg transition-transform active:scale-95"
            >
              {punchedIn ? (
                <>
                  <LogOut className="w-4 h-4 mr-2" />
                  Punch Check-Out
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4 mr-2" />
                  Punch Check-In
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>

      {/* Stats KPI Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Present Today</span>
            <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">{stats.presentToday}</p>
          <span className="text-xs text-emerald-600 font-medium mt-1 inline-block">96.2% Onsite & Remote</span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Late Arrivals</span>
            <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-600">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">{stats.lateArrivals}</p>
          <span className="text-xs text-slate-500 mt-1 inline-block">Within 15m grace period</span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">On Leave</span>
            <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">{stats.onLeave}</p>
          <span className="text-xs text-slate-500 mt-1 inline-block">11 Approved Absences</span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Unexplained Absent</span>
            <div className="p-2 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-600">
              <XCircle className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-rose-600 dark:text-rose-400 mt-1">{stats.unexplainedAbsent}</p>
          <span className="text-xs text-slate-500 mt-1 inline-block">Notification sent to managers</span>
        </div>
      </div>

      {/* Attendance Punch Register Table */}
      <Card className="p-0 overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-850/30">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Live Attendance Punch Register</h3>
            <p className="text-xs text-slate-500 mt-0.5">Real-time punch feed synchronized with Biometric, Face-Scanners & GPS.</p>
          </div>
          <span className="text-xs font-mono font-medium text-slate-500">
            Shift: General 09:00 - 18:00 (15m Grace)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-4">Employee</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">First In</th>
                <th className="py-3 px-4">Last Out</th>
                <th className="py-3 px-4">Work Duration</th>
                <th className="py-3 px-4">Late By</th>
                <th className="py-3 px-4">Source Device</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {attendanceRecords.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-850/40 transition-colors">
                  <td className="py-3 px-4">
                    <span className="font-bold text-slate-900 dark:text-slate-100 block">{r.employeeName}</span>
                    <span className="font-mono text-[10px] text-slate-400 block">{r.employeeNumber}</span>
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-400 font-medium">{r.date}</td>
                  <td className="py-3 px-4 font-mono font-semibold text-slate-900 dark:text-slate-100">{r.firstIn}</td>
                  <td className="py-3 px-4 font-mono text-slate-700 dark:text-slate-300">{r.lastOut}</td>
                  <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{r.workHours}</td>
                  <td className="py-3 px-4">
                    {r.lateMinutes > 0 ? (
                      <span className="text-amber-600 font-semibold font-mono">+{r.lateMinutes} min</span>
                    ) : (
                      <span className="text-emerald-600 font-semibold text-[11px]">On Time</span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-mono text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-600 dark:text-slate-400">
                      {r.source}
                    </span>
                  </td>
                  <td className="py-3 px-4">{getStatusBadge(r.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* REGULARIZATION MODAL */}
      <Modal
        isOpen={isRegularizeModalOpen}
        onClose={() => setIsRegularizeModalOpen(false)}
        title="Regularize Attendance (Manual Punch Requisition)"
        description="Submit missing punches, on-duty visits, or biometric sync corrections for manager sign-off."
        maxWidth="lg"
      >
        <form onSubmit={handleSaveRegularization} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Employee</label>
            <input
              type="text"
              disabled
              value={regFormData.employeeName}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-850 text-slate-600 dark:text-slate-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Attendance Date <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                required
                value={regFormData.date}
                onChange={(e) => setRegFormData({ ...regFormData, date: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Actual In-Time <span className="text-rose-500">*</span>
              </label>
              <input
                type="time"
                required
                value={regFormData.requestedIn}
                onChange={(e) => setRegFormData({ ...regFormData, requestedIn: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Actual Out-Time <span className="text-rose-500">*</span>
              </label>
              <input
                type="time"
                required
                value={regFormData.requestedOut}
                onChange={(e) => setRegFormData({ ...regFormData, requestedOut: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Regularization Reason</label>
            <select
              value={regFormData.reason}
              onChange={(e) => setRegFormData({ ...regFormData, reason: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            >
              <option value="CLIENT_VISIT">Client Location Visit / On Duty</option>
              <option value="MISSED_PUNCH">Forgot to Punch In / Out</option>
              <option value="BIOMETRIC_GLITCH">Biometric / Device Scanner Glitch</option>
              <option value="WORK_FROM_HOME">Approved Work From Home / Remote</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Operational Remarks / Justification</label>
            <textarea
              rows={3}
              required
              value={regFormData.remarks}
              onChange={(e) => setRegFormData({ ...regFormData, remarks: e.target.value })}
              placeholder="State the context for manager approval..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <Button variant="outline" type="button" onClick={() => setIsRegularizeModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Submit Regularization Request
            </Button>
          </div>
        </form>
      </Modal>

      {/* PAYROLL LOCK CONFIRMATION MODAL */}
      <Modal
        isOpen={isLockModalOpen}
        onClose={() => setIsLockModalOpen(false)}
        title="Lock Attendance Cutoff for Payroll"
        description="Freezes all attendance punches and regularizations for November 2026."
        maxWidth="md"
      >
        <div className="space-y-4 text-xs">
          <div className="p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg text-amber-900 dark:text-amber-200">
            <div className="flex items-center gap-2 font-bold mb-1">
              <Lock className="w-4 h-4 text-amber-600" />
              <span>Immutable Cutoff Warning</span>
            </div>
            Locking this period prevents future regularizations and manual punch revisions. The payroll engine will use this exact snapshot to compute payable days and Loss of Pay (LOP).
          </div>

          <div className="space-y-1 font-mono text-[11px] text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-850 p-3 rounded-lg border border-slate-200 dark:border-slate-750">
            <div>Cutoff Period: <strong>01-Nov-2026 to 30-Nov-2026</strong></div>
            <div>Eligible Employees: <strong>385 Total</strong></div>
            <div>Pending Regularizations: <strong>0 Unresolved</strong></div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <Button variant="outline" onClick={() => setIsLockModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleConfirmPayrollLock}>
              Confirm & Lock Period
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
export default AttendanceDashboardPage;
