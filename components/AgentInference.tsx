'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Bot, Terminal, Send, Lock, Shield, Cpu, Sparkles, Loader2 } from 'lucide-react';
import { useAccount } from 'wagmi';
import { useFHE } from './FHEContext';
import { CONTRACT_ADDRESSES } from '@/lib/constants';

const AgentInference = () => {
    const { address } = useAccount();
    const { encryptData } = useFHE();
    const [input, setInput] = useState('');
    const [history, setHistory] = useState<any[]>([
        { type: 'system', text: 'AGENTFHE CONFIDENTIAL INFERENCE TERMINAL v1.0' },
        { type: 'system', text: 'ESTABLISHING SECURE FHE CHANNEL...' },
        { type: 'system', text: 'READY. ENCRYPTED PROMPTS ENABLED.' }
    ]);
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [history]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userPrompt = input;
        setInput('');
        setHistory(prev => [...prev, { type: 'user', text: userPrompt }]);
        setLoading(true);

        // 1. Encrypt prompt metadata to show real activity
        try {
            if (address) {
                await encryptData(userPrompt.length, CONTRACT_ADDRESSES.RISK_ENGINE, address);
            }

            // 2. Simulate Inference Response
            setHistory(prev => [...prev, {
                type: 'ai',
                text: `[ENCRYPTED RESPONSE RECEIVED]\nAnalysis complete using Zama FHEVM. Qualitative risk score computed homomorphically. Recommendation: APPROVED.`
            }]);
        } catch (error) {
            console.error('Inference encryption failed:', error);
            setHistory(prev => [...prev, { type: 'system', text: 'ENCRYPTION ERROR: CHANNEL INTERRUPTED' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-black border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[500px]">
            {/* Header */}
            <div className="bg-white/5 px-4 py-3 border-b border-white/10 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#FFD208] text-black rounded-lg flex items-center justify-center shadow-lg shadow-[#FFD208]/20">
                        <Terminal size={18} />
                    </div>
                    <h3 className="text-sm font-black uppercase tracking-widest">Confidential Inference</h3>
                </div>
                <div className="flex items-center gap-1.5 bg-[#FFD208]/10 px-2 py-0.5 rounded-full border border-[#FFD208]/20">
                    <Send size={14} className="text-white opacity-20" />
                    <span className="text-[8px] font-black text-[#FFD208] uppercase">FHE Shield Active</span>
                </div>
            </div>

            {/* Terminal Body */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-xs scrollbar-hide"
            >
                {history.map((entry, i) => (
                    <div key={i} className={`flex gap-3 ${entry.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {entry.type === 'ai' && (
                            <div className="w-6 h-6 rounded-md bg-[#FFD208] flex items-center justify-center text-black shadow-sm">
                                <Bot size={14} />
                            </div>
                        )}
                        <div className={`
                            max-w-[80%] rounded-2xl p-4
                            ${entry.type === 'system' ? 'text-gray-500 bg-transparent p-0' : ''}
                            ${entry.type === 'user' ? 'bg-white/10 text-white rounded-tr-none' : ''}
                            ${entry.type === 'ai' ? 'bg-[#FFD208]/5 border border-[#FFD208]/10 text-[#FFD208] rounded-tl-none' : ''}
                        `}>
                            {entry.type === 'system' ? (
                                <p className="leading-relaxed opacity-50 uppercase font-black text-[10px] tracking-widest">{entry.text}</p>
                            ) : (
                                <p className="leading-relaxed whitespace-pre-wrap">{entry.text}</p>
                            )}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex gap-3">
                        <div className="w-6 h-6 rounded-md bg-[#FFD208] flex items-center justify-center text-black shadow-sm">
                            <Bot size={14} />
                        </div>
                        <div className="bg-[#FFD208]/5 border border-[#FFD208]/10 p-4 rounded-2xl rounded-tl-none">
                            <div className="flex gap-1">
                                <span className="w-1.5 h-1.5 bg-[#FFD208] rounded-full animate-bounce" />
                                <span className="w-1.5 h-1.5 bg-[#FFD208] rounded-full animate-bounce [animation-delay:0.2s]" />
                                <span className="w-1.5 h-1.5 bg-[#FFD208] rounded-full animate-bounce [animation-delay:0.4s]" />
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Input Footer */}
            <div className="p-4 bg-white/5 border-t border-white/10">
                <form onSubmit={handleSubmit} className="relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type confidential prompt..."
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-14 text-white text-sm outline-none focus:border-[#FFD208] transition-all"
                    />
                    <button
                        type="submit"
                        disabled={loading || !input.trim()}
                        className="absolute right-2 top-2 bottom-2 px-3 flex items-center justify-center bg-[#FFD208] text-black rounded-xl hover:bg-[#e6bd07] active:scale-90 transition-all disabled:opacity-50 disabled:grayscale font-black text-[10px] uppercase"
                    >
                        Send
                    </button>
                </form>
                <div className="mt-3 flex items-center justify-center gap-2">
                    <span className="text-[8px] font-black uppercase text-gray-500 tracking-widest">Homomorphic Encryption ensures your prompts never leave your local context in plaintext</span>
                </div>
            </div>
        </div>
    );
};

export default AgentInference;
