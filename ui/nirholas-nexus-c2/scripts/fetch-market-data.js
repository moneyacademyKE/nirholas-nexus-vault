const fs = require('fs');
const path = require('path');

const COINGECKO_BASE = 'https://api.coingecko.com/api/v3';
const SNAPSHOT_PATH = path.join(__dirname, '../data/market-snapshot.json');

/**
 * Fetch data with retry and rate-limit handling
 * 
 * @param {string} url - Target URL
 * @param {string} name - Human-readable name for logging
 * @param {number} retries - Number of retries
 * @returns {Promise<any>}
 */
async function fetchWithRetry(url, name, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      process.stdout.write(`[Fetch] ${name}... `);
      const response = await fetch(url, {
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'Nirholas-Nexus/2.0'
        }
      });

      if (response.status === 429) {
        const delay = 60000; // 1 minute delay for 429
        process.stdout.write(`\n[Wait] 429 Rate Limit hit. Waiting ${delay/1000}s...\n`);
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      process.stdout.write(`OK\n`);
      return data;
    } catch (e) {
      if (i === retries - 1) {
        process.stdout.write(`FAILED\n`);
        throw e;
      }
      const delay = 5000 * (i + 1);
      process.stdout.write(`\n[Retry] ${name} failed: ${e.message}. Retrying in ${delay/1000}s...\n`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}

async function main() {
  console.log('--- Market Data Snapshot Generator ---');
  const snapshot = {};
  
  try {
    // 1. Simple Prices
    const simplePrices = await fetchWithRetry(
      `${COINGECKO_BASE}/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd&include_24hr_change=true`,
      'Simple Prices'
    );
    snapshot['simple-prices'] = simplePrices;

    // 2. Top Coins (100)
    const topCoinsList = await fetchWithRetry(
      `${COINGECKO_BASE}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=true&price_change_percentage=7d`,
      'Top 100 Coins List'
    );
    snapshot['top-coins-100'] = topCoinsList;
    snapshot['top-coins-50'] = topCoinsList.slice(0, 50);

    // 3. Trending
    const trendingData = await fetchWithRetry(`${COINGECKO_BASE}/search/trending`, 'Trending');
    snapshot['trending'] = trendingData.coins.map(c => c.item);

    // 4. Global
    const globalData = await fetchWithRetry(`${COINGECKO_BASE}/global`, 'Global Market Data');
    snapshot['global'] = globalData.data;

    // 5. Coin Details for top 20 (Higher coverage)
    console.log('[Phase] Fetching individual coin details (this takes a moment)...');
    for (const coin of topCoinsList.slice(0, 20)) {
      const details = await fetchWithRetry(
        `${COINGECKO_BASE}/coins/${coin.id}?localization=false&tickers=true&market_data=true&community_data=true&developer_data=true&sparkline=true`,
        `Details: ${coin.name}`
      );
      snapshot[`coin-details-${coin.id}`] = details;
      // Conservative delay to avoid 429
      await new Promise(resolve => setTimeout(resolve, 3000));
    }

    // Ensure data directory exists
    const dataDir = path.dirname(SNAPSHOT_PATH);
    if (!fs.existsSync(dataDir)) {
      console.log(`[Dir] Creating ${dataDir}...`);
      fs.mkdirSync(dataDir, { recursive: true });
    }

    // Save snapshot
    fs.writeFileSync(SNAPSHOT_PATH, JSON.stringify(snapshot, null, 2));
    console.log('----------------------------------------');
    console.log(`[Success] Snapshot saved to ${SNAPSHOT_PATH}`);
    console.log(`[Memory] Total entries: ${Object.keys(snapshot).length}`);
    console.log(`[Size] ${Math.round(fs.statSync(SNAPSHOT_PATH).size / 1024)} KB`);
  } catch (e) {
    console.error(`\n[CRITICAL ERROR] Snapshot failed: ${e.message}`);
    process.exit(1);
  }
}

main();
