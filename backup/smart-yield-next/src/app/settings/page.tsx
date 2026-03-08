'use client';

import { useState } from "react";
import { useAccount, useDisconnect } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Settings, Wallet, Bell, Sliders, Info, Copy, Check } from "lucide-react";

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void; }) {
    return (
        <label className="toggle">
            <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
            <span className="toggle-slider" />
        </label>
    );
}

function SettingsSection({ icon: Icon, title, children }: { icon: any; title: string; children: React.ReactNode; }) {
    return (
        <div className="glass-card p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-purple-400" />
                </div>
                <h2 className="text-lg font-bold text-white">{title}</h2>
            </div>
            <div className="space-y-5">{children}</div>
        </div>
    );
}

export default function SettingsPage() {
    const { address, isConnected } = useAccount();
    const { disconnect } = useDisconnect();

    const [notifyApyDrop, setNotifyApyDrop] = useState(true);
    const [notifySwitch, setNotifySwitch] = useState(true);
    const [autoSwitch, setAutoSwitch] = useState(true);
    const [copied, setCopied] = useState(false);

    const copyAddress = () => {
        if (address) {
            navigator.clipboard.writeText(address);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="min-h-screen pt-24 px-6 pb-16">
            <div className="max-w-3xl mx-auto relative z-10">
                <div className="mb-10">
                    <div className="section-label mb-4 w-fit"><Settings className="w-3 h-3" /> Preferences </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-3"><span className="gradient-text">Settings</span></h1>
                </div>

                <div className="space-y-5">
                    <SettingsSection icon={Wallet} title="Wallet">
                        {isConnected ? (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-white/[0.03] rounded-xl border border-white/[0.07]">
                                    <div>
                                        <p className="text-xs text-white/40 uppercase tracking-wider mb-1">Connected Address</p>
                                        <p className="font-mono text-white text-sm">{address}</p>
                                    </div>
                                    <button onClick={copyAddress} className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10">
                                        {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/50" />}
                                    </button>
                                </div>
                                <button onClick={() => disconnect()} className="w-full py-3 rounded-xl border border-rose-500/20 bg-rose-500/5 text-rose-400 font-semibold text-sm">Disconnect Wallet</button>
                            </div>
                        ) : (
                            <div className="text-center py-6">
                                <ConnectButton />
                            </div>
                        )}
                    </SettingsSection>

                    <SettingsSection icon={Sliders} title="Optimization">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-white">Auto-Switch</p>
                                <p className="text-xs text-white/40 mt-0.5">Automatically move funds to highest APY protocol</p>
                            </div>
                            <Toggle checked={autoSwitch} onChange={setAutoSwitch} />
                        </div>
                    </SettingsSection>

                    <SettingsSection icon={Bell} title="Notifications">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-white">APY Drop Alerts</p>
                            <Toggle checked={notifyApyDrop} onChange={setNotifyApyDrop} />
                        </div>
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-white">Auto-Switch Events</p>
                            <Toggle checked={notifySwitch} onChange={setNotifySwitch} />
                        </div>
                    </SettingsSection>
                </div>
            </div>
        </div>
    );
}
