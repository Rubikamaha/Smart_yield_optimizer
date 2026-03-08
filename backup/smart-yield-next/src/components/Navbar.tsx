'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Zap, Menu, X } from "lucide-react";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/dashboard", label: "Dashboard" },
    { href: "/yields", label: "Live Yields" },
    { href: "/deposit", label: "Deposit" },
    { href: "/about", label: "About" },
];

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 30);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? "bg-[#080808]/90 backdrop-blur-xl border-b border-white/[0.06] shadow-2xl"
                    : "bg-transparent"
                }`}
        >
            <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2.5 group">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7b3fe4] to-[#a855f7] flex items-center justify-center shadow-lg shadow-purple-500/30 group-hover:shadow-purple-500/50 transition-shadow">
                        <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <p className="text-base font-bold text-white leading-none">
                            <span className="gradient-text">CRE</span> Yield
                        </p>
                        <p className="text-[9px] text-white/30 uppercase tracking-[0.15em] font-semibold">
                            Optimizer
                        </p>
                    </div>
                </Link>

                {/* Desktop Nav Links */}
                <nav className="hidden md:flex items-center gap-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`nav-link ${pathname === link.href ? "active" : ""}`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        href="/settings"
                        className={`nav-link ${pathname === "/settings" ? "active" : ""}`}
                    >
                        Settings
                    </Link>
                </nav>

                {/* Right Actions */}
                <div className="hidden md:flex items-center gap-3">
                    <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1.5">
                        <span className="relative flex h-1.5 w-1.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                        </span>
                        <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Live</span>
                    </div>
                    <ConnectButton accountStatus="address" showBalance={false} chainStatus="icon" />
                </div>

                {/* Mobile Hamburger */}
                <button
                    className="md:hidden text-white/70 hover:text-white p-2"
                    onClick={() => setMobileOpen(!mobileOpen)}
                >
                    {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="md:hidden bg-[#080808]/95 backdrop-blur-xl border-b border-white/[0.06] px-6 pb-6 pt-2 space-y-2">
                    {[...navLinks, { href: "/settings", label: "Settings" }].map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className={`block py-3 px-4 rounded-xl text-sm font-medium transition-colors ${pathname === link.href
                                    ? "bg-purple-500/10 text-purple-400"
                                    : "text-white/60 hover:text-white hover:bg-white/5"
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className="pt-2 px-4">
                        <ConnectButton accountStatus="address" showBalance={false} chainStatus="icon" />
                    </div>
                </div>
            )}
        </header>
    );
}
