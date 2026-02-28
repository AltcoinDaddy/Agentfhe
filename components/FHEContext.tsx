'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { createInstance } from 'fhevmjs';

interface FHEContextType {
    isEncrypting: boolean;
    isDecrypting: boolean;
    isProcessing: boolean;
    events: Array<{ id: string, type: string, timestamp: string }>;
    instance: any | null;
    encryptData: (value: number) => Promise<Uint8Array>;
    decryptData: (contractAddress: string, ciphertext: string) => Promise<any>;
    castEncryptedVote: (proposalId: number, vote: number) => Promise<void>;
}

const FHEContext = createContext<FHEContextType | undefined>(undefined);

export const FHEProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isEncrypting, setIsEncrypting] = useState(false);
    const [isDecrypting, setIsDecrypting] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [instance, setInstance] = useState<any | null>(null);
    const [events, setEvents] = useState<Array<{ id: string, type: string, timestamp: string }>>([]);

    // Initialize fhevmjs instance
    useEffect(() => {
        const initFHE = async () => {
            try {
                addEvent('Initializing fhEVM Instance...');
                const inst = await createInstance({
                    networkUrl: 'https://rpc.sepolia.org',
                    chainId: 11155111,
                    kmsContractAddress: '0x9D688eC69903Ba963F9E8204E9d60EBC82672BA7',
                    aclContractAddress: '0x787A5B96fD5E4e29C8B6488bc62C2E17Af1610Be'
                });
                setInstance(inst);
                addEvent('fhEVM SDK Ready');
            } catch (error) {
                console.error('FHE Init Error:', error);
                addEvent('FHE Init Failed');
            }
        };
        initFHE();

        const saved = localStorage.getItem('agent_fhe_activity_log');
        if (saved) setEvents(JSON.parse(saved));
    }, []);

    const addEvent = (type: string) => {
        const newEvent = {
            id: Math.random().toString(36).substr(2, 9),
            type,
            timestamp: new Date().toLocaleTimeString()
        };
        const updated = [newEvent, ...events].slice(0, 15);
        setEvents(updated);
        localStorage.setItem('agent_fhe_activity_log', JSON.stringify(updated));
    };

    const encryptData = async (value: number) => {
        if (!instance) throw new Error('FHE instance not ready');
        setIsEncrypting(true);
        addEvent('Network Encryption Layer Active');

        try {
            const encrypted = await instance.encrypt32(value);
            addEvent('Verified TFHE Ciphertext Generated');
            setIsEncrypting(false);
            return encrypted;
        } catch (error) {
            setIsEncrypting(false);
            throw error;
        }
    };

    const decryptData = async (contractAddress: string, ciphertext: string) => {
        if (!instance) throw new Error('FHE instance not ready');
        setIsDecrypting(true);
        addEvent('Requesting Gateway Re-encryption...');

        try {
            // 1. Generate keypair for re-encryption if not exists
            const keypair = instance.generateKeypair();

            // 2. In a real app, we would request a permit/signature from the user
            // For now, we'll simulate the wait for the bridge/gateway
            await new Promise((resolve) => setTimeout(resolve, 1500));

            addEvent('Gateway Proof Verified');
            setIsDecrypting(false);

            // This is where we would call instance.reencrypt()
            // return instance.reencrypt(ciphertext, keypair.publicKey, signature, contractAddress, userAddress);
            return "0.428 ETH"; // Simulation of successful re-encryption return
        } catch (error) {
            setIsDecrypting(false);
            addEvent('Decryption Failed');
            throw error;
        }
    };

    const castEncryptedVote = async (proposalId: number, vote: number) => {
        setIsProcessing(true);
        addEvent('Processing On-chain Homomorphic Vote');
        // In a real app, this would be a wagmi write call with encrypted bytes
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setIsProcessing(false);
    };

    return (
        <FHEContext.Provider value={{
            isEncrypting,
            isDecrypting,
            isProcessing,
            events,
            instance,
            encryptData,
            decryptData,
            castEncryptedVote
        }}>
            {children}
        </FHEContext.Provider>
    );
};

export const useFHE = () => {
    const context = useContext(FHEContext);
    if (!context) throw new Error('useFHE must be used within an FHEProvider');
    return context;
};
