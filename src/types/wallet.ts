import { BiconomySmartAccountV2 } from "@biconomy/account";

export interface WalletState {
  smartAccount: BiconomySmartAccountV2 | null;
  smartAccountAddress: string | null;
  chainId: number;
  isConnecting: boolean;
  isConnected: boolean;
  error: Error | null;
}

export interface WalletActions {
  connect: (chainIndex: number) => Promise<void>;
  disconnect: () => Promise<void>;
  switchChain: (chainIndex: number) => Promise<void>;
}

export interface WalletContextType extends WalletState, WalletActions {}

