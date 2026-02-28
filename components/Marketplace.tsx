'use client';

import React, { useState } from 'react';
import { Search, Filter, Sparkles } from 'lucide-react';
import AssetCard from './AssetCard';
import AssetDetail from './AssetDetail';
import { AnimatePresence } from 'framer-motion';

const Marketplace = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedAsset, setSelectedAsset] = useState<any | null>(null);

    const assets = [
        { id: '1', name: 'LLM Weights v4', type: 'Weights', quality: 94, isEncrypted: true },
        { id: '2', name: 'Privacy Dataset (Global)', type: 'Dataset', quality: 88, isEncrypted: true },
        { id: '3', name: 'Risk Scoring Sub-model', type: 'Model', quality: 92, isEncrypted: true },
        { id: '4', name: 'Encrypted Training Set', type: 'Dataset', quality: 75, isEncrypted: true },
    ];

    const filteredAssets = assets.filter(a =>
        a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.type.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <AnimatePresence mode="wait">
                {selectedAsset ? (
                    <AssetDetail
                        key="detail"
                        asset={selectedAsset}
                        onBack={() => setSelectedAsset(null)}
                    />
                ) : (
                    <div key="grid" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                        <div className="flex gap-2">
                            <div className="flex-1 relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="text"
                                    placeholder="Search AI Assets..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-[#F4F4F4] border border-transparent focus:border-[#FFD208] focus:bg-white rounded-2xl py-4 pl-12 pr-4 outline-none text-sm font-medium transition-all"
                                />
                            </div>
                            <button className="w-12 h-12 bg-black text-[#FFD208] rounded-2xl flex items-center justify-center active:scale-95 transition-all shadow-sm">
                                <Filter size={18} />
                            </button>
                        </div>

                        <div className="flex items-center gap-2 p-4 bg-[#FFD208]/10 rounded-2xl border border-[#FFD208]/20">
                            <Sparkles size={16} className="text-black" />
                            <p className="text-[10px] font-black uppercase tracking-tight text-black">
                                Confidential Discovery Active: Browsing encrypted model metadata.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                            {filteredAssets.length > 0 ? (
                                filteredAssets.map(asset => (
                                    <AssetCard
                                        key={asset.id}
                                        {...asset}
                                        onInspect={() => setSelectedAsset(asset)}
                                    />
                                ))
                            ) : (
                                <div className="py-20 text-center space-y-2">
                                    <Search size={48} className="mx-auto text-gray-200" />
                                    <p className="text-sm font-black text-gray-400 uppercase tracking-widest">No assets found</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Marketplace;
