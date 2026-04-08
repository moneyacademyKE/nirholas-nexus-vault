/**
 * AI Prompt Templates (Data Artifact)
 * Central store for standardized crypto analysis prompts.
 */

export const PROMPT_TEMPLATES = {
  token_analysis: {
    name: "Comprehensive Token Analysis",
    template: `Perform a comprehensive analysis of {token_symbol} ({token_name}):
1. Fundamentals
2. Technical Analysis
3. On-Chain Metrics
4. Sentiment`,
    variables: ["token_symbol", "token_name"]
  },
  trade_setup: {
    name: "Trade Setup Analysis",
    template: `Analyze trade setup for {token_symbol} at {current_price}.
- Direction: {direction}
- Timeframe: {timeframe}`,
    variables: ["token_symbol", "current_price", "direction", "timeframe"]
  }
}
