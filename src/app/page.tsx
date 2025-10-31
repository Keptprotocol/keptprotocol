'use client';

import { WalletConnectButton } from "@/components/wallet/WalletConnectButton";
import { useWallet } from "@/hooks/useWallet";
import { APP } from "@/config/env";
import { useTheme } from "@/components/common/ThemeProvider";
import { Button } from "@/components/common/Button";
import ThemeDemo from "@/components/common/ThemeDemo";
import ThemeSettings from "@/components/common/ThemeSettings";

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const { connect, disconnect, isConnecting, address } = useWallet();

  return (
  <div className="relative min-h-screen bg-[var(--bg)]">
        {/* Navigation Bar */}
  <nav className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-4 backdrop-blur-lg border-b z-30" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center">
            {/* Logo Placement - Replace src with your logo */}
            <div className="w-40 h-12 flex items-center">
              <img
                src="/logo.png"
                alt="Kept Protocol"
                className="h-8"
              />
            </div>
          </div>
            <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label="Toggle theme"
                className="text-[var(--text)]"
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </Button>
          </div>
        </nav>

        <main className="flex w-full min-h-screen flex-col items-center justify-center gap-12 p-8 relative">
          {/* Gradient Effects */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -left-40 w-80 h-80 bg-accent-purple opacity-30 rounded-full blur-3xl" />
            <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-accent-purple opacity-30 rounded-full blur-3xl" />
          </div>

          <div className="text-center relative z-10">
            <h1 className="mb-6 text-6xl font-bold tracking-tight text-[var(--text)]">
              {APP.NAME}
            </h1>
            <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">
              {APP.DESCRIPTION}
            </p>
          </div>

          {/* Theme demo / examples */}
          <div className="relative z-10 w-full flex justify-center">
            <ThemeDemo />
          </div>

          <div className="relative z-10 w-full flex justify-center">
            <ThemeSettings />
          </div>

        <div className="w-full max-w-sm">
          {address ? (
            <div className="flex flex-col gap-4">
              <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                Connected with
              </p>
              <p className="text-center font-mono text-sm">
                {address.slice(0, 6)}...{address.slice(-4)}
              </p>
              <Button
                variant="secondary"
                onClick={disconnect}
                className="w-full"
              >
                Disconnect
              </Button>
            </div>
          ) : (
            <WalletConnectButton
              onConnect={connect}
              isConnecting={isConnecting}
            />
          )}
        </div>
      </main>
    </div>
  );
}