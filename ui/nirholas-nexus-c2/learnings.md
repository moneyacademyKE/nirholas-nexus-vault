# Learnings: Crypto Data Aggregator Deployment

## Cloudflare Pages & Next.js

### 1. Next.js Memory Management (OOM)
When building large Next.js projects for Cloudflare Pages (using `@cloudflare/next-on-pages`), the conversion process from a Vercel build to a Pages-compatible worker can be memory-intensive.
- **Problem**: `FATAL ERROR: Ineffective mark-compacts near heap limit Allocation failed - JavaScript heap out of memory`.
- **Solution**: Increase the Node.js heap limit using `NODE_OPTIONS='--max-old-space-size=8192'`. For this project (8000+ static pages), 8GB was sufficient.

### 2. Next-Intl v4 Configuration
Next-Intl version 4 introduces changes to how the configuration is picked up.
- **Problem**: `Error: Couldn't find next-intl config file`.
- **Solution**: 
  - Create a root `i18n.ts` file that exports the request configuration: `export { default } from './src/i18n/request';`.
  - Wrap the `next.config.js` with the `withNextIntl` plugin:
    ```javascript
    const createNextIntlPlugin = require('next-intl/plugin');
    const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');
    module.exports = withNextIntl(nextConfig);
    ```

### 3. Build-Time API Rate Limits (CoinGecko)
Static generation fetches data during the build process. Public APIs like CoinGecko will rate-limit these requests if many pages are generated at once.
- **Problem**: `Error: Failed to fetch real-time prices: Rate limited by CoinGecko API`.
- **Solution**: Implement graceful fallbacks in the data fetching layer (`src/lib/market-data.ts`). Instead of throwing an error, return a default/empty state. This allows the build to complete even if some static data is missing, which can then be fetched client-side.

### 5. Global Middleware Requirement (Next-Intl)
On Cloudflare Pages, Next.js requires a correctly positioned `src/middleware.ts` to handle internationalization routing (redirection from `/` to `/[locale]`).
- **Problem**: Site "not loading" or returning 404/infinite redirects on the root URL.
- **Solution**: Create `src/middleware.ts` that combines `next-intl/middleware` with any other project-specific logic (like x402 payment protection for API routes). Ensure the `matcher` config excludes static assets to avoid performance overhead.

### 6. Build-Time API Resilience (Confirmed)
The previous pattern of using try/catch was insufficient if the underlying fetch library threw specific errors (like 429) that weren't caught at the right level.
- **Action**: Updated `src/lib/market-data.ts` to explicitly handle `MarketDataError` with status 429 by logging and returning default skeletons. This ensures 100% build success even when external APIs are heavily throttled.

## Architectural Patterns (Updated)

### 3. Combined Middleware Pattern
To support both i18n and premium API protection (x402), a unified middleware pattern is used:
```typescript
export default async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/api/v1/')) {
    return hybridAuthMiddleware(request, pathname);
  }
  return intlMiddleware(request);
}
```
- **Benefit**: Decomplects routing and payment logic into a single, observable entry point.
