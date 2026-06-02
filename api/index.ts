import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import healthRoutes from '../backend/src/routes/health.routes';
import contactRoutes from '../backend/src/routes/contact.routes';
import assistantRoutes from '../backend/src/routes/assistant.routes';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', healthRoutes);
app.use('/api', contactRoutes);
app.use('/api', assistantRoutes);

export default app;
