'use client';

import React from 'react';
import { User, Bell, Shield, Smartphone, ArrowRight, Gavel, History } from 'lucide-react';
import Governance from '@/components/Governance';
import ActivityLog from '@/components/ActivityLog';

export default function SettingsPage() {
    const [view, setView] = React.useState<'menu' | 'gov' | 'log'>('menu');

    if (view === 'gov') {
        return (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <button onClick={() => setView('menu')} className="text-[10px] font-black uppercase tracking-widest text-[#FFD208] bg-black px-4 py-2 rounded-lg flex items-center gap-2">
                    <ArrowRight className="rotate-180" size={14} />
                    Back to Menu
                </button>
                <Governance />
            </div>
        );
    }

    if (view === 'log') {
        return (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <button onClick={() => setView('menu')} className="text-[10px] font-black uppercase tracking-widest text-[#FFD208] bg-black px-4 py-2 rounded-lg flex items-center gap-2">
                    <ArrowRight className="rotate-180" size={14} />
                    Back to Menu
                </button>
                <div className="space-y-2">
                    <h2 className="text-2xl font-black tracking-tighter uppercase">Activity Log</h2>
                    <p className="text-sm text-gray-500 font-medium tracking-tight">Historical record of all homomorphic operations performed.</p>
                </div>
                <ActivityLog />
            </div>
        );
    }

    const menuItems = [
        { label: 'Confidential Governance', icon: Gavel, desc: 'Vote on pool parameters', action: () => setView('gov') },
        { label: 'Agent Profile', icon: User, desc: 'Manage your confidential identity', action: () => { } },
        { label: 'Security Log', icon: History, desc: 'View FHE operation history', action: () => setView('log') },
        { label: 'Security Settings', icon: Shield, desc: 'FHE Keys and Wallet connections', action: () => { } },
        { label: 'PWA Settings', icon: Smartphone, desc: 'Offline mode and installation', action: () => { } },
    ];

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-8">
            <div className="space-y-2">
                <h2 className="text-2xl font-black tracking-tighter uppercase">Settings</h2>
                <p className="text-sm text-gray-500 font-medium">Configure your AgentFHE experience and security preferences.</p>
            </div>

            <div className="space-y-3">
                {menuItems.map((item, i) => (
                    <div
                        key={i}
                        onClick={item.action}
                        className="flex items-center justify-between p-5 bg-[#F4F4F4]/50 border border-gray-100 rounded-2xl group cursor-pointer hover:bg-white hover:border-gray-200 transition-all active:scale-[0.98]"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-black group-hover:bg-[#FFD208] transition-colors">
                                <item.icon size={20} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-tight">{item.label}</p>
                                <p className="text-[8px] text-gray-400 font-bold uppercase tracking-wider">{item.desc}</p>
                            </div>
                        </div>
                        <ArrowRight size={14} className="text-gray-300 group-hover:text-black transition-colors" />
                    </div>
                ))}
            </div>

            <div className="p-6 border-2 border-dashed border-gray-100 rounded-3xl text-center space-y-2">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-300 italic">AgentFHE MVP v0.1.0-alpha</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Built with Zama TFHE-RS & fhEVM</p>
            </div>

            <button className="w-full py-4 text-[10px] font-black uppercase tracking-widest text-red-500 bg-red-50 rounded-xl active:scale-95 transition-all">
                Disconnect Wallet
            </button>
        </div>
    );
}
