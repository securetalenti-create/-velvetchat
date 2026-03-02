import { z } from 'zod';

export const characterSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name must be less than 50 characters'),
  slug: z
    .string()
    .min(2, 'Slug must be at least 2 characters')
    .max(50, 'Slug must be less than 50 characters')
    .regex(/^[a-z0-9-]+$/, 'Slug must contain only lowercase letters, numbers, and hyphens'),
  tagline: z.string().max(100, 'Tagline must be less than 100 characters').optional(),
  description: z.string().min(10, 'Description must be at least 10 characters').max(500, 'Description must be less than 500 characters'),
  personalityStory: z.string().min(50, 'Personality story must be at least 50 characters').max(2000, 'Personality story must be less than 2000 characters'),
  messageCost: z.number().int().min(1, 'Message cost must be at least 1 credit').max(1000, 'Message cost must be less than 1000 credits'),
  isActive: z.boolean().default(true),
});

export type CharacterInput = z.infer<typeof characterSchema>;
