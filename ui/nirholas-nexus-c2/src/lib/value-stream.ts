/**
 * value-stream.ts
 *
 * Implements a Rich Hickey inspired "Value-Oriented" data flow.
 * Instead of Place-Oriented Programming (PLOP) where a value like "current_price"
 * is destroyed and overwritten, this maintains an immutable, append-only stream of facts.
 * 
 * Features:
 * - Immutable Epochal time blocks
 * - Event sourcing model for UI projections
 * - Memory-safe windowing (drops oldest facts outside the horizon)
 */

export interface Fact<T> {
  entityId: string;
  value: T;
  epoch: number;
}

export class ValueStream<T> {
  private stream: Fact<T>[] = [];
  private listeners: Set<(stream: Fact<T>[]) => void> = new Set();
  
  constructor(private readonly maxHorizon: number = 5000) {}

  /**
   * Append a new observed fact to the stream.
   * This is an immutable operation; the past cannot be changed.
   */
  public append(entityId: string, value: T): void {
    const fact: Fact<T> = {
      entityId,
      value,
      epoch: Date.now()
    };
    
    // Append-only
    this.stream = [...this.stream, fact];
    
    // Truncate to memory horizon
    if (this.stream.length > this.maxHorizon) {
      this.stream = this.stream.slice(-this.maxHorizon);
    }
    
    this.notify();
  }

  /**
   * Append multiple facts simultaneously.
   */
  public batchAppend(facts: Array<{entityId: string, value: T}>): void {
    const epoch = Date.now();
    const newFacts: Fact<T>[] = facts.map(f => ({ ...f, epoch }));
    
    this.stream = [...this.stream, ...newFacts];
    
    if (this.stream.length > this.maxHorizon) {
      this.stream = this.stream.slice(-this.maxHorizon);
    }
    
    this.notify();
  }

  /**
   * Project the stream into a "current state" view.
   * This is a pure function of the stream.
   */
  public projectLatest(): Record<string, Fact<T>> {
    // Fold right to get the latest value for each entity
    const projection: Record<string, Fact<T>> = {};
    for (const fact of this.stream) {
      projection[fact.entityId] = fact;
    }
    return projection;
  }

  /**
   * Subscribe to the immutable stream for reactivity
   */
  public subscribe(callback: (stream: Fact<T>[]) => void): () => void {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  private notify(): void {
    const currentStream = this.stream;
    this.listeners.forEach(listener => listener(currentStream));
  }
}

// Global registry of streams to decouple UI from source ingestion
export const MarketDataStream = new ValueStream<number>();
export const ReasoningStream = new ValueStream<any>();
