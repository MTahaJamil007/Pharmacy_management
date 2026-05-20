import mongoose from "mongoose";

const drugInteractionCacheSchema = new mongoose.Schema({
    pairKey:   { type: String, required: true, unique: true },
    result:    { type: mongoose.Schema.Types.Mixed, required: true },
    expiresAt: { type: Date, required: true, index: { expireAfterSeconds: 0 } },
}, { timestamps: true });

export default mongoose.model('DrugInteractionCache', drugInteractionCacheSchema);
