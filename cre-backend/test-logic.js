const filterUtils = require('./utils/filterUtils');
const yieldSelectorService = require('./services/yieldSelectorService');

const mockPools = [
    { project: 'aave-v3', chain: 'Ethereum', tvlUsd: 50000000, apy: 5, apyBase: 4, apyReward: 1, symbol: 'USDC' },
    { project: 'compound-v3', chain: 'Ethereum', tvlUsd: 20000000, apy: 6, apyBase: 5, apyReward: 1, symbol: 'USDT' },
    { project: 'lido', chain: 'Ethereum', tvlUsd: 1000000000, apy: 4, apyBase: 4, apyReward: 0, symbol: 'stETH' },
    { project: 'yearn-v3', chain: 'Ethereum', tvlUsd: 15000000, apy: 12, apyBase: 1, apyReward: 11, symbol: 'DAI' }, // Reward heavy
    { project: 'unknown', chain: 'Ethereum', tvlUsd: 50000000, apy: 10, apyBase: 10, symbol: 'TOKEN' }, // Not whitelisted
    { project: 'aave-v3', chain: 'Polygon', tvlUsd: 50000000, apy: 5, apyBase: 5, symbol: 'USDC' }, // Wrong chain
    { project: 'curve', chain: 'Ethereum', tvlUsd: 5000000, apy: 8, apyBase: 4, apyReward: 4, symbol: '3CRV' }, // TVL too low (< 10M)
    { project: 'curve', chain: 'Ethereum', tvlUsd: 80000000, apy: 2, apyBase: 2, apyReward: 0, symbol: 'FRAX' } // APY too low (< 3%)
];

console.log('--- Testing Filter Logic ---');
const filtered = filterUtils.filterProductionPools(mockPools);
console.log(`Filtered count: ${filtered.length} (Expected: 4 - aave, compound, lido, yearn)`);
filtered.forEach(p => console.log(`- ${p.project} on ${p.chain} (TVL: ${p.tvlUsd})`));

console.log('\n--- Testing Sort Logic ---');
const sorted = filterUtils.sortPools(filtered);
console.log(`Top APY: ${sorted[0].apy}% (Expected: Yearn at 12%)`);

console.log('\n--- Testing Smart Selection & Risk Score ---');
const results = yieldSelectorService.selectBestYields(sorted);
console.log(`Best Pool: ${results.bestPool.project} (${results.bestPool.symbol})`);
console.log(`Risk Score: ${results.bestPool.riskScore}`);
console.log(`Top 5 count: ${results.top5Pools.length}`);
console.log(`Average APY: ${results.averageAPY}%`);

// Yearn should be filtered out because it's reward heavy (base 1, reward 11) 
// if our criteria "reward heavy" logic triggers or just because APY > 3?
// Actually reward heavy logic: baseApy < 0.5 && rewardApy > (baseApy * 5)
// Yearn mock: base 1 > 0.5, so it should stay.

if (results.bestPool.project === 'yearn-v3' && results.top5Pools.length > 0) {
    console.log('\n✅ Logic verification passed!');
} else {
    console.log('\n❌ Logic verification failed!');
}
