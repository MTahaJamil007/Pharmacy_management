import { extractPrescription } from '../services/ai/features/prescriptionOCR.service.js';
import { checkDrugInteractions } from '../services/ai/features/drugInteraction.service.js';
import { streamChatResponse } from '../services/ai/features/chatbot.service.js';

export async function prescriptionExtract(req, res) {
    try {
        const { imageUrl } = req.body;
        if (!imageUrl) return res.status(400).json({ success: false, message: 'imageUrl is required' });
        const result = await extractPrescription({ imageUrl, userId: req.user?.id });
        return res.status(200).json({ success: true, data: result });
    } catch (err) {
        console.error('[AI] prescriptionExtract:', err.message);
        return res.status(502).json({ success: false, message: 'AI extraction failed: ' + err.message });
    }
}

export async function drugInteractions(req, res) {
    try {
        const { medications } = req.body;
        if (!medications || medications.length < 2)
            return res.status(400).json({ success: false, message: 'At least 2 medications required' });
        const result = await checkDrugInteractions({ medications: medications.map(m => m.name || m), userId: req.user?.id });
        return res.status(200).json({ success: true, ...result });
    } catch (err) {
        console.error('[AI] drugInteractions:', err.message);
        return res.status(502).json({ success: false, message: 'Drug interaction check failed: ' + err.message });
    }
}

export async function chatStream(req, res) {
    const { sessionId, message } = req.body;
    if (!sessionId || !message)
        return res.status(400).json({ success: false, message: 'sessionId and message are required' });

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();

    const safeSend = (data) => {
        try { if (!res.writableEnded) res.write(`data: ${JSON.stringify(data)}\n\n`); } catch (_) {}
    };

    try {
        for await (const chunk of streamChatResponse({ sessionId, message, userId: req.user?.id })) {
            safeSend({ chunk });
        }
        safeSend({ done: true });
    } catch (err) {
        console.error('[AI] chatStream:', err.message);
        // Surface a friendly message — never expose raw API errors to the client
        const isQuota = err.message?.includes('429') || err.message?.includes('quota');
        const friendly = isQuota
            ? 'The AI assistant is temporarily unavailable (rate limit). Please try again in a minute.'
            : 'Sorry, something went wrong. Please try again.';
        safeSend({ error: friendly });
    } finally {
        try { if (!res.writableEnded) res.end(); } catch (_) {}
    }
}
