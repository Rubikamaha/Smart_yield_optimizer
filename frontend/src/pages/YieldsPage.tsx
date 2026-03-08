import { useState, useEffect } from "react";
import { TrendingUp, Search, ArrowUpDown, ExternalLink, AlertCircle } from "lucide-react";

interface Pool {
    pool: string;
    project: string;
    chain: string;
    apy: number;
    tvlUsd: number;
    riskScore: number;
    symbol: string;
}

type SortKey = "apy" | "tvlUsd" | "riskScore";

export default function YieldsPage() {
    const [pools, setPools] = useState<Pool[]>([]);
    const [filtered, setFiltered] = useState<Pool[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState<SortKey>("apy");
    const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

    useEffect(() => {
        const fetchYields = async () => {
            try {
                setLoading(true);
                const res = await fetch("/api/yields");
                if (!res.ok) throw new Error("Failed to fetch");
                const data = await res.json();
                if (data.success && data.data) {
                    const top5 = data.data.slice(0, 5);
                    setPools(top5);
                    setFiltered(top5);
                }
            } catch (e) {
                setError("Could not load live yield data. Is the backend running?");
                // Fallback mock data
                const mock: Pool[] = [
                    { pool: "aave-usdc", project: "Aave V3", chain: "Ethereum", apy: 5.82, tvlUsd: 12400000000, riskScore: 10, symbol: "USDC" },
                    { pool: "compound-usdc", project: "Compound V3", chain: "Ethereum", apy: 4.91, tvlUsd: 3200000000, riskScore: 15, symbol: "USDC" },
                    { pool: "lido-eth", project: "Lido", chain: "Ethereum", apy: 3.95, tvlUsd: 33100000000, riskScore: 8, symbol: "stETH" },
                    { pool: "curve-3pool", project: "Curve V3", chain: "Ethereum", apy: 6.23, tvlUsd: 1800000000, riskScore: 30, symbol: "3CRV" },
                    { pool: "yearn-usdc", project: "Yearn V3", chain: "Ethereum", apy: 7.15, tvlUsd: 450000000, riskScore: 35, symbol: "USDC" },
                ];
                setPools(mock);
                setFiltered(mock);
            } finally {
                setLoading(false);
            }
        };
        fetchYields();
    }, []);

    // Filter + sort
    useEffect(() => {
        let result = [...pools].filter(
            (p) =>
                p.project.toLowerCase().includes(search.toLowerCase()) ||
                p.symbol?.toLowerCase().includes(search.toLowerCase()) ||
                p.chain.toLowerCase().includes(search.toLowerCase())
        );
        result.sort((a, b) => {
            const valA = a[sortBy] ?? 0;
            const valB = b[sortBy] ?? 0;
            return sortDir === "desc" ? valB - valA : valA - valB;
        });
        setFiltered(result);
    }, [search, sortBy, sortDir, pools]);

    const toggleSort = (key: SortKey) => {
        if (sortBy === key) {
            setSortDir((d) => (d === "desc" ? "asc" : "desc"));
        } else {
            setSortBy(key);
            setSortDir("desc");
        }
    };

    const riskBadge = (score: number) => {
        if (score <= 20) return <span className="badge badge-green">Low</span>;
        if (score <= 50) return <span className="badge badge-yellow">Medium</span>;
        return <span className="badge badge-red">High</span>;
    };

    const formatTvl = (n: number) => {
        if (n === undefined || n === null || isNaN(n)) return "—";
        if (n >= 1e9) return `$${(n / 1e9).toFixed(1)}B`;
        if (n >= 1e6) return `$${(n / 1e6).toFixed(0)}M`;
        return `$${n.toLocaleString()}`;
    };

    return (
        <div className="min-h-screen bg-[#080808] pt-24 px-6 pb-16">
            {/* Background orb */}
            <div className="orb orb-purple w-[600px] h-[600px] top-0 right-[-200px] opacity-20 fixed pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="mb-10">
                    <div className="section-label mb-4 w-fit">
                        <TrendingUp className="w-3 h-3" />
                        DeFiLlama Live Data
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-3">
                        Live <span className="gradient-text">Yield Pools</span>
                    </h1>
                    <p className="text-white/40 text-lg">
                        Real-time protocol APY data sourced from DeFiLlama. Updated every hour.
                    </p>
                </div>

                {/* Search + Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="md:col-span-2 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                        <input
                            type="text"
                            placeholder="Search protocol, token, chain..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="poly-input pl-10"
                        />
                    </div>
                    <div className="stat-card flex flex-col justify-center">
                        <p className="text-2xl font-black text-white">{filtered.length}</p>
                        <p className="text-xs text-white/40 uppercase tracking-wider mt-1">Pools Found</p>
                    </div>
                    <div className="stat-card flex flex-col justify-center">
                        <p className="text-2xl font-black gradient-text">
                            {filtered.length > 0
                                ? `${(filtered.reduce((a, b) => a + b.apy, 0) / filtered.length).toFixed(2)}%`
                                : "—"}
                        </p>
                        <p className="text-xs text-white/40 uppercase tracking-wider mt-1">Avg APY</p>
                    </div>
                </div>

                {/* Error */}
                {error && (
                    <div className="flex items-center gap-3 text-amber-400 bg-amber-400/10 border border-amber-400/20 rounded-xl p-4 mb-6 text-sm">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        {error} — Showing mock data.
                    </div>
                )}

                {/* Table */}
                <div className="glass-card overflow-hidden">
                    {loading ? (
                        <div className="flex items-center justify-center py-20">
                            <div className="w-10 h-10 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="poly-table">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Protocol</th>
                                        <th>Chain</th>
                                        <th>Token</th>
                                        <th>
                                            <button
                                                className="flex items-center gap-1 hover:text-white transition-colors"
                                                onClick={() => toggleSort("apy")}
                                            >
                                                APY <ArrowUpDown className="w-3 h-3" />
                                            </button>
                                        </th>
                                        <th>
                                            <button
                                                className="flex items-center gap-1 hover:text-white transition-colors"
                                                onClick={() => toggleSort("tvlUsd")}
                                            >
                                                TVL <ArrowUpDown className="w-3 h-3" />
                                            </button>
                                        </th>
                                        <th>
                                            <button
                                                className="flex items-center gap-1 hover:text-white transition-colors"
                                                onClick={() => toggleSort("riskScore")}
                                            >
                                                Risk <ArrowUpDown className="w-3 h-3" />
                                            </button>
                                        </th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map((pool, i) => (
                                        <tr key={pool.pool}>
                                            <td className="text-white/30 font-mono text-sm">{i + 1}</td>
                                            <td>
                                                <span className="font-semibold text-white">{pool.project}</span>
                                            </td>
                                            <td>
                                                <span className="badge badge-purple">{pool.chain}</span>
                                            </td>
                                            <td>
                                                <span className="font-mono text-white/70 text-sm">{pool.symbol || "—"}</span>
                                            </td>
                                            <td>
                                                <span className={`font-black text-lg ${pool.apy > 6 ? "text-emerald-400" : "text-white"}`}>
                                                    {pool.apy?.toFixed(2)}%
                                                </span>
                                            </td>
                                            <td className="text-white/70 font-mono">{formatTvl(pool.tvlUsd)}</td>
                                            <td>{riskBadge(pool.riskScore)}</td>
                                            <td>
                                                <ExternalLink className="w-4 h-4 text-white/20 hover:text-purple-400 transition-colors cursor-pointer" />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
