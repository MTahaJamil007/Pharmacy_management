import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    role:    { type: String, enum: ['user', 'assistant'], required: true },
    content: { type: String, required: true },
}, { _id: false, timestamps: true });

const chatSessionSchema = new mongoose.Schema({
    sessionId: { type: String, required: true, unique: true },
    userId:    { type: String },
    messages:  { type: [messageSchema], default: [] },
}, { timestamps: true });

export default mongoose.model('ChatSession', chatSessionSchema);
