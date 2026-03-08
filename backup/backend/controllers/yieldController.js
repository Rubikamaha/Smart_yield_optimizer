import defillamaService from '../services/defillamaService.js';
import filterUtils from '../utils/filterUtils.js';
import yieldSelectorService from '../services/yieldSelectorService.js';

/**
 * GET /api/yields
 * Production-ready yield optimization results
 */
export const getProductionYields = async (req, res, next) => {
    try {
        // 1. Fetch all pools
        const allPools = await defillamaService.fetchAllPools();

        // 2. Filter pools (Whitelisted projects, Ethereum, TVL > 10M, APY not null)
        const filteredPools = filterUtils.filterProductionPools(allPools);

        // 3. Sort pools (Highest APY, then Highest TVL)
        const sortedPools = filterUtils.sortPools(filteredPools);

        // 4. Smart selection (APY > 3%, Risk Scoring, Reward weighting)
        const results = yieldSelectorService.selectBestYields(sortedPools);

        res.status(200).json({
            success: true,
            data: results.top5Pools || []
        });
    } catch (error) {
        next(error);
    }
};

export default {
    getProductionYields
};
