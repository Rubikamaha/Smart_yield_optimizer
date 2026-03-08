import { useState } from "react";
import { useAccount, useDisconnect, useNetwork } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Settings, Wallet, Bell, Sliders, Info, Copy, Check } from "lucide-react";

// Reusable toggle component
function Toggle({
    checked,
    onChange,
}: {
    checked: boolean;
    onChange: (v: boolean) => void;
}) {
    return (
        <label className="toggle">
            <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
            <span className="toggle-slider" />
        </label>
    );
}

// Reusable settings section card
function SettingsSection({
    icon: Icon,
    title,
    children,
}: {
    icon: React.ElementType;
    title: string;
    children: React.ReactNode;
}) {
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
    const { chain } = useNetwork();

    // Notification preferences
    const [notifyApyDrop, setNotifyApyDrop] = useState(true);
    const [notifySwitch, setNotifySwitch] = useState(true);
    const [notifyGas, setNotifyGas] = useState(false);

    // Trading preferences
    const [slippage, setSlippage] = useState("0.5");
    const [autoSwitch, setAutoSwitch] = useState(true);
    const [apyThreshold, setApyThreshold] = useState("0.5");

    // Copy address
    const [copied, setCopied] = useState(false);
    const copyAddress = () => {
        if (address) {
            navigator.clipboard.writeText(address);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const truncate = (addr: string) =>
        `${addr.slice(0, 8)}...${addr.slice(-6)}`;

    return (
        <div className="min-h-screen bg-[#080808] pt-24 px-6 pb-16">
            <div className="orb orb-purple w-[400px] h-[400px] top-0 left-0 opacity-15 fixed pointer-events-none" />

            <div className="max-w-3xl mx-auto relative z-10">
                {/* Header */}
                <div className="mb-10">
                    <div className="section-label mb-4 w-fit">
                        <Settings className="w-3 h-3" />
                        Preferences
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-3">
                        <span className="gradient-text">Settings</span>
                    </h1>
                    <p className="text-white/40 text-lg">Customize your yield optimization experience.</p>
                </div>

                <div className="space-y-5">
                    {/* Wallet */}
                    <SettingsSection icon={Wallet} title="Wallet">
                        {isConnected && address ? (
                            <div className="space-y-4">
                                {/* Address */}
                                <div className="flex items-center justify-between p-4 bg-white/[0.03] rounded-xl border border-white/[0.07]">
                                    <div>
                                        <p className="text-xs text-white/40 uppercase tracking-wider mb-1">Connected Address</p>
                                        <p className="font-mono text-white font-medium">{truncate(address)}</p>
                                    </div>
                                    <button
                                        onClick={copyAddress}
                                        className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
                                    >
                                        {copied ? (
                                            <Check className="w-4 h-4 text-emerald-400" />
                                        ) : (
                                            <Copy className="w-4 h-4 text-white/50" />
                                        )}
                                    </button>
                                </div>

                                {/* Network */}
                                <div className="flex items-center justify-between p-4 bg-white/[0.03] rounded-xl border border-white/[0.07]">
                                    <div>
                                        <p className="text-xs text-white/40 uppercase tracking-wider mb-1">Network</p>
                                        <p className="text-white font-medium flex items-center gap-2">
                                            <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                                            {chain?.name ?? "Unknown"}
                                        </p>
                                    </div>
                                    <ConnectButton chainStatus="icon" showBalance={false} />
                                </div>

                                {/* Disconnect */}
                                <button
                                    onClick={() => disconnect()}
                                    className="w-full py-3 rounded-xl border border-rose-500/20 bg-rose-500/5 text-rose-400 text-sm font-semibold hover:bg-rose-500/10 transition-colors"
                                >
                                    Disconnect Wallet
                                </button>
                            </div>
                        ) : (
                            <div className="text-center py-6">
                                <p className="text-white/40 text-sm mb-4">No wallet connected</p>
                                <ConnectButton />
                            </div>
                        )}
                    </SettingsSection>

                    {/* Optimization Preferences */}
                    <SettingsSection icon={Sliders} title="Optimization Preferences">
                        {/* Auto Switch Toggle */}
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-white">Auto-Switch</p>
                                <p className="text-xs text-white/40 mt-0.5">Automatically move funds to highest APY protocol</p>
                            </div>
                            <Toggle checked={autoSwitch} onChange={setAutoSwitch} />
                        </div>

                        {/* APY Threshold */}
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-white">Switch Threshold</p>
                                <p className="text-xs text-white/40 mt-0.5">Minimum APY improvement to trigger a switch</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    value={apyThreshold}
                                    onChange={(e) => setApyThreshold(e.target.value)}
                                    step="0.1"
                                    className="w-20 poly-input text-center py-2 px-3 text-sm"
                                    disabled={!autoSwitch}
                                />
                                <span className="text-white/40 text-sm font-mono">%</span>
                            </div>
                        </div>

                        {/* Slippage */}
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-white">Slippage Tolerance</p>
                                <p className="text-xs text-white/40 mt-0.5">Max allowed slippage on swaps</p>
                            </div>
                            <div className="flex items-center gap-1">
                                {["0.1", "0.5", "1.0"].map((v) => (
                                    <button
                                        key={v}
                                        onClick={() => setSlippage(v)}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${slippage === v
                                                ? "bg-purple-500 text-white"
                                                : "bg-white/5 text-white/50 hover:bg-white/10"
                                            }`}
                                    >
                                        {v}%
                                    </button>
                                ))}
                            </div>
                        </div>
                    </SettingsSection>

                    {/* Notifications */}
                    <SettingsSection icon={Bell} title="Notifications">
                        {[
                            {
                                label: "APY Drop Alert",
                                desc: "Alert when APY drops more than 1%",
                                value: notifyApyDrop,
                                set: setNotifyApyDrop,
                            },
                            {
                                label: "Auto-Switch Events",
                                desc: "Notify when funds are moved to a new protocol",
                                value: notifySwitch,
                                set: setNotifySwitch,
                            },
                            {
                                label: "High Gas Warning",
                                desc: "Warn when gas fees exceed $10",
                                value: notifyGas,
                                set: setNotifyGas,
                            },
                        ].map((item) => (
                            <div key={item.label} className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-semibold text-white">{item.label}</p>
                                    <p className="text-xs text-white/40 mt-0.5">{item.desc}</p>
                                </div>
                                <Toggle checked={item.value} onChange={item.set} />
                            </div>
                        ))}
                    </SettingsSection>

                    {/* App Info */}
                    <SettingsSection icon={Info} title="App Info">
                        {[
                            { label: "Version", value: "1.0.0" },
                            { label: "Data Source", value: "DeFiLlama API" },
                            { label: "Automation", value: "Chainlink CRE" },
                            { label: "Network", value: "Ethereum Mainnet + Sepolia" },
                        ].map((item) => (
                            <div
                                key={item.label}
                                className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0"
                            >
                                <p className="text-sm text-white/40">{item.label}</p>
                                <p className="text-sm text-white font-medium">{item.value}</p>
                            </div>
                        ))}
                    </SettingsSection>
                </div>
            </div>
        </div>
    );
}
