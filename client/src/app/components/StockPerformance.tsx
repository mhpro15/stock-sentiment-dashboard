"use client";

import { useState, useEffect } from 'react';
import { Stock } from '../types';
import { TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react';

interface StockPerformanceProps {
  stocks: Stock[];
}

interface MarketSummary {
  totalValue: number;
  totalChange: number;
  totalChangePercent: number;
  bestPerformer?: Stock;
  worstPerformer?: Stock;
}

export default function StockPerformance({ stocks }: StockPerformanceProps) {
  const [marketSummary, setMarketSummary] = useState<MarketSummary | null>(null);

  useEffect(() => {
    if (stocks.length === 0) {
      setMarketSummary(null);
      return;
    }

    const totalValue = stocks.reduce((sum, stock) => sum + stock.price, 0);
    const totalChange = stocks.reduce((sum, stock) => sum + stock.change, 0);
    const totalChangePercent = stocks.reduce((sum, stock) => sum + stock.changePercent, 0) / stocks.length;
    
    const sortedByChange = [...stocks].sort((a, b) => b.changePercent - a.changePercent);
    const bestPerformer = sortedByChange[0];
    const worstPerformer = sortedByChange[sortedByChange.length - 1];

    setMarketSummary({
      totalValue,
      totalChange,
      totalChangePercent,
      bestPerformer,
      worstPerformer
    });
  }, [stocks]);

  if (!marketSummary || stocks.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <div className="flex items-center mb-4">
          <Activity className="w-5 h-5 mr-2 text-green-600" />
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Portfolio Performance</h2>
        </div>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Add stocks to see performance metrics</p>
      </div>
    );
  }

  const isPositiveChange = marketSummary.totalChange > 0;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="flex items-center mb-6">
        <Activity className="w-5 h-5 mr-2 text-green-600" />
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">Portfolio Performance</h2>
      </div>

      {/* Overall Performance */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <div className="flex items-center">
            <DollarSign className="w-4 h-4 text-gray-600 dark:text-gray-400 mr-2" />
            <span className="text-sm text-gray-600 dark:text-gray-400">Total Value</span>
          </div>
          <div className="text-xl font-bold text-gray-900 dark:text-white mt-1">
            ${marketSummary.totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <div className="flex items-center">
            {isPositiveChange ? (
              <TrendingUp className="w-4 h-4 text-green-600 mr-2" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-600 mr-2" />
            )}
            <span className="text-sm text-gray-600 dark:text-gray-400">Total Change</span>
          </div>
          <div className={`text-xl font-bold mt-1 ${isPositiveChange ? 'text-green-600' : 'text-red-600'}`}>
            {isPositiveChange ? '+' : ''}${marketSummary.totalChange.toFixed(2)}
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <div className="flex items-center">
            {marketSummary.totalChangePercent > 0 ? (
              <TrendingUp className="w-4 h-4 text-green-600 mr-2" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-600 mr-2" />
            )}
            <span className="text-sm text-gray-600 dark:text-gray-400">Avg Change %</span>
          </div>
          <div className={`text-xl font-bold mt-1 ${marketSummary.totalChangePercent > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {marketSummary.totalChangePercent > 0 ? '+' : ''}{marketSummary.totalChangePercent.toFixed(2)}%
          </div>
        </div>
      </div>

      {/* Best and Worst Performers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Best Performer */}
        <div className="border border-green-200 dark:border-green-800 rounded-lg p-4 bg-green-50 dark:bg-green-900/20">
          <div className="flex items-center mb-2">
            <TrendingUp className="w-4 h-4 text-green-600 mr-2" />
            <span className="text-sm font-medium text-green-800 dark:text-green-400">Best Performer</span>
          </div>
          <div className="text-lg font-bold text-gray-900 dark:text-white">
            {marketSummary.bestPerformer?.symbol}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">
            ${marketSummary.bestPerformer?.price.toFixed(2)}
          </div>
          <div className="text-green-600 font-medium">
            +{marketSummary.bestPerformer?.changePercent.toFixed(2)}%
          </div>
        </div>

        {/* Worst Performer */}
        <div className="border border-red-200 dark:border-red-800 rounded-lg p-4 bg-red-50 dark:bg-red-900/20">
          <div className="flex items-center mb-2">
            <TrendingDown className="w-4 h-4 text-red-600 mr-2" />
            <span className="text-sm font-medium text-red-800 dark:text-red-400">Worst Performer</span>
          </div>
          <div className="text-lg font-bold text-gray-900 dark:text-white">
            {marketSummary.worstPerformer?.symbol}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">
            ${marketSummary.worstPerformer?.price.toFixed(2)}
          </div>
          <div className="text-red-600 font-medium">
            {marketSummary.worstPerformer?.changePercent.toFixed(2)}%
          </div>
        </div>
      </div>
    </div>
  );
}
