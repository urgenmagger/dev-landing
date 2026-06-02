import { z } from 'zod';

export const CONTACT_NAME_MIN_LENGTH = 2;
export const CONTACT_NAME_MAX_LENGTH = 80;
export const CONTACT_PHONE_MIN_LENGTH = 6;
export const CONTACT_PHONE_MAX_LENGTH = 40;
export const CONTACT_COMMENT_MIN_LENGTH = 10;
export const CONTACT_COMMENT_MAX_LENGTH = 2000;

export const CONTACT_LIMITS = {
  nameMin: CONTACT_NAME_MIN_LENGTH,
  nameMax: CONTACT_NAME_MAX_LENGTH,
  phoneMin: CONTACT_PHONE_MIN_LENGTH,
  phoneMax: CONTACT_PHONE_MAX_LENGTH,
  commentMin: CONTACT_COMMENT_MIN_LENGTH,
  commentMax: CONTACT_COMMENT_MAX_LENGTH,
} as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(CONTACT_NAME_MIN_LENGTH, `Имя должно быть не короче ${CONTACT_NAME_MIN_LENGTH} символов`)
    .max(CONTACT_NAME_MAX_LENGTH, `Имя должно быть не длиннее ${CONTACT_NAME_MAX_LENGTH} символов`),
  phone: z
    .string()
    .trim()
    .max(CONTACT_PHONE_MAX_LENGTH, `Телефон должен быть не длиннее ${CONTACT_PHONE_MAX_LENGTH} символов`)
    .optional()
    .refine(
      v => v === undefined || v === '' || /^[\d+\-()\s]+$/.test(v),
      'Телефон может содержать только цифры, +, -, (, ) и пробелы',
    ),
  email: z.string().trim().email('Введите корректный email'),
  comment: z
    .string()
    .trim()
    .min(CONTACT_COMMENT_MIN_LENGTH, `Комментарий должен быть не короче ${CONTACT_COMMENT_MIN_LENGTH} символов`)
    .max(CONTACT_COMMENT_MAX_LENGTH, `Комментарий должен быть не длиннее ${CONTACT_COMMENT_MAX_LENGTH} символов`),
});

export type ContactInput = z.infer<typeof contactSchema>;
