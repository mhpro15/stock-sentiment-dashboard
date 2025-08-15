"use client";

import React, { useState, memo, useCallback } from 'react';
import { Stock, SentimentData, NewsItem } from '../types';
import MemoizedStockCard from './MemoizedStockCard';
import StockChart from './StockChart';
import NewsPanel from './NewsPanel';
import AddStockForm from './AddStockForm';
import StockCardSkeleton from './StockCardSkeleton';
import MarketOverview from './MarketOverview';
import StockPerformance from './StockPerformance';

interface StockDashboardProps {
  stockData: {
    stocks: Stock[];
    sentimentData: Record<string, SentimentData>;
    newsData: Record<string, NewsItem[]>;
    loading: boolean;
    error: string | null;
    lastUpdated: Record<string, number>;
    refreshStock: (symbol: string) => Promise<void>;
    isStockStale: (symbol: string, maxAge?: number) => boolean;
  };
  selectedStocks: string[];
  onAddStock: (symbol: string) => void;
  onRemoveStock: (symbol: string) => void;
}

export default function StockDashboard({
  stockData,
  selectedStocks,
  onAddStock,
  onRemoveStock
}: StockDashboardProps) {
  const [selectedStock, setSelectedStock] = useState<string>(selectedStocks[0] || '');
  const { stocks, sentimentData, newsData, loading, refreshStock, isStockStale } = stockData;

  // Memoize event handlers to prevent unnecessary re-renders
  const handleStockClick = useCallback((symbol: string) => {
    setSelectedStock(symbol);
  }, []);

  const handleStockRemove = useCallback((symbol: string) => {
    onRemoveStock(symbol);
  }, [onRemoveStock]);

  const handleStockRefresh = useCallback((symbol: string) => {
    return refreshStock(symbol);
  }, [refreshStock]);

  if (loading && stocks.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-lg text-gray-600 dark:text-gray-300">Loading dashboard...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Market Overview and Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MarketOverview />
        <StockPerformance stocks={stocks} />
      </div>

      {/* Add Stock Form */}
      <AddStockForm 
        onAddStock={onAddStock} 
        isLoading={loading}
        existingSymbols={selectedStocks}
      />

      {/* Stock Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading && stocks.length === 0 ? (
          <StockCardSkeleton count={selectedStocks.length} />
        ) : (
          stocks.map((stock) => {
            const isStale = isStockStale(stock.symbol);
            const lastUpdate = stockData.lastUpdated[stock.symbol];
            
            return (
              <MemoizedStockCard
                key={stock.symbol}
                stock={stock}
                sentiment={sentimentData[stock.symbol]}
                onClick={() => handleStockClick(stock.symbol)}
                onRemove={() => handleStockRemove(stock.symbol)}
                onRefresh={() => handleStockRefresh(stock.symbol)}
                isSelected={selectedStock === stock.symbol}
                isStale={isStale}
                lastUpdated={lastUpdate}
              />
            );
          })
        )}
      </div>

      {/* Detailed View */}
      {selectedStock && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Chart Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {selectedStock} - Price & Sentiment Trend
              </h2>
              <button
                onClick={() => handleStockRefresh(selectedStock)}
                className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
              >
                Refresh
              </button>
            </div>
            <StockChart 
              symbol={selectedStock}
              currentPrice={stocks.find(s => s.symbol === selectedStock)?.price || 0}
            />
          </div>

          {/* News Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Latest News for {selectedStock}
              </h2>
              {isStockStale(selectedStock) && (
                <span className="text-xs text-orange-500 bg-orange-100 px-2 py-1 rounded">
                  Data may be stale
                </span>
              )}
            </div>
            <NewsPanel news={newsData[selectedStock] || []} />
          </div>
        </div>
      )}
    </div>
  );
}
