'use client';

import { useState } from 'react';
import { Button } from '@/components/common/Button';
import { SUPPORTED_CHAINS, DEFAULT_CHAIN_INDEX } from '@/config/chains';

export interface WalletConnectButtonProps {
  onConnect?: (chainIndex: number) => void;
  isConnecting?: boolean;
  showChainSelector?: boolean;
}

export function WalletConnectButton({ 
  onConnect, 
  isConnecting,
  showChainSelector = true 
}: WalletConnectButtonProps) {
  const [selectedChain, setSelectedChain] = useState(DEFAULT_CHAIN_INDEX);

  const handleConnect = () => {
    if (onConnect) {
      onConnect(selectedChain);
    }
  };

  return (
    <div className="w-full space-y-4">
      {showChainSelector && (
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-[var(--text)]">
            Select Network
          </label>
          <div className="flex gap-3">
            {SUPPORTED_CHAINS.map((chain, index) => (
              <button
                key={chain.chainId}
                onClick={() => setSelectedChain(index)}
                className={`
                  flex-1 px-4 py-3 rounded-lg border-2 transition-all
                  ${
                    selectedChain === index
                      ? 'border-accent-purple bg-accent-purple/10 text-[var(--text)]'
                      : 'border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-accent-purple/50'
                  }
                `}
              >
                <span className="font-medium text-sm">{chain.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      
      <Button
        variant="default"
        onClick={handleConnect}
        isLoading={isConnecting}
        className="w-full"
      >
        {isConnecting ? 'Connecting...' : 'Connect with Web3Auth'}
      </Button>
    </div>
  );
}