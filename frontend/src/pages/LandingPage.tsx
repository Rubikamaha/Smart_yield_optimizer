import { Link } from "react-router-dom";
import { ArrowRight, Zap, BarChart3, Shield, RefreshCw, TrendingUp, Lock, Activity } from "lucide-react";

// Stats shown under the hero headline
const stats = [
    { value: "$12.4B+", label: "Total Value Locked" },
    { value: "5", label: "Protocols Monitored" },
    { value: "24/7", label: "Auto Optimization" },
    { value: "~7.5%", label: "Avg Annual Yield" },
];

// Protocol feature cards
const protocols = [
    { name: "Aave V3", apy: "5.82%", tvl: "$12.4B", risk: "Low", color: "#00c2ff", icon: "🔷" },
    { name: "Compound V3", apy: "4.91%", tvl: "$3.2B", risk: "Low", color: "#00d395", icon: "🟢" },
    { name: "Lido", apy: "3.95%", tvl: "$33.1B", risk: "Low", color: "#5589ff", icon: "🔵" },
    { name: "Curve V3", apy: "6.23%", tvl: "$1.8B", risk: "Medium", color: "#f00", icon: "🔴" },
    { name: "Yearn V3", apy: "7.15%", tvl: "$450M", risk: "Medium", color: "#a855f7", icon: "💎" },
];

