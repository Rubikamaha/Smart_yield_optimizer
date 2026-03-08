const express = require('express');
const router = express.Router();
const defillamaService = require('../services/defillamaService');
const yieldSelectorService = require('../services/yieldSelectorService');
const filterUtils = require('../utils/filterUtils');

/**
 * GET /api/yields
 * Main endpoint to fetch production-ready yields
 */
router.get('/yields', async (req, res) => {
    try {
        // 1. Fetch all pools
        const allPools = await defillamaService.fetchAllPools();

        // 2. Filter pools (Whitelisted projects, Ethereum, TVL > 10M, APY not null)
        const filteredPools = filterUtils.filterProductionPools(allPools);

        // 3. Sort pools (Highest APY, then Highest TVL)
        const sortedPools = filterUtils.sortPools(filteredPools);

        // 4. Smart selection (APY > 3%, Risk Scoring, Reward weighting)
        const results = yieldSelectorService.selectBestYields(sortedPools);

        res.json({
            success: true,
            data: results
        });
    } catch (error) {
        console.error('Error in yield route:', error.message);
        res.status(500).json({
            success: false,
            error: 'Failed to process yield data',
            message: error.message
        });
    }
});

module.exports = router;
