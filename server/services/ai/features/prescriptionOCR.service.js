import provider from '../providers/gemini.provider.js';
import { prescriptionExtractionSchema } from '../schemas/prescription.schema.js';
import { prescriptionExtractionPrompt_v1 } from '../prompts/prescriptionOCR.prompt.js';
import { logAudit } from '../utils/auditLogger.js';

export async function extractPrescription({ imageUrl, userId }) {
    const start = Date.now();
    try {
        const result = await provider.generateFromImage(imageUrl, prescriptionExtractionSchema, prescriptionExtractionPrompt_v1);
        await logAudit({
            userId, feature: 'prescriptionOCR', model: process.env.AI_MODEL_VISION,
            input: { imageUrl: '[image]' }, output: result,
            latencyMs: Date.now() - start, success: true,
        });
        return result;
    } catch (err) {
        await logAudit({
            userId, feature: 'prescriptionOCR', model: process.env.AI_MODEL_VISION,
            latencyMs: Date.now() - start, success: false, errorMsg: err.message,
        });
        throw err;
    }
}
