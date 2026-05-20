import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import mongoose from 'mongoose';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '../.env') });

import KnowledgeBase from '../models/knowledgeBase.model.js';
import provider from '../services/ai/providers/gemini.provider.js';
import { invalidateKBCache } from '../services/ai/features/chatbot.service.js';

function chunkText(text, maxChars = 500) {
    const paragraphs = text.split(/\n{2,}/);
    const chunks = [];
    let current = '';
    for (const para of paragraphs) {
        if ((current + para).length > maxChars && current) {
            chunks.push(current.trim());
            current = para;
        } else {
            current += '\n\n' + para;
        }
    }
    if (current.trim()) chunks.push(current.trim());
    return chunks;
}

async function ingest() {
    await mongoose.connect(process.env.MONGO);
    console.log('Connected to MongoDB');

    const kbDir = path.join(__dirname, '../data/knowledge-base');
    const files = fs.readdirSync(kbDir).filter(f => f.endsWith('.md'));

    await KnowledgeBase.deleteMany({});
    console.log('Cleared existing knowledge base');

    let total = 0;
    for (const file of files) {
        const text = fs.readFileSync(path.join(kbDir, file), 'utf-8');
        const chunks = chunkText(text);
        console.log(`Processing ${file}: ${chunks.length} chunks`);

        for (const chunk of chunks) {
            const embedding = await provider.embed(chunk);
            await KnowledgeBase.create({ source: file.replace('.md', ''), chunkText: chunk, embedding });
            total++;
        }
    }

    console.log(`✅ Knowledge base ingested: ${total} chunks from ${files.length} files`);
    invalidateKBCache();
    await mongoose.disconnect();
    process.exit(0);
}

ingest().catch(e => { console.error(e); process.exit(1); });
