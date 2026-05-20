import mongoose from "mongoose";

const knowledgeBaseSchema = new mongoose.Schema({
    source:    { type: String, required: true },
    chunkText: { type: String, required: true },
    embedding: { type: [Number], required: true },
}, { timestamps: true });

export default mongoose.model('KnowledgeBase', knowledgeBaseSchema);
