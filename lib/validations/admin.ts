import { z } from 'zod';

export const creditPackageSchema = z.object({
  credits: z.number().int().min(1, 'Credits must be at least 1'),
  priceNgn: z.number().int().min(1, 'Price must be at least ₦1'),
  isActive: z.boolean().default(true),
  displayOrder: z.number().int().default(0),
});

export const approveTopupSchema = z.object({
  requestId: z.string().uuid('Invalid request ID'),
  adminNotes: z.string().max(500, 'Notes must be less than 500 characters').optional(),
});

export const rejectTopupSchema = z.object({
  requestId: z.string().uuid('Invalid request ID'),
  adminNotes: z.string().min(1, 'Rejection reason is required').max(500, 'Notes must be less than 500 characters'),
});

export const banUserSchema = z.object({
  userId: z.string().uuid('Invalid user ID'),
  reason: z.string().min(1, 'Reason is required').max(500, 'Reason must be less than 500 characters'),
});

export const reviewReportSchema = z.object({
  reportId: z.string().uuid('Invalid report ID'),
  status: z.enum(['reviewed', 'resolved']),
  adminNotes: z.string().max(500, 'Notes must be less than 500 characters').optional(),
});

export type CreditPackageInput = z.infer<typeof creditPackageSchema>;
export type ApproveTopupInput = z.infer<typeof approveTopupSchema>;
export type RejectTopupInput = z.infer<typeof rejectTopupSchema>;
export type BanUserInput = z.infer<typeof banUserSchema>;
export type ReviewReportInput = z.infer<typeof reviewReportSchema>;
