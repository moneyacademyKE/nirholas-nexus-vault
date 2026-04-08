'use client';

import { useState, useEffect } from 'react';
import { ReasoningStream, type Fact } from '@/lib/value-stream';

/**
 * Reasoning Feed Component (Pillar 5 - C2)
 * 
 * Projects the Agent's strategic reasoning substrate into a live feed.
 * Displays "Intents" (Thought) and "Results" (Action/Outcome).
 */
export function ReasoningFeed() {
  const [feed, setFeed] = useState<Fact<any>[]>([]);

  useEffect(() => {
    // Subscribe to the global reasoning value stream
    const unsubscribe = ReasoningStream.subscribe((stream) => {
      // Show latest 20 items in reverse chronological order
      setFeed([...stream].reverse().slice(0, 20));
    });

    return unsubscribe;
  }, []);

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-lg p-4 overflow-hidden h-full flex flex-col">
      <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
        <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
        Agent Strategic Feed
      </h3>
      
      <div className="flex-1 overflow-y-auto space-y-4 scrollbar-hide">
        {feed.length === 0 ? (
          <div className="text-slate-600 text-sm italic py-4">
            Awaiting strategic intent logs from Brain...
          </div>
        ) : (
          feed.map((fact) => (
            <div key={fact.epoch + fact.entityId} className="border-l-2 border-slate-700 pl-4 py-1 relative">
              <div className="absolute -left-[5px] top-2 w-2 h-2 bg-slate-700 rounded-full" />
              
              <div className="flex justify-between items-start mb-1">
                <span className="text-blue-400 text-xs font-mono">
                  {fact.value.type === 'INTENT' ? 'STRATEGIC_INTENT' : 'TACTICAL_RESULT'}
                </span>
                <span className="text-slate-500 text-[10px]">
                  {new Date(fact.epoch).toLocaleTimeString()}
                </span>
              </div>
              
              <div className="text-slate-300 text-sm font-medium">
                {fact.value.action} 
                <span className="text-slate-500 text-xs ml-2">({fact.value.target})</span>
              </div>

              {fact.value.reasoning_context && (
                <div className="text-slate-500 text-xs mt-1 italic">
                  "{fact.value.reasoning_context}"
                </div>
              )}

              {fact.value.success !== undefined && (
                <div className={`text-xs mt-1 ${fact.value.success ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {fact.value.success ? '✓ SUCCESS' : `✗ FAILED: ${fact.value.error}`}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
