'use client';

import React, { useState, useEffect } from "react";
import { ArrowRight, Wallet, AlertCircle } from "lucide-react";

// Configuration object mapping protocols to their supported deposit tokens
const protocolTokens: Record<string, string[]> = {
    "aave-v3": ["ETH", "USDC", "USDT", "DAI", "WBTC"],
    "compound-v3": ["USDC", "ETH", "WBTC"],
    "lido": ["ETH"],
    "curve-v3": ["USDC", "USDT", "DAI", "stETH"],
    "yearn-v3": ["USDC", "DAI", "ETH"],
};

const protocolNames: Record<string, string> = {
    "aave-v3": "Aave V3",
    "compound-v3": "Compound V3",
    "lido": "Lido",
    "curve-v3": "Curve V3",
    "yearn-v3": "Yearn V3",
};

export default function DepositPage() {
    const [selectedProtocol, setSelectedProtocol] = useState<string>("aave-v3");
    const [selectedToken, setSelectedToken] = useState<string>(protocolTokens["aave-v3"][0]);
    const [amount, setAmount] = useState<string>("");
    const [error, setError] = useState<string>("");

    useEffect(() => {
        const availableTokens = protocolTokens[selectedProtocol];
        if (availableTokens && availableTokens.length > 0) {
            setSelectedToken(availableTokens[0]);
        }
        setError("");
    }, [selectedProtocol]);

    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (value === "" || /^\d*\.?\d*$/.test(value)) {
            setAmount(value);
            setError("");
        }
    };

    const handleDeposit = (e: React.FormEvent) => {
        e.preventDefault();
        const numAmount = parseFloat(amount);
        if (!amount || isNaN(numAmount) || numAmount <= 0) {
            setError("Amount must be greater than 0");
            return;
        }
        alert(`Successfully deposited ${amount} ${selectedToken} into ${protocolNames[selectedProtocol]}`);
        setAmount("");
    };

    return (
        <div className="w-full max-w-md mx-auto relative pt-32 pb-16 px-6">
            <div className="glass-card p-8 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16" />
                <div className="relative">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center">
                            <Wallet className="w-6 h-6 text-purple-400" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white glow-text">Deposit Assets</h2>
                            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mt-1">Auto Yield Switcher</p>
                        </div>
                    </div>

                    <form onSubmit={handleDeposit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-white/70 uppercase tracking-wider">Select Protocol</label>
                            <select value={selectedProtocol} onChange={(e) => setSelectedProtocol(e.target.value)} className="poly-input appearance-none bg-[#111]">
                                {Object.entries(protocolNames).map(([key, name]) => (
                                    <option key={key} value={key}>{name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-white/70 uppercase tracking-wider">Select Token</label>
                            <select value={selectedToken} onChange={(e) => setSelectedToken(e.target.value)} className="poly-input appearance-none bg-[#111]">
                                {protocolTokens[selectedProtocol]?.map((token) => (
                                    <option key={token} value={token}>{token}</option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-white/70 uppercase tracking-wider">Amount</label>
                            <div className="relative">
                                <input type="text" value={amount} onChange={handleAmountChange} placeholder="0.00" className="poly-input font-mono text-xl" />
                                <button type="button" onClick={() => setAmount("1000")} className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-purple-400 bg-purple-400/10 px-3 py-1.5 rounded-lg tracking-widest uppercase">MAX</button>
                            </div>
                        </div>

                        {error && (
                            <div className="flex items-center gap-2 text-rose-500 bg-rose-500/10 p-4 rounded-xl border border-rose-500/20 text-sm font-semibold">
                                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                <span>{error}</span>
                            </div>
                        )}

                        <button type="submit" className="btn-primary w-full shadow-lg shadow-purple-500/20">
                            Confirm Deposit <ArrowRight className="w-5 h-5" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
