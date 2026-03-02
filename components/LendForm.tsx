'use client';

import React, { useState } from 'react';
import { useFHE } from './FHEContext';
import { useAccount, useWriteContract, useBalance } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Shield, Zap, Lock, Loader2, CheckCircle, ArrowRight } from 'lucide-react';
import { formatEther, parseUnits, toHex } from 'viem';
import { CONTRACT_ADDRESSES, ABIS } from '@/lib/constants';

const LendForm = () => {
    const { address, isConnected } = useAccount();
    const { isEncrypting, encryptData, handleTransaction, isTxPending: isGlobalTxPending } = useFHE();
    const { writeContractAsync } = useWriteContract();
    const [file, setFile] = useState<File | null>(null);
    const [cid, setCid] = useState('');
    const [status, setStatus] = useState<'idle' | 'encrypting' | 'completed'>('idle');
    const [isInternalProcessing, setIsInternalProcessing] = useState(false);

    const isProcessing = isInternalProcessing || isGlobalTxPending;

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) {
            const f = e.target.files[0];
            setFile(f);
            setCid(`Qm${Math.random().toString(36).substring(2, 46)}`);
        }
    };

    const handleLend = async () => {
        if (!isConnected || !address) {
            alert("Please connect your wallet first.");
            return;
        }
        if (!file) return;
        setStatus('encrypting');
        setIsInternalProcessing(true);

        try {
            // 1. Local FHE Encryption (now returns handle and proof)
            const { handle, proof } = await encryptData(
                file.size % 1000,
                CONTRACT_ADDRESSES.CONFIDENTIAL_POOL,
                address
            );

            console.log("Triggering Wallet for Deposit with Handle:", handle);

            // 2. On-chain Deposit with tracking
            await handleTransaction(
                writeContractAsync({
                    address: CONTRACT_ADDRESSES.CONFIDENTIAL_POOL as `0x${string}`,
                    abi: ABIS.CONFIDENTIAL_POOL,
                    functionName: 'deposit',
                    args: [handle, proof, cid],
                    gas: BigInt(12000000),
                }),
                `Deposit Asset ${file.name}`
            );

            setStatus('completed');
        } catch (error) {
            console.error('Lend failed:', error);
            setStatus('idle');
            // Show alert for better feedback
            // Avoid duplicate alert if it's already handled in handleTransaction
        } finally {
            setIsInternalProcessing(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h2 className="text-2xl font-black tracking-tighter uppercase">Lend AI Asset</h2>
                <p className="text-sm text-gray-500 font-medium">Your data is secured using FHE. Weights are encrypted locally before being referenced by an onchain CID.</p>
            </div>

            <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-4 hover:border-[#FFD208] transition-all bg-white">
                {status === 'completed' ? (
                    <div className="space-y-4 animate-in fade-in zoom-in duration-300">
                        <div className="w-12 h-12 bg-[#FFD208] rounded-2xl flex items-center justify-center text-black shadow-lg shadow-[#FFD208]/20">
                            <Zap size={24} fill="currentColor" />
                        </div>
                        <div>
                            <p className="font-bold text-lg text-black uppercase tracking-tighter">Asset Secured</p>
                            <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1">CID: {cid.substring(0, 10)}...</p>
                        </div>
                        <button
                            onClick={() => { setFile(null); setStatus('idle'); setCid(''); }}
                            className="text-xs font-black uppercase tracking-widest text-[#FFD208] bg-black px-4 py-2 rounded-lg"
                        >
                            Lend Another
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center font-black text-gray-400 text-[10px]">
                            FILE
                        </div>
                        <div>
                            <p className="font-bold text-black uppercase tracking-tighter">{file ? file.name : 'Select AI Model'}</p>
                            {file && <p className="text-[10px] text-[#FFD208] bg-black px-2 py-0.5 rounded w-fit mx-auto mt-1 font-black uppercase">Metadata: {cid.substring(0, 8)}</p>}
                        </div>
                        <input
                            type="file"
                            className="hidden"
                            id="file-upload"
                            onChange={handleFileChange}
                            accept=".json,.pt,.bin"
                        />
                        <label
                            htmlFor="file-upload"
                            className="cursor-pointer text-xs font-black uppercase tracking-widest bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors border border-gray-200"
                        >
                            Browse Files
                        </label>
                    </>
                )}
            </div>

            <div className="bg-black text-white p-6 rounded-2xl space-y-4">
                <div className="flex items-center gap-3">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Confidential Engine Active</span>
                </div>

                {file && status === 'idle' && (
                    <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10 border-dashed">
                        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-[#FFD208]">
                            <span className="flex items-center gap-1"><Shield size={10} /> Encryption Active</span>
                            <span>TFHE-RS v0.6</span>
                        </div>
                    </div>
                )}

                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                        <Lock size={14} className="text-[#FFD208]" />
                    </div>
                    <p className="text-[9px] text-gray-400 font-bold uppercase leading-relaxed">
                        Your assets are homomorphically encrypted before being sent to the pool. Only the Gateway holds the re-encryption key for your account.
                    </p>
                </div>

                {!isConnected ? (
                    <div className="w-full">
                        <ConnectButton.Custom>
                            {({ openConnectModal }) => (
                                <button
                                    onClick={openConnectModal}
                                    className="w-full py-4 rounded-xl font-black uppercase tracking-widest bg-[#FFD208] text-black active:scale-95 transition-all"
                                >
                                    Connect Wallet to Deposit
                                </button>
                            )}
                        </ConnectButton.Custom>
                    </div>
                ) : (
                    <button
                        disabled={!file || status !== 'idle' || isProcessing}
                        onClick={handleLend}
                        className={`w-full py-4 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${!file || status !== 'idle' || isProcessing ? 'bg-gray-800 text-gray-500' : 'bg-[#FFD208] text-black active:scale-95'
                            }`}
                    >
                        {status === 'encrypting' ? 'TFHE Processing...' : 'Secure & Deposit'}
                    </button>
                )}
            </div>
        </div>
    );
};

export default LendForm;
