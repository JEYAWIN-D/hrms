import { z } from 'zod';

export const ProcessPayrollSchema = z.object({
  companyId: z.string().uuid('Valid company ID required'),
  month: z.number().min(1).max(12),
  year: z.number().min(2020).max(2100),
  simulateOnly: z.boolean().default(false),
});

export type ProcessPayrollInput = z.infer<typeof ProcessPayrollSchema>;
