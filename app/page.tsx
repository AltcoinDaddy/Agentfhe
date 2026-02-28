'use client';

import React, { useState, useEffect } from 'react';
import StatCard from '@/components/StatCard';
import Onboarding from '@/components/Onboarding';
import YieldProjection from '@/components/YieldProjection';
import { TrendingUp, Users, Activity, Lock } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { useAccount, useReadContract } from 'wagmi';
import { CONTRACT_ADDRESSES, ABIS } from '@/lib/constants';

export default function Home() {
  const { address, isConnected } = useAccount();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const router = useRouter();

  // Real data hooks
  const { data: totalLiquidity } = useReadContract({
    address: CONTRACT_ADDRESSES.CONFIDENTIAL_POOL as `0x${string}`,
    abi: ABIS.CONFIDENTIAL_POOL,
    functionName: 'totalLiquidity',
  });

  const { data: userBalance } = useReadContract({
    address: CONTRACT_ADDRESSES.CONFIDENTIAL_POOL as `0x${string}`,
    abi: ABIS.CONFIDENTIAL_POOL,
    functionName: 'getBalance',
    account: address,
  });

  useEffect(() => {
    const completed = localStorage.getItem('agent_fhe_onboarding_complete');
    if (!completed) {
      setShowOnboarding(true);
    }
  }, []);

  const handleOnboardingComplete = () => {
    localStorage.setItem('agent_fhe_onboarding_complete', 'true');
    setShowOnboarding(false);
    router.push('/lend');
  };

  if (showOnboarding) {
    return (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <section className="space-y-2">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD208] bg-black px-2 py-1 rounded w-fit italic">System Initialization</p>
          <h2 className="text-4xl font-black tracking-tighter leading-none uppercase">
            Start Your <br />
            Confidential <br />
            Journey.
          </h2>
        </section>
        <Onboarding onComplete={handleOnboardingComplete} />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-24">
      <section className="space-y-2">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Welcome, Agent</p>
        <h2 className="text-4xl font-black tracking-tighter leading-none">
          YOUR <span className="text-[#FFD208]">PRIVACY</span><br />
          IS OUR CORE.
        </h2>
      </section>

      <div className="grid grid-cols-2 gap-4">
        <StatCard
          label="Total Pooled"
          value={totalLiquidity ? "---" : "1.2M"}
          isEncrypted={!!totalLiquidity}
          subValue="+12.4% APR"
        />
        <StatCard
          label="Active Agents"
          value="482"
          subValue="Global Participation"
        />
        <StatCard
          label="Your Balance"
          value={userBalance ? "---" : "0.00"}
          isEncrypted={!!userBalance}
          subValue="Locked in FHE"
        />
        <StatCard
          label="Earned Yield"
          value="--.--"
          isEncrypted
          subValue="Confidential"
        />
      </div>

      <YieldProjection />

      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-xs font-black uppercase tracking-widest">Live Activity</h3>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-bold text-gray-400 uppercase">Secure</span>
          </div>
        </div>

        <div className="space-y-2">
          {[
            { id: 1, type: 'Deposit', amount: '2.4k', time: '2m ago', address: '0x3f...1a2' },
            { id: 2, type: 'Compute', amount: '--.--', time: '5m ago', address: '0x9a...e4b', isEncrypted: true },
            { id: 3, type: 'Interest', amount: '0.12', time: '12m ago', address: 'Pool' },
          ].map((tx) => (
            <div key={tx.id} className="bg-[#F4F4F4] p-4 rounded-xl flex justify-between items-center border border-transparent hover:border-gray-200 transition-all cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                  {tx.isEncrypted ? <Lock size={14} className="text-[#FFD208]" /> : <Activity size={14} className="text-black" />}
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-tight">{tx.type}</p>
                  <p className="text-[10px] text-gray-400 font-bold">{tx.address}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-xs font-black ${tx.isEncrypted ? 'text-gray-300' : ''}`}>
                  {tx.isEncrypted ? 'CONFIDENTIAL' : `+${tx.amount}`}
                </p>
                <p className="text-[10px] text-gray-400 font-bold uppercase">{tx.time}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="p-6 bg-[#FFD208] rounded-2xl flex items-center justify-between group cursor-pointer active:scale-[0.98] transition-all shadow-lg shadow-[#FFD208]/10">
        <div className="space-y-1">
          <p className="text-[10px] font-black uppercase tracking-widest text-black/60">New Bounty</p>
          <p className="font-black text-black text-lg leading-tight tracking-tighter">PRIVATE RISK ASSESSMENT <br />FOR LLM MODELS</p>
        </div>
        <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-[#FFD208] group-hover:rotate-45 transition-transform">
          <TrendingUp size={20} />
        </div>
      </div>
    </div>
  );
}
