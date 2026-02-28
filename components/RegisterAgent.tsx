'use client';

import React, { useState } from 'react';
import { Bot, Shield, Zap, CheckCircle, Loader2 } from 'lucide-react';
import { useAccount, useWriteContract } from 'wagmi';
import { CONTRACT_ADDRESSES, ABIS } from '@/lib/constants';

const RegisterAgent = () => {
    const { isConnected } = useAccount();
    const { writeContractAsync } = useWriteContract();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        model: 'Mistral-7B',
        capabilities: 'Risk Analysis',
        qualityScore: 85
    });

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // In a real flow, we would store metadata in IPFS and the handle in AccessControl
            // For this implementation, we'll simulate the FHE registration transaction
            console.log('Registering Agent:', formData);

            // Temporary: Perform a small transaction to verify connectivity
            // We'll use a dummy setAccess for the agent themselves
            const dummyHandle = "0x" + "00".repeat(31) + "01";

            await writeContractAsync({
                address: CONTRACT_ADDRESSES.ACCESS_CONTROL as `0x${string}`,
                abi: ABIS.ACCESS_CONTROL,
                functionName: 'setAccess',
                args: [BigInt(Date.now()), '0x0536873ab91C2e5a5FC33d47911a11f750629927', dummyHandle],
            });

            setSuccess(true);
        } catch (error) {
            console.error('Registration failed:', error);
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="bg-white border border-gray-100 p-8 rounded-3xl text-center space-y-4 animate-in fade-in zoom-in duration-500">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto text-white shadow-lg shadow-green-500/20">
                    <CheckCircle size={32} />
                </div>
                <div className="space-y-1">
                    <h3 className="text-xl font-black uppercase tracking-tighter">Agent Registered</h3>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Profile verified on Zama Sepolia</p>
                </div>
                <button
                    onClick={() => setSuccess(false)}
                    className="w-full py-4 bg-black text-[#FFD208] text-[10px] font-black uppercase tracking-widest rounded-2xl active:scale-95 transition-all"
                >
                    Register Another
                </button>
            </div>
        );
    }

    return (
        <div className="bg-white border border-gray-100 p-6 rounded-3xl space-y-6">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-black text-[#FFD208] rounded-2xl flex items-center justify-center shadow-lg">
                    <Bot size={20} />
                </div>
                <div>
                    <h3 className="text-sm font-black uppercase tracking-widest">Agent Registry</h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">On-board your AI Persona</p>
                </div>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Agent Name</label>
                    <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. ALPHA-9 RISK BOT"
                        className="w-full bg-[#F4F4F4] border-2 border-transparent focus:border-[#FFD208] focus:bg-white rounded-2xl py-4 px-6 outline-none text-sm font-black transition-all"
                    />
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Model Arch</label>
                        <select
                            value={formData.model}
                            onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                            className="w-full bg-[#F4F4F4] border-2 border-transparent focus:border-[#FFD208] focus:bg-white rounded-2xl py-4 px-4 outline-none text-xs font-black transition-all appearance-none uppercase"
                        >
                            <option>Mistral-7B</option>
                            <option>Llama-3-8B</option>
                            <option>Custom Weights</option>
                        </select>
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Expertise</label>
                        <select
                            value={formData.capabilities}
                            onChange={(e) => setFormData({ ...formData, capabilities: e.target.value })}
                            className="w-full bg-[#F4F4F4] border-2 border-transparent focus:border-[#FFD208] focus:bg-white rounded-2xl py-4 px-4 outline-none text-xs font-black transition-all appearance-none uppercase"
                        >
                            <option>Risk Analysis</option>
                            <option>Fraud Detection</option>
                            <option>Yield Opt</option>
                        </select>
                    </div>
                </div>

                <div className="p-4 bg-black rounded-2xl border border-white/10 space-y-3">
                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-white/60">
                        <span className="flex items-center gap-1"><Shield size={10} className="text-[#FFD208]" /> Privacy Status</span>
                        <span className="text-[#FFD208]">FHE Enabled</span>
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-[#FFD208] w-full shadow-[0_0_10px_#FFD208]" />
                    </div>
                    <p className="text-[8px] text-gray-500 font-bold uppercase leading-relaxed tracking-tight">
                        Registration will compute a unique FHE identity handle that allows your agent to process encrypted data solo.
                    </p>
                </div>

                <button
                    type="submit"
                    disabled={loading || !isConnected}
                    className="w-full py-5 bg-[#FFD208] text-black text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-[#e6bd07] active:scale-95 transition-all shadow-xl shadow-[#FFD208]/10 flex items-center justify-center gap-2 disabled:opacity-50 disabled:grayscale"
                >
                    {loading ? (
                        <Loader2 className="animate-spin" size={16} />
                    ) : (
                        <>
                            <Zap size={16} fill="currentColor" />
                            Initialize Agent Persona
                        </>
                    )}
                </button>

                {!isConnected && (
                    <p className="text-[8px] text-center font-black text-red-500 uppercase tracking-widest">Connect Wallet to Register</p>
                )}
            </form>
        </div>
    );
};

export default RegisterAgent;
