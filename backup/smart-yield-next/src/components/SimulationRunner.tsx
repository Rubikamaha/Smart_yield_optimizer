'use client';

import { useState } from "react";
import { Play, Pause, Zap, ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";

interface SimulationRunnerProps {
    walletAddress: string | null;
    onSimulationComplete: (result: any) => void;
    onAutoOptimizationStart: () => void;
    onAutoOptimizationStop: () => void;
}

export default function SimulationRunner({
    walletAddress,
    onSimulationComplete,
    onAutoOptimizationStart,
    onAutoOptimizationStop,
}: SimulationRunnerProps) {
    const [isAutoActive, setIsAutoActive] = useState(false);
    const [logs, setLogs] = useState<string[]>([]);

    const addLog = (msg: string) => {
        setLogs(prev => [msg, ...prev].slice(0, 5));
    };

    const toggleAuto = () => {
        if (!walletAddress) {
            addLog("⚠️ Connect wallet to enable automation.");
            return;
        }

        if (isAutoActive) {
            setIsAutoActive(false);
            onAutoOptimizationStop();
            addLog("🛑 Automation node stopped.");
        } else {
            setIsAutoActive(true);
            onAutoOptimizationStart();
            addLog("🚀 CRE Automation Node started...");
            simulateInsight();
        }
    };

    const simulateInsight = async () => {
        if (!isAutoActive) return;

        // Simulate a recurring insight every 15s
        addLog("🔍 Scanning for yield improvements...");

        setTimeout(() => {
            const protocols = ["Aave", "Compound", "Yearn", "Lido", "Curve"];
            const best = protocols[Math.floor(Math.random() * protocols.length)];
            addLog(`✅ Best opportunity confirmed on ${best}`);

            onSimulationComplete({
                protocol: best,
                previousProtocol: protocols[Math.floor(Math.random() * protocols.length)],
                rewards: Math.random() * 0.005
            });
        }, 3000);
    };

    return (
        <div className="glass-card p-6 md:p-8">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                        <Zap className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white">Yield Engine</h3>
                        <p className="text-[10px] text-white/40 uppercase tracking-widest font-semibold">Production Node Cluster</p>
                    </div>
                </div>

                <button
                    onClick={toggleAuto}
                    className={`relative group h-10 px-6 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] transition-all overflow-hidden ${isAutoActive ? "text-purple-400 border border-purple-500/30" : "bg-white text-black"
                        }`}
                >
                    <span className="relative z-10 flex items-center gap-2">
                        {isAutoActive ? <><Pause className="w-3.5 h-3.5" /> Stop Node</> : <><Play className="w-3.5 h-3.5" /> Start Node</>}
                    </span>
                    {isAutoActive && (
                        <div className="absolute inset-0 bg-purple-500/10 animate-pulse" />
                    )}
                </button>
            </div>

            <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center mt-0.5">
                        <ShieldAlert className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-white mb-1">Status: {isAutoActive ? 'ACTIVE' : 'IDLE'}</p>
                        <p className="text-[10px] text-white/30 leading-relaxed uppercase tracking-wider font-semibold">
                            Chainlink Oracle verified production cluster running in {isAutoActive ? 'HOT' : 'COLD'} mode.
                        </p>
                    </div>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] min-h-[140px]">
                    <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2">
                        <p className="text-[10px] font-black text-white/50 uppercase tracking-widest">Engine Logs</p>
                        <div className="flex gap-1">
                            <div className={`w-1 h-1 rounded-full ${isAutoActive ? 'bg-emerald-400 animate-pulse' : 'bg-white/20'}`} />
                            <div className={`w-1 h-1 rounded-full ${isAutoActive ? 'bg-emerald-400 animate-pulse delay-100' : 'bg-white/20'}`} />
                        </div>
                    </div>

                    <div className="space-y-2">
                        {logs.length === 0 ? (
                            <p className="text-[10px] font-mono text-white/10 uppercase tracking-widest pt-4">No active logs...</p>
                        ) : (
                            logs.map((log, i) => (
                                <p key={i} className="text-[10px] font-mono text-white/50 leading-tight border-l-2 border-purple-500/30 pl-3">
                                    {log}
                                </p>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
