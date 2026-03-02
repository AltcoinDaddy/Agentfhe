'use client';

import React from 'react';
import {
    getDefaultConfig,
    RainbowKitProvider,
    lightTheme,
} from '@rainbow-me/rainbowkit';
import { WagmiProvider, createConfig, http } from 'wagmi';
import { mainnet, sepolia } from 'wagmi/chains';
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import '@rainbow-me/rainbowkit/styles.css';
import { FHEProvider } from './FHEContext';

// Zama Sepolia Config
const zamaSepolia = {
    id: 11155111,
    name: 'Zama Sepolia',
    nativeCurrency: { name: 'ETH', symbol: 'ETH', decimals: 18 },
    rpcUrls: {
        default: {
            http: [
                'https://ethereum-sepolia-rpc.publicnode.com',
                'https://gateway.sepolia.zama.ai/'
            ]
        },
    },
    blockExplorers: {
        default: { name: 'Sepolia Etherscan', url: 'https://sepolia.etherscan.io' },
    },
} as const;

const config = getDefaultConfig({
    appName: 'AgentFHE',
    projectId: process.env.NEXT_PUBLIC_WC_PROJECT_ID || '044601f016556e8201398251c8888b50', // Use real one or public fallback if available
    chains: [zamaSepolia],
    ssr: true,
    transports: {
        [zamaSepolia.id]: http(),
    },
});

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <WagmiProvider config={config}>
            <QueryClientProvider client={queryClient}>
                <RainbowKitProvider
                    theme={lightTheme({
                        accentColor: '#FFD208',
                        accentColorForeground: '#000000',
                        borderRadius: 'medium',
                    })}
                >
                    <FHEProvider>
                        {children}
                    </FHEProvider>
                </RainbowKitProvider>
            </QueryClientProvider>
        </WagmiProvider>
    );
}
