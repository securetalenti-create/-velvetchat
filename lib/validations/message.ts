import { z } from 'zod';

export const sendMessageSchema = z.object({
  conversationId: z.string().uuid('Invalid conversation ID'),
  content: z.string().min(1, 'Message cannot be empty').max(1000, 'Message must be less than 1000 characters'),
  characterId: z.string().uuid('Invalid character ID'),
});

export const reportMessageSchema = z.object({
  messageId: z.string().uuid('Invalid message ID').optional(),
  characterId: z.string().uuid('Invalid character ID').optional(),
  reason: z.string().min(1, 'Reason is required'),
  details: z.string().max(500, 'Details must be less than 500 characters').optional(),
});

export type SendMessageInput = z.infer<typeof sendMessageSchema>;
export type ReportMessageInput = z.infer<typeof reportMessageSchema>;
