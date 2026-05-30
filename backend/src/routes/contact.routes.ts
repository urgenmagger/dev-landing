import { Router } from 'express';

const router = Router();

router.post('/contact', async (req, res) => {
  try {
    const { name, phone, email, comment } = req.body;

    if (!name) {
      res.status(400).json({ error: 'name is required' });
      return;
    }
    if (!email) {
      res.status(400).json({ error: 'email is required' });
      return;
    }

    // TODO: implement email sending

    res.status(200).json({ message: 'Message sent successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send message' });
  }
});

export default router;
