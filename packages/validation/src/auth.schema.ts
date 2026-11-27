import { z } from 'zod';

export const LoginSchema = z.object({
  email: z.string().email('Valid work email is required'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  tenantCode: z.string().min(2, 'Tenant identifier code is required'),
});

export type LoginInput = z.infer<typeof LoginSchema>;

export const RegisterTenantSchema = z.object({
  tenantName: z.string().min(2, 'Tenant company name is required'),
  subdomain: z.string().min(3).regex(/^[a-z0-9-]+$/, 'Subdomain must be lowercase alphanumeric and hyphens'),
  adminFirstName: z.string().min(1, 'First name is required'),
  adminLastName: z.string().min(1, 'Last name is required'),
  adminEmail: z.string().email('Valid business email is required'),
  password: z.string().min(10, 'Password must be at least 10 characters with symbols, uppercase, and numbers'),
  companyName: z.string().min(2, 'Primary legal company name is required'),
  country: z.string().default('India'),
  currency: z.string().default('INR'),
  timezone: z.string().default('Asia/Kolkata'),
});

export type RegisterTenantInput = z.infer<typeof RegisterTenantSchema>;
