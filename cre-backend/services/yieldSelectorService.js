/**
 * Yield Selection Service
 * Handles selection logic, risk scoring, and data aggregation
 */

/**
 * Calculates a risk score for a pool
 * TVL based: Higher TVL = Lower Risk
 * APY stability: (Placeholder logic: in a real production system, this would use historical data)
 * 
 * Returns a score where lower is better/safer (0.0 to 1.0)
 * @param {Object} pool 
 * @returns {number} riskScore
 */
const calculateRiskScore = (pool) => {
    // TVL factor: 10M is minimum (1.0 risk), 1B+ is safe (0.0 risk)
    const tvl = pool.tvlUsd;
    const tvlScore = Math.max(0, 1 - (tvl / 1000000000));

    // Complexity/Reward factor: pools with very high rewards relative to base APY are riskier
    const baseApy = pool.apyBase || 0;
    const rewardApy = pool.apyReward || 0;
    const totalApy = pool.apy;

    // If rewards make up more than 80% of total APY, increase risk
    const rewardConcentration = totalApy > 0 ? (rewardApy / totalApy) : 0;
    const rewardRisk = rewardConcentration > 0.8 ? 0.5 : 0;

    // Combine factors (weighted)
    let finalScore = (tvlScore * 0.7) + (rewardRisk * 0.3);
    return parseFloat(finalScore.toFixed(4));
};

/**
 * Executes smart selection logic on filtered pools
 * @param {Array} pools - Filtered and sorted pools
 * @returns {Object} Selected data
 */
const selectBestYields = (pools) => {
    // Requirements:
    // - Only select pools where APY > 3%
    // - Ignore pools where apyBase is very low but apyReward is extremely high
    const smartPools = pools.filter(pool => {
        const baseApy = pool.apyBase || 0;
        const rewardApy = pool.apyReward || 0;

        // threshold: if base apy < 0.5% and reward is > 5x base, it might be too volatile
        const isTooVoted = baseApy < 0.5 && rewardApy > (baseApy * 5);

        return pool.apy > 3 && !isTooVoted;
    });

    if (smartPools.length === 0) {
        return {
            bestPool: null,
            top5Pools: [],
            averageAPY: 0,
            timestamp: new Date().toISOString()
        };
    }

    // Enrich with risk scores
    const enrichedPools = smartPools.map(pool => ({
        ...pool,
        riskScore: calculateRiskScore(pool)
    }));

    const top5 = enrichedPools.slice(0, 5);
    const averageAPY = enrichedPools.reduce((sum, p) => sum + p.apy, 0) / enrichedPools.length;

    return {
        bestPool: enrichedPools[0],
        top5Pools: top5,
        averageAPY: parseFloat(averageAPY.toFixed(2)),
        timestamp: new Date().toISOString()
    };
};

module.exports = {
    calculateRiskScore,
    selectBestYields
};
