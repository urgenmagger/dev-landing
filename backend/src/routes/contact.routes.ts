import { Router } from 'express';
import { contactSchema } from '../schemas/contact.schema';
import { sendContactEmails } from '../mail/mail.service';

const router = Router();

router.post('/contact', async (req, res) => {
  try {
    const parsed = contactSchema.safeParse(req.body);

    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as string;
        errors[key] = issue.message;
      }
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors,
      });
      return;
    }

    await sendContactEmails(parsed.data);

    res.status(200).json({
      success: true,
      message: 'Message sent successfully',
    });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send message',
    });
  }
});

export default router;
