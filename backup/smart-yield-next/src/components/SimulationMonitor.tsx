'use client';

import { Investment, Protocol } from "@/lib/protocols";
import { Activity, Play, Pause, TrendingUp, RefreshCw } from "lucide-react";

interface SimulationMonitorProps {
    investment: Investment | null;
    protocols: Protocol[];
    switchEvents: any[];
    isSimulating: boolean;
    onToggleSimulation: () => void;
    totalRewards: number;
}

export default function SimulationMonitor({
    investment,
    protocols,
    isSimulating,
    onToggleSimulation,
    totalRewards
}: SimulationMonitorProps) {

    const currentProtocol = investment ? protocols.find(p => p.id === investment.protocolId) : null;

    return (
        <div className="glass-card p-6 md:p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/10 rounded-full blur-[80px] -mr-20 -mt-20 pointer-events-none" />

            <div className="flex items-center justify-between mb-8 relative z-10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                        <Activity className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white">Live Monitor</h3>
                        <p className="text-[10px] text-white/40 uppercase tracking-widest font-semibold">Chainlink CRE Node</p>
                    </div>
                </div>

                <button
                    onClick={onToggleSimulation}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-widest transition-all ${isSimulating
                            ? "bg-rose-500/10 text-rose-500 border border-rose-500/20"
                            : "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                        }`}
                >
                    {isSimulating ? <><Pause className="w-3.5 h-3.5" /> Stop Node</> : <><Play className="w-3.5 h-3.5" /> Start Node</>}
                </button>
            </div>

            {!investment ? (
                <div className="text-center py-8">
                    <RefreshCw className="w-8 h-8 text-white/10 mx-auto mb-3 animate-spin duration-[3s]" />
                    <p className="text-sm text-white/30 italic">Connect wallet and deposit to track real-time yield optimization.</p>
                </div>
            ) : (
                <div className="space-y-8 relative z-10">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                            <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold mb-2">Current Protocol</p>
                            <div className="flex items-center gap-2">
                                <span className="text-2xl">{currentProtocol?.icon}</span>
                                <span className="text-lg font-bold text-white">{currentProtocol?.name || "Initializing..."}</span>
                            </div>
                        </div>
                        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                            <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold mb-2">Total Rewards</p>
                            <p className="text-2xl font-black text-emerald-400 font-mono">${totalRewards.toFixed(6)}</p>
                        </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/20">
                        <div className="flex items-center justify-between mb-4">
                            <p className="text-[10px] text-purple-300 uppercase tracking-widest font-black">Live APY Tracking</p>
                            <TrendingUp className="w-4 h-4 text-purple-400" />
                        </div>
                        <div className="flex items-end gap-2">
                            <p className="text-4xl font-black text-white">{currentProtocol?.apy.toFixed(2)}%</p>
                            <p className="text-xs text-white/40 mb-1.5 font-bold uppercase tracking-widest">Global APY</p>
                        </div>

                        {/* Simple progress bar showing APY health */}
                        <div className="w-full h-1.5 bg-white/5 rounded-full mt-6 overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-[#7b3fe4] to-[#a855f7] transition-all duration-1000"
                                style={{ width: `${Math.min(100, (currentProtocol?.apy || 0) * 8)}%` }}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
