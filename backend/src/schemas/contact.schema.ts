import { z } from 'zod';

const LIMITS = {
  nameMin: 2,
  nameMax: 80,
  phoneMin: 6,
  phoneMax: 40,
  commentMin: 10,
  commentMax: 2000,
} as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(LIMITS.nameMin, `Name must be at least ${LIMITS.nameMin} characters`)
    .max(LIMITS.nameMax, `Name must be at most ${LIMITS.nameMax} characters`),
  phone: z
    .string()
    .trim()
    .min(LIMITS.phoneMin, `Phone must be at least ${LIMITS.phoneMin} characters`)
    .max(LIMITS.phoneMax, `Phone must be at most ${LIMITS.phoneMax} characters`),
  email: z.string().trim().email('Invalid email'),
  comment: z
    .string()
    .trim()
    .min(LIMITS.commentMin, `Comment must be at least ${LIMITS.commentMin} characters`)
    .max(LIMITS.commentMax, `Comment must be at most ${LIMITS.commentMax} characters`),
});

export type ContactInput = z.infer<typeof contactSchema>;
