import { Router } from 'express';
import { improveMessageSchema } from '../schemas/assistant.schema';
import { improveMessage } from '../services/ai.service';

const router = Router();

router.post('/assistant/improve-message', async (req, res) => {
  try {
    const parsed = improveMessageSchema.safeParse(req.body);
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

    const text = await improveMessage(parsed.data);

    res.status(200).json({ success: true, text });
  } catch (error) {
    console.error('AI assistant error:', error);

    if (error instanceof Error && error.message === 'DEEPSEEK_API_KEY is not configured') {
      res.status(503).json({
        success: false,
        message: 'AI assistant is not available',
      });
      return;
    }

    if (error instanceof Error && error.message === 'irrelevant') {
      res.status(422).json({
        success: false,
        message: 'Текст не похож на деловой запрос. Напишите что именно нужно сделать.',
      });
      return;
    }

    res.status(500).json({
      success: false,
      message: 'Failed to improve message',
    });
  }
});

export default router;
