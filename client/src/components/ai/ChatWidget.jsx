import React, { useState, useRef, useEffect } from 'react';
import { streamChat } from '../../services/ai.api';

const SESSION_KEY = 'kmp_chat_session';

function getSessionId() {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) { id = crypto.randomUUID(); sessionStorage.setItem(SESSION_KEY, id); }
    return id;
}

const Disclaimer = () => (
    <div className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded px-2 py-1 mb-2">
        AI assistant — for medical advice please consult our pharmacist directly.
    </div>
);

export default function ChatWidget() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hi! I\'m the KMP Pharmacy assistant. How can I help you today?' }
    ]);
    const [input, setInput] = useState('');
    const [streaming, setStreaming] = useState(false);
    const bottomRef = useRef();
    const sessionId = useRef(getSessionId());

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const send = async () => {
        const msg = input.trim();
        if (!msg || streaming) return;
        setInput('');
        setMessages(prev => [...prev, { role: 'user', content: msg }]);
        setStreaming(true);

        // Add placeholder for assistant response
        setMessages(prev => [...prev, { role: 'assistant', content: '', streaming: true }]);

        try {
            for await (const payload of streamChat(sessionId.current, msg)) {
                if (payload.error) {
                    setMessages(prev => {
                        const updated = [...prev];
                        updated[updated.length - 1] = { role: 'assistant', content: payload.error, streaming: false };
                        return updated;
                    });
                    break;
                }
                if (payload.done) {
                    setMessages(prev => {
                        const updated = [...prev];
                        updated[updated.length - 1] = { ...updated[updated.length - 1], streaming: false };
                        return updated;
                    });
                    break;
                }
                if (payload.chunk) {
                    setMessages(prev => {
                        const updated = [...prev];
                        updated[updated.length - 1] = {
                            ...updated[updated.length - 1],
                            content: updated[updated.length - 1].content + payload.chunk,
                        };
                        return updated;
                    });
                }
            }
        } catch {
            setMessages(prev => {
                const updated = [...prev];
                updated[updated.length - 1] = { role: 'assistant', content: 'Connection error. Please try again.', streaming: false };
                return updated;
            });
        } finally {
            setStreaming(false);
        }
    };

    const handleKey = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* Toggle button */}
            {!open && (
                <button
                    onClick={() => setOpen(true)}
                    className="bg-light-blue text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-2xl hover:bg-blue transition-all"
                    title="Chat with KMP Assistant"
                >
                    💬
                </button>
            )}

            {/* Chat panel */}
            {open && (
                <div className="w-80 h-[480px] bg-white rounded-2xl shadow-2xl flex flex-col border border-gray-200 overflow-hidden">
                    {/* Header */}
                    <div className="bg-light-blue text-white px-4 py-3 flex items-center justify-between">
                        <div>
                            <p className="font-semibold text-sm">KMP Pharmacy Assistant</p>
                            <p className="text-xs opacity-80">AI-powered support</p>
                        </div>
                        <button onClick={() => setOpen(false)} className="text-white text-xl leading-none">&times;</button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2">
                        <Disclaimer />
                        {messages.map((m, i) => (
                            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm whitespace-pre-wrap ${
                                    m.role === 'user'
                                        ? 'bg-light-blue text-white rounded-br-sm'
                                        : 'bg-gray-100 text-gray-800 rounded-bl-sm'
                                }`}>
                                    {m.content}
                                    {m.streaming && <span className="animate-pulse ml-1">▌</span>}
                                </div>
                            </div>
                        ))}
                        <div ref={bottomRef} />
                    </div>

                    {/* Input */}
                    <div className="border-t px-3 py-2 flex gap-2">
                        <textarea
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={handleKey}
                            placeholder="Ask about medicines, orders, policies..."
                            rows={1}
                            disabled={streaming}
                            className="flex-1 resize-none border border-gray-300 rounded-xl px-3 py-2 text-sm outline-none focus:border-light-blue disabled:opacity-50"
                        />
                        <button
                            onClick={send}
                            disabled={!input.trim() || streaming}
                            className="bg-light-blue text-white px-3 py-2 rounded-xl text-sm disabled:opacity-40 hover:bg-blue"
                        >
                            ➤
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
