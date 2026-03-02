'use client';

import React from 'react';
import { useFHE } from './FHEContext';
import { motion, AnimatePresence } from 'framer-motion';

const GatewayStatus = () => {
    const { isEncrypting, isDecrypting, isProcessing, isTxPending, txHash } = useFHE();
    const isActive = isEncrypting || isDecrypting || isProcessing || isTxPending;

    const getStatusText = () => {
        if (isTxPending) return "Transaction Processing...";
        if (isEncrypting) return "TFHE Encryption Active";
        if (isDecrypting) return "FHE Gateway Re-encryption";
        if (isProcessing) return "Executing Homomorphic Logic";
        return "Gateway Secure";
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                className="absolute bottom-24 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-sm z-40"
            >
                <div className={`p-3 rounded-2xl border flex items-center justify-between transition-all duration-500 shadow-2xl backdrop-blur-md ${isActive
                    ? "bg-black border-[#FFD208] text-[#FFD208]"
                    : "bg-white/80 border-gray-100 text-gray-400"
                    }`}>
                    <div className="flex items-center gap-3 overflow-hidden">
                        <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center transition-colors font-black text-[10px] ${isActive ? "bg-[#FFD208] text-black" : "bg-gray-100 text-gray-300"
                            }`}>
                            FHE
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-[10px] font-black uppercase tracking-widest leading-none mb-0.5 whitespace-nowrap">{getStatusText()}</p>
                            <p className="text-[8px] font-bold opacity-60 uppercase tracking-tighter truncate">
                                {txHash ? `TX: ${txHash.substring(0, 16)}...` : "Zama FHE Network @ 0x82...f9a"}
                            </p>
                        </div>
                    </div>
                    {isActive && (
                        <div className="flex gap-1">
                            <motion.div
                                className="w-1 h-1 bg-[#FFD208] rounded-full"
                                animate={{ opacity: [1, 0, 1] }}
                                transition={{ repeat: Infinity, duration: 1, delay: 0 }}
                            />
                            <motion.div
                                className="w-1 h-1 bg-[#FFD208] rounded-full"
                                animate={{ opacity: [1, 0, 1] }}
                                transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                            />
                            <motion.div
                                className="w-1 h-1 bg-[#FFD208] rounded-full"
                                animate={{ opacity: [1, 0, 1] }}
                                transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                            />
                        </div>
                    )}
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default GatewayStatus;
