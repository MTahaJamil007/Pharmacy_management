import provider from '../providers/gemini.provider.js';
import { chatbotSystemPrompt_v1 } from '../prompts/chatbot.prompt.js';
import { logAudit } from '../utils/auditLogger.js';
import { cosineSimilarity } from '../utils/cosine.js';
import KnowledgeBase from '../../../models/knowledgeBase.model.js';
import ChatSession from '../../../models/chatSession.model.js';
import Inventory from '../../../models/inventory.model.js';
import Promotion from '../../../models/promotion.model.js';

// ---------------------------------------------------------------------------
// Keyword-based quick answers — zero API calls, instant responses
// ---------------------------------------------------------------------------
const QUICK_ANSWERS = [
    {
        patterns: [/hours?|timing|open|close|when.*work/i],
        answer: 'KMP Pharmacy is open **Monday to Saturday, 9:00 AM – 9:00 PM**. Closed Sundays and public holidays.',
    },
    {
        patterns: [/deliver|shipping|home.*service|send.*home/i],
        answer: 'We offer home delivery within the city. **Free delivery on orders above PKR 500**. Standard: 2-4 hours. Express (1 hour): PKR 100 extra. Delivery hours: 10 AM – 8 PM.',
    },
    {
        patterns: [/return|refund|exchange/i],
        answer: 'Medicines once sold **cannot be returned** for safety reasons. Wrong deliveries must be reported within 24 hours and we will replace at no charge. Unopened medical devices can be returned within 7 days.',
    },
    {
        patterns: [/prescri|upload.*prescription|how.*order/i],
        answer: 'Log in → go to **Prescriptions** → click Upload Prescription. Take a clear photo of your doctor\'s prescription. Our pharmacist will review and process it within 1-2 hours.',
    },
    {
        patterns: [/payment|pay|cash|card|bank/i],
        answer: 'We accept **cash, credit/debit cards, and online bank transfers**. Payment is required before delivery is dispatched.',
    },
    {
        patterns: [/contact|phone|email|reach|call/i],
        answer: 'You can reach us at:\n📞 **0300-0000000**\n✉️ support@kmppharmacy.com\n📍 123 Main Street, Karachi',
    },
    {
        patterns: [/loyalty|point|reward|discount/i],
        answer: 'Earn **1 point per PKR 100** spent. 100 points = PKR 50 discount on your next order.',
    },
    {
        patterns: [/order.*status|track.*order|where.*order/i],
        answer: 'Log into your account and visit **Order History** to track your orders in real-time.',
    },
    {
        patterns: [/generic|cheaper|alternative/i],
        answer: 'Yes! We stock both branded and **generic medicines** — equally effective, more affordable. Ask our pharmacist for alternatives.',
    },
    {
        patterns: [/paracetamol|panadol/i],
        answer: 'Yes, we stock **Paracetamol 500mg** (PKR 50). Used for pain and fever. Available OTC — no prescription needed. You can find it in the Inventory section.',
    },
    {
        patterns: [/ibuprofen/i],
        answer: 'We stock **Ibuprofen 400mg** (PKR 80). Anti-inflammatory for pain and fever. Take with food. Available OTC.',
    },
    {
        patterns: [/vitamin|supplement/i],
        answer: 'We carry **Vitamin C 1000mg** (PKR 95) and **Multivitamin Capsules** (PKR 180). Both available OTC.',
    },
    {
        patterns: [/hello|hi\b|hey|greet|help/i],
        answer: 'Hello! I\'m the KMP Pharmacy assistant 👋\n\nI can help you with:\n• Store hours & delivery\n• Medicine availability\n• Prescription uploads\n• Order tracking\n• Promotions\n\nWhat do you need?',
    },
];

function keywordAnswer(message) {
    for (const qa of QUICK_ANSWERS) {
        if (qa.patterns.some(p => p.test(message))) return qa.answer;
    }
    return null;
}

// ---------------------------------------------------------------------------
// In-memory response cache (keyed by normalized message, 30min TTL)
// ---------------------------------------------------------------------------
const responseCache = new Map();
const CACHE_TTL = 30 * 60 * 1000;

