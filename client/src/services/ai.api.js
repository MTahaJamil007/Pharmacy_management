import axios from 'axios';

const BASE = 'http://localhost:3000/api/ai';

export async function extractPrescriptionFromImage(imageUrl) {
    const res = await axios.post(`${BASE}/prescription/extract`, { imageUrl }, { withCredentials: true });
    return res.data;
}

export async function checkDrugInteractions(medications) {
    const res = await axios.post(`${BASE}/drug-interactions`, { medications }, { withCredentials: true });
    return res.data;
}

// Returns an EventSource-like async generator over SSE
export async function* streamChat(sessionId, message) {
    const res = await fetch(`${BASE}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ sessionId, message }),
    });

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop();
        for (const line of lines) {
            if (line.startsWith('data: ')) {
                try {
                    const payload = JSON.parse(line.slice(6));
                    yield payload;
                } catch (_) { /* skip malformed */ }
            }
        }
    }
}
