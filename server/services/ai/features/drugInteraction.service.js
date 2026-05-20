import axios from 'axios';
import { z } from 'zod';
import provider from '../providers/gemini.provider.js';
import { drugInteractionPrompt_v1 } from '../prompts/drugInteraction.prompt.js';
import { logAudit } from '../utils/auditLogger.js';
import DrugInteractionCache from '../../../models/drugInteractionCache.model.js';

const interactionResultSchema = z.array(z.object({
    pair:     z.string(),
    severity: z.enum(['info', 'warning', 'danger']),
    summary:  z.string(),
}));

async function fetchFDALabel(drugName) {
    try {
        const url = `https://api.fda.gov/drug/label.json?search=openfda.generic_name:"${encodeURIComponent(drugName)}"&limit=1`;
        const res = await axios.get(url, { timeout: 8000 });
        const label = res.data.results?.[0];
        if (!label) return { name: drugName, found: false, text: '' };
        const text = [
            ...(label.drug_interactions || []),
            ...(label.warnings || []),
            ...(label.warnings_and_cautions || []),
        ].join('\n').slice(0, 2000);
        return { name: drugName, found: true, text };
    } catch {
        return { name: drugName, found: false, text: '' };
    }
}

function pairKey(meds) {
    return meds.map(m => m.toLowerCase().trim()).sort().join('|');
}

export async function checkDrugInteractions({ medications, userId }) {
    const key = pairKey(medications);
    const start = Date.now();

    const cached = await DrugInteractionCache.findOne({ pairKey: key });
    if (cached) return { interactions: cached.result, cached: true };

    try {
        const labels = await Promise.all(medications.map(m => fetchFDALabel(m)));
        const fdaExcerpts = labels.map(l =>
            l.found ? `=== ${l.name} ===\n${l.text}` : `=== ${l.name} ===\nNot found in OpenFDA.`
        ).join('\n\n');

        const prompt = drugInteractionPrompt_v1(medications, fdaExcerpts);
        const raw = await provider.generateText(prompt);
        const cleaned = raw.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        const parsed = JSON.parse(cleaned);
        const interactions = interactionResultSchema.parse(parsed);

        const ttl = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
        await DrugInteractionCache.create({ pairKey: key, result: interactions, expiresAt: ttl });

        await logAudit({
            userId, feature: 'drugInteraction', model: process.env.AI_MODEL_TEXT,
            input: { medications }, output: interactions,
            latencyMs: Date.now() - start, success: true,
        });
        return { interactions, cached: false };
    } catch (err) {
        await logAudit({
            userId, feature: 'drugInteraction', model: process.env.AI_MODEL_TEXT,
            latencyMs: Date.now() - start, success: false, errorMsg: err.message,
        });
        throw err;
    }
}
