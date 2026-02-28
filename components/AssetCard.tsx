'use client';

import React, { useState } from 'react';
import { Shield, Lock, Search, ChevronRight, Activity, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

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
            className="bg-white border border-gray-100 rounded-3xl p-6 space-y-4 shadow-sm group hover:border-[#FFD208] hover:shadow-md transition-all cursor-pointer"
        >
            <div className="flex justify-between items-start">
                <div className="space-y-1">
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#FFD208] bg-black px-2 py-0.5 rounded italic">
                            {type}
                        </span>
                        {isEncrypted && <Lock size={12} className="text-gray-300" />}
                    </div>
                    <h3 className="font-black text-lg tracking-tighter uppercase">{name}</h3>
                </div>
                <div className="w-10 h-10 bg-[#F4F4F4] rounded-xl flex items-center justify-center text-black group-hover:bg-[#FFD208] transition-colors">
                    <Zap size={18} />
                </div>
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
                        <Shield size={10} className="text-[#FFD208]" />
                        High (TFHE)
                    </p>
                </div>
            </div>

            <div className="flex items-center justify-between pt-2">
                <p className="text-[8px] font-black uppercase tracking-widest text-gray-400 flex items-center gap-1">
                    <Activity size={10} className="text-[#FFD208]" />
                    FHE Gas: ~0.02 ETH
                </p>
            </div>

            <button
                onClick={handleRequestAccess}
                disabled={isRequesting}
                className="w-full py-3 bg-black text-[#FFD208] text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-gray-900 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-black/10"
            >
                {isRequesting ? (
                    <>
                        <Activity size={14} className="animate-spin" />
                        Granting Encrypted Access...
                    </>
                ) : (
                    <>
                        Request Access
                        <ChevronRight size={14} />
                    </>
                )}
            </button>
        </div>
    );
};

export default AssetCard;