function getCached(message) {
    const key = message.toLowerCase().trim();
    const entry = responseCache.get(key);
    if (!entry) return null;
    if (Date.now() - entry.ts > CACHE_TTL) { responseCache.delete(key); return null; }
    return entry.text;
}

function setCache(message, text) {
    responseCache.set(message.toLowerCase().trim(), { text, ts: Date.now() });
}

// ---------------------------------------------------------------------------
// KB + in-memory cache
// ---------------------------------------------------------------------------
let kbCache = null;
async function getKB() {
    if (kbCache) return kbCache;
    kbCache = await KnowledgeBase.find({}, { chunkText: 1, embedding: 1, source: 1 }).lean();
    return kbCache;
}

async function retrieveContext(queryEmbedding, topK = 3) {
    const kb = await getKB();
    return kb
        .map(doc => ({ ...doc, score: cosineSimilarity(queryEmbedding, doc.embedding) }))
        .sort((a, b) => b.score - a.score)
        .slice(0, topK)
        .map(d => `[${d.source}]\n${d.chunkText}`)
        .join('\n\n---\n\n');
}

async function searchInventory(query) {
    const items = await Inventory.find({ Mname: { $regex: query, $options: 'i' } }).limit(5).lean();
    if (!items.length) return 'No medicines found matching your search.';
    return items.map(i => `${i.Mname} — PKR ${i.Mprice} — ${i.status}`).join('\n');
}

async function getPromotions() {
    const promos = await Promotion.find().limit(5).lean();
    if (!promos.length) return 'No active promotions at this time.';
    return promos.map(p => `${p.promotionName}: ${p.description || ''}`).join('\n');
}

// ---------------------------------------------------------------------------
// Main streaming function
// ---------------------------------------------------------------------------
export async function* streamChatResponse({ sessionId, message, userId }) {
    const start = Date.now();

    // 1. Keyword match — no API calls needed
    const quick = keywordAnswer(message);
    if (quick) {
        yield quick;
        // Persist to session
        try {
            let session = await ChatSession.findOne({ sessionId });
            if (!session) session = await ChatSession.create({ sessionId, userId, messages: [] });
            session.messages.push({ role: 'user', content: message });
            session.messages.push({ role: 'assistant', content: quick });
            await session.save();
        } catch (_) {}
        return;
    }

    // 2. Check response cache
    const cached = getCached(message);
    if (cached) {
        yield cached;
        return;
    }

    // 3. Full RAG + Gemini
    try {
        let session = await ChatSession.findOne({ sessionId });
        if (!session) session = await ChatSession.create({ sessionId, userId, messages: [] });

        let toolResult = '';
        if (/promotion|discount|offer|deal/i.test(message)) {
            toolResult = '\n\nCurrent promotions:\n' + await getPromotions();
        } else if (/search|find|do you have|stock|available/i.test(message)) {
            const query = message.replace(/search|find|do you have|is.*available|in stock/gi, '').trim() || message;
            toolResult = '\n\nInventory results:\n' + await searchInventory(query);
        }

        const queryEmb = await provider.embed(message);
        const context = await retrieveContext(queryEmb);
        const systemPrompt = chatbotSystemPrompt_v1(context + toolResult);

        const history = session.messages.slice(-6).map(m => `${m.role}: ${m.content}`).join('\n');
        const fullPrompt = history ? `${history}\nuser: ${message}` : message;

        let fullResponse = '';
        for await (const chunk of provider.streamText(fullPrompt, systemPrompt)) {
            fullResponse += chunk;
            yield chunk;
        }

        setCache(message, fullResponse);

        session.messages.push({ role: 'user', content: message });
        session.messages.push({ role: 'assistant', content: fullResponse });
        await session.save();

        await logAudit({
            userId, feature: 'chatbot', model: process.env.AI_MODEL_TEXT,
            input: { message }, output: { response: fullResponse.slice(0, 100) },
            latencyMs: Date.now() - start, success: true,
        });
    } catch (err) {
        await logAudit({
            userId, feature: 'chatbot', model: process.env.AI_MODEL_TEXT,
            latencyMs: Date.now() - start, success: false, errorMsg: err.message,
        }).catch(() => {});
        throw err;
    }
}

export function invalidateKBCache() { kbCache = null; }
