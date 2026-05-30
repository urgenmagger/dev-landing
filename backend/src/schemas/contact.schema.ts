import { z } from 'zod';
import { CONTACT_VALIDATION_LIMITS } from '../constants/validation';

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(
      CONTACT_VALIDATION_LIMITS.nameMinLength,
      `Name must be at least ${CONTACT_VALIDATION_LIMITS.nameMinLength} characters`,
    )
    .max(
      CONTACT_VALIDATION_LIMITS.nameMaxLength,
      `Name must be at most ${CONTACT_VALIDATION_LIMITS.nameMaxLength} characters`,
    ),
  phone: z
    .string()
    .trim()
    .min(
      CONTACT_VALIDATION_LIMITS.phoneMinLength,
      `Phone must be at least ${CONTACT_VALIDATION_LIMITS.phoneMinLength} characters`,
    )
    .max(
      CONTACT_VALIDATION_LIMITS.phoneMaxLength,
      `Phone must be at most ${CONTACT_VALIDATION_LIMITS.phoneMaxLength} characters`,
    ),
  email: z.string().trim().email('Invalid email'),
  comment: z
    .string()
    .trim()
    .min(
      CONTACT_VALIDATION_LIMITS.commentMinLength,
      `Comment must be at least ${CONTACT_VALIDATION_LIMITS.commentMinLength} characters`,
    )
    .max(
      CONTACT_VALIDATION_LIMITS.commentMaxLength,
      `Comment must be at most ${CONTACT_VALIDATION_LIMITS.commentMaxLength} characters`,
    ),
});

export type ContactInput = z.infer<typeof contactSchema>;
