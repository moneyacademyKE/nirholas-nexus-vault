/**
 * Substrate Sync (Client Ingestor)
 * 
 * Bridges the filesystem-based result substrate to the in-memory ValueStream.
 * Follows the Observation-as-Ingestion pattern.
 */

import { MarketDataStream, ReasoningStream } from './value-stream';

class SubstrateSync {
  private static instance: SubstrateSync;
  private interval: ReturnType<typeof setInterval> | null = null;
  private lastUpdate: number = 0;

  private constructor() {}

  public static getInstance(): SubstrateSync {
    if (!SubstrateSync.instance) {
      SubstrateSync.instance = new SubstrateSync();
    }
    return SubstrateSync.instance;
  }

  public start(frequencyMs: number = 2000): void {
    if (this.interval) return;
    
    console.log(`[Substrate] Starting sync with frequency ${frequencyMs}ms...`);
    this.interval = setInterval(() => this.poll(), frequencyMs);
    this.poll();
  }

  public stop(): void {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  private async poll(): Promise<void> {
    try {
      const response = await fetch('/api/substrate');
      if (!response.ok) throw new Error(`Substrate fetch failed: ${response.statusText}`);
      
      const data = await response.json();
      
      if (data.prices && Object.keys(data.prices).length > 0) {
        const batch: Array<{entityId: string, value: number}> = [];
        
        Object.entries(data.prices).forEach(([id, info]: [string, any]) => {
          if (info.lastUpdate > this.lastUpdate) {
            batch.push({ entityId: id, value: info.price });
          }
        });

        if (batch.length > 0) {
          MarketDataStream.batchAppend(batch);
          this.lastUpdate = Date.now();
        }
      }
      
      if (data.audit && data.audit.length > 0) {
        ReasoningStream.batchAppend(data.audit.map((item: any) => ({
            entityId: item.id,
            value: item
        })));
      }
    } catch (error) {
      console.error('[Substrate] Sync error:', error);
    }
  }
}

export const substrateSync = SubstrateSync.getInstance();
