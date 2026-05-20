import mongoose from "mongoose";

const aiAuditLogSchema = new mongoose.Schema({
    userId:       { type: String, default: 'anonymous' },
    feature:      { type: String, required: true },
    model:        { type: String, required: true },
    inputHash:    { type: String },
    outputHash:   { type: String },
    latencyMs:    { type: Number },
    tokensIn:     { type: Number, default: 0 },
    tokensOut:    { type: Number, default: 0 },
    estCostUsd:   { type: Number, default: 0 },
    success:      { type: Boolean, required: true },
    errorMsg:     { type: String },
}, { timestamps: true });

export default mongoose.model('AiAuditLog', aiAuditLogSchema);
