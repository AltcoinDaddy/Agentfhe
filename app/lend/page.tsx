'use client';

import React from 'react';
import LendForm from '@/components/LendForm';

export default function LendPage() {
    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <LendForm />

            <div className="mt-8 p-6 bg-gray-50 border border-gray-100 rounded-2xl space-y-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">How it works</h3>
                <div className="space-y-3">
                    {[
                        { step: '01', title: 'Local Encryption', desc: 'Models are encrypted in your browser using TFHE.' },
                        { step: '02', title: 'FH-EVM Deposit', desc: 'Ciphertexts are stored on-chain. Decryption is impossible.' },
                        { step: '03', title: 'Homomorphic Yield', desc: 'Earn interest as agents compute on your encrypted data.' },
                    ].map((item) => (
                        <div key={item.step} className="flex gap-4">
                            <span className="text-[10px] font-black text-[#FFD208] bg-black w-6 h-6 rounded flex items-center justify-center shrink-0">{item.step}</span>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-tight">{item.title}</p>
                                <p className="text-[10px] text-gray-400 font-bold leading-relaxed">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
