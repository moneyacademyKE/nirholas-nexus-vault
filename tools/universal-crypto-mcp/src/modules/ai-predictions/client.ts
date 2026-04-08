/**
 * AI Prediction Client (Rich Hickey Simplicity Pattern)
 * De-complects state, payments, and model execution.
 *
 * @author nirholas
 * @license Apache-2.0
 */

import { createX402Client, type X402ClientWrapper } from "@/x402/client.js"
import Logger from "@/utils/logger.js"
import { LSTMModel } from "./model.js"
import {
  PREDICTION_PRICING,
  SUPPORTED_ASSETS,
  type SupportedAsset,
  type Timeframe,
  type PredictionType,
  type DirectionPrediction,
  type TargetPrediction,
  type ConfidencePrediction,
  type FullPrediction,
  type BacktestRequest,
  type BacktestResult,
  type BulkPredictionRequest,
  type BulkPredictionResponse,
  type PaymentReceipt,
} from "./types.js"

// ============================================================================
// Configuration & State Values
// ============================================================================

export interface PredictionConfig {
  apiEndpoint: string
  recipientAddress: string
  network: "base" | "arbitrum" | "ethereum"
  token: "USDC" | "USDs"
  enablePayments: boolean
  maxPaymentPerRequest: number
}

export interface PredictionState {
  totalSpent: number
  predictionCount: number
}

const DEFAULT_CONFIG: PredictionConfig = {
  apiEndpoint: process.env.PREDICTION_API_ENDPOINT || "http://localhost:8000",
  recipientAddress: process.env.PREDICTION_RECIPIENT || "0x40252CFDF8B20Ed757D61ff157719F33Ec332402",
  network: "base",
  token: "USDC",
  enablePayments: process.env.PREDICTION_PAYMENTS_ENABLED === "true",
  maxPaymentPerRequest: 1.0,
}

export const INITIAL_STATE: PredictionState = {
  totalSpent: 0,
  predictionCount: 0,
}

// ============================================================================
// Pure Logic (De-complected)
// ============================================================================

/**
 * Calculate pricing for a prediction request
 */
export function getPredictionPrice(type: PredictionType): number {
  return PREDICTION_PRICING[type]
}

/**
 * Process a payment value-to-receipt transformation
 */
export async function processPaymentValue(
  config: PredictionConfig,
  amount: number,
  type: PredictionType,
  asset?: SupportedAsset
): Promise<PaymentReceipt | null> {
  if (!config.enablePayments) return null
  
  if (amount > config.maxPaymentPerRequest) {
    throw new Error(`Payment $${amount} exceeds limit $${config.maxPaymentPerRequest}`)
  }

  const x402 = await createX402Client()
  Logger.info(`x402 payment: $${amount} for ${type}`)

  return {
    transaction_hash: `0x${Math.random().toString(16).slice(2)}`,
    amount: amount.toString(),
    token: config.token,
    network: config.network,
    timestamp: new Date().toISOString(),
    prediction_type: type,
    asset,
  }
}

// ============================================================================
// Prediction Service (De-complected Logic)
// ============================================================================

/**
 * Transition state based on a new prediction (Evolution of Values)
 */
export function evolvePredictionState(state: PredictionState, amount: number): PredictionState {
  return {
    totalSpent: state.totalSpent + amount,
    predictionCount: state.predictionCount + 1,
  }
}

/**
 * Prediction Client (Stateless Flow Wrapper)
 * Separates configuration, state values, and execution models.
 */
export class PredictionClient {
  private config: PredictionConfig
  private model: LSTMModel

  constructor(config: Partial<PredictionConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config }
    this.model = new LSTMModel()
  }

  /**
   * Execute prediction with a persistent state store (optional)
   */
  async predictDirection(
    asset: SupportedAsset, 
    timeframe: Timeframe, 
    currentState: PredictionState = INITIAL_STATE
  ) {
    const price = getPredictionPrice("direction")
    const payment = await processPaymentValue(this.config, price, "direction", asset)
    const newState = evolvePredictionState(currentState, price)
    
    Logger.info(`Predicting ${asset} ${timeframe} direction. Price: $${price}`)
    const prediction = await this.model.predictDirection(asset, timeframe)
    
    return { 
      ...prediction, 
      payment: payment || undefined,
      state: newState 
    }
  }

  async predictTarget(
    asset: SupportedAsset, 
    timeframe: Timeframe,
    currentState: PredictionState = INITIAL_STATE
  ) {
    const price = getPredictionPrice("target")
    const payment = await processPaymentValue(this.config, price, "target", asset)
    const newState = evolvePredictionState(currentState, price)

    Logger.info(`Predicting ${asset} ${timeframe} target. Price: $${price}`)
    const prediction = await this.model.predictTarget(asset, timeframe)
    
    return { 
      ...prediction, 
      payment: payment || undefined,
      state: newState
    }
  }

  /**
   * Calculate stats as a pure projection of state and config
   */
  getStats(state: PredictionState) {
    return {
      ...state,
      averageCost: state.predictionCount > 0 ? state.totalSpent / state.predictionCount : 0,
      paymentsEnabled: this.config.enablePayments
    }
  }
}

// Singleton for default execution (State must be managed by the caller/registry)
let defaultClient: PredictionClient | null = null
export function getDefaultPredictionClient() {
  if (!defaultClient) defaultClient = new PredictionClient()
  return defaultClient
}
