'use client';

import { useState, useEffect, useCallback, useRef } from "react";
import ProtocolCard from "@/components/ProtocolCard";
import SimulationMonitor from "@/components/SimulationMonitor";
import ActivityLog from "@/components/ActivityLog";
import WalletConnect from "@/components/WalletConnect";
import SimulationRunner from "@/components/SimulationRunner";
import {
    PROTOCOLS,
    Protocol,
    Investment,
    SwitchEvent,
    getBestProtocol,
    simulateApyFluctuation,
} from "@/lib/protocols";
import { Sparkles, Activity } from "lucide-react";

export default function Dashboard() {
    const [protocols, setProtocols] = useState<Protocol[]>(PROTOCOLS);
    const [selectedProtocol, setSelectedProtocol] = useState<Protocol | null>(null);
    const [investment, setInvestment] = useState<Investment | null>(null);
    const [switchEvents, setSwitchEvents] = useState<SwitchEvent[]>([]);
    const [isSimulating, setIsSimulating] = useState(false);
    const [totalRewards, setTotalRewards] = useState(0);
    const [walletAddress, setWalletAddress] = useState<string | null>(null);
    const [currentAutoProtocol, setCurrentAutoProtocol] = useState<string>("Aave");
    const [autoRewards, setAutoRewards] = useState(0);
    const [isAutoOptimizing, setIsAutoOptimizing] = useState(false);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    // Fetch real yield data from Next.js internal API
    const fetchYieldData = useCallback(async () => {
        try {
            const response = await fetch('/api/yields');
            if (response.ok) {
                const json = await response.json();
                if (json.success && json.data && json.data.length > 0) {
                    const mappedProtocols: Protocol[] = json.data.slice(0, 5).map((item: any, index: number) => {
                        const baseProtocol = PROTOCOLS[index % PROTOCOLS.length];
                        return {
                            id: item.pool.toLowerCase().replace(/\s+/g, '-'),
                            name: item.project,
                            icon: baseProtocol.icon,
                            chain: item.chain,
                            apy: item.apy,
                            apr: item.apy * 0.95,
                            tvl: item.tvlUsd >= 1e9 ? `$${(item.tvlUsd / 1e9).toFixed(1)}B` : `$${(item.tvlUsd / 1e6).toFixed(1)}M`,
                            risk: item.riskScore > 0.5 ? "high" : item.riskScore > 0.2 ? "medium" : "low",
                            category: "Yield",
                            color: baseProtocol.color,
                        };
                    });
                    setProtocols(mappedProtocols);
                }
            }
        } catch (error) {
            console.error("Dashboard fetch error:", error);
        }
    }, []);

    useEffect(() => {
        fetchYieldData();
        const pollInterval = setInterval(fetchYieldData, 30000);
        return () => clearInterval(pollInterval);
    }, [fetchYieldData]);

    const recommended = getBestProtocol(protocols);

    const handleToggleSimulation = () => {
        if (!investment && !isAutoOptimizing) {
            // Auto-populate investment if none exists to show the demo
            setInvestment({
                protocolId: protocols[0].id,
                amount: 10000,
                asset: "USDC",
                depositedAt: new Date(),
                rewards: 0
            });
        }
        setIsSimulating((prev) => !prev);
    };

    const handleSimulationComplete = (result: any) => {
        setCurrentAutoProtocol(result.protocol);
        setAutoRewards((prev) => prev + result.rewards);

        setSwitchEvents((events) => [
            ...events,
            {
                id: `sim-${Date.now()}`,
                fromProtocol: result.previousProtocol,
                toProtocol: result.protocol,
                amount: 10000,
                rewardsClaimed: result.rewards,
                reason: "Yield optimization switch triggered",
                timestamp: new Date(),
                fromApy: 0,
                toApy: 0,
            },
        ]);
    };

    const runSimulationTick = useCallback(() => {
        setProtocols((prev) => {
            const updated = simulateApyFluctuation(prev);

            setInvestment((inv) => {
                if (!inv) return inv;

                const currentProtocol = updated.find((p) => p.id === inv.protocolId);
                const best = getBestProtocol(updated);

                const rewardRate = (currentProtocol?.apy || 0) / 100 / (365 * 24 * 720);
                const newRewards = inv.rewards + inv.amount * rewardRate;

                if (best && currentProtocol && best.apy > currentProtocol.apy + 0.5 && best.id !== inv.protocolId) {
                    const claimedRewards = newRewards;

                    setSwitchEvents((events) => [
                        ...events,
                        {
                            id: `switch-${Date.now()}`,
                            fromProtocol: currentProtocol.name,
                            toProtocol: best.name,
                            amount: inv.amount,
                            rewardsClaimed: claimedRewards,
                            reason: `${best.name} APY (${best.apy}%) > ${currentProtocol.name} (${currentProtocol.apy}%)`,
                            timestamp: new Date(),
                            fromApy: currentProtocol.apy,
                            toApy: best.apy,
                        },
                    ]);

                    setTotalRewards((prev) => prev + claimedRewards);

                    return {
                        ...inv,
                        protocolId: best.id,
                        rewards: 0,
                        depositedAt: new Date(),
                    };
                }

                return { ...inv, rewards: newRewards };
            });

            return updated;
        });
    }, []);

    useEffect(() => {
        if (isSimulating || isAutoOptimizing) {
            intervalRef.current = setInterval(runSimulationTick, 5000);
        } else if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [isSimulating, isAutoOptimizing, runSimulationTick]);

    return (
        <div className="min-h-screen bg-transparent pt-32 pb-16 px-6">
            <div className="orb orb-purple w-[600px] h-[600px] top-[-100px] left-[-100px] opacity-20 fixed pointer-events-none" />

            <main className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-12">
                    <div className="section-label mb-4 w-fit">
                        <Sparkles className="w-3 h-3" />
                        Optimized by Chainlink
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
                        Yield <span className="gradient-text glow-text">Dashboard</span>
                    </h1>
                    <p className="text-white/50 text-xl max-w-2xl leading-relaxed">
                        Real-time yield optimization engine. Deposit once, let the CRE Node route your capital to the best opportunities 24/7.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Grid: Protocols & Activity */}
                    <div className="lg:col-span-2 space-y-8">
                        <section>
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white/40 flex items-center gap-2">
                                    <Activity className="w-4 h-4" /> Top Protocols
                                </h2>
                                <div className="badge badge-purple">Ethereum Mainnet</div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {protocols.map((protocol) => (
                                    <ProtocolCard
                                        key={protocol.id}
                                        protocol={protocol}
                                        isActive={investment?.protocolId === protocol.id}
                                        isRecommended={recommended?.id === protocol.id && !investment}
                                        onSelect={(p) => setSelectedProtocol(p)}
                                    />
                                ))}
                            </div>
                        </section>

                        <ActivityLog events={switchEvents} />
                    </div>

                    {/* Sidebar: Control Panel */}
                    <div className="space-y-8">
                        <WalletConnect
                            onConnect={(addr) => setWalletAddress(addr)}
                            onDisconnect={() => setWalletAddress(null)}
                        />

                        <SimulationRunner
                            walletAddress={walletAddress}
                            onSimulationComplete={handleSimulationComplete}
                            onAutoOptimizationStart={() => setIsAutoOptimizing(true)}
                            onAutoOptimizationStop={() => setIsAutoOptimizing(false)}
                        />

                        <SimulationMonitor
                            investment={isAutoOptimizing ? {
                                protocolId: protocols.find(p => p.name.includes(currentAutoProtocol))?.id || protocols[0].id,
                                amount: 10000,
                                asset: "USD",
                                depositedAt: new Date(),
                                rewards: autoRewards,
                            } : investment}
                            protocols={protocols}
                            switchEvents={switchEvents}
                            isSimulating={isAutoOptimizing || isSimulating}
                            onToggleSimulation={handleToggleSimulation}
                            totalRewards={isAutoOptimizing ? autoRewards : totalRewards}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
}
