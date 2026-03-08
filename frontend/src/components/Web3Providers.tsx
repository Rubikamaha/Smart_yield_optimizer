import * as React from 'react';
import {
    RainbowKitProvider,
    getDefaultWallets,
    connectorsForWallets,
    darkTheme,
} from '@rainbow-me/rainbowkit';
import {
    argentWallet,
    trustWallet,
    ledgerWallet,
} from '@rainbow-me/rainbowkit/wallets';
import { configureChains, createConfig, WagmiConfig } from 'wagmi';
import { mainnet, sepolia } from 'wagmi/chains';
import { publicProvider } from 'wagmi/providers/public';
import '@rainbow-me/rainbowkit/styles.css';

// Strip ENS contracts from Sepolia so wagmi never attempts ENS lookups on testnet
// (prevents the "reverse() reverted: Internal error" console spam)
const sepoliaNoENS = {
    ...sepolia,
    contracts: {
        multicall3: sepolia.contracts?.multicall3,
    },
} as typeof sepolia;

const { chains, publicClient } = configureChains(
    [mainnet, sepoliaNoENS],
    [publicProvider()]
);

// ⚠️  Replace this with a valid Project ID from https://cloud.walletconnect.com
// The current ID is expired — WalletConnect features (QR connect, mobile wallets)
// will not work until you add a valid ID.
const projectId = import.meta.env.VITE_WC_PROJECT_ID || '';

const { wallets } = getDefaultWallets({
    appName: 'Smart Yield Optimizer',
    projectId,
    chains,
});

const connectors = connectorsForWallets([
    ...wallets,
    {
        groupName: 'Other',
        wallets: [
            argentWallet({ projectId, chains }),
            trustWallet({ projectId, chains }),
            ledgerWallet({ projectId, chains }),
        ],
    },
]);

const wagmiConfig = createConfig({
    autoConnect: true,
    connectors,
    publicClient,
});

export function Web3Providers({ children }: { children: React.ReactNode }) {
    return (
        <WagmiConfig config={wagmiConfig}>
            <RainbowKitProvider
                chains={chains}
                // Disable ENS avatar/name lookup to prevent reverse() errors on Sepolia
                showRecentTransactions={false}
                theme={darkTheme({
                    accentColor: '#5e31eb',
                    accentColorForeground: 'white',
                    borderRadius: 'large',
                    fontStack: 'system',
                    overlayBlur: 'small',
                })}
            >
                {children}
            </RainbowKitProvider>
        </WagmiConfig>
    );
}
