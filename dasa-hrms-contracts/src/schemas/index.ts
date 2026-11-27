import { z } from 'zod';
import { EmploymentStatus, AttendanceStatus, ApprovalStatus, PayrollStatus, DocumentVerificationStatus } from '../enums.js';

// 1. Employee Creation Schema (9-Step Wizard)
export const createEmployeeSchema = z.object({
  // Step 1: Basic & Employment
  companyId: z.string().uuid(),
  branchId: z.string().uuid(),
  departmentId: z.string().uuid(),
  designationId: z.string().uuid(),
  employeeNumber: z.string().min(2).max(50),
  joiningDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'YYYY-MM-DD required'),
  employmentType: z.enum(['PERMANENT', 'CONTRACT', 'INTERN', 'TRAINEE', 'CONSULTANT']).default('PERMANENT'),
  workLocationType: z.enum(['OFFICE', 'REMOTE', 'HYBRID']).default('OFFICE'),
  reportingManagerId: z.string().uuid().optional().nullable(),
  noticePeriodDays: z.number().int().min(0).default(60),

  // Step 2: Personal Profile
  firstName: z.string().min(1).max(100),
  middleName: z.string().max(100).optional().nullable(),
  lastName: z.string().min(1).max(100),
  gender: z.enum(['MALE', 'FEMALE', 'NON_BINARY', 'OTHER', 'PREFER_NOT_TO_SAY']),
  dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'YYYY-MM-DD required'),
  maritalStatus: z.enum(['SINGLE', 'MARRIED', 'DIVORCED', 'WIDOWED']).optional().nullable(),
  bloodGroup: z.string().max(10).optional().nullable(),
  nationality: z.string().default('Indian'),
  workEmail: z.string().email(),
  phone: z.string().min(10).max(20),

  // Step 3: Address & Emergency Contacts
  currentAddress: z.object({
    addressLine1: z.string().min(1),
    addressLine2: z.string().optional().nullable(),
    city: z.string().min(1),
    state: z.string().min(1),
    postalCode: z.string().min(4),
    country: z.string().default('India'),
  }),
  emergencyContact: z.object({
    contactName: z.string().min(1),
    relationship: z.string().min(1),
    phone: z.string().min(10),
  }),

  // Step 4: Statutory & Identity
  panNumber: z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'Invalid PAN format').optional().nullable(),
  aadhaarNumber: z.string().regex(/^\d{12}$/, '12-digit Aadhaar required').optional().nullable(),
  uanNumber: z.string().regex(/^\d{12}$/, '12-digit UAN required').optional().nullable(),
  isPfEligible: z.boolean().default(true),
  isEsiEligible: z.boolean().default(true),
  isPtEligible: z.boolean().default(true),

  // Step 5: Bank Disbursement
  bankDetails: z.object({
    accountHolder: z.string().min(1),
    bankName: z.string().min(1),
    accountNumber: z.string().min(6).max(35),
    ifscCode: z.string().regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, 'Invalid IFSC code'),
    accountType: z.enum(['SALARY', 'SAVINGS', 'CURRENT']).default('SALARY'),
  }),

  // Step 6: Initial Salary Assignment (Optional in draft)
  salaryStructureId: z.string().uuid().optional().nullable(),
  ctcAnnual: z.number().positive().optional().nullable(),
});

export type CreateEmployeeInput = z.infer<typeof createEmployeeSchema>;

// 2. Document Verification Schema
export const verifyDocumentSchema = z.object({
  documentId: z.string().uuid(),
  status: z.enum(['VERIFIED', 'REJECTED']),
  rejectionReason: z.string().optional().nullable(),
});

export type VerifyDocumentInput = z.infer<typeof verifyDocumentSchema>;

// 3. Leave Application Schema
export const applyLeaveSchema = z.object({
  leaveTypeId: z.string().uuid(),
  fromDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  toDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  isHalfDay: z.boolean().default(false),
  halfDayType: z.enum(['FIRST_HALF', 'SECOND_HALF']).optional().nullable(),
  reason: z.string().min(3),
});

export type ApplyLeaveInput = z.infer<typeof applyLeaveSchema>;

// 4. Attendance Regularization Schema
export const regularizeAttendanceSchema = z.object({
  dailySummaryId: z.string().uuid(),
  requestedIn: z.string().datetime().optional().nullable(),
  requestedOut: z.string().datetime().optional().nullable(),
  reason: z.string().min(3),
});

export type RegularizeAttendanceInput = z.infer<typeof regularizeAttendanceSchema>;

// 5. Loan Application Schema
export const applyLoanSchema = z.object({
  loanType: z.enum(['SALARY_ADVANCE', 'PERSONAL_LOAN', 'EMERGENCY_LOAN', 'EDUCATION_LOAN']),
  principalAmount: z.number().positive(),
  tenureMonths: z.number().int().min(1).max(60),
  interestMethod: z.enum(['ZERO_INTEREST', 'FLAT', 'REDUCING_BALANCE']).default('ZERO_INTEREST'),
  interestRate: z.number().min(0).default(0),
  reason: z.string().min(3),
});

export type ApplyLoanInput = z.infer<typeof applyLoanSchema>;
