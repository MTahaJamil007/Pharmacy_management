import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Fallback chain: if primary model hits quota, try next in list
const TEXT_MODELS   = [process.env.AI_MODEL_TEXT   || 'gemini-2.5-flash-lite', 'gemini-2.5-flash', 'gemini-2.0-flash'];
const VISION_MODELS = [process.env.AI_MODEL_VISION || 'gemini-2.5-flash',      'gemini-2.5-flash-lite', 'gemini-2.0-flash'];
const EMBED_MODEL   = process.env.AI_EMBEDDING_MODEL || 'gemini-embedding-001';

function is429(err) { return err.message?.includes('429') || err.status === 429; }

async function withModelFallback(models, fn) {
    let lastErr;
    for (const model of models) {
        try {
            return await fn(model);
        } catch (err) {
            if (is429(err)) {
                console.warn(`[AI] ${model} quota hit — trying next model`);
                lastErr = err;
                continue;
            }
            throw err;
        }
    }
    throw lastErr;
}

export async function generateText(prompt) {
    return withModelFallback(TEXT_MODELS, async (model) => {
        const m = genAI.getGenerativeModel({ model });
        const result = await m.generateContent(prompt);
        return result.response.text();
    });
}

export async function generateStructured(prompt, zodSchema, retries = 1) {
    const fullPrompt = `${prompt}\n\nRespond with ONLY valid JSON. No markdown, no explanation.`;
    for (let attempt = 0; attempt <= retries; attempt++) {
        const raw = await generateText(attempt === 0 ? fullPrompt : `Return ONLY valid JSON. ${fullPrompt}`);
        const cleaned = raw.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        try {
            const parsed = JSON.parse(cleaned);
            const validated = zodSchema.safeParse(parsed);
            if (validated.success) return validated.data;
        } catch (_) { /* retry */ }
    }
    throw new Error('AI returned invalid structured output after retries');
}

export async function generateFromImage(imageUrl, zodSchema, promptText) {
    return withModelFallback(VISION_MODELS, async (model) => {
        const m = genAI.getGenerativeModel({ model });
        let imagePart;

        if (imageUrl.startsWith('http')) {
            const { default: axios } = await import('axios');
            const resp = await axios.get(imageUrl, { responseType: 'arraybuffer' });
            const b64  = Buffer.from(resp.data).toString('base64');
            const mime = resp.headers['content-type'] || 'image/jpeg';
            imagePart  = { inlineData: { data: b64, mimeType: mime } };
        } else {
            // data URL: "data:image/jpeg;base64,..." or plain base64
            const parts    = imageUrl.split(',');
            const mimeMatch = parts[0].match(/:(.*?);/);
            const mime     = mimeMatch ? mimeMatch[1] : 'image/jpeg';
            imagePart      = { inlineData: { data: parts[1] || parts[0], mimeType: mime } };
        }

        const fullPrompt = `${promptText}\n\nRespond with ONLY valid JSON. No markdown fences.`;
        for (let attempt = 0; attempt <= 1; attempt++) {
            const result  = await m.generateContent([fullPrompt, imagePart]);
            const raw     = result.response.text().replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
            try {
                const parsed    = JSON.parse(raw);
                const validated = zodSchema.safeParse(parsed);
                if (validated.success) return validated.data;
            } catch (_) { /* retry */ }
        }
        throw new Error('Vision model returned invalid structured output');
    });
}

export async function embed(text) {
    const m = genAI.getGenerativeModel({ model: EMBED_MODEL });
    const result = await m.embedContent(text);
    return result.embedding.values;
}

export async function* streamText(prompt, systemPrompt) {
    await withModelFallback(TEXT_MODELS, async (model) => {
        // We need to collect the stream here so fallback can work
        // Store generator ref so we can yield from it outside
        streamText._activeModel = model;
    }).catch(() => {});

    // Stream from first available model
    let lastErr;
    for (const model of TEXT_MODELS) {
        try {
            const m = genAI.getGenerativeModel({ model, systemInstruction: systemPrompt });
            const result = await m.generateContentStream(prompt);
            for await (const chunk of result.stream) {
                yield chunk.text();
            }
            return;
        } catch (err) {
            if (is429(err)) { console.warn(`[AI] stream: ${model} quota hit`); lastErr = err; continue; }
            throw err;
        }
    }
    throw lastErr;
}

export default { generateText, generateStructured, generateFromImage, embed, streamText };
