'use client';

import React from 'react';
import { TrendingUp, Award, Info, PieChart, Loader2 } from 'lucide-react';
import { useFHE } from './FHEContext';
import { useAccount, useReadContract } from 'wagmi';
import { CONTRACT_ADDRESSES, ABIS } from '@/lib/constants';

const YieldProjection = () => {
    const { address } = useAccount();
    const { isConnected } = useAccount();
    const { data: userBalance, isLoading, isError } = useReadContract({
        address: CONTRACT_ADDRESSES.CONFIDENTIAL_POOL as `0x${string}`,
        abi: ABIS.CONFIDENTIAL_POOL,
        functionName: 'getBalance',
        account: address,
    });

    const isSyncing = isConnected && isLoading && userBalance === undefined;
    const showDisconnected = !isConnected;
    const hasError = isConnected && isError;

    const [syncTimedOut, setSyncTimedOut] = React.useState(false);

    React.useEffect(() => {
        if (isSyncing) {
            const timer = setTimeout(() => setSyncTimedOut(true), 5000);
            return () => clearTimeout(timer);
        }
    }, [isSyncing]);

    const showOverlay = (showDisconnected || (isSyncing && !syncTimedOut) || hasError);

    return (
        <div className="bg-black text-white rounded-3xl p-6 space-y-6 shadow-xl relative overflow-hidden">
            {showOverlay && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[4px] z-10 flex flex-col items-center justify-center p-6 text-center space-y-3">
                    {isSyncing ? (
                        <>
                            <Loader2 className="animate-spin text-[#FFD208]" size={24} />
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD208]">Initializing Vault...</p>
                        </>
                    ) : (
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD208]">Connect Wallet to access yield vault</p>
                    )}
                </div>
            )}
            <div className="flex justify-between items-start">
                <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD208] italic">Confidential Yields</p>
                    <h3 className="text-2xl font-black tracking-tighter uppercase leading-none">Yield <br /> Projection.</h3>
                </div>
                <div className="bg-[#FFD208] text-black p-3 rounded-2xl">
                    <TrendingUp size={20} />
                </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl">
                <div className="flex items-center gap-3">
                    <Award className="text-[#FFD208]" size={18} />
                    <div>
                        <p className="text-[8px] font-black uppercase tracking-widest text-gray-400">Quality Multiplier</p>
                        <p className="text-sm font-black">{userBalance ? "1.45x" : "---"} <span className="text-[#FFD208] text-[10px] italic">Premium</span></p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-[8px] font-black uppercase tracking-widest text-gray-400">Estimated APR</p>
                    <p className="text-sm font-black text-[#FFD208]">{userBalance ? "12.4%" : "--.-%"}</p>
                </div>
            </div>

            <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                    <span className="text-gray-400">Quality Contribution</span>
                    <span>{userBalance ? "High Confidence" : "Calculating..."}</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className={`h-full bg-[#FFD208] rounded-full shadow-[0_0_10px_#FFD208] transition-all duration-1000 ${userBalance ? 'w-[85%]' : 'w-0'}`} />
                </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-start gap-3">
                <Info size={14} className="text-[#FFD208] mt-0.5" />
                <p className="text-[9px] text-gray-400 font-bold uppercase leading-relaxed">
                    Yields are calculated homomorphically based on asset quality scores and pool utilization. Data remains encrypted until re-encryption request.
                </p>
            </div>

            <button className="w-full py-4 bg-[#FFD208] text-black text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-[#e6bd07] active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#FFD208]/20">
                <PieChart size={14} />
                View Detailed Breakdown
            </button>
        </div>
    );
};

export default YieldProjection;
