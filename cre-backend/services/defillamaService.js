const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

const YIELD_URL = process.env.DEFI_LLAMA_YIELD_URL || 'https://yields.llama.fi';

/**
 * Fetches all pools from DeFiLlama Yields API
 * @returns {Promise<Array>} List of pools
 */
const fetchAllPools = async () => {
    try {
        const response = await axios.get(`${YIELD_URL}/pools`);

        if (!response.data || !response.data.data) {
            throw new Error('Invalid response from DeFiLlama API');
        }

        return response.data.data;
    } catch (error) {
        console.error('Error fetching pools from DeFiLlama:', error.message);
        throw new Error('Failed to fetch yield data');
    }
};

module.exports = {
    fetchAllPools
};
