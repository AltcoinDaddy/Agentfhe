'use client';

import React, { useState } from 'react';
import { useAccount, useWriteContract, useWatchContractEvent } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { toHex } from 'viem';
import { Search, Bot, Sparkles, Zap, Lock, Shield, ArrowRight } from 'lucide-react';
import { CONTRACT_ADDRESSES, ABIS } from '@/lib/constants';
import { useFHE } from './FHEContext';

const Marketplace = () => {
    const { address: userAddress, isConnected } = useAccount();
    const { writeContractAsync } = useWriteContract();
    const { isMock, encryptData, handleTransaction, isTxPending } = useFHE();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [hiringId, setHiringId] = useState<string | null>(null);
    const [hiredIds, setHiredIds] = useState<string[]>([]);

    const categories = ['All', 'Risk', 'Yield', 'Analysis', 'Security'];

    // Real Agent Data
    const agents = [
        { id: 'ag1', numericId: 101, name: 'ALPHA-7', address: '0x1111111111111111111111111111111111111111', type: 'Risk', score: 98.4, status: 'Active', model: 'Mistral-7B', price: '0.05 ETH/hr' },
        { id: 'ag2', numericId: 102, name: 'OMEGA-3', address: '0x2222222222222222222222222222222222222222', type: 'Yield', score: 96.2, status: 'Active', model: 'Llama-3', price: '0.08 ETH/hr' },
        { id: 'ag3', numericId: 103, name: 'SIGMA-9', address: '0x3333333333333333333333333333333333333333', type: 'Analysis', score: 99.1, status: 'Busy', model: 'Mistral-Large', price: '0.12 ETH/hr' },
        { id: 'ag4', numericId: 104, name: 'GAMMA-X', address: '0x4444444444444444444444444444444444444444', type: 'Security', score: 97.5, status: 'Active', model: 'DeepSeek-67B', price: '0.15 ETH/hr' },
        { id: 'ag5', numericId: 105, name: 'BETA-1', address: '0x5555555555555555555555555555555555555555', type: 'Testing', score: 99.9, status: 'Active', model: 'Testing-Tiny', price: '0.0001 ETH/hr' },
    ];

    // Sync hired status with blockchain events
    useWatchContractEvent({
        address: CONTRACT_ADDRESSES.ACCESS_CONTROL as `0x${string}`,
        abi: ABIS.ACCESS_CONTROL,
        eventName: 'AccessGranted',
        onLogs(logs: any[]) {
            logs.forEach(log => {
                const assetId = log.args.assetId;
                const grantedUser = log.args.user;
                if (grantedUser?.toLowerCase() === userAddress?.toLowerCase()) {
                    const agent = agents.find(a => BigInt(a.numericId) === assetId);
                    if (agent && !hiredIds.includes(agent.id)) {
                        setHiredIds(prev => [...prev, agent.id]);
                        console.log("On-chain sync: Agent hired event detected", agent.name);
                    }
                }
            });
        }
    });

    const handleHire = async (agent: any) => {
        if (!isConnected || !userAddress) return;
        setHiringId(agent.id);

        try {
            // 1. Local FHE Encryption (now returns handle and proof)
            const { handle, proof } = await encryptData(1, CONTRACT_ADDRESSES.ACCESS_CONTROL, userAddress);

            console.log("Triggering Wallet for Hire with Handle:", handle);

            // 2. On-chain setAccess with tracking
            await handleTransaction(
                writeContractAsync({
                    address: CONTRACT_ADDRESSES.ACCESS_CONTROL as `0x${string}`,
                    abi: ABIS.ACCESS_CONTROL,
                    functionName: 'setAccess',
                    args: [BigInt(agent.numericId), userAddress, handle, proof],
                    gas: BigInt(5000000),
                }),
                `Hire ${agent.name}`
            );

        } catch (error) {
            console.error('Hire failed:', error);
            alert("Transaction failed or rejected. Please check your wallet.");
        } finally {
            setHiringId(null);
        }
    };

    const filteredAgents = agents.filter(agent =>
        (selectedCategory === 'All' || agent.type === selectedCategory) &&
        (agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            agent.type.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="space-y-6">
            {/* Search & Filter Header */}
            <div className="space-y-4">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search Secure Models..."
                        className="w-full bg-[#F4F4F4]/50 border border-gray-100 rounded-2xl py-4 pl-12 pr-6 outline-none focus:border-[#FFD208] focus:bg-white transition-all font-bold text-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${selectedCategory === category
                                ? 'bg-black text-[#FFD208] shadow-lg'
                                : 'bg-[#F4F4F4] text-gray-400 hover:bg-gray-200'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            {/* Privacy Status Bar */}
            <div className="flex items-center gap-3 p-4 bg-[#FFD208]/10 rounded-2xl border border-[#FFD208]/20">
                <div className="flex-1">
                    <p className="text-[10px] font-black uppercase tracking-tighter text-black">
                        Confidential Discovery Active
                    </p>
                    <p className="text-[8px] font-bold uppercase text-black/60">
                        Browsing encrypted model metadata on Zama Sepolia
                    </p>
                </div>
            </div>

            {/* Agent Grid */}
            <div className="grid gap-4">
                {filteredAgents.length > 0 ? (
                    filteredAgents.map((agent) => (
                        <div key={agent.id} className="bg-white border border-gray-100 p-5 rounded-3xl space-y-4 hover:border-[#FFD208] transition-all group shadow-sm hover:shadow-xl hover:shadow-[#FFD208]/5">
                            <div className="flex justify-between items-start">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-black text-[#FFD208] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform font-black text-xs">
                                        FHE
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-black uppercase tracking-widest">{agent.name}</h3>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase">{agent.model} • {agent.type}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-[10px] font-black text-[#FFD208] bg-black px-2 py-0.5 rounded italic">FHE Tier</div>
                                    <p className="text-xs font-black mt-1">{agent.price}</p>
                                </div>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-black rounded-2xl text-white">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-[#FFD208] flex items-center justify-center text-black">
                                        <Lock size={14} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest">End-to-End Encryption</p>
                                        <p className="text-[8px] text-[#FFD208] font-bold uppercase">TFHE Gateways Protected</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <Shield size={16} className="text-[#FFD208]" />
                                </div>
                            </div>

                            <div className="flex items-center justify-between py-2 border-t border-gray-50">
                                <div className="flex gap-4">
                                    <div>
                                        <p className="text-[8px] font-black uppercase tracking-widest text-gray-300 ml-1">Quality</p>
                                        <div className="flex items-center gap-1.5">
                                            <p className="text-[10px] font-black">{agent.score}%</p>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-[8px] font-black uppercase tracking-widest text-gray-300 ml-1">Status</p>
                                        <p className={`text-[10px] font-black ${agent.status === 'Active' ? 'text-green-500' : 'text-amber-500'}`}>{agent.status}</p>
                                    </div>
                                </div>
                                {!isConnected ? (
                                    <ConnectButton.Custom>
                                        {({ openConnectModal }: { openConnectModal: () => void }) => (
                                            <button
                                                onClick={openConnectModal}
                                                className="text-[8px] font-black uppercase tracking-widest px-6 py-2.5 rounded-xl bg-black text-[#FFD208] hover:bg-[#FFD208] hover:text-black transition-all shadow-lg active:scale-95"
                                            >
                                                Connect to Hire
                                            </button>
                                        )}
                                    </ConnectButton.Custom>
                                ) : (
                                    <button
                                        onClick={() => handleHire(agent)}
                                        disabled={hiringId !== null || hiredIds.includes(agent.id) || !isConnected}
                                        className={`text-[8px] font-black uppercase tracking-widest px-6 py-2.5 rounded-xl active:scale-95 transition-all flex items-center gap-2 shadow-lg ${hiredIds.includes(agent.id)
                                            ? 'bg-green-500 text-white'
                                            : 'bg-black text-[#FFD208] group-hover:bg-[#FFD208] group-hover:text-black'
                                            } disabled:opacity-50 disabled:grayscale`}
                                    >
                                        {hiringId === agent.id ? 'Loading...' : hiredIds.includes(agent.id) ? 'Hired' : 'Hire Agent'}
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="py-20 text-center space-y-4 opacity-50 gray-scale">
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">No agents found for this category</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Marketplace;
