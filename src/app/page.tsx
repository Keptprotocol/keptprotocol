'use client';

import { WalletConnectButton } from "@/components/wallet/WalletConnectButton";
import { useWallet } from "@/hooks/useWallet";
import { APP } from "@/config/env";
import { useTheme } from "@/components/common/ThemeProvider";
import { Button } from "@/components/common/Button";

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const { connect, disconnect, isConnecting, address } = useWallet();

  return (
    <div className="flex min-h-screen items-center justify-center bg-white dark:bg-gray-900">
      <main className="flex w-full max-w-3xl flex-col items-center justify-center gap-8 p-8">
        <div className="absolute right-4 top-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </Button>
        </div>

        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            {APP.NAME}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            {APP.DESCRIPTION}
          </p>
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