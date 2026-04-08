'use client';

import { useMemo } from 'react';

interface PerformanceChartProps {
  totalValue: number;
  prices: Record<string, number>;
}

export function PerformanceChart({ totalValue, prices }: PerformanceChartProps) {
  const coinCount = useMemo(() => Object.keys(prices).length, [prices]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Portfolio Performance</h2>
        <span className="text-sm text-gray-500 dark:text-gray-400">{coinCount} asset{coinCount !== 1 ? 's' : ''}</span>
      </div>
      
      <div className="flex items-end justify-center gap-2 h-32">
        {Object.entries(prices).slice(0, 8).map(([coinId, price], i) => {
          const heightPercent = totalValue > 0 ? Math.max(10, (price / totalValue) * 100) : 20;
          const colors = [
            'bg-orange-500', 'bg-blue-500', 'bg-purple-500', 'bg-green-500',
            'bg-pink-500', 'bg-yellow-500', 'bg-cyan-500', 'bg-red-500'
          ];
          return (
            <div key={coinId} className="flex flex-col items-center gap-1 flex-1">
              <div
                className={`w-full rounded-t-md ${colors[i % colors.length]} opacity-80 hover:opacity-100 transition-all`}
                style={{ height: `${Math.min(heightPercent, 100)}%` }}
                title={`${coinId}: $${price.toLocaleString()}`}
              />
              <span className="text-xs text-gray-500 dark:text-gray-400 truncate w-full text-center">
                {coinId.slice(0, 3).toUpperCase()}
              </span>
            </div>
          );
        })}
        {coinCount === 0 && (
          <div className="text-center text-gray-400 dark:text-gray-500 py-8">
            <div className="text-3xl mb-2">📊</div>
            <p className="text-sm">Add holdings to see chart</p>
          </div>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 flex justify-between text-sm">
        <span className="text-gray-500 dark:text-gray-400">Total Value</span>
        <span className="font-semibold text-gray-900 dark:text-white">
          ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      </div>
    </div>
  );
}
