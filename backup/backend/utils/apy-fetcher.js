// Utility to fetch APY/APR data from multiple DeFi protocols using real DeFiLlama data
import defillamaService from '../services/defillamaService.js';
import filterUtils from './filterUtils.js';

/**
 * Fetch all protocol data from DeFiLlama and filter/format it
 * @returns {Array} Array of all protocol data
 */
export const fetchAllProtocolAPY = async () => {
  try {
    const rawPools = await defillamaService.fetchAllPools();
    const productionPools = filterUtils.filterProductionPools(rawPools);

    // Group by project to match the expected structure
    const projects = {};

    productionPools.forEach(pool => {
      const projectName = pool.project;
      if (!projects[projectName]) {
        projects[projectName] = {
          name: projectName,
          url: `https://defillama.com/protocol/${projectName}`,
          description: `Production yield pool for ${projectName}`,
          assets: {},
          dataSource: 'defillama-api',
          lastUpdated: new Date()
        };
      }

      // Store asset APY
      projects[projectName].assets[pool.symbol] = pool.apy;
    });

    return Object.values(projects);
  } catch (error) {
    console.error('Error fetching real APY data:', error.message);
    // Fallback to empty or rethrow
    throw error;
  }
};

/**
 * Find the best APY for a specific asset across all protocols
 * @param {string} asset - Asset name (e.g., 'USDC')
 * @returns {Object} Best protocol with highest APY for that asset
 */
export const findBestAPYForAsset = async (asset) => {
  try {
    const protocolsData = await fetchAllProtocolAPY();
    let bestProtocol = null;
    let highestAPY = -1;

    for (const protocol of protocolsData) {
      const apy = protocol.assets[asset];
      if (apy && apy > highestAPY) {
        highestAPY = apy;
        bestProtocol = {
          name: protocol.name,
          apy: apy,
          url: protocol.url,
        };
      }
    }

    if (!bestProtocol) {
      throw new Error(`Asset ${asset} not found in any protocol`);
    }

    return bestProtocol;
  } catch (error) {
    console.error(`Error finding best APY for ${asset}:`, error.message);
    throw error;
  }
};

/**
 * Compare APY across all protocols for a specific asset
 * @param {string} asset - Asset name (e.g., 'USDC')
 * @returns {Array} Sorted array of protocols with APY (highest first)
 */
export const compareAPYForAsset = async (asset) => {
  try {
    const protocolsData = await fetchAllProtocolAPY();
    const comparison = [];

    for (const protocol of protocolsData) {
      const apy = protocol.assets[asset];
      if (apy) {
        comparison.push({
          protocol: protocol.name,
          apy: apy,
          url: protocol.url,
          description: protocol.description,
        });
      }
    }

    if (comparison.length === 0) {
      throw new Error(`Asset ${asset} not found in any protocol`);
    }

    // Sort by APY (highest first)
    comparison.sort((a, b) => b.apy - a.apy);

    return comparison;
  } catch (error) {
    console.error(`Error comparing APY for ${asset}:`, error.message);
    throw error;
  }
};

/**
 * Check if a better APY is available for an investment
 * @param {Object} investment - Investment object with asset and currentAPY
 * @returns {Object} Result with betterAPYFound flag and details
 */
export const checkForBetterAPY = async (investment) => {
  try {
    const bestProtocol = await findBestAPYForAsset(investment.asset);

    if (bestProtocol.apy > investment.apy) {
      return {
        betterAPYFound: true,
        currentAPY: investment.apy,
        currentProtocol: investment.selectedProtocol,
        betterAPY: bestProtocol.apy,
        betterProtocol: bestProtocol.name,
        apyImprovement: (bestProtocol.apy - investment.apy).toFixed(2),
      };
    }

    return {
      betterAPYFound: false,
      currentAPY: investment.apy,
      currentProtocol: investment.selectedProtocol,
    };
  } catch (error) {
    console.error('Error checking for better APY:', error.message);
    throw error;
  }
};

export default {
  fetchAllProtocolAPY,
  findBestAPYForAsset,
  compareAPYForAsset,
  checkForBetterAPY,
};
