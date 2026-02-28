'use client';

import React, { useState } from 'react';
import { GitMerge, Users, Zap, Shield, ChevronRight, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CollaborativePool = () => {
    const [isFusing, setIsFusing] = useState(false);
    const [step, setStep] = useState(0);

    const handleFusion = async () => {
        setIsFusing(true);
        setStep(1);
        await new Promise(resolve => setTimeout(resolve, 1500));
        setStep(2);
        await new Promise(resolve => setTimeout(resolve, 2000));
        setStep(3);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsFusing(false);
        setStep(0);
    };

    const fusionSteps = [
        "Initializing Model Fusion...",
        "Fetching Encrypted Weight Sets...",
        "Homomorphic Weight Averaging (TFHE)...",
        "Fusion Complete (Result Encrypted)"
    ];

    return (
        <div className="bg-white border-2 border-dashed border-gray-100 rounded-3xl p-6 space-y-6">
            <div className="flex justify-between items-start">
                <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD208] bg-black px-2 py-1 rounded w-fit italic">Agent Collaboration</p>
                    <h3 className="text-xl font-black tracking-tighter uppercase leading-none">Model <br /> Fusion.</h3>
                </div>
                <div className="w-10 h-10 bg-[#FFD208] text-black rounded-xl flex items-center justify-center shadow-lg shadow-[#FFD208]/20">
                    <GitMerge size={20} />
                </div>
            </div>

            <div className="p-4 bg-[#F4F4F4] rounded-2xl flex items-center gap-4 border border-transparent hover:border-[#FFD208]/30 transition-all group">
                <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-black flex items-center justify-center overflow-hidden">
                            <Users size={14} className="text-[#FFD208]" />
                        </div>
                    ))}
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-[10px] font-black">+5</div>
                </div>
                <div>
                    <p className="text-[10px] font-black uppercase tracking-tight">8 Active Agents contributing</p>
                    <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">Total: 1,024 Encrypted Parameters</p>
                </div>
            </div>

            <div className="space-y-4">
                <button
                    onClick={handleFusion}
                    disabled={isFusing}
                    className="w-full py-4 bg-black text-[#FFD208] text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-gray-900 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-black/10 disabled:bg-gray-800"
                >
                    {isFusing ? (
                        <>
                            <Activity size={14} className="animate-spin" />
                            Fusion in Progress...
                        </>
                    ) : (
                        <>
                            Initiate Homomorphic Fusion
                            <Zap size={14} />
                        </>
                    )}
                </button>

                <AnimatePresence>
                    {isFusing && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="p-4 bg-black text-white rounded-2xl space-y-3"
                        >
                            <div className="flex items-center gap-2">
                                <Activity size={12} className="text-[#FFD208] animate-pulse" />
                                <p className="text-[10px] font-black uppercase tracking-widest">{fusionSteps[step]}</p>
                            </div>
                            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-[#FFD208]"
                                    initial={{ width: "0%" }}
                                    animate={{ width: `${(step + 1) * 25}%` }}
                                    transition={{ duration: 1 }}
                                />
                            </div>
                            <p className="text-[8px] text-gray-500 font-bold uppercase tracking-tighter leading-relaxed">
                                PRIVACY GUARANTEE: Individual weights are never decrypted. Only the aggregate average is accessible via the Zama Gateway.
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default CollaborativePool;
