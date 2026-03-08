/**
 * Filtering utilities for DeFi pools (ESM)
 */

/**
 * Checks if a project is in the allowed whitelist
 * @param {string} project - The project ID from DeFiLlama
 * @returns {boolean}
 */
export const isAllowedProject = (project) => {
    const whitelist = [
        "aave-v3",
        "compound-v3",
        "lido",
        "yearn-v3",
        "curve"
    ];
    return whitelist.includes(project.toLowerCase());
};

/**
 * Filters pools based on production-ready requirements
 * @param {Array} pools - Array of pool objects from DeFiLlama
 * @returns {Array} Filtered pools
 */
export const filterProductionPools = (pools) => {
    return pools.filter(pool => {
        // Requirements:
        // - Ethereum chain
        // - TVL > 10,000,000
        // - APY is not null
        // - Project in whitelist
        return (
            pool.chain === "Ethereum" &&
            pool.tvlUsd > 10000000 &&
            pool.apy !== null &&
            isAllowedProject(pool.project)
        );
    });
};

/**
 * Sorts pools by highest APY, then highest TVL
 * @param {Array} pools 
 * @returns {Array} Sorted pools
 */
export const sortPools = (pools) => {
    return [...pools].sort((a, b) => {
        if (b.apy !== a.apy) {
            return b.apy - a.apy;
        }
        return b.tvlUsd - a.tvlUsd;
    });
};

export default {
    isAllowedProject,
    filterProductionPools,
    sortPools
};
