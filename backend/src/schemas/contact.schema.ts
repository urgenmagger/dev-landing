import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(80, 'Name must be at most 80 characters'),
  phone: z.string().min(6, 'Phone must be at least 6 characters').max(40, 'Phone must be at most 40 characters'),
  email: z.string().email('Invalid email'),
  comment: z.string().min(10, 'Comment must be at least 10 characters').max(2000, 'Comment must be at most 2000 characters'),
});

export type ContactInput = z.infer<typeof contactSchema>;
