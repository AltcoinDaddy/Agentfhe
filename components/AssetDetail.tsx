'use client';

import React from 'react';
import { Shield, Lock, Activity, Users, Zap, Clock, ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';

interface AssetDetailProps {
    asset: {
        id: string;
        name: string;
        type: string;
        quality: number;
        isEncrypted: boolean;
    };
    onBack: () => void;
}

const AssetDetail = ({ asset, onBack }: AssetDetailProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6 pb-20"
        >
            <button
                onClick={onBack}
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
            >
                <ChevronLeft size={14} />
                Back to Market
            </button>

            <header className="space-y-2">
                <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD208] bg-black px-2 py-1 rounded w-fit italic">
                        {asset.type}
                    </span>
                    <Lock size={14} className="text-gray-300" />
                </div>
                <h2 className="text-4xl font-black tracking-tighter uppercase leading-none">{asset.name}</h2>
            </header>

            <div className="grid grid-cols-2 gap-4">
                <div className="bg-white border border-gray-100 p-5 rounded-3xl space-y-1">
                    <p className="text-[8px] font-black uppercase tracking-widest text-gray-400">Quality Score</p>
                    <p className="text-2xl font-black">{asset.quality}%</p>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mt-2">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${asset.quality}%` }}
                            className="h-full bg-[#FFD208]"
                        />
                    </div>
                </div>
                <div className="bg-white border border-gray-100 p-5 rounded-3xl space-y-1">
                    <p className="text-[8px] font-black uppercase tracking-widest text-gray-400">Encryption</p>
                    <p className="text-2xl font-black uppercase tracking-tighter">TFHE</p>
                    <div className="flex items-center gap-1 mt-2">
                        <Shield size={12} className="text-green-500" />
                        <span className="text-[8px] font-black text-green-500 uppercase">Verified</span>
                    </div>
                </div>
            </div>

            <section className="space-y-4">
                <h3 className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 border-b border-gray-100 pb-2">
                    <Activity size={14} />
                    Confidential History
                </h3>
                <div className="space-y-3">
                    {[
                        { op: 'Homomorphic Fusion', agent: 'Agent_482', time: '2h ago', status: 'TFHE.add' },
                        { op: 'Quality Validation', agent: 'RiskEngine', time: '5h ago', status: 'TFHE.gt' },
                        { op: 'Initial Encryption', agent: 'Owner_1a2', time: '1d ago', status: 'TFHE.encrypt' },
                    ].map((step, i) => (
                        <div key={i} className="flex justify-between items-center p-4 bg-[#F4F4F4] rounded-2xl group hover:bg-black hover:text-white transition-all">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-white text-black rounded-lg flex items-center justify-center">
                                    <Clock size={14} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-tight">{step.op}</p>
                                    <p className="text-[8px] text-gray-400 font-bold">{step.agent}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-[8px] font-black text-[#FFD208] italic">{step.status}</p>
                                <p className="text-[8px] text-gray-400 font-bold uppercase mt-1">{step.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <div className="p-6 bg-black text-white rounded-3xl space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Zap size={80} className="text-[#FFD208]" />
                </div>
                <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD208] mb-1 italic">Resource Allocation</p>
                    <h4 className="text-lg font-black uppercase tracking-tight">Access Token #FHE-821</h4>
                    <p className="text-[9px] text-gray-400 font-bold uppercase mt-2 leading-relaxed">
                        This token grants 12 hours of homomorphic inference usage. All outputs remain encrypted and are accessible only to authorized agents.
                    </p>
                </div>
                <div className="flex justify-between items-center pt-2">
                    <div>
                        <p className="text-[8px] font-black uppercase tracking-widest text-gray-400">Estimated Gas</p>
                        <p className="text-xs font-black text-[#FFD208]">~0.042 ETH (TFHE)</p>
                    </div>
                    <button className="px-6 py-3 bg-[#FFD208] text-black text-[10px] font-black uppercase tracking-widest rounded-xl active:scale-95 transition-all">
                        Mint Access
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default AssetDetail;
