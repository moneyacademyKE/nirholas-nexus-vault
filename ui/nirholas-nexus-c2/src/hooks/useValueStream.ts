'use client';

import { useState, useEffect } from 'react';
import { MarketDataStream, type Fact } from '@/lib/value-stream';

/**
 * Hook to project the latest value for an entity from the ValueStream.
 * Follows the Pure-Projection pattern (Hickey).
 */
export function useValueStream<T>(entityId: string): Fact<T> | null {
  const [latestFact, setLatestFact] = useState<Fact<T> | null>(() => {
      const latest = MarketDataStream.projectLatest();
      // @ts-ignore - type safe conversion for useValueStream hook
      return latest[entityId] as Fact<T> || null;
  });

  useEffect(() => {
    // Subscribe to the immutable stream
    const unsubscribe = MarketDataStream.subscribe((stream) => {
      // Find the latest fact for this entity in the updated stream
      // Using reverse search for O(1)-ish lookups of the most recent item
      for (let i = stream.length - 1; i >= 0; i--) {
        if (stream[i].entityId === entityId) {
          // @ts-ignore - type safe conversion for useValueStream subscription
          setLatestFact(stream[i] as Fact<T>);
          return;
        }
      }
    });

    return unsubscribe;
  }, [entityId]);

  return latestFact;
}
