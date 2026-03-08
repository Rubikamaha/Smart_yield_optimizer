/**
 * SimulationRunner Component
 * Handles running the DeFi yield optimization simulation in AUTO mode
 * Automatically switches to higher APY protocols and shows history
 */

import React, { useState, useRef, useEffect } from 'react';
import { runSimulation } from '../lib/api';

interface SimulationResult {
  protocol: string;
  apy: number;
  rewards: number;
  previousProtocol: string;
  walletAddress?: string;
}

interface SwitchHistory {
  id: string;
  timestamp: Date;
  fromProtocol: string;
  toProtocol: string;
  rewards: number;
}

interface SimulationRunnerProps {
  walletAddress: string | null;
  onSimulationComplete: (result: SimulationResult) => void;
  onAutoOptimizationStart?: () => void;
  onAutoOptimizationStop?: () => void;
  autoStart?: boolean;
}

export default function SimulationRunner({
  walletAddress,
  onSimulationComplete,
  onAutoOptimizationStart,
  onAutoOptimizationStop,
  autoStart = false,
}: SimulationRunnerProps) {
  const [isAutoRunning, setIsAutoRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [switchHistory, setSwitchHistory] = useState<SwitchHistory[]>([]);
  const [switchCount, setSwitchCount] = useState(0);
  const [totalRewards, setTotalRewards] = useState(0);
  const autoIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const [lastProtocol, setLastProtocol] = useState<string | null>(null);

  // Run simulation once when in auto mode
  const runAutoSimulation = async () => {
    if (!walletAddress) {
      setError('Wallet disconnected. Stopping auto-optimization.');
      setIsAutoRunning(false);
      return;
    }

    try {
      setError(null);
      console.log('⏱️ Auto-simulation running...');
      const simulationResult = await runSimulation(walletAddress);

      // Check if protocol changed
      if (lastProtocol && lastProtocol !== simulationResult.protocol) {
        // Protocol switched!
        const switchEvent: SwitchHistory = {
          id: `switch-${Date.now()}`,
          timestamp: new Date(),
          fromProtocol: simulationResult.previousProtocol,
          toProtocol: simulationResult.protocol,
          rewards: simulationResult.rewards,
        };

        setSwitchHistory((prev) => [switchEvent, ...prev]);
        setSwitchCount((prev) => prev + 1);
        setTotalRewards((prev) => prev + simulationResult.rewards);

        console.log(`✓ AUTO-SWITCHED: ${simulationResult.previousProtocol} → ${simulationResult.protocol}`);
        onSimulationComplete(simulationResult);
      }

      // Update last protocol
      setLastProtocol(simulationResult.protocol);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Simulation failed';
      console.error('Auto-simulation error:', errorMessage);
      // Don't stop on error, keep trying
    }
  };

  // Start auto-optimization
  const handleStartAutoOptimization = async () => {
    if (!walletAddress) {
      setError('Please connect your wallet first');
      return;
    }

    setError(null);
    setSwitchHistory([]);
    setSwitchCount(0);
    setTotalRewards(0);
    setLastProtocol(null);

    // Run first simulation immediately
    await runAutoSimulation();

    // Then run every 15 seconds
    setIsAutoRunning(true);
    onAutoOptimizationStart?.();
    autoIntervalRef.current = setInterval(() => {
      runAutoSimulation();
    }, 15000); // 15 seconds

    console.log('🚀 Auto-Optimization Started!');
  };

  // Stop auto-optimization
  const handleStopAutoOptimization = () => {
    if (autoIntervalRef.current) {
      clearInterval(autoIntervalRef.current);
      autoIntervalRef.current = null;
    }
    setIsAutoRunning(false);
    onAutoOptimizationStop?.();
    console.log('⏹️ Auto-Optimization Stopped');
  };

  // Effect to sync with autoStart prop
  useEffect(() => {
    if (autoStart && !isAutoRunning) {
      handleStartAutoOptimization();
    } else if (!autoStart && isAutoRunning) {
      handleStopAutoOptimization();
    }
  }, [autoStart]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (autoIntervalRef.current) {
        clearInterval(autoIntervalRef.current);
      }
    };
  }, []);

  const resetHistory = () => {
    setSwitchHistory([]);
    setSwitchCount(0);
    setTotalRewards(0);
    setLastProtocol(null);
    setError(null);
  };

  return (
    <div className="simulation-runner">
      {!isAutoRunning ? (
        <div className="simulation-start">
          <h3>Auto Yield Optimization</h3>
          <p>Automatically switch to better APY protocols</p>

          <button
            onClick={handleStartAutoOptimization}
            disabled={!walletAddress}
            className="btn-start-auto"
          >
            {walletAddress ? 'Start Auto-Optimization' : 'Connect Wallet First'}
          </button>

          {error && <div className="simulation-error">{error}</div>}

          {!walletAddress && (
            <div className="simulation-warning">
              ⚠ Please connect your wallet first
            </div>
          )}
        </div>
      ) : (
        <div className="simulation-running">
          <div className="running-header">
            <span className="pulse-dot"></span>
            <h3>Auto-Optimization Running</h3>
            <button onClick={handleStopAutoOptimization} className="btn-stop">
              Stop
            </button>
          </div>

          <div className="stats">
            <div className="stat-item">
              <span className="stat-label">Automatic Switches</span>
              <span className="stat-value">{switchCount}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Total Rewards Earned</span>
              <span className="stat-value">${totalRewards.toFixed(2)}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Status</span>
              <span className="stat-value checking">Checking every 15s...</span>
            </div>
          </div>

          {error && <div className="simulation-error">{error}</div>}

          {/* Switch History */}
          {switchHistory.length > 0 && (
            <div className="switch-history">
              <h4>📋 Switch History</h4>
              <div className="history-list">
                {switchHistory.map((switchEvent) => (
                  <div key={switchEvent.id} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border-l-4 border-emerald-500/50 hover:bg-white/10 transition-colors group">
                    <div className="text-[10px] font-bold text-white/40 font-mono min-w-[60px]">
                      {switchEvent.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <div className="flex-1 flex items-center gap-2 font-bold text-xs">
                      <span className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/10">{switchEvent.fromProtocol}</span>
                      <span className="text-emerald-500 group-hover:translate-x-1 transition-transform">→</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/10">{switchEvent.toProtocol}</span>
                    </div>
                    <div className="text-xs font-bold text-emerald-500 min-w-[70px] text-right">
                      +${switchEvent.rewards.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleStopAutoOptimization}
            className="w-full py-4 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 font-bold rounded-2xl border border-rose-500/20 transition-all active:scale-95 text-sm uppercase tracking-widest mt-4"
          >
            Stop Auto-Optimization
          </button>
        </div>
      )}
    </div>
  );
}
