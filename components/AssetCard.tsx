'use client';

import React, { useState } from 'react';
import { Shield, Zap, TrendingUp, Info, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWriteContract } from 'wagmi';

interface AssetProps {
    id: string;
    name: string;
    type: string;
    quality: number;
    isEncrypted?: boolean;
    onInspect?: () => void;
}

const AssetCard = ({ id, name, type, quality, isEncrypted, onInspect }: AssetProps) => {
    const [isRequesting, setIsRequesting] = useState(false);

    const handleRequestAccess = async (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsRequesting(true);
        // Simulate FHE Access Grant
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsRequesting(false);
    };

    return (
        <div
            onClick={onInspect}
            className="bg-white border border-gray-100 rounded-3xl p-6 space-y-4 shadow-sm group hover:border-[#FFD208] hover:shadow-md transition-all cursor-pointer relative"
        >
            <div className="flex justify-between items-start mb-4">
                <div className="bg-black text-[10px] text-[#FFD208] px-2 py-0.5 rounded font-black uppercase italic">FHE Secured</div>
            </div>

            <div className="absolute top-4 right-4 flex gap-2">
                {isEncrypted && (
                    <div className="p-1.5 bg-black text-[#FFD208] rounded-lg">
                        <Lock size={14} />
                    </div>
                )}
            </div>

            <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#FFD208] bg-black px-2 py-0.5 rounded italic">
                    {type}
                </span>
                <h3 className="font-black text-lg tracking-tighter uppercase">{name}</h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#F4F4F4] p-3 rounded-xl space-y-0.5">
                    <p className="text-[8px] font-black uppercase tracking-widest text-gray-400">Quality Score</p>
                    <div className="flex items-center gap-1">
                        <p className="text-xs font-black">{quality}%</p>
                        <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-black transition-all" style={{ width: `${quality}%` }} />
                        </div>
                    </div>
                </div>
                <div className="bg-[#F4F4F4] p-3 rounded-xl space-y-0.5">
                    <p className="text-[8px] font-black uppercase tracking-widest text-gray-400">Confidentiality</p>
                    <p className="text-xs font-black uppercase flex items-center gap-1">
                        High (TFHE)
                    </p>
                </div>
            </div>

            <div className="pt-4 border-t border-gray-50 flex justify-between items-center group-hover:border-black/10 transition-colors">
                <div className="flex items-center gap-1.5">
                    <TrendingUp size={12} className="text-green-500" />
                    <span className="text-[10px] font-black text-green-500 uppercase">Top Performer</span>
                </div>
                <Zap size={14} className="text-gray-300 group-hover:text-[#FFD208] transition-all group-hover:scale-110" />
            </div>

            <button
                onClick={handleRequestAccess}
                disabled={isRequesting}
                className="w-full py-3 bg-black text-[#FFD208] text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-gray-900 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-black/10"
            >
                {isRequesting ? (
                    <>
                        <svg className="animate-spin h-4 w-4 text-[#FFD208]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Granting Encrypted Access...
                    </>
                ) : (
                    <>
                        Request Access
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right"><path d="m9 18 6-6-6-6" /></svg>
                    </>
                )}
            </button>
        </div>
    );
};

export default AssetCard;