// How it works steps
const steps = [
    {
        icon: Shield,
        title: "Connect Wallet",
        desc: "Link your Web3 wallet securely using MetaMask, WalletConnect, or Coinbase Wallet.",
    },
    {
        icon: BarChart3,
        title: "Deposit Assets",
        desc: "Choose a protocol and deposit USDC, ETH, DAI or other supported tokens.",
    },
    {
        icon: RefreshCw,
        title: "Auto-Switch",
        desc: "Chainlink CRE monitors APYs 24/7 and automatically moves funds to the highest-yielding protocol.",
    },
    {
        icon: TrendingUp,
        title: "Earn More",
        desc: "Rewards are claimed and held in your wallet on every switch. Watch your yield grow.",
    },
];

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-[#080808] overflow-x-hidden">
            {/* ===== HERO ===== */}
            <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-16">
                {/* Background orbs */}
                <div className="orb orb-purple w-[700px] h-[700px] top-[-200px] left-1/2 -translate-x-1/2 opacity-40" />
                <div className="orb orb-pink w-[400px] h-[400px] bottom-0 right-[-100px] opacity-30" />

                <div className="relative z-10 max-w-5xl mx-auto">
                    {/* Label */}
                    <div className="section-label mx-auto mb-8 w-fit animate-fade-up">
                        <Zap className="w-3 h-3" />
                        Powered by Chainlink CRE
                    </div>

                    {/* Headline */}
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 animate-fade-up delay-100 leading-[1.05]">
                        Maximize Your{" "}
                        <span className="gradient-text glow-text">DeFi Yield.</span>
                        <br />
                        Automatically.
                    </h1>

                    {/* Subheading */}
                    <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 animate-fade-up delay-200 leading-relaxed">
                        Deposit once. Our automation constantly monitors Aave, Compound, Lido, Curve, and Yearn — switching your funds to the highest APY in real time.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-up delay-300">
                        <Link to="/deposit">
                            <button className="btn-primary text-base">
                                Start Earning <ArrowRight className="w-5 h-5" />
                            </button>
                        </Link>
                        <Link to="/dashboard">
                            <button className="btn-outline text-base">
                                View Dashboard
                            </button>
                        </Link>
                    </div>

                    {/* Stats Row */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 animate-fade-up delay-400">
                        {stats.map((s) => (
                            <div key={s.label} className="stat-card text-center">
                                <p className="text-2xl md:text-3xl font-black text-white mb-1">{s.value}</p>
                                <p className="text-xs text-white/40 uppercase tracking-wider font-medium">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== PROTOCOLS SECTION ===== */}
            <section className="relative py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-14">
                        <div className="section-label mx-auto mb-6 w-fit">
                            <Activity className="w-3 h-3" />
                            Live Protocols
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                            The rails behind{" "}
                            <span className="gradient-text">real yield</span>
                        </h2>
                        <p className="text-white/40 text-lg max-w-xl mx-auto">
                            We monitor the top 5 DeFi protocols with billions in TVL and automatically route your funds to the best APY.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {protocols.map((p) => (
                            <div key={p.name} className="feature-card group">
                                <div className="flex items-start justify-between mb-6">
                                    <div className="text-4xl animate-float" style={{ animationDelay: `${Math.random() * 2}s` }}>
                                        {p.icon}
                                    </div>
                                    <span
                                        className="badge"
                                        style={{
                                            background: `${p.color}15`,
                                            color: p.color,
                                            border: `1px solid ${p.color}30`,
                                        }}
                                    >
                                        {p.risk} Risk
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                                    {p.name}
                                </h3>
                                <div className="flex items-end justify-between mt-4">
                                    <div>
                                        <p className="text-3xl font-black" style={{ color: p.color }}>{p.apy}</p>
                                        <p className="text-xs text-white/30 uppercase tracking-wider mt-1">Annual APY</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-lg font-bold text-white/70">{p.tvl}</p>
                                        <p className="text-xs text-white/30 uppercase tracking-wider mt-1">TVL</p>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* CTA Card */}
                        <div className="feature-card flex flex-col items-center justify-center text-center group cursor-pointer" onClick={() => window.location.href = '/yields'}>
                            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <TrendingUp className="w-8 h-8 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">View All Live Yields</h3>
                            <p className="text-white/40 text-sm mb-4">53+ production-ready pools from DeFiLlama</p>
                            <Link to="/yields" className="btn-primary text-sm py-2 px-5">
                                Explore <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== HOW IT WORKS ===== */}
            <section className="relative py-24 px-6">
                <div className="orb orb-purple w-[500px] h-[500px] left-[-200px] opacity-20" />
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center mb-14">
                        <div className="section-label mx-auto mb-6 w-fit">
                            <Lock className="w-3 h-3" />
                            How It Works
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-white">
                            Four steps to{" "}
                            <span className="gradient-text">higher yield</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {steps.map((step, i) => (
                            <div key={step.title} className="relative">
                                {i < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-purple-500/30 to-transparent z-0" />
                                )}
                                <div className="feature-card text-center relative z-10">
                                    <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mx-auto mb-4">
                                        <step.icon className="w-7 h-7 text-purple-400" />
                                    </div>
                                    <div className="text-xs font-black text-purple-500/60 uppercase tracking-widest mb-2">
                                        Step {i + 1}
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                                    <p className="text-sm text-white/40 leading-relaxed">{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CTA BANNER ===== */}
            <section className="py-24 px-6">
                <div className="max-w-4xl mx-auto">
                    <div className="relative rounded-3xl overflow-hidden p-12 text-center border border-purple-500/20"
                        style={{ background: "linear-gradient(135deg, rgba(123,63,228,0.15) 0%, rgba(168,85,247,0.08) 100%)" }}>
                        {/* Glow */}
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-transparent" />
                        <div className="orb orb-purple w-[400px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30" />

                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                                Ready to earn more?
                            </h2>
                            <p className="text-white/50 text-lg mb-8 max-w-xl mx-auto">
                                Connect your wallet and start letting your assets work harder. No custody. No lock-ups.
                            </p>
                            <div className="flex flex-wrap items-center justify-center gap-4">
                                <Link to="/deposit">
                                    <button className="btn-primary text-base">
                                        Launch App <ArrowRight className="w-5 h-5" />
                                    </button>
                                </Link>
                                <Link to="/about">
                                    <button className="btn-outline text-base">Learn More</button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
