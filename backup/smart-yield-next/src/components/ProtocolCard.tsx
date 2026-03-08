'use client';

import { Protocol } from "@/lib/protocols";
import { ArrowUpRight, Shield, AlertTriangle, Zap as ZapIcon } from "lucide-react";

interface ProtocolCardProps {
    protocol: Protocol;
    isActive?: boolean;
    isRecommended?: boolean;
    onSelect?: (protocol: Protocol) => void;
}

const riskIcons = {
    low: <Shield className="w-3.5 h-3.5" />,
    medium: <AlertTriangle className="w-3.5 h-3.5" />,
    high: <ZapIcon className="w-3.5 h-3.5" />,
};

export default function ProtocolCard({ protocol, isActive, isRecommended, onSelect }: ProtocolCardProps) {
    return (
        <button
            onClick={() => onSelect?.(protocol)}
            className={`glass-card text-left p-5 relative overflow-hidden group transition-all duration-300 ${isActive ? "ring-2 ring-purple-500/50 bg-purple-500/5" : ""
                } ${isRecommended ? "ring-1 ring-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.1)]" : ""}`}
        >
            {isRecommended && !isActive && (
                <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-bl-lg uppercase tracking-wider">
                    Best APY
                </div>
            )}
            {isActive && (
                <div className="absolute top-0 right-0 bg-purple-500 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-bl-lg uppercase tracking-wider">
                    Active
                </div>
            )}

            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                    <span className="text-2xl animate-float" style={{ animationDelay: `${Math.random()}s` }}>
                        {protocol.icon}
                    </span>
                    <div>
                        <h3 className="font-bold text-white group-hover:text-purple-300 transition-colors">{protocol.name}</h3>
                        <p className="text-[10px] text-white/40 uppercase tracking-widest font-semibold">{protocol.chain} · {protocol.category}</p>
                    </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>

            <div className="grid grid-cols-2 gap-4 mt-5">
                <div>
                    <p className="text-[10px] uppercase tracking-wider text-white/30 mb-1 font-bold">APY</p>
                    <p className={`text-xl font-black font-mono ${isRecommended ? "text-emerald-400" : "text-purple-400"}`}>
                        {protocol.apy}%
                    </p>
                </div>
                <div>
                    <p className="text-[10px] uppercase tracking-wider text-white/30 mb-1 font-bold">TVL</p>
                    <p className="text-sm font-bold text-white/70 mt-1">{protocol.tvl}</p>
                </div>
            </div>

            <div className="flex items-center gap-1.5 mt-4 pt-4 border-t border-white/[0.05]">
                <span className={protocol.risk === 'low' ? 'text-emerald-400' : protocol.risk === 'medium' ? 'text-amber-400' : 'text-rose-400'}>
                    {riskIcons[protocol.risk]}
                </span>
                <span className={`text-[10px] font-bold uppercase tracking-widest ${protocol.risk === 'low' ? 'text-emerald-400/70' : protocol.risk === 'medium' ? 'text-amber-400/70' : 'text-rose-400/70'
                    }`}>
                    {protocol.risk} risk
                </span>
            </div>
        </button>
    );
}
