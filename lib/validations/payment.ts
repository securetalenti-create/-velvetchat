import { z } from 'zod';

export const topupRequestSchema = z.object({
  packageId: z.string().uuid('Invalid package ID'),
  paymentMethod: z.string().min(1, 'Payment method is required'),
});

export const verifyPaymentSchema = z.object({
  reference: z.string().min(1, 'Payment reference is required'),
});

export type TopupRequestInput = z.infer<typeof topupRequestSchema>;
export type VerifyPaymentInput = z.infer<typeof verifyPaymentSchema>;
