import crypto from 'crypto';
import AiAuditLog from '../../../models/aiAuditLog.model.js';

const sha256 = (str) => crypto.createHash('sha256').update(String(str)).digest('hex');

export async function logAudit({ userId, feature, model, input, output, latencyMs, tokensIn = 0, tokensOut = 0, success, errorMsg }) {
    try {
        await AiAuditLog.create({
            userId:     userId || 'anonymous',
            feature,
            model,
            inputHash:  input  ? sha256(JSON.stringify(input))  : undefined,
            outputHash: output ? sha256(JSON.stringify(output)) : undefined,
            latencyMs,
            tokensIn,
            tokensOut,
            estCostUsd: (tokensIn * 0.000000075) + (tokensOut * 0.0000003),
            success,
            errorMsg,
        });
    } catch (e) {
        console.error('[AuditLog] Failed to write audit log:', e.message);
    }
}
