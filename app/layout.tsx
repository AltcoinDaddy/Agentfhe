import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import BottomNav from "@/components/BottomNav";
import { WalletButton } from '@/components/WalletButton';
import GatewayStatus from '@/components/GatewayStatus';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AgentFHE | Confidential AI Lending",
  description: "Securely lend and borrow AI models using FHE",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "AgentFHE",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFD208",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className + " bg-gray-100 flex items-center justify-center min-h-screen"}>
        <Providers>
          <div className="pwa-frame bg-white flex flex-col h-screen overflow-hidden w-full max-w-[430px] border-x border-gray-100 shadow-2xl relative">
            <header className="px-6 pt-12 pb-4 bg-white border-b border-gray-100 flex justify-between items-center shrink-0 z-[100] relative">
              <h1 className="text-xl font-black tracking-tighter uppercase italic">AGENT<span className="text-[#FFD208]">FHE</span></h1>
              <WalletButton />
            </header>

            <main className="flex-1 overflow-y-auto px-6 py-6 pb-24 relative scrollbar-hide">
              {children}
            </main>

            <GatewayStatus />
            <BottomNav />
          </div>
        </Providers>
      </body>
    </html>
  );
}
