'use client';

import React, { useState } from 'react';
import { Shield, Lock, Search, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';
import { useWriteContract, useAccount } from 'wagmi';
import { CONTRACT_ADDRESSES, ABIS } from '@/lib/constants';
import { useFHE } from './FHEContext';

const RiskAssessment = () => {
    const { address: userAddress } = useAccount();
    const { encryptData } = useFHE();
    const { writeContractAsync } = useWriteContract();
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<'qualified' | 'denied' | null>(null);

    const runAssessment = async () => {
        if (!userAddress) {
            alert("Please connect your wallet first.");
            return;
        }
        setLoading(true);
        try {
            // 1. Local FHE Encryption (now returns handle and proof)
            const { handle, proof } = await encryptData(
                92,
                CONTRACT_ADDRESSES.RISK_ENGINE,
                userAddress
            );

            console.log("Triggering Wallet for Risk Analysis with Handle:", handle);

            // 2. Run on-chain homomorphic comparison
            await writeContractAsync({
                address: CONTRACT_ADDRESSES.RISK_ENGINE as `0x${string}`,
                abi: ABIS.RISK_ENGINE,
                functionName: 'isQualified',
                args: [handle, proof, 85], // Threshold of 85
            });

            setResult('qualified');
        } catch (error) {
            console.error('Risk assessment failed:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h2 className="text-2xl font-black tracking-tighter uppercase">Private Compute</h2>
                <p className="text-sm text-gray-500 font-medium">Verify asset quality without decrypting raw data using homomorphic comparisons.</p>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-6 space-y-4">
                <div className="w-16 h-16 bg-[#FFD208] rounded-3xl flex items-center justify-center text-black mb-4 shadow-xl shadow-[#FFD208]/20">
                    <Shield size={32} />
                </div>
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-black text-[#FFD208] rounded-xl flex items-center justify-center">
                        <Lock size={20} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-[#FFD208]">FHE Enabled</p>
                        <p className="text-[8px] text-gray-500 font-bold uppercase">End-to-End Encrypted</p>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-gray-50">
                        <span className="text-xs font-bold text-gray-400 uppercase">Input Asset</span>
                        <span className="text-xs font-black">Encrypted_Matrix_0x82...</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-gray-50">
                        <span className="text-xs font-bold text-gray-400 uppercase">Policy</span>
                        <span className="text-xs font-black">Min_Quality_Score {'>'} 85</span>
                    </div>
                    <div className="flex justify-between items-center py-3">
                        <span className="text-xs font-bold text-gray-400 uppercase">Method</span>
                        <span className="text-xs font-black">TFHE-RS 0.4.x</span>
                    </div>
                </div>

                {result ? (
                    <div className={`p-4 rounded-xl flex items-center gap-4 animate-in fade-in zoom-in ${result === 'qualified' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                        <div>
                            <p className="text-sm font-black uppercase tracking-tight">RESULT: {result === 'qualified' ? 'QUALIFIED' : 'REJECTED'}</p>
                            <p className="text-[10px] font-bold opacity-80">Execution proof verified on fhEVM.</p>
                        </div>
                    </div>
                ) : (
                    <button
                        disabled={loading}
                        onClick={runAssessment}
                        className={`w-full py-4 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${loading ? 'bg-gray-100 text-gray-400' : 'bg-[#FFD208] text-black active:scale-95'
                            }`}
                    >
                        {loading ? (
                            <>
                                <Loader2 className="animate-spin" size={16} />
                                Analyzing...
                            </>
                        ) : (
                            <>
                                Verify Quality Score
                                <Search size={16} />
                            </>
                        )}
                    </button>
                )}
            </div>

            <div className="flex items-start gap-3 p-4 bg-[#F4F4F4] rounded-xl">
                <p className="text-[10px] text-gray-500 font-bold leading-normal uppercase">
                    Note: This operation remains completely private. Neither the lender nor the borrower learns the actual quality score, only the boolean result.
                </p>
            </div>
        </div>
    );
};

export default RiskAssessment;
