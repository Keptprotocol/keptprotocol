'use client';

import { useState, useCallback } from 'react';
import { createSmartAccountClient, BiconomySmartAccountV2 } from '@biconomy/account';
import { ethers } from 'ethers';
import { Web3Auth, Web3AuthOptions } from '@web3auth/modal';
import { CHAIN_NAMESPACES, WEB3AUTH_NETWORK, WALLET_ADAPTERS } from '@web3auth/base';
import { EthereumPrivateKeyProvider } from '@web3auth/ethereum-provider';
import { SUPPORTED_CHAINS, WEB3AUTH_CONFIG, DEFAULT_CHAIN_INDEX } from '@/config/chains';
import { toast } from 'react-toastify';

interface WalletHookResult {
  address: string | null;
  smartAccount: BiconomySmartAccountV2 | null;
  isConnecting: boolean;
  isConnected: boolean;
  chainId: number;
  chainName: string;
  connect: (chainIndex?: number) => Promise<void>;
  disconnect: () => Promise<void>;
  switchChain: (chainIndex: number) => Promise<void>;
  error: Error | null;
}

export function useWallet(): WalletHookResult {
  const [smartAccount, setSmartAccount] = useState<BiconomySmartAccountV2 | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [chainIndex, setChainIndex] = useState(DEFAULT_CHAIN_INDEX);
  const [error, setError] = useState<Error | null>(null);
  const [web3AuthInstance, setWeb3AuthInstance] = useState<Web3Auth | null>(null);

  const selectedChain = SUPPORTED_CHAINS[chainIndex];
  const isConnected = !!smartAccount && !!address;

  const connect = useCallback(async (selectedChainIndex: number = DEFAULT_CHAIN_INDEX) => {
    setIsConnecting(true);
    setError(null);

    try {
      console.log('🔌 Starting wallet connection...', { selectedChainIndex });
      const chain = SUPPORTED_CHAINS[selectedChainIndex];
      console.log('⛓️ Selected chain:', chain.name);
      
      const chainConfig = {
        chainNamespace: CHAIN_NAMESPACES.EIP155,
        chainId: chain.web3AuthChainId,
        rpcTarget: chain.providerUrl,
        displayName: chain.displayName,
        blockExplorerUrl: chain.blockExplorer,
        ticker: chain.ticker,
        tickerName: chain.tickerName,
        logo: chain.logo,
      };

      console.log('📝 Chain config:', chainConfig);

      // Create private key provider for Web3Auth v10
      const privateKeyProvider = new EthereumPrivateKeyProvider({
        config: { chainConfig }
      });

      console.log('🌐 Creating Web3Auth instance...');
      const web3auth = new Web3Auth({
        clientId: WEB3AUTH_CONFIG.clientId,
        web3AuthNetwork: WEB3AUTH_NETWORK.SAPPHIRE_DEVNET,
        privateKeyProvider: privateKeyProvider as any,
        uiConfig: WEB3AUTH_CONFIG.uiConfig,
      });

      // Initialize Web3Auth (this will handle provider setup internally)
      console.log('🚀 Initializing Web3Auth...');
      await web3auth.init();
      console.log('✅ Web3Auth initialized');
      
      // Connect to Web3Auth
      console.log('🔗 Opening Web3Auth modal...');
      const web3authProvider = await web3auth.connect();
      console.log('✅ Web3Auth connected');
      
      if (!web3authProvider) {
        throw new Error('Failed to connect to Web3Auth');
      }

      console.log('🔧 Creating ethers provider...');
      const ethersProvider = new ethers.providers.Web3Provider(web3authProvider as any);
      const web3AuthSigner = ethersProvider.getSigner();

      // Create Biconomy Smart Account
      console.log('💼 Creating Biconomy Smart Account...');
      const smartWallet = await createSmartAccountClient({
        signer: web3AuthSigner,
        biconomyPaymasterApiKey: chain.biconomyPaymasterApiKey,
        bundlerUrl: chain.bundlerUrl,
        rpcUrl: chain.providerUrl,
        chainId: chain.chainId,
      });

      const saAddress = await smartWallet.getAccountAddress();
      
      console.log('✅ Smart Account created:', saAddress);
      
      setSmartAccount(smartWallet);
      setAddress(saAddress);
      setChainIndex(selectedChainIndex);
      setWeb3AuthInstance(web3auth);
      
      toast.success(`Connected to ${chain.name}`, {
        autoClose: 3000,
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to connect wallet';
      console.error('❌ Connection error:', err);
      console.error('Error details:', {
        message: errorMessage,
        stack: err instanceof Error ? err.stack : undefined,
        error: err
      });
      
      setError(err instanceof Error ? err : new Error(errorMessage));
      setAddress(null);
      setSmartAccount(null);
      
      // Show user-friendly error messages
      let displayMessage = errorMessage;
      if (errorMessage.includes('User closed the modal')) {
        displayMessage = 'Connection cancelled by user';
      } else if (errorMessage.includes('popup')) {
        displayMessage = 'Please allow popups for this site';
      }
      
      toast.error(displayMessage, {
        autoClose: 5000,
      });
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const disconnect = useCallback(async () => {
    try {
      if (web3AuthInstance) {
        await web3AuthInstance.logout();
      }
      
      setAddress(null);
      setSmartAccount(null);
      setWeb3AuthInstance(null);
      setError(null);
      
      toast.info('Wallet disconnected', {
        autoClose: 2000,
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to disconnect wallet';
      console.error('Disconnection error:', err);
      setError(err instanceof Error ? err : new Error(errorMessage));
      
      toast.error(errorMessage, {
        autoClose: 5000,
      });
    }
  }, [web3AuthInstance]);

  const switchChain = useCallback(async (newChainIndex: number) => {
    if (newChainIndex === chainIndex) return;
    
    try {
      // Disconnect and reconnect to switch chains
      await disconnect();
      await connect(newChainIndex);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to switch chain';
      console.error('Chain switch error:', err);
      setError(err instanceof Error ? err : new Error(errorMessage));
      
      toast.error(errorMessage, {
        autoClose: 5000,
      });
    }
  }, [chainIndex, connect, disconnect]);

  return {
    address,
    smartAccount,
    isConnecting,
    isConnected,
    chainId: selectedChain.chainId,
    chainName: selectedChain.name,
    connect,
    disconnect,
    switchChain,
    error,
  };
}