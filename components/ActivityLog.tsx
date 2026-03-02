'use client';

import React from 'react';
import { Activity, Shield, ArrowRight, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWatchContractEvent } from 'wagmi';
import { CONTRACT_ADDRESSES, ABIS } from '@/lib/constants';

const ActivityLog = () => {
    const [localEvents, setLocalEvents] = React.useState<any[]>([]);

    useWatchContractEvent({
        address: CONTRACT_ADDRESSES.CONFIDENTIAL_POOL as `0x${string}`,
        abi: ABIS.CONFIDENTIAL_POOL,
        eventName: 'AssetDeposited',
        onLogs(logs: any[]) {
            const newEvs = logs.map(log => ({
                id: log.transactionHash,
                type: 'Asset Deposit',
                timestamp: 'Just now'
            }));
            setLocalEvents(prev => [...newEvs, ...prev].slice(0, 10));
        }
    });

    useWatchContractEvent({
        address: CONTRACT_ADDRESSES.ACCESS_CONTROL as `0x${string}`,
        abi: ABIS.ACCESS_CONTROL,
        eventName: 'AccessGranted',
        onLogs(logs: any[]) {
            const newEvs = logs.map(log => ({
                id: log.transactionHash,
                type: 'Agent Hired',
                timestamp: 'Just now'
            }));
            setLocalEvents(prev => [...newEvs, ...prev].slice(0, 10));
        }
    });

    useWatchContractEvent({
        address: CONTRACT_ADDRESSES.CONFIDENTIAL_GOVERNANCE as `0x${string}`,
        abi: ABIS.CONFIDENTIAL_GOVERNANCE,
        eventName: 'VoteCast',
        onLogs(logs: any[]) {
            const newEvs = logs.map(log => ({
                id: log.transactionHash,
                type: 'Vote Recorded',
                timestamp: 'Just now'
            }));
            setLocalEvents(prev => [...newEvs, ...prev].slice(0, 10));
        }
    });

    useWatchContractEvent({
        address: CONTRACT_ADDRESSES.MODEL_FUSION as `0x${string}`,
        abi: ABIS.MODEL_FUSION,
        eventName: 'WeightContributed',
        onLogs(logs: any[]) {
            const newEvs = logs.map(log => ({
                id: log.transactionHash,
                type: 'Fusion Contribution',
                timestamp: 'Just now'
            }));
            setLocalEvents(prev => [...newEvs, ...prev].slice(0, 10));
        }
    });

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#FFD208] text-black rounded-xl flex items-center justify-center shadow-lg shadow-[#FFD208]/20">
                        <Activity size={18} />
                    </div>
                    <h3 className="text-sm font-black uppercase tracking-widest text-[#FFD208]">TFHE Gateway</h3>
                </div>
                <span className="bg-[#FFD208] text-black text-[8px] font-black px-2 py-0.5 rounded uppercase">Live</span>
            </div>

            <div className="space-y-2 max-h-[250px] overflow-y-auto scrollbar-hide">
                {localEvents.length === 0 ? (
                    <div className="p-8 border border-dashed border-gray-100 rounded-2xl text-center">
                        <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Scanning Blockchain...</p>
                    </div>
                ) : (
                    localEvents.map((event) => (
                        <div key={event.id} className="bg-white border border-gray-50 p-4 rounded-xl flex justify-between items-center animate-in slide-in-from-top-2 duration-300">
                            <div className="flex-1 space-y-1">
                                <div className="flex justify-between items-start">
                                    <p className="text-[10px] font-black uppercase tracking-tight">{event.type}</p>
                                    <p className="text-[8px] font-bold text-gray-500 uppercase">{event.timestamp}</p>
                                </div>
                            </div>
                            <div className="w-10 h-10 bg-black text-[#FFD208] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                <Shield size={20} />
                            </div>
                            <span className="text-[8px] font-black text-green-500 uppercase tracking-widest">Verified</span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ActivityLog;
