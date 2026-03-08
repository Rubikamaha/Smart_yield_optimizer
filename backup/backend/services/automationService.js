import cron from 'node-cron';
import defillamaService from '../services/defillamaService.js';
import filterUtils from '../utils/filterUtils.js';
import yieldSelectorService from '../services/yieldSelectorService.js';

/**
 * Automated Yield Monitoring Task
 * Runs every hour to check for better yield opportunities
 */
export const startYieldMonitoring = () => {
    console.log('--- Yield Monitoring Automation Started ---');

    // Schedule: Every hour (0 * * * *)
    cron.schedule('0 * * * *', async () => {
        console.log(`[${new Date().toISOString()}] 📡 Running hourly yield check...`);

        try {
            const allPools = await defillamaService.fetchAllPools();
            const filtered = filterUtils.filterProductionPools(allPools);
            const sorted = filterUtils.sortPools(filtered);
            const productionResults = yieldSelectorService.selectBestYields(sorted);

            console.log(`✓ Hourly check completed. Best Pool: ${productionResults.bestPool?.project || 'None'}`);
            console.log(`✓ Average APY: ${productionResults.averageAPY}%`);

            // In a real system, you would trigger on-chain rebalancing if threshold met
            if (productionResults.bestPool && productionResults.bestPool.apy > 10) {
                console.log('⚠️ High Yield Alert: APY > 10% detected in ' + productionResults.bestPool.project);
            }

        } catch (error) {
            console.error('✗ Hourly yield check failed:', error.message);
        }
    });

    // Run once on startup
    process.nextTick(async () => {
        console.log('📡 Running initial yield check on startup...');
        try {
            const allPools = await defillamaService.fetchAllPools();
            const filtered = filterUtils.filterProductionPools(allPools);
            const sorted = filterUtils.sortPools(filtered);
            console.log(`✓ Initial check completed. Found ${sorted.length} production-ready pools.`);
        } catch (error) {
            console.error('✗ Initial yield check failed:', error.message);
        }
    });
};

export default {
    startYieldMonitoring
};
