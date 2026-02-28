'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ArrowUpCircle, ShieldCheck, PieChart, Settings } from 'lucide-react';

const BottomNav = () => {
    const pathname = usePathname();

    const navItems = [
        { label: 'Home', icon: Home, path: '/' },
        { label: 'Lend', icon: ArrowUpCircle, path: '/lend' },
        { label: 'Borrow', icon: ShieldCheck, path: '/borrow' },
        { label: 'Pool', icon: PieChart, path: '/pool' },
        { label: 'Settings', icon: Settings, path: '/settings' },
    ];

    return (
        <nav className="absolute bottom-0 left-0 w-full bg-white border-t border-gray-100 px-8 py-4 flex justify-between items-center safe-area-bottom z-50">
            {navItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                    <Link key={item.path} href={item.path} className={`nav-item flex flex-col items-center group transition-all`}>
                        <div className={`p-2 rounded-xl transition-all ${isActive ? 'bg-[#FFD208] text-black' : 'text-gray-400 group-hover:text-black'}`}>
                            <item.icon size={20} strokeWidth={isActive ? 3 : 2} />
                        </div>
                        <span className={`text-[10px] mt-1 font-bold uppercase tracking-widest ${isActive ? 'text-black' : 'text-gray-400'}`}>
                            {item.label}
                        </span>
                    </Link>
                );
            })}
        </nav>
    );
};

export default BottomNav;
