/**
 * x402 Features - Pricing & Endpoint Configuration
 * Defines subscription tiers, free/premium endpoints, and feature comparison
 */

export interface SubscriptionTier {
  id: string;
  name: string;
  description: string;
  price: number; // monthly price in USD
  rateLimit: string;
  features: string[];
  cta: string;
  ctaLink: string;
  highlighted?: boolean;
}

export interface FeatureComparison {
  feature: string;
  description: string;
  free: boolean | string;
  pro: boolean | string;
  enterprise: boolean | string;
}

export interface EndpointConfig {
  path: string;
  method: string;
  description: string;
  price?: string;
  rateLimit?: string;
  category: string;
}

export interface EndpointCategory {
  name: string;
  icon: string;
}

export const SUBSCRIPTION_TIERS: SubscriptionTier[] = [
  {
    id: 'free',
    name: 'Free',
    description: 'Perfect for personal projects and exploration',
    price: 0,
    rateLimit: '100 requests/day',
    features: [
      'All free API endpoints',
      '12 news sources',
      'Real-time crypto news',
      'Market prices (BTC, ETH, SOL)',
      'Community support',
    ],
    cta: 'Get Started Free',
    ctaLink: '/developers',
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'For developers and small teams',
    price: 29,
    rateLimit: '10,000 requests/day',
    features: [
      'Everything in Free',
      'All premium endpoints',
      'DeFi protocol data',
      'Portfolio analytics',
      'AI sentiment analysis',
      'Priority support',
      'x402 micropayments',
    ],
    cta: 'Start Pro Trial',
    ctaLink: '/developers#pro',
    highlighted: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For large teams and production apps',
    price: 199,
    rateLimit: 'Unlimited',
    features: [
      'Everything in Pro',
      'Custom rate limits',
      'Dedicated infrastructure',
      'SLA guarantee',
      'Custom data feeds',
      'White-label options',
      'Dedicated support',
    ],
    cta: 'Contact Sales',
    ctaLink: '/contact',
  },
];

export const FEATURE_COMPARISON: FeatureComparison[] = [
  {
    feature: 'News Sources',
    description: 'Number of crypto news sources aggregated',
    free: '12 sources',
    pro: '50+ sources',
    enterprise: 'Custom',
  },
  {
    feature: 'Market Data',
    description: 'Real-time price and market cap data',
    free: 'BTC, ETH, SOL',
    pro: 'Top 500 coins',
    enterprise: 'All coins',
  },
  {
    feature: 'Historical Data',
    description: 'Price history and chart data',
    free: '7 days',
    pro: '5 years',
    enterprise: 'Full history',
  },
  {
    feature: 'DeFi Data',
    description: 'Protocol TVL and chain data',
    free: false,
    pro: true,
    enterprise: true,
  },
  {
    feature: 'AI Sentiment',
    description: 'AI-powered sentiment analysis',
    free: false,
    pro: true,
    enterprise: true,
  },
  {
    feature: 'Portfolio Tracking',
    description: 'Portfolio analytics and P&L',
    free: false,
    pro: true,
    enterprise: true,
  },
  {
    feature: 'International News',
    description: 'News in 18+ languages',
    free: 'English only',
    pro: '18 languages',
    enterprise: '18 languages',
  },
  {
    feature: 'x402 Micropayments',
    description: 'Pay-per-request via crypto',
    free: false,
    pro: true,
    enterprise: true,
  },
  {
    feature: 'WebSocket Streams',
    description: 'Real-time data streams',
    free: false,
    pro: true,
    enterprise: true,
  },
  {
    feature: 'Custom Alerts',
    description: 'Price and news alerts',
    free: '3 alerts',
    pro: 'Unlimited',
    enterprise: 'Unlimited',
  },
];

export const PAY_PER_REQUEST = {
  title: 'Pay Per Request',
  description:
    'Access premium endpoints without a subscription. Pay only for what you use using USDC on Base via the x402 protocol.',
  benefits: [
    'No subscription required',
    'USDC on Base network',
    'AI agent compatible',
    'Instant access',
    'As low as $0.001/request',
  ],
};

