import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { z } from "zod"

import { fetchData } from "@/utils/fetcher.js"
import { presentResult, formatDataMap } from "@/utils/presenter.js"

const COINGECKO_API_BASE = "https://api.coingecko.com/api/v3"

export function registerCoinGeckoTools(server: McpServer) {
  // ==================== SEARCH TOKENS ====================

  server.tool(
    "coingecko_search",
    "Search for coins by ticker symbol OR name to get their CoinGecko ID.",
    {
      query: z.string().describe("Search query (e.g., 'BTC' or 'Bitcoin')")
    },
    async ({ query }) => {
      const cleanQuery = query.replace("$", "").trim()
      const result = await fetchData<any>(`${COINGECKO_API_BASE}/search`, {
        params: { query: cleanQuery },
        apiKeyEnv: "COINGECKO_API_KEY",
        apiKeyHeader: "x-cg-demo-api-key"
      })

      return presentResult(result, (data) => {
        const coins = data.coins || []
        if (coins.length === 0) return `No coins found matching '${cleanQuery}'.`
        
        return `Found ${coins.length} coins:\n\n` + 
          coins.map((c: any) => `${c.name} (${c.symbol.toUpperCase()})\nID: ${c.id}\nRank: ${c.market_cap_rank || "N/A"}`).join("\n\n")
      })
    }
  )

  // ==================== GET PRICES ====================

  server.tool(
    "coingecko_get_prices",
    "Get current prices of tokens using their CoinGecko IDs.",
    {
      ids: z.array(z.string()).describe("Array of CoinGecko token IDs"),
      vsCurrencies: z.array(z.string()).describe("Array of currencies (e.g., ['usd'])"),
      includeMarketCap: z.boolean().optional(),
      include24hrVol: z.boolean().optional(),
      include24hrChange: z.boolean().optional()
    },
    async (params) => {
      const result = await fetchData<any>(`${COINGECKO_API_BASE}/simple/price`, {
        params: {
          ids: params.ids.join(","),
          vs_currencies: params.vsCurrencies.join(","),
          include_market_cap: params.includeMarketCap?.toString(),
          include_24hr_vol: params.include24hrVol?.toString(),
          include_24hr_change: params.include24hrChange?.toString()
        },
        apiKeyEnv: "COINGECKO_API_KEY",
        apiKeyHeader: "x-cg-demo-api-key"
      })

      return presentResult(result, (data) => {
        let text = ""
        for (const [coinId, prices] of Object.entries(data)) {
          text += formatDataMap(prices as any, coinId) + "\n"
        }
        return text || "No price data found."
      })
    }
  )

  // ==================== GET COIN INFO ====================

  server.tool(
    "coingecko_get_coin_info",
    "Get detailed info/contracts for a token by ID.",
    { id: z.string().describe("CoinGecko ID") },
    async ({ id }) => {
      const result = await fetchData<any>(`${COINGECKO_API_BASE}/coins/${encodeURIComponent(id)}`, {
        params: { localization: "false", tickers: "false", market_data: "true" },
        apiKeyEnv: "COINGECKO_API_KEY",
        apiKeyHeader: "x-cg-demo-api-key"
      })

      return presentResult(result, (data) => {
        const platforms = data.platforms || {}
        const contractInfo = Object.keys(platforms).length > 0 
          ? formatDataMap(platforms, "Contract Addresses")
          : ""
          
        const market = data.market_data ? formatDataMap({
          Price: `$${data.market_data.current_price?.usd?.toLocaleString()}`,
          MarketCap: `$${data.market_data.market_cap?.usd?.toLocaleString()}`,
          Vol24h: `$${data.market_data.total_volume?.usd?.toLocaleString()}`
        }, "Market Data") : ""

        return `${data.name} (${data.symbol.toUpperCase()})\nRank: #${data.market_cap_rank}\n${contractInfo}\n${market}`
      })
    }
  )

  // ==================== GLOBAL DATA ====================

  server.tool(
    "coingecko_get_global_data",
    "Get global cryptocurrency market data.",
    {},
    async () => {
      const result = await fetchData<any>(`${COINGECKO_API_BASE}/global`, {
        apiKeyEnv: "COINGECKO_API_KEY",
        apiKeyHeader: "x-cg-demo-api-key"
      })

      return presentResult(result, ({ data }) => {
        return formatDataMap({
          TotalMarketCap: `$${data.total_market_cap?.usd?.toLocaleString()}`,
          TotalVol24h: `$${data.total_volume?.usd?.toLocaleString()}`,
          BTCDominance: `${data.market_cap_percentage?.btc?.toFixed(2)}%`,
          ETHDominance: `${data.market_cap_percentage?.eth?.toFixed(2)}%`
        }, "Global Market Data")
      })
    }
  )
}
