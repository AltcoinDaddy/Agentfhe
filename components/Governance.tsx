import React, { useState } from 'react';
import { Gavel, CheckCircle, Loader2, Info, ArrowUp, Flag } from 'lucide-react';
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
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#FFD208] text-black rounded-xl flex items-center justify-center shadow-lg shadow-[#FFD208]/20">
                    <Gavel size={20} />
                </div>
                <div>
                    <h3 className="text-lg font-black uppercase tracking-tighter">Confidential Governance</h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Cast encrypted votes on-chain</p>
                </div>
            </div>

            <div className="space-y-4">
                {proposals.map((p) => (
                    <div key={p.id} className="bg-white border border-gray-100 rounded-3xl p-6 space-y-4 shadow-sm">
                        <div className="flex justify-between items-start">
                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-[#FFD208] bg-black px-2 py-1 rounded w-fit italic">
                                        Active Proposal
                                    </span>
                                    <Info size={12} className="text-gray-300" />
                                </div>
                                <h3 className="font-black text-lg leading-tight tracking-tighter uppercase">{p.title}</h3>
                            </div>
                            {/* Removed Lock icon */}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-[#F4F4F4] p-3 rounded-xl">
                                <p className="text-[8px] font-black uppercase tracking-widest text-gray-400">Current Tally</p>
                                <p className="text-xs font-black uppercase mt-1">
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
