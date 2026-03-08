import React, { useState, useEffect, useCallback, useRef } from "react";
import { ArrowRight, Wallet, AlertCircle } from "lucide-react";
import ActivityLog from "./ActivityLog";
import SimulationRunner from "./SimulationRunner";
import { fetchRealProtocols, RealProtocol } from "../lib/api";
import { SwitchEvent } from "@/lib/protocols";

export default function DepositPage() {
    // Form state
    const [selectedProtocol, setSelectedProtocol] = useState<string>("");
    const [selectedToken, setSelectedToken] = useState<string>("");
    const [amount, setAmount] = useState<string>("");
    const [formError, setFormError] = useState<string>("");

    // Real data state
    const [realProtocols, setRealProtocols] = useState<RealProtocol[]>([]);
    const [isLoadingProtocols, setIsLoadingProtocols] = useState(true);

    // Investment & History state
    const [investment, setInvestment] = useState<{ amount: number; protocol: string; asset: string } | null>(null);
    const [switchEvents, setSwitchEvents] = useState<SwitchEvent[]>([]);
    const [isAutoOptimizing, setIsAutoOptimizing] = useState(false);
    const [totalRewards, setTotalRewards] = useState(0);

    // Fetch real protocols on mount
    useEffect(() => {
        const loadProtocols = async () => {
            try {
                setIsLoadingProtocols(true);
                const data = await fetchRealProtocols(5); // Top 5 as requested
                setRealProtocols(data);
                if (data.length > 0) {
                    setSelectedProtocol(data[0].name);
                    setSelectedToken(data[0].symbol);
                }
            } catch (err) {
                console.error("Failed to load protocols", err);
            } finally {
                setIsLoadingProtocols(false);
            }
        };
        loadProtocols();
    }, []);

    // Sync token options when protocol changes
    useEffect(() => {
        const p = realProtocols.find(rp => rp.name === selectedProtocol);
        if (p && p.tokens && p.tokens.length > 0) {
            // Only update if current token is not in the new protocol's tokens
            if (!p.tokens.includes(selectedToken)) {
                setSelectedToken(p.tokens[0]);
            }
        }
    }, [selectedProtocol, realProtocols]);

    // Handlers
    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const v = e.target.value;
        if (v === "" || /^\d*\.?\d*$/.test(v)) { setAmount(v); setFormError(""); }
    };

    const handleDeposit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!selectedProtocol) {
            setFormError("Please select a protocol");
            return;
        }

        const num = parseFloat(amount);
        if (!amount || isNaN(num) || num <= 0) { setFormError("Amount must be greater than 0"); return; }

        setInvestment({ protocol: selectedProtocol, amount: num, asset: selectedToken });
        setAmount("");
        // Proactively start auto-optimization if not already running
        setIsAutoOptimizing(true);
    };

    const handleSimulationUpdate = (result: any) => {
        setTotalRewards((prev) => prev + result.rewards);
        setSwitchEvents((events) => [
            {
                id: `auto-${Date.now()}`,
                fromProtocol: result.previousProtocol,
                toProtocol: result.protocol,
                amount: investment?.amount || 10000,
                rewardsClaimed: result.rewards,
                reason: "Automated yield optimization (CRE)",
                timestamp: new Date(),
                fromApy: 0,
                toApy: result.apy,
            },
            ...events,
        ]);
    };

    // Find available tokens for selected protocol
    const availableTokens = realProtocols.find(p => p.name === selectedProtocol)?.tokens || [];

    return (
        <div className="container mx-auto px-6 max-w-4xl py-10 space-y-8">

            {/* ── TOP CENTRE: Deposit Form ── */}
            <div className="max-w-md mx-auto">
                <div className="glass-card p-8 rounded-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16" />
                    <div className="relative">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center">
                                <Wallet className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white">Deposit Assets</h2>
                                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mt-1">Chainlink CRE Powered</p>
                            </div>
                        </div>

                        <form onSubmit={handleDeposit} className="space-y-5">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-white/60 uppercase tracking-wider">Protocol</label>
                                <select
                                    value={selectedProtocol}
                                    onChange={(e) => setSelectedProtocol(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary/50 appearance-none"
                                    disabled={isLoadingProtocols}
                                >
                                    {isLoadingProtocols ? (
                                        <option>Loading top protocols...</option>
                                    ) : (
                                        realProtocols.map((p) => (
                                            <option key={p.id} value={p.name} className="bg-slate-900">
                                                {p.name} ({p.apy}% APY)
                                            </option>
                                        ))
                                    )}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-white/60 uppercase tracking-wider">Token</label>
                                <select
                                    value={selectedToken}
                                    onChange={(e) => setSelectedToken(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary/50 appearance-none"
                                    disabled={isLoadingProtocols || availableTokens.length === 0}
                                >
                                    {availableTokens.length > 0 ? (
                                        availableTokens.map((t) => (
                                            <option key={t} value={t} className="bg-slate-900">
                                                {t}
                                            </option>
                                        ))
                                    ) : (
                                        <option>Select protocol first</option>
                                    )}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-white/60 uppercase tracking-wider">Amount</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={amount}
                                        onChange={handleAmountChange}
                                        placeholder="0.00"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-mono focus:outline-none focus:ring-1 focus:ring-primary/50"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setAmount("1000")}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-primary bg-primary/10 hover:bg-primary/20 px-3 py-1.5 rounded-lg tracking-widest uppercase transition-colors"
                                    >
                                        MAX
                                    </button>
                                </div>
                            </div>

                            {formError && (
                                <div className="flex items-center gap-2 text-rose-500 bg-rose-500/10 p-3 rounded-xl border border-rose-500/20 text-xs font-semibold">
                                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                                    <span>{formError}</span>
                                </div>
                            )}

                            <button
                                type="submit"
                                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3.5 rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg shadow-primary/20 disabled:opacity-50"
                                disabled={isLoadingProtocols}
                            >
                                Deposit Assets <ArrowRight className="w-4 h-4" />
                            </button>
                        </form>

                        {/* Auto Yield Optimization Indicator */}
                        <div className="mt-6 pt-5 border-t border-white/10">
                            <div className="flex justify-between items-end mb-2">
                                <div>
                                    <p className="text-sm font-bold text-primary">Auto Optimization</p>
                                    <p className="text-[10px] text-white/40 uppercase tracking-wider">Status: {isAutoOptimizing ? "Active" : "Paused"}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] text-white/40 uppercase font-black">Total Rewards</p>
                                    <p className="text-lg font-mono font-bold text-emerald-500">${totalRewards.toFixed(2)}</p>
                                </div>
                            </div>

                            <button
                                onClick={() => setIsAutoOptimizing(!isAutoOptimizing)}
                                className={`w-full py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${isAutoOptimizing
                                    ? "text-primary border-primary/30 bg-primary/10"
                                    : "text-white/70 border-white/15 hover:border-primary/40 hover:bg-primary/10"
                                    }`}
                            >
                                {isAutoOptimizing ? "⏹ Stop Auto-Optimization" : "▶ Start Auto-Optimization"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── BOTTOM ROW: Switch History (left) + Yield Engine (right) ── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <ActivityLog events={switchEvents} />

                <div className="space-y-6">
                    <SimulationRunner
                        walletAddress="0x70179c5ba2cffb01561e70b7f196e4d454d92976" // Mock address for simulation
                        onSimulationComplete={handleSimulationUpdate}
                        onAutoOptimizationStart={() => setIsAutoOptimizing(true)}
                        onAutoOptimizationStop={() => setIsAutoOptimizing(false)}
                        autoStart={isAutoOptimizing}
                    />
                </div>
            </div>

        </div>
    );
}