export const ENDPOINT_CATEGORIES: Record<string, EndpointCategory> = {
  news: { name: 'News', icon: '📰' },
  market: { name: 'Market Data', icon: '📊' },
  defi: { name: 'DeFi', icon: '🏦' },
  portfolio: { name: 'Portfolio', icon: '💼' },
  ai: { name: 'AI & Sentiment', icon: '🤖' },
  alerts: { name: 'Alerts', icon: '🔔' },
};

export const PREMIUM_ENDPOINTS: EndpointConfig[] = [
  {
    path: '/api/v1/coins/markets',
    method: 'GET',
    description: 'Top 500 coins by market cap with full data',
    price: '$0.002',
    category: 'market',
  },
  {
    path: '/api/v1/coins/:id/history',
    method: 'GET',
    description: 'Full historical price data up to 5 years',
    price: '$0.005',
    category: 'market',
  },
  {
    path: '/api/v1/defi/protocols',
    method: 'GET',
    description: 'Top DeFi protocols with TVL and analytics',
    price: '$0.003',
    category: 'defi',
  },
  {
    path: '/api/v1/defi/chains',
    method: 'GET',
    description: 'All blockchain networks with TVL data',
    price: '$0.002',
    category: 'defi',
  },
  {
    path: '/api/v1/ai/sentiment',
    method: 'POST',
    description: 'AI sentiment analysis for news articles',
    price: '$0.01',
    category: 'ai',
  },
  {
    path: '/api/v1/portfolio/analytics',
    method: 'GET',
    description: 'Portfolio performance and P&L breakdown',
    price: '$0.005',
    category: 'portfolio',
  },
  {
    path: '/api/v1/alerts',
    method: 'POST',
    description: 'Create and manage price/news alerts',
    price: '$0.001',
    category: 'alerts',
  },
  {
    path: '/api/v1/news/international',
    method: 'GET',
    description: 'News in 18+ languages with translation',
    price: '$0.003',
    category: 'news',
  },
];

export const FREE_ENDPOINTS: EndpointConfig[] = [
  {
    path: '/api/v1/news',
    method: 'GET',
    description: 'Latest crypto news from 12 sources',
    rateLimit: '100 req/day',
    category: 'news',
  },
  {
    path: '/api/v1/news/breaking',
    method: 'GET',
    description: 'Breaking news from last 2 hours',
    rateLimit: '100 req/day',
    category: 'news',
  },
  {
    path: '/api/v1/news/search',
    method: 'GET',
    description: 'Search news by keyword',
    rateLimit: '50 req/day',
    category: 'news',
  },
  {
    path: '/api/v1/prices',
    method: 'GET',
    description: 'Live prices for BTC, ETH, SOL',
    rateLimit: '200 req/day',
    category: 'market',
  },
  {
    path: '/api/v1/coins/top',
    method: 'GET',
    description: 'Top 50 coins by market cap',
    rateLimit: '100 req/day',
    category: 'market',
  },
  {
    path: '/api/v1/market/global',
    method: 'GET',
    description: 'Global crypto market statistics',
    rateLimit: '100 req/day',
    category: 'market',
  },
  {
    path: '/api/v1/fear-greed',
    method: 'GET',
    description: 'Fear & Greed Index',
    rateLimit: '100 req/day',
    category: 'market',
  },
  {
    path: '/api/v1/coins/trending',
    method: 'GET',
    description: 'Trending coins on CoinGecko',
    rateLimit: '100 req/day',
    category: 'market',
  },
];

export function getFreeEndpointCount(): number {
  return FREE_ENDPOINTS.length;
}

export function getPremiumEndpointCount(): number {
  return PREMIUM_ENDPOINTS.length;
}

export function getCheapestPrice(): string {
  const prices = PREMIUM_ENDPOINTS
    .map(e => parseFloat(e.price?.replace('$', '') || '0'))
    .filter(p => p > 0)
    .sort((a, b) => a - b);
  return prices.length > 0 ? `$${prices[0].toFixed(3)}` : '$0.001';
}
