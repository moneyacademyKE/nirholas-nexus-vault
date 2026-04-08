# 📐 Engineering Patterns

## Patterns for High-Performance Crypto Systems

### 1. Stale-While-Revalidate (SWR) for Real-Time Data
- **Problem**: Real-time crypto data fluctuates rapidly, but API rate limits restrict frequent fetching.
- **Solution**: Check local cache first. If found, return data *immediately* to the UI. If the data is "stale" (past its ideal TTL but before expiration), trigger a background refresh to populate the cache with fresh data for the *next* request.
- **Implementation**: `src/lib/market-data.ts#fetchWithCache`

### 2. De-complected Storage Providers
- **Problem**: Hardcoding `Map` or `Redis` into business logic makes the system difficult to test or migrate.
- **Solution**: Define a generic `Storage` interface (get/set/delete) and inject it into the data services.
- **Goal**: Move from `Map` (in-memory) to a polymorphic storage layer.

### 3. Graceful API Degradation (Circuit Breaker)
- **Problem**: External providers (CoinGecko, DeFiLlama) can become unresponsive or rate-limited.
- **Solution**: Use an exponential backoff state (Retry-After) to prevent further requests during failure windows, and return the most recent "stale" cache value as a fallback.
- **Implementation**: `rateLimitState` in `src/lib/market-data.ts`.

### 4. Machine-Discoverable Surfaces (MDS)
- **Problem**: Conventional APIs are hard for LLM-based agents to discover and use programmatically.
- **Solution**: Expose `llms.txt`, `ai-plugin.json`, and `agents.json` in the root of the application, alongside an MCP server implementation (`/mcp`).
- **Goal**: Zero-config integration for autonomous agents.

### 5. x402 Micropayments
- **Problem**: Providing high-value API data for free is unsustainable, but traditional payment gateways are high-friction.
- **Solution**: Support the HTTP 402 payment protocol for autonomous USDC payments on Base (Layer 2).
- **Implementation**: `src/lib/x402-middleware.ts`.

---
*Last Updated: 2026-04-07*
