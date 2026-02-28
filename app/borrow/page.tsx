'use client';

import React from 'react';
import Marketplace from '@/components/Marketplace';
import RegisterAgent from '@/components/RegisterAgent';
import AgentInference from '@/components/AgentInference';
import RiskAssessment from '@/components/RiskAssessment';
import CollaborativePool from '@/components/CollaborativePool';
import PoolAnalytics from '@/components/PoolAnalytics';

import { useFHE } from '@/components/FHEContext';

export default function BorrowPage() {
    const [view, setView] = React.useState<'market' | 'risk' | 'collab' | 'stats' | 'register' | 'inference'>('market');
    const { instance } = useFHE();

    if (!instance) {
        return (
            <div className="flex flex-col items-center justify-center p-24 space-y-4">
                <div className="w-12 h-12 border-4 border-[#FFD208] border-t-transparent rounded-full animate-spin" />
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-300">Loading Secure Environment...</p>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            <section className="space-y-2">
                <div className="flex flex-col gap-4">
                    <div className="space-y-1">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD208] bg-black px-2 py-1 rounded w-fit italic">Zama fhEVM v1.0</p>
                        <h2 className="text-3xl font-black tracking-tighter leading-none uppercase">
                            {view === 'register' ? 'Register Agent' :
                                view === 'inference' ? 'Confidential Inference' :
                                    view === 'market' ? 'Discover' : view === 'risk' ? 'Assessment' : view === 'collab' ? 'Collaboration' : 'Analytics'}
                        </h2>
                    </div>
                    <div className="flex gap-1 bg-[#F4F4F4] p-1 rounded-xl shadow-inner scrollbar-hide overflow-x-auto">
                        <button
                            onClick={() => setView('market')}
                            className={`text-[8px] font-bold uppercase tracking-widest px-3 py-2 rounded-lg transition-all whitespace-nowrap ${view === 'market' ? 'bg-white shadow-sm text-black' : 'text-gray-400'}`}
                        >
                            Market
                        </button>
                        <button
                            onClick={() => setView('register')}
                            className={`text-[8px] font-bold uppercase tracking-widest px-3 py-2 rounded-lg transition-all whitespace-nowrap ${view === 'register' ? 'bg-white shadow-sm text-black' : 'text-gray-400'}`}
                        >
                            Register
                        </button>
                        <button
                            onClick={() => setView('inference')}
                            className={`text-[8px] font-bold uppercase tracking-widest px-3 py-2 rounded-lg transition-all whitespace-nowrap ${view === 'inference' ? 'bg-white shadow-sm text-black' : 'text-gray-400'}`}
                        >
                            Inference
                        </button>
                        <button
                            onClick={() => setView('risk')}
                            className={`text-[8px] font-bold uppercase tracking-widest px-3 py-2 rounded-lg transition-all whitespace-nowrap ${view === 'risk' ? 'bg-white shadow-sm text-black' : 'text-gray-400'}`}
                        >
                            Risk
                        </button>
                        <button
                            onClick={() => setView('collab')}
                            className={`text-[8px] font-bold uppercase tracking-widest px-3 py-2 rounded-lg transition-all whitespace-nowrap ${view === 'collab' ? 'bg-white shadow-sm text-black' : 'text-gray-400'}`}
                        >
                            Collab
                        </button>
                        <button
                            onClick={() => setView('stats')}
                            className={`text-[8px] font-bold uppercase tracking-widest px-3 py-2 rounded-lg transition-all whitespace-nowrap ${view === 'stats' ? 'bg-white shadow-sm text-black' : 'text-gray-400'}`}
                        >
                            Stats
                        </button>
                    </div>
                </div>
            </section>

            {view === 'market' && <Marketplace />}
            {view === 'register' && <RegisterAgent />}
            {view === 'inference' && <AgentInference />}
            {view === 'risk' && <RiskAssessment />}
            {view === 'collab' && <CollaborativePool />}
            {view === 'stats' && <PoolAnalytics />}
        </div>
    );
}
