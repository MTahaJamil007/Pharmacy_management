import express from 'express';
import { prescriptionExtract, drugInteractions, chatStream } from '../controllers/ai.controller.js';
import { aiRateLimit } from '../middleware/aiRateLimit.js';
import { verifyToken } from '../utils/verifyUser.js';

const router = express.Router();

// All AI endpoints: rate limited. Auth optional (chatbot is public-facing)
router.post('/prescription/extract', aiRateLimit, prescriptionExtract);
router.post('/drug-interactions',    aiRateLimit, verifyToken, drugInteractions);
router.post('/chat',                 aiRateLimit, chatStream);

export default router;
