import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { StatCard } from '../../components/ui/StatCard';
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
} from 'lucide-react';
import { AttendanceStatus } from '@hrms/shared-types';

export const AttendanceDashboardPage: React.FC = () => {
  const [punchedIn, setPunchedIn] = useState(false);
  const [punchTime, setPunchTime] = useState<string | null>(null);

  const [attendanceRecords, setAttendanceRecords] = useState([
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
    },
  ]);

  const handlePunchToggle = () => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (!punchedIn) {
      setPunchedIn(true);
      setPunchTime(now);
    } else {
      setPunchedIn(false);
    }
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
      <PageHeader
        title="Attendance & Time Management"
        description="Shift-aware event ingestion, biometric device mapping, real-time geofence validations, and payroll cutoff lock."
        breadcrumbs={[{ label: 'Workforce Operations' }, { label: 'Daily Attendance' }]}
        actions={
          <>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-1.5" />
              Attendance Register
            </Button>
            <Button variant="outline" size="sm" className="text-rose-600 border-rose-200 hover:bg-rose-50">
              <Lock className="w-4 h-4 mr-1.5" />
              Payroll Lock Cutoff
            </Button>
          </>
        }
      />

      {/* Web Attendance Quick Punch Widget */}
      <Card className="mb-6 p-6 bg-gradient-to-r from-slate-900 to-indigo-950 text-white">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary-300">
              Enterprise Web Punch Terminal
            </span>
            <h3 className="text-xl font-bold mt-0.5">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              {punchedIn ? `Currently Checked-in since ${punchTime} (Bangalore HQ)` : 'You are currently not checked in today.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={handlePunchToggle}
              variant={punchedIn ? 'danger' : 'primary'}
              className="px-6 py-2.5 font-semibold text-sm shadow-lg"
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

      {/* Telemetry Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <StatCard title="Present Today" value="361" icon={CheckCircle2} change="96.2%" isPositive={true} />
        <StatCard title="Late Arrivals" value="14" icon={AlertTriangle} change="Within 15m grace" isPositive={false} />
        <StatCard title="On Leave" value="11" icon={Clock} change="Approved" isPositive={true} />
        <StatCard title="Unexplained Absent" value="3" icon={XCircle} change="Action Required" isPositive={false} />
      </div>

      {/* Attendance Log Table */}
      <Card className="p-0 overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Live Attendance Punch Register</h3>
          <Badge variant="neutral">Shift: General 09:00 - 18:00 (15m Grace)</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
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
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {attendanceRecords.map((record) => (
                <tr key={record.id} className="hover:bg-slate-50 dark:hover:bg-slate-850/50">
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-slate-900 dark:text-slate-100">{record.employeeName}</p>
                    <p className="font-mono text-[11px] text-slate-400">{record.employeeNumber}</p>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-600 dark:text-slate-300">{record.date}</td>
                  <td className="py-3.5 px-4 font-mono font-medium text-slate-800 dark:text-slate-200">{record.firstIn}</td>
                  <td className="py-3.5 px-4 font-mono font-medium text-slate-800 dark:text-slate-200">{record.lastOut}</td>
                  <td className="py-3.5 px-4 font-semibold text-slate-700 dark:text-slate-300">{record.workHours}</td>
                  <td className="py-3.5 px-4">
                    {record.lateMinutes > 0 ? (
                      <span className="text-rose-600 font-medium">+{record.lateMinutes} min</span>
                    ) : (
                      <span className="text-slate-400">On Time</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[11px] text-slate-500">{record.source}</td>
                  <td className="py-3.5 px-4">{getStatusBadge(record.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
