'use client';

import React, { useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';

interface WalletConnectProps {
    onConnect: (address: string) => void;
    onDisconnect: () => void;
}

export default function WalletConnect({ onConnect, onDisconnect }: WalletConnectProps) {
    const { address, isConnected } = useAccount();

    useEffect(() => {
        if (isConnected && address) {
            onConnect(address);
        } else if (!isConnected) {
            onDisconnect();
        }
    }, [isConnected, address, onConnect, onDisconnect]);

    return (
        <div className="glass-card p-6 border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl -mr-12 -mt-12 group-hover:bg-purple-500/10 transition-colors" />

            <div className="relative space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-sm font-bold text-white uppercase tracking-widest leading-none mb-1">Web3 Identity</h2>
                        <p className={`text-[10px] font-bold uppercase tracking-widest ${isConnected ? 'text-emerald-500' : 'text-white/20'}`}>
                            {isConnected ? 'Wallet Active' : 'Not Connected'}
                        </p>
                    </div>
                    {isConnected && (
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/10">
                            <span className="relative flex h-1.5 w-1.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                            </span>
                            <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">Secure</span>
                        </div>
                    )}
                </div>

                <ConnectButton.Custom>
                    {({
                        account,
                        chain,
                        openAccountModal,
                        openChainModal,
                        openConnectModal,
                        authenticationStatus,
                        mounted,
                    }) => {
                        const ready = mounted && authenticationStatus !== 'loading';
                        const connected =
                            ready &&
                            account &&
                            chain &&
                            (!authenticationStatus || authenticationStatus === 'authenticated');

                        return (
                            <div
                                {...(!ready && {
                                    'aria-hidden': true,
                                    style: {
                                        opacity: 0,
                                        pointerEvents: 'none',
                                        userSelect: 'none',
                                    },
                                })}
                            >
                                {(() => {
                                    if (!connected) {
                                        return (
                                            <button
                                                onClick={openConnectModal}
                                                type="button"
                                                className="w-full bg-[#7b3fe4] hover:bg-[#7b3fe4]/90 text-white font-bold py-4 rounded-xl transition-all active:scale-95 shadow-xl shadow-[#7b3fe4]/20 flex items-center justify-center gap-2 border border-white/10"
                                            >
                                                Connect Wallet
                                            </button>
                                        );
                                    }

                                    if (chain.unsupported) {
                                        return (
                                            <button
                                                onClick={openChainModal}
                                                type="button"
                                                className="w-full bg-rose-500 hover:bg-rose-500/90 text-white font-bold py-4 rounded-xl transition-all border border-white/10"
                                            >
                                                Wrong network
                                            </button>
                                        );
                                    }

                                    return (
                                        <div className="flex flex-col gap-3">
                                            <button
                                                onClick={openChainModal}
                                                className="w-full bg-white/5 hover:bg-white/10 text-white/80 font-bold py-3 px-4 rounded-xl border border-white/10 flex items-center justify-center gap-2 transition-all text-sm"
                                                type="button"
                                            >
                                                {chain.iconUrl && (
                                                    <img
                                                        alt={chain.name ?? 'Chain icon'}
                                                        src={chain.iconUrl}
                                                        style={{ width: 20, height: 20 }}
                                                    />
                                                )}
                                                {chain.name}
                                            </button>

                                            <button
                                                onClick={openAccountModal}
                                                type="button"
                                                className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-4 rounded-xl border border-white/20 transition-all flex items-center justify-center gap-2 text-sm"
                                            >
                                                {account.displayName}
                                                {account.displayBalance ? ` (${account.displayBalance})` : ''}
                                            </button>
                                        </div>
                                    );
                                })()}
                            </div>
                        );
                    }}
                </ConnectButton.Custom>
            </div>
        </div>
    );
}
