import { Link } from "react-router-dom";
import { Zap, RefreshCw, Shield, TrendingUp, ArrowRight } from "lucide-react";

const milestones = [
    { year: "Step 1", title: "Monitor", desc: "Real-time APY data pulled from DeFiLlama across 5 top protocols every hour." },
    { year: "Step 2", title: "Analyze", desc: "Chainlink CRE compares yields and calculates if switching would be profitable after gas." },
    { year: "Step 3", title: "Switch", desc: "If a better opportunity is found (>0.5% APY improvement), funds are automatically moved." },
    { year: "Step 4", title: "Earn", desc: "Rewards are claimed and credited to your wallet on every successful switch." },
];

const techStack = [
    { icon: Zap, name: "Chainlink CRE", desc: "Off-chain computation engine for automated DeFi decisions" },
    { icon: RefreshCw, name: "DeFiLlama API", desc: "Production-grade yield data across hundreds of protocols" },
    { icon: Shield, name: "RainbowKit + Wagmi", desc: "Secure, multi-wallet Web3 connection with dark theme" },
    { icon: TrendingUp, name: "Vite + React", desc: "Lightning-fast SPA frontend with TypeScript" },
];

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-[#080808] pt-24 px-6 pb-16 overflow-x-hidden">
            <div className="orb orb-purple w-[600px] h-[600px] top-0 right-[-200px] opacity-20 fixed pointer-events-none" />

            <div className="max-w-5xl mx-auto relative z-10">
                {/* Hero */}
                <div className="text-center mb-20">
                    <div className="section-label mx-auto mb-6 w-fit">
                        <Shield className="w-3 h-3" />
                        Our Mission
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
                        DeFi yield that{" "}
                        <span className="gradient-text">works for you</span>
                    </h1>
                    <p className="text-white/50 text-xl max-w-2xl mx-auto leading-relaxed">
                        CRE Yield Optimizer eliminates the manual effort of chasing DeFi yields. We built
                        automation that monitors, decides, and executes — so you earn the most, always.
                    </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
                    {[
                        { value: "53+", label: "Monitored Pools" },
                        { value: "$50B+", label: "Protocol TVL Tracked" },
                        { value: "0.5%", label: "Switch Threshold" },
                        { value: "24/7", label: "Automated Monitoring" },
                    ].map((s) => (
                        <div key={s.label} className="stat-card text-center">
                            <p className="text-3xl font-black gradient-text mb-1">{s.value}</p>
                            <p className="text-xs text-white/40 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </div>

                {/* How CRE Works */}
                <div className="mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-black text-white">
                            How the <span className="gradient-text">automation works</span>
                        </h2>
                    </div>
                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500 via-purple-500/30 to-transparent hidden md:block" />

                        <div className="space-y-8">
                            {milestones.map((m, i) => (
                                <div key={m.title} className="flex gap-8 items-start">
                                    {/* Number */}
                                    <div className="hidden md:flex flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-[#7b3fe4] to-[#a855f7] items-center justify-center text-white font-black text-xl shadow-lg shadow-purple-500/20">
                                        {i + 1}
                                    </div>
                                    <div className="feature-card flex-1 p-6">
                                        <p className="text-xs text-purple-400 uppercase tracking-widest font-bold mb-1">{m.year}</p>
                                        <h3 className="text-xl font-bold text-white mb-2">{m.title}</h3>
                                        <p className="text-white/50 leading-relaxed">{m.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Tech Stack */}
                <div className="mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-black text-white">
                            Built with <span className="gradient-text">modern tech</span>
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {techStack.map((tech) => (
                            <div key={tech.name} className="feature-card flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center flex-shrink-0">
                                    <tech.icon className="w-6 h-6 text-purple-400" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white mb-1">{tech.name}</h3>
                                    <p className="text-sm text-white/40 leading-relaxed">{tech.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center feature-card p-12 relative overflow-hidden">
                    <div className="orb orb-purple w-[300px] h-[300px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-40" />
                    <div className="relative z-10">
                        <h2 className="text-3xl font-black text-white mb-4">Start optimizing today</h2>
                        <p className="text-white/50 mb-8 max-w-md mx-auto">
                            Connect your wallet and let the automation handle the rest.
                        </p>
                        <Link to="/deposit">
                            <button className="btn-primary">
                                Launch App <ArrowRight className="w-5 h-5" />
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
