'use client';

import React from 'react';
import { Activity, Clock, Shield } from 'lucide-react';
import { useFHE } from './FHEContext';

const ActivityLog = () => {
    const { events } = useFHE();

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                    <Activity size={14} />
                    FHE Event Log
                </h3>
                <span className="text-[10px] font-bold text-[#FFD208] uppercase animate-pulse">Monitoring</span>
            </div>

            <div className="space-y-2 max-h-[250px] overflow-y-auto scrollbar-hide">
                {events.length === 0 ? (
                    <div className="p-8 border border-dashed border-gray-100 rounded-2xl text-center">
                        <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">No Events Detected</p>
                    </div>
                ) : (
                    events.map((event) => (
                        <div key={event.id} className="bg-white border border-gray-50 p-4 rounded-xl flex justify-between items-center animate-in slide-in-from-top-2 duration-300">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-[#FFD208]/10 rounded-lg flex items-center justify-center text-black">
                                    <Shield size={14} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-tight">{event.type}</p>
                                    <p className="text-[8px] text-gray-400 font-bold uppercase flex items-center gap-1 mt-0.5">
                                        <Clock size={8} />
                                        {event.timestamp}
                                    </p>
                                </div>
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
