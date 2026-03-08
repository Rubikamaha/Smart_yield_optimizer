'use client';

import Link from "next/link";
import { Zap, Github, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-white/[0.06] mt-24 py-12">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2.5 mb-4">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7b3fe4] to-[#a855f7] flex items-center justify-center">
                                <Zap className="w-5 h-5 text-white" />
                            </div>
                            <p className="text-base font-bold text-white">
                                <span className="gradient-text">CRE</span> Yield Optimizer
                            </p>
                        </div>
                        <p className="text-sm text-white/40 leading-relaxed max-w-xs">
                            Automated DeFi yield optimization powered by Chainlink Runtime Environment. Maximize returns across top protocols seamlessly.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-white/30 mb-4">Product</h4>
                        <ul className="space-y-3">
                            {[
                                { href: "/dashboard", label: "Dashboard" },
                                { href: "/yields", label: "Live Yields" },
                                { href: "/deposit", label: "Deposit" },
                                { href: "/settings", label: "Settings" },
                            ].map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} className="text-sm text-white/50 hover:text-white transition-colors">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-white/30 mb-4">Resources</h4>
                        <ul className="space-y-3">
                            {[
                                { href: "/about", label: "About" },
                                { href: "#", label: "Documentation" },
                                { href: "#", label: "Chainlink CRE" },
                                { href: "#", label: "DeFiLlama Data" },
                            ].map((l) => (
                                <li key={l.label}>
                                    <Link href={l.href} className="text-sm text-white/50 hover:text-white transition-colors">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/[0.05]">
                    <p className="text-xs text-white/25 font-mono">
                        © 2024 CRE Yield Optimizer. Built on Ethereum.
                    </p>
                    <div className="flex items-center gap-4 mt-4 md:mt-0">
                        <a href="#" className="text-white/30 hover:text-white transition-colors"><Github className="w-4 h-4" /></a>
                        <a href="#" className="text-white/30 hover:text-white transition-colors"><Twitter className="w-4 h-4" /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
