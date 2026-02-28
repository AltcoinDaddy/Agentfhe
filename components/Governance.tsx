'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Vote, Loader2, CheckCircle, BarChart3, Lock } from 'lucide-react';
import { useFHE } from './FHEContext';

const Governance = () => {
    const { isProcessing, castEncryptedVote } = useFHE();
    const [votedId, setVotedId] = useState<number | null>(null);

    const proposals = [
        { id: 1, title: 'Increase Yield Rate to 15%', category: 'Incentives', votes: 'Encrypted' },
        { id: 2, title: 'Add Protocol-level LLM Safety Checks', category: 'Security', votes: 'Encrypted' },
    ];

    const handleVote = async (id: number, direction: number) => {
        await castEncryptedVote(id, direction);
        setVotedId(id);
    };

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h2 className="text-2xl font-black tracking-tighter uppercase">Governance</h2>
                <p className="text-sm text-gray-500 font-medium">Protocol decisions made privately. Voting tallying occurs homomorphically onchain.</p>
            </div>

            <div className="space-y-4">
                {proposals.map((p) => (
                    <div key={p.id} className="bg-white border border-gray-100 rounded-3xl p-6 space-y-4 shadow-sm">
                        <div className="flex justify-between items-start">
                            <div className="space-y-1">
                                <span className="text-[10px] font-black uppercase tracking-widest text-[#FFD208] bg-black px-2 py-0.5 rounded italic">Active Proposal</span>
                                <h3 className="font-black text-lg leading-tight tracking-tighter uppercase">{p.title}</h3>
                            </div>
                            <Lock size={16} className="text-gray-200" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-[#F4F4F4] p-3 rounded-xl">
                                <p className="text-[8px] font-black uppercase tracking-widest text-gray-400">Current Tally</p>
                                <p className="text-xs font-black uppercase flex items-center gap-1 mt-1">
                                    <BarChart3 size={12} className="text-[#FFD208]" />
                                    Confidential
                                </p>
                            </div>
                            <div className="bg-[#F4F4F4] p-3 rounded-xl">
                                <p className="text-[8px] font-black uppercase tracking-widest text-gray-400">Participation</p>
                                <p className="text-xs font-black uppercase mt-1">42 Agents</p>
                            </div>
                        </div>

                        {votedId === p.id ? (
                            <div className="w-full py-4 bg-green-50 text-green-700 rounded-xl flex items-center justify-center gap-2 animate-in zoom-in duration-300">
                                <CheckCircle size={18} />
                                <span className="text-xs font-black uppercase tracking-widest">Encrypted Vote Recorded</span>
                            </div>
                        ) : (
                            <div className="flex gap-2">
                                <button
                                    disabled={isProcessing}
                                    onClick={() => handleVote(p.id, 1)}
                                    className="flex-1 py-3 bg-black text-[#FFD208] text-xs font-black uppercase tracking-widest rounded-xl active:scale-95 transition-all flex items-center justify-center gap-2"
                                >
                                    {isProcessing && votedId === null ? <Loader2 size={16} className="animate-spin" /> : 'Yes'}
                                </button>
                                <button
                                    disabled={isProcessing}
                                    onClick={() => handleVote(p.id, 0)}
                                    className="flex-1 py-3 bg-gray-100 text-black text-xs font-black uppercase tracking-widest rounded-xl active:scale-95 transition-all flex items-center justify-center gap-2"
                                >
                                    No
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Governance;
