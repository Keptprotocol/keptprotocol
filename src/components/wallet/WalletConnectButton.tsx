'use client';

import { Button } from '@/components/common/Button';

export interface WalletConnectButtonProps {
  onConnect?: () => void;
  isConnecting?: boolean;
}

export function WalletConnectButton({ onConnect, isConnecting }: WalletConnectButtonProps) {
  return (
    <Button
      variant="default"
      onClick={onConnect}
      isLoading={isConnecting}
      className="w-full"
    >
      Connect Wallet
    </Button>
  );
}