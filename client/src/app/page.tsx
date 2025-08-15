"use client";

import React, { useState, useCallback, memo } from 'react';
import StockDashboard from './components/StockDashboard';
import StatusIndicator from './components/StatusIndicator';
import { AutoRefreshManager } from './components/AutoRefreshManager';
import { useStockData } from './hooks/useStockData';

function Home() {
  const [selectedStocks, setSelectedStocks] = useState<string[]>(['AAPL', 'GOOGL', 'MSFT']);
  const stockData = useStockData(selectedStocks);

  const addStock = useCallback((symbol: string) => {
    const upperSymbol = symbol.toUpperCase();
    if (!selectedStocks.includes(upperSymbol)) {
      setSelectedStocks(prev => [...prev, upperSymbol]);
    }
  }, [selectedStocks]);

  const removeStock = useCallback((symbol: string) => {
    setSelectedStocks(prev => prev.filter(s => s !== symbol));
  }, []);

  // Calculate average last updated time
  const getAverageLastUpdated = useCallback(() => {
    const updates = Object.values(stockData.lastUpdated);
    if (updates.length === 0) return Date.now();
    return updates.reduce((sum, time) => sum + time, 0) / updates.length;
  }, [stockData.lastUpdated]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Auto-refresh manager - doesn't render anything but handles auto-refresh */}
      <AutoRefreshManager
        isEnabled={selectedStocks.length > 0 && !stockData.error}
        intervalMs={30000} // 30 seconds
        onRefresh={stockData.refreshAllData}
        dependencyString={selectedStocks.join(',')}
      />
      
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            AI-Powered Stock Sentiment Dashboard
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
            Track stock prices and market sentiment in real-time
          </p>
          
          {/* Status Indicator */}
          <div className="flex justify-center">
            <StatusIndicator
              lastUpdated={getAverageLastUpdated()}
              isOnline={!stockData.error}
              nextUpdateIn={30000} // 30 seconds
            />
          </div>

          {stockData.error && (
            <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              Error: {stockData.error}
            </div>
          )}
        </header>

        <StockDashboard
          stockData={stockData}
          selectedStocks={selectedStocks}
          onAddStock={addStock}
          onRemoveStock={removeStock}
        />
      </div>
    </div>
  );
}

export default memo(Home);
