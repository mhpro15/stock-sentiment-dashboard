"use client";

import React, { useState, memo } from 'react';
import { Stock, SentimentData } from '../types';
import { TrendingUp, TrendingDown, X, RefreshCw } from 'lucide-react';

interface StockCardProps {
  stock: Stock;
  sentiment?: SentimentData;
  onClick: () => void;
  onRemove: () => void;
  onRefresh?: () => Promise<void>;
  isSelected: boolean;
  isStale?: boolean;
  lastUpdated?: number;
}

function StockCard({ 
  stock, 
  sentiment, 
  onClick, 
  onRemove,
  onRefresh,
  isSelected,
  isStale = false,
  lastUpdated
}: StockCardProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const isPositive = stock.change > 0;
  
  const sentimentColor = sentiment?.sentiment === 'positive' 
    ? 'text-green-600' 
    : sentiment?.sentiment === 'negative' 
    ? 'text-red-600' 
    : 'text-gray-600';

  const sentimentBg = sentiment?.sentiment === 'positive' 
    ? 'bg-green-100 dark:bg-green-900' 
    : sentiment?.sentiment === 'negative' 
    ? 'bg-red-100 dark:bg-red-900' 
    : 'bg-gray-100 dark:bg-gray-700';

  const handleRefresh = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onRefresh && !isRefreshing) {
      setIsRefreshing(true);
      try {
        await onRefresh();
      } finally {
        setIsRefreshing(false);
      }
    }
  };

  const formatLastUpdated = (timestamp?: number) => {
    if (!timestamp) return '';
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just updated';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return 'Over 24h ago';
  };

  return (
    <div 
      onClick={onClick}
      className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 cursor-pointer transition-all hover:shadow-xl ${
        isSelected ? 'ring-2 ring-blue-500' : ''
      } ${isStale ? 'border-l-4 border-orange-400' : ''}`}
    >
      {/* Header with symbol, controls, and status */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            {stock.symbol}
          </h3>
          {lastUpdated && (
            <div className={`text-xs ${isStale ? 'text-orange-500' : 'text-gray-500'}`}>
              {formatLastUpdated(lastUpdated)}
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          {onRefresh && (
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className={`p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                isRefreshing ? 'animate-spin' : ''
              }`}
              title="Refresh data"
            >
              <RefreshCw className="w-4 h-4 text-gray-400 hover:text-blue-500" />
            </button>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            title="Remove stock"
          >
            <X className="w-4 h-4 text-gray-400 hover:text-red-500" />
          </button>
        </div>
      </div>

      {/* Price information */}
      <div className="mb-4">
        <div className="text-2xl font-bold text-gray-900 dark:text-white">
          ${stock.price.toFixed(2)}
        </div>
        <div className={`flex items-center text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
          {isPositive ? '+' : ''}${stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
        </div>
        
        {/* Additional stock metrics */}
        {(stock.volume || stock.marketCap || stock.peRatio) && (
          <div className="mt-3 space-y-1">
            {stock.volume && (
              <div className="text-xs text-gray-600 dark:text-gray-400">
                Volume: {stock.volume.toLocaleString()}
              </div>
            )}
            {stock.marketCap && (
              <div className="text-xs text-gray-600 dark:text-gray-400">
                Market Cap: ${(stock.marketCap / 1e9).toFixed(1)}B
              </div>
            )}
            {stock.peRatio && (
              <div className="text-xs text-gray-600 dark:text-gray-400">
                P/E Ratio: {stock.peRatio.toFixed(1)}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Sentiment information */}
      {sentiment && (
        <div className={`${sentimentBg} rounded-lg p-3`}>
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Market Sentiment
            </span>
            <span className={`text-sm font-bold ${sentimentColor} capitalize`}>
              {sentiment.sentiment}
            </span>
          </div>
          <div className="mt-2 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${
                sentiment.sentiment === 'positive' 
                  ? 'bg-green-500' 
                  : sentiment.sentiment === 'negative' 
                  ? 'bg-red-500' 
                  : 'bg-gray-500'
              }`}
              style={{ 
                width: `${Math.abs(sentiment.score * 100)}%` 
              }}
            />
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
            Score: {sentiment.score.toFixed(2)}
            {sentiment.confidence && ` • Confidence: ${(sentiment.confidence * 100).toFixed(0)}%`}
          </div>
          {sentiment.reasoning && (
            <div className="text-xs text-gray-600 dark:text-gray-400 mt-1 italic">
              {sentiment.reasoning}
            </div>
          )}
        </div>
      )}
      
      {/* Stale data indicator */}
      {isStale && (
        <div className="mt-3 text-xs text-orange-600 bg-orange-50 dark:bg-orange-900/20 px-2 py-1 rounded">
          ⚠️ Data may be outdated
        </div>
      )}
    </div>
  );
}

// Memoize the component to prevent unnecessary re-renders
export default memo(StockCard);
