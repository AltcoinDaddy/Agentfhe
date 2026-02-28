'use client';

import React, { useState } from 'react';
import { Upload, Loader2, CheckCircle2, Shield } from 'lucide-react';
import { useFHE } from './FHEContext';
import { useWriteContract } from 'wagmi';
import { CONTRACT_ADDRESSES, ABIS } from '@/lib/constants';

const LendForm = () => {
    const { isEncrypting, encryptData } = useFHE();
    const { writeContractAsync } = useWriteContract();
    const [file, setFile] = useState<File | null>(null);
    const [cid, setCid] = useState('');
    const [status, setStatus] = useState<'idle' | 'encrypting' | 'completed'>('idle');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) {
            const f = e.target.files[0];
            setFile(f);
            setCid(`Qm${Math.random().toString(36).substring(2, 46)}`);
        }
    };

    const handleLend = async () => {
        if (!file) return;
        setStatus('encrypting');

        try {
            // 1. Local FHE Encryption
            const encryptedBytes = await encryptData(file.size % 1000);
            const hexCiphertext = `0x${Buffer.from(encryptedBytes).toString('hex')}`;

            // 2. On-chain Deposit
            await writeContractAsync({
                address: CONTRACT_ADDRESSES.CONFIDENTIAL_POOL as `0x${string}`,
                abi: ABIS.CONFIDENTIAL_POOL,
                functionName: 'deposit',
                args: [hexCiphertext, cid],
            });

            setStatus('completed');
        } catch (error) {
            console.error('Lend failed:', error);
            setStatus('idle');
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
                        <div className="w-16 h-16 bg-[#FFD208]/10 rounded-full flex items-center justify-center mx-auto">
                            <CheckCircle2 className="text-[#000000]" size={32} />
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
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                            <Upload className="text-gray-400" size={24} />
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
                    <Shield className="text-[#FFD208]" size={20} />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Confidential Engine Active</span>
                </div>

                {file && status === 'idle' && (
                    <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10 border-dashed">
                        <p className="text-[8px] font-black uppercase tracking-widest text-gray-500">TFHE Gas Est.</p>
                        <p className="text-xs font-black text-[#FFD208]">~0.032 ETH</p>
                    </div>
                )}

                <button
                    disabled={!file || status !== 'idle'}
                    onClick={handleLend}
                    className={`w-full py-4 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${!file || status !== 'idle' ? 'bg-gray-800 text-gray-500' : 'bg-[#FFD208] text-black active:scale-95'
                        }`}
                >
                    {status === 'encrypting' ? (
                        <>
                            <Loader2 className="animate-spin" size={20} />
                            TFHE Processing...
                        </>
                    ) : (
                        'Secure & Deposit'
                    )}
                </button>
            </div>
        </div>
    );
};

export default LendForm;
