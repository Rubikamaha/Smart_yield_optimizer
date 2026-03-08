/**
 * Unified Yield Service for Next.js
 * Combines DeFiLlama fetching, production filtering, and smart selection
 */

export interface Pool {
    pool: string;
    project: string;
    chain: string;
    symbol: string;
    tvlUsd: number;
    apy: number;
    apyBase?: number;
    apyReward?: number;
    riskScore?: number;
}

const YIELD_URL = "https://yields.llama.fi";

const WHITELIST = ["aave-v3", "compound-v3", "lido", "yearn-v3", "curve"];

/**
 * Fetches and processes all pools from DeFiLlama
 */
export async function getProductionYields() {
    try {
        const res = await fetch(`${YIELD_URL}/pools`, { next: { revalidate: 3600 } }); // Cache for 1 hour
        if (!res.ok) throw new Error("DeFiLlama API error");

        const json = await res.json();
        const allPools: Pool[] = json.data;

        // 1. Filter
        const filtered = allPools.filter(pool =>
            pool.chain === "Ethereum" &&
            pool.tvlUsd > 10000000 &&
            pool.apy > 3 &&
            WHITELIST.includes(pool.project.toLowerCase())
        );

        // 2. Enrich with Risk Scores
        const enriched = filtered.map(pool => ({
            ...pool,
            riskScore: calculateRiskScore(pool)
        }));

        // 3. Sort (Highest APY, then Highest TVL)
        const sorted = enriched.sort((a, b) => {
            if (b.apy !== a.apy) return b.apy - a.apy;
            return b.tvlUsd - a.tvlUsd;
        });

        return {
            success: true,
            data: sorted,
            averageAPY: parseFloat((sorted.reduce((sum, p) => sum + p.apy, 0) / sorted.length || 0).toFixed(2)),
            timestamp: new Date().toISOString()
        };
    } catch (error) {
        console.error("Yield fetch error:", error);
        return { success: false, error: "Failed to fetch" };
    }
}

function calculateRiskScore(pool: Pool): number {
    const tvl = pool.tvlUsd;
    const tvlScore = Math.max(0, 1 - (tvl / 1000000000));

    const baseApy = pool.apyBase || 0;
    const rewardApy = pool.apyReward || 0;
    const totalApy = pool.apy;

    const rewardConcentration = totalApy > 0 ? (rewardApy / totalApy) : 0;
    const rewardRisk = rewardConcentration > 0.8 ? 0.5 : 0;

    const finalScore = (tvlScore * 0.7) + (rewardRisk * 0.3);
    return parseFloat(finalScore.toFixed(4));
}
