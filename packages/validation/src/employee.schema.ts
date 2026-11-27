import { z } from 'zod';

export const CreateEmployeeSchema = z.object({
  companyId: z.string().uuid('Valid company ID required'),
  branchId: z.string().uuid('Valid branch ID required'),
  departmentId: z.string().uuid('Valid department ID required'),
  designationId: z.string().uuid('Valid designation ID required'),
  employeeNumber: z.string().min(2, 'Employee number is required'),
  firstName: z.string().min(1, 'First name is required'),
  middleName: z.string().optional(),
  lastName: z.string().min(1, 'Last name is required'),
  gender: z.enum(['MALE', 'FEMALE', 'NON_BINARY', 'OTHER', 'PREFER_NOT_TO_SAY']),
  dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date format must be YYYY-MM-DD'),
  joiningDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date format must be YYYY-MM-DD'),
  employmentType: z.enum(['PERMANENT', 'CONTRACT', 'INTERN', 'TRAINEE']).default('PERMANENT'),
  workLocationType: z.enum(['OFFICE', 'REMOTE', 'HYBRID']).default('OFFICE'),
  reportingManagerId: z.string().uuid().optional().nullable(),
  email: z.string().email('Valid official email required'),
  phone: z.string().min(10, 'Valid phone number required'),
});

export type CreateEmployeeInput = z.infer<typeof CreateEmployeeSchema>;
