'use client';

import React, { useState } from 'react';
import { Shield, Zap, Lock, ChevronRight, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAccount } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const Onboarding = ({ onComplete }: { onComplete: () => void }) => {
    const { isConnected } = useAccount();
    const [step, setStep] = useState(1);

    const steps = [
        { title: 'Connect Wallet', desc: 'Link your Web3 identity to AgentFHE' },
        { title: 'Profile Setup', desc: 'Initialize your confidential agent profile' },
        { title: 'First Lend', desc: 'Securely deposit your first AI asset' },
    ];

    const nextStep = () => {
        if (step < 3) setStep(step + 1);
        else onComplete();
    };

    // Assuming 'next' in the instruction refers to 'nextStep'
    const next = nextStep;

    return (
        <div className="space-y-8 py-4">
            <div className="flex justify-between mb-8">
                {steps.map((s, i) => (
                    <div key={i} className="flex flex-col items-center gap-2 relative">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black z-10 ${step > i + 1 ? 'bg-[#FFD208] text-black' :
                            step === i + 1 ? 'bg-black text-[#FFD208]' : 'bg-gray-100 text-gray-400'
                            }`}>
                            {step > i + 1 ? '✓' : `0${i + 1}`}
                        </div>
                        {i < 2 && (
                            <div className={`absolute left-8 top-4 w-12 h-[2px] -z-0 ${step > i + 1 ? 'bg-[#FFD208]' : 'bg-gray-100'}`} />
                        )}
                        <span className={`text-[8px] font-black uppercase tracking-widest ${step === i + 1 ? 'text-black' : 'text-gray-300'}`}>
                            {s.title}
                        </span>
                    </div>
                ))}
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="bg-white border border-gray-100 rounded-3xl p-8 space-y-6 text-center"
                >
                    <div className="flex justify-center mb-6">
                        <div className="w-16 h-16 bg-[#FFD208] rounded-3xl flex items-center justify-center text-black rotate-3 shadow-xl shadow-[#FFD208]/20">
                            <Shield size={32} strokeWidth={2.5} />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h3 className="text-xl font-black tracking-tighter uppercase">{steps[step - 1].title}</h3>
                        <p className="text-sm text-gray-500 font-medium leading-relaxed">{steps[step - 1].desc}</p>
                    </div>

                    <div className="pt-4">
                        {step === 1 ? (
                            <div className="flex justify-center">
                                <ConnectButton label="Connect to Start" />
                            </div>
                        ) : (
                            <button
                                onClick={next}
                                className="w-full py-4 bg-black text-[#FFD208] text-[10px] font-black uppercase tracking-widest rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-all shadow-xl shadow-black/10 group"
                            >
                                {step === 2 ? "Enter Terminal" : "Initialize Next Protocol"}
                                <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        )}
                    </div>
                </motion.div>
            </AnimatePresence>

            {step === 1 && isConnected && (
                <button
                    onClick={nextStep}
                    className="w-full py-4 border-2 border-dashed border-gray-200 text-gray-400 font-bold text-xs uppercase tracking-widest rounded-xl hover:border-[#FFD208] hover:text-black transition-all"
                >
                    Wallet Connected. Continue?
                </button>
            )}
        </div>
    );
};

export default Onboarding;
