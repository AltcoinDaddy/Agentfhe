'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useEffect, useState } from 'react';

export const WalletButton = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return <div className="w-[120px] h-[40px] bg-gray-50 rounded-xl animate-pulse" />;

    return (
        <ConnectButton
            showBalance={false}
            chainStatus="none"
            accountStatus="avatar"
        />
    );
};
