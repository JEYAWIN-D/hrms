import { z } from 'zod';

export const AttendancePunchSchema = z.object({
  punchType: z.enum(['CHECK_IN', 'CHECK_OUT', 'BREAK_IN', 'BREAK_OUT']),
  punchTime: z.string().datetime().optional(), // ISO string, defaults to now if omitted on server
  source: z.enum(['WEB', 'BIOMETRIC', 'MOBILE_GPS', 'QR']).default('WEB'),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
});

export type AttendancePunchInput = z.infer<typeof AttendancePunchSchema>;

export const AttendanceRegularizeSchema = z.object({
  dailySummaryId: z.string().uuid('Valid attendance summary ID required'),
  requestedIn: z.string().datetime().optional(),
  requestedOut: z.string().datetime().optional(),
  reason: z.string().min(5, 'Detailed reason required for regularization'),
});

export type AttendanceRegularizeInput = z.infer<typeof AttendanceRegularizeSchema>;
