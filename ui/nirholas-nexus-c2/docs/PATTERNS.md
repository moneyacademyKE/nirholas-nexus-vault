# Architectural Patterns: Crypto Data Aggregator

## 1. Edge-Native Data Fetching (Redis/Upstash)
The project uses a dual-mode Redis client designed for compatibility with both Node.js (Vercel) and Edge (Cloudflare) runtimes.
- **Pattern**: `src/lib/redis.ts`
- **Implementation**: Uses `ioredis` for standard Node.js environments and falls back to the `@upstash/redis` REST client for Edge runtimes where TCP connections are limited.
- **Rule**: Always use the provided `getRedisClient()` helper instead of direct instantiation.

## 2. i18n Routing (Next-Intl v4)
Internationalization is handled via a root-level middleware and localized route groups.
- **Pattern**: `src/app/[locale]/...`
- **Implementation**: 
  - `i18n.ts` (root) - Exports the request config.
  - `next.config.js` - Wrapped in `withNextIntl`.
  - `middleware.ts` - Handles locale detection and redirection.
- **Adding a Page**: Create folders inside `[locale]` to automatically inherit internationalization support.

## 3. x402 Micropayments (HTTP 402)
Standardized approach for monetizing API endpoints without traditional subscriptions.
- **Pattern**: `src/lib/x402/`
- **Implementation**: 
  - Middleware checks for valid payment headers (`X-PAYMENT`).
  - If missing, returns `402 Payment Required` with pricing metadata.
  - Frontend (`PricingContent.tsx`) consumes shared constants from `features.ts`.
- **Benefit**: Designed for AI agents and machine-to-machine transactions.

## 4. Static Build-Time Failure Resilience
Prevents the build from failing due to external API rate limits or transient errors during static page generation.
- **Pattern**: Error fallbacks in `src/lib/market-data.ts`.
- **Implementation**: 
  ```typescript
  try {
    // ... fetch data
  } catch (err) {
    // Return empty/zero payload instead of throwing
  }
  ```
- **Rule**: Avoid throwing errors in functions used by `generateStaticParams` or during the build phase of static pages.

## 5. UI/UX: Glassmorphism & Framer Motion
Premium design aesthetic using Tailwind's `backdrop-blur` and `framer-motion` for micro-animations.
- **Pattern**: Consistent use of `bg-white/10` and `backdrop-blur-md` for cards.
- **Animations**: `initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}` for entrance effects.
