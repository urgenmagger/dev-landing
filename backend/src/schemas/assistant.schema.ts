import { z } from 'zod';

export const improveMessageSchema = z.object({
  message: z
    .string()
    .trim()
    .min(10, 'Сообщение должно быть не короче 10 символов')
    .max(2000, 'Сообщение должно быть не длиннее 2000 символов'),
});

export type ImproveMessageInput = z.infer<typeof improveMessageSchema>;
