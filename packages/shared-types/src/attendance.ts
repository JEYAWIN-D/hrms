export type AttendanceStatus =
  | 'PRESENT'
  | 'ABSENT'
  | 'HALF_DAY'
  | 'ON_LEAVE'
  | 'HOLIDAY'
  | 'WEEKLY_OFF'
  | 'ON_DUTY';

export interface DailyAttendanceDTO {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeNumber: string;
  attendanceDate: string;
  firstIn?: string;
  lastOut?: string;
  totalWorkMinutes: number;
  lateMinutes: number;
  status: AttendanceStatus;
  isRegularized: boolean;
  isLocked: boolean;
}

export interface ShiftMasterDTO {
  id: string;
  code: string;
  name: string;
  startTime: string;
  endTime: string;
  breakDurationMin: number;
  graceInMin: number;
  isNightShift: boolean;
  workDays: number[];
}
