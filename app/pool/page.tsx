'use client';

import React, { useState } from 'react';
import StatCard from '@/components/StatCard';
import { useFHE } from '@/components/FHEContext';
import { Loader2, Unlock } from 'lucide-react';
import { useAccount, useReadContract } from 'wagmi';
import { CONTRACT_ADDRESSES, ABIS } from '@/lib/constants';

export default function PoolPage() {
    const { address } = useAccount();
    const { isDecrypting, decryptData } = useFHE();
    const [decryptedYield, setDecryptedYield] = useState<string | null>(null);

    // Real data hooks
    const { data: totalLiquidity } = useReadContract({
        address: CONTRACT_ADDRESSES.CONFIDENTIAL_POOL as `0x${string}`,
        abi: ABIS.CONFIDENTIAL_POOL,
        functionName: 'totalLiquidity',
    });

    const handleDecrypt = async () => {
        // In a real FHE app, we would pass the handle/ciphertext from the contract
        const data = await decryptData(CONTRACT_ADDRESSES.CONFIDENTIAL_POOL, "0xencrypted_yield");
        setDecryptedYield(data);
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-8">
            <div className="space-y-2">
                <h2 className="text-2xl font-black tracking-tighter uppercase">Yield & Stats</h2>
                <p className="text-sm text-gray-500 font-medium">Your earnings are calculated homomorphically and remain encrypted until you decide to decrypt them.</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
                <div className="bg-black text-white p-8 rounded-3xl space-y-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFD208] opacity-10 rounded-full blur-3xl -mr-16 -mt-16" />

                    <div>
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Total Confidential Yield</span>
                        <div className="text-4xl font-black tracking-tighter mt-1 flex items-baseline gap-2">
                            {decryptedYield ? decryptedYield : '••••••••'}
                            {!decryptedYield && <span className="text-sm text-[#FFD208] animate-pulse">Encrypted</span>}
                        </div>
                    </div>

                    <button
                        onClick={handleDecrypt}
                        disabled={isDecrypting || !!decryptedYield}
                        className={`flex items-center gap-2 text-xs font-black uppercase tracking-widest px-6 py-3 rounded-xl transition-all ${decryptedYield
                            ? 'bg-gray-800 text-gray-500 cursor-default'
                            : 'bg-[#FFD208] text-black active:scale-95'
                            }`}
                    >
                        {isDecrypting ? (
                            <>
                                <Loader2 className="animate-spin" size={16} />
                                Re-encrypting for view...
                            </>
                        ) : decryptedYield ? (
                            <>
                                <Unlock size={16} />
                                Decrypted
                            </>
                        ) : (
                            'Decrypt for View'
                        )}
                    </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <StatCard label="Utilization" value="84%" subValue="High Demand" />
                    <StatCard label="Pool TVL" value="$4.2M" subValue="AI Assets" />
                </div>
            </div>

            <section className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">Yield Breakdown</h3>
                <div className="card space-y-4">
                    {[
                        { name: 'Model Inference', share: '65%', amount: '0.278 ETH' },
                        { name: 'Dataset Training', share: '25%', amount: '0.107 ETH' },
                        { name: 'Validation Fees', share: '10%', amount: '0.043 ETH' },
                    ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center">
                            <div>
                                <p className="text-xs font-black uppercase tracking-tight">{item.name}</p>
                                <div className="w-32 h-1 bg-gray-100 rounded-full mt-1.5 overflow-hidden">
                                    <div className="h-full bg-[#FFD208]" style={{ width: item.share }} />
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-black">{item.amount}</p>
                                <p className="text-[10px] text-gray-400 font-bold uppercase">{item.share}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
