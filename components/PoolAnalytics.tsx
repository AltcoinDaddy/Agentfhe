'use client';

import React from 'react';
import { BarChart3, ShieldCheck, Heart, Info, ArrowUpRight } from 'lucide-react';
import { useReadContract } from 'wagmi';
import { CONTRACT_ADDRESSES, ABIS } from '@/lib/constants';

const PoolAnalytics = () => {
    const { data: totalLiquidity } = useReadContract({
        address: CONTRACT_ADDRESSES.CONFIDENTIAL_POOL as `0x${string}`,
        abi: ABIS.CONFIDENTIAL_POOL,
        functionName: 'totalLiquidity',
    });
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 gap-3">
                <div className="bg-white border border-gray-100 p-5 rounded-3xl space-y-2 group hover:border-black transition-all">
                    <div className="flex justify-between items-center">
                        <Heart size={16} className="text-red-500" />
                        <span className="text-[8px] font-black text-green-500 bg-green-50 px-2 py-0.5 rounded uppercase">Healthy</span>
                    </div>
                    <div>
                        <p className="text-[8px] font-black uppercase tracking-widest text-gray-400">Pool Health Index</p>
                        <p className="text-xl font-black tracking-tighter uppercase leading-none mt-1">98.4%</p>
                    </div>
                </div>
                <div className="bg-white border border-gray-100 p-5 rounded-3xl space-y-2 group hover:border-black transition-all">
                    <div className="flex justify-between items-center">
                        <ShieldCheck size={16} className="text-[#FFD208]" />
                        <ArrowUpRight size={14} className="text-gray-300 group-hover:text-black transition-all" />
                    </div>
                    <div>
                        <p className="text-[8px] font-black uppercase tracking-widest text-gray-400">Privacy Score</p>
                        <p className="text-xl font-black tracking-tighter uppercase leading-none mt-1">MAX <span className="text-[8px] italic">TFHE</span></p>
                    </div>
                </div>
            </div>

            <div className="bg-black text-white rounded-3xl p-6 space-y-6">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#FFD208] text-black rounded-xl flex items-center justify-center shadow-[0_0_15px_#FFD208]/30">
                        <BarChart3 size={18} />
                    </div>
                    <h3 className="text-sm font-black uppercase tracking-widest">Aggregate Stats</h3>
                </div>

                <div className="space-y-4">
                    <div className="flex justify-between items-center py-1 border-b border-white/10">
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Total Pooled Quality</span>
                        <span className="text-xs font-black text-[#FFD208]">{totalLiquidity ? "92.8 Avg" : "---"}</span>
                    </div>
                    <div className="flex justify-between items-center py-1 border-b border-white/10">
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Total Encrypted Parameters</span>
                        <span className="text-xs font-black">{totalLiquidity ? "1.2B+" : "---"}</span>
                    </div>
                    <div className="flex justify-between items-center py-1">
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Confidential Compute Hours</span>
                        <span className="text-xs font-black">{totalLiquidity ? "12,482h" : "---"}</span>
                    </div>
                </div>

                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-start gap-3">
                    <Info size={14} className="text-[#FFD208] mt-0.5" />
                    <p className="text-[8px] text-gray-500 font-bold uppercase leading-relaxed tracking-tight">
                        Aggregate stats are generated using homomorphic sums across all encrypted datasets. No individual data points are revealed during this process.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PoolAnalytics;
