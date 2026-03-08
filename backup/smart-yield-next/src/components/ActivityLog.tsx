'use client';

import { SwitchEvent } from "@/lib/protocols";
import { History, ArrowRight, Info } from "lucide-react";

interface ActivityLogProps {
    events: SwitchEvent[];
}

export default function ActivityLog({ events }: ActivityLogProps) {
    return (
        <div className="glass-card p-6 md:p-8">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                        <History className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white">Activity Log</h3>
                        <p className="text-[10px] text-white/40 uppercase tracking-widest font-semibold">Protocol Switches</p>
                    </div>
                </div>
                <div className="badge badge-purple">{events.length} Events</div>
            </div>

            {events.length === 0 ? (
                <div className="text-center py-10 px-6 border border-dashed border-white/10 rounded-2xl bg-white/[0.01]">
                    <Info className="w-8 h-8 text-white/10 mx-auto mb-3" />
                    <p className="text-sm text-white/30 italic">No activity recorded yet. Deposit funds to start the monitoring.</p>
                </div>
            ) : (
                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                    {events.slice().reverse().map((event) => (
                        <div key={event.id} className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-purple-500/20 transition-colors group">
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-bold text-white/40 uppercase tracking-wider">{event.fromProtocol}</span>
                                    <ArrowRight className="w-3 h-3 text-purple-500" />
                                    <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">{event.toProtocol}</span>
                                </div>
                                <span className="text-[10px] font-mono text-white/20">
                                    {new Date(event.timestamp).toLocaleTimeString()}
                                </span>
                            </div>

                            <p className="text-sm text-white/70 mb-3 leading-relaxed">
                                {event.reason}
                            </p>

                            <div className="flex items-center justify-between pt-3 border-t border-white/[0.05]">
                                <div className="flex items-center gap-1.5">
                                    <span className="text-[10px] text-white/30 uppercase tracking-widest font-bold">Rewards</span>
                                    <span className="text-emerald-400 font-mono text-xs font-bold">+${event.rewardsClaimed.toFixed(6)}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <span className="text-xs font-bold text-emerald-400">{event.toApy}% APY</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
