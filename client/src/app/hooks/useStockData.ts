"use client";

import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { Stock, NewsItem, SentimentData } from '../types';
import { stocksEqual, deepEqual } from '../utils/dataComparison';

export function useStockData(selectedStocks: string[]) {
  // Separate states to prevent unnecessary re-renders
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [sentimentData, setSentimentData] = useState<Record<string, SentimentData>>({});
  const [newsData, setNewsData] = useState<Record<string, NewsItem[]>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Record<string, number>>({});

  const abortControllerRef = useRef<AbortController | null>(null);

  // Update timestamp for specific stock
  const updateTimestamp = useCallback((symbol: string) => {
    setLastUpdated(prev => ({
      ...prev,
      [symbol]: Date.now()
    }));
  }, []);

  // Fetch stock prices (batch)
  const fetchStockPrices = useCallback(async (symbols: string[], signal?: AbortSignal) => {
    try {
      const response = await fetch(
        `http://localhost:3003/api/stocks?symbols=${symbols.join(',')}`,
        { signal }
      );
      if (!response.ok) throw new Error('Failed to fetch stock data');
      
      const stocksData = await response.json();
      
      // Only update stocks if data actually changed
      setStocks(prevStocks => {
        const hasChanged = !stocksEqual(prevStocks, stocksData);
        return hasChanged ? stocksData : prevStocks;
      });
      
      setLoading(false);
      setError(null);
      
      // Update timestamps for all stocks
      symbols.forEach(symbol => updateTimestamp(symbol));
      
      return stocksData;
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') {
        setError(error.message);
        setLoading(false);
      }
      throw error;
    }
  }, [updateTimestamp]);

  // Fetch sentiment data for a specific stock
  const fetchSentimentData = useCallback(async (symbol: string, signal?: AbortSignal) => {
    try {
      const response = await fetch(`http://localhost:3003/api/sentiment/${symbol}`, { signal });
      if (!response.ok) throw new Error(`Failed to fetch sentiment for ${symbol}`);
      
      const sentiment = await response.json();
      
      // Only update if sentiment data actually changed
      setSentimentData(prev => {
        if (deepEqual(prev[symbol], sentiment)) {
          return prev; // No change, return same reference
        }
        return {
          ...prev,
          [symbol]: sentiment
        };
      });
      
      updateTimestamp(symbol);
      return sentiment;
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') {
        console.error(`Error fetching sentiment for ${symbol}:`, error);
      }
      throw error;
    }
  }, [updateTimestamp]);

  // Fetch news data for a specific stock
  const fetchNewsData = useCallback(async (symbol: string, signal?: AbortSignal) => {
    try {
      const response = await fetch(`http://localhost:3003/api/news/${symbol}`, { signal });
      if (!response.ok) throw new Error(`Failed to fetch news for ${symbol}`);
      
      const news = await response.json();
      
      // Only update if news data actually changed
      setNewsData(prev => {
        if (deepEqual(prev[symbol], news)) {
          return prev; // No change, return same reference
        }
        return {
          ...prev,
          [symbol]: news
        };
      });
      
      updateTimestamp(symbol);
      return news;
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') {
        console.error(`Error fetching news for ${symbol}:`, error);
      }
      throw error;
    }
  }, [updateTimestamp]);

  // Fetch all data for stocks
  const fetchAllData = useCallback(async (symbols: string[]) => {
    // Cancel previous requests
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    
    abortControllerRef.current = new AbortController();
    const signal = abortControllerRef.current.signal;

    try {
      // Fetch stock prices first (batch)
      await fetchStockPrices(symbols, signal);
      
      // Fetch sentiment and news data in parallel for each stock
      const dataPromises = symbols.map(async (symbol) => {
        try {
          await Promise.all([
            fetchSentimentData(symbol, signal),
            fetchNewsData(symbol, signal)
          ]);
        } catch {
          // Individual stock data fetch errors are handled in the fetch functions
        }
      });

      await Promise.allSettled(dataPromises);
    } catch {
      // Main error handling is done in fetchStockPrices
    }
  }, [fetchStockPrices, fetchSentimentData, fetchNewsData]);

  // Refresh data for a specific stock
  const refreshStock = useCallback(async (symbol: string) => {
    if (!selectedStocks.includes(symbol)) return;

    const signal = new AbortController().signal;
    
    try {
      await Promise.all([
        fetchStockPrices([symbol], signal),
        fetchSentimentData(symbol, signal),
        fetchNewsData(symbol, signal)
      ]);
    } catch (error) {
      console.error(`Error refreshing ${symbol}:`, error);
    }
  }, [selectedStocks, fetchStockPrices, fetchSentimentData, fetchNewsData]);

  // Refresh all data
  const refreshAllData = useCallback(async () => {
    if (selectedStocks.length === 0) return;
    return fetchAllData(selectedStocks);
  }, [selectedStocks, fetchAllData]);

  // Setup initial data fetch only
  useEffect(() => {
    if (selectedStocks.length === 0) {
      setStocks([]);
      setLoading(false);
      return;
    }

    // Initial fetch only
    fetchAllData(selectedStocks);
  }, [selectedStocks, fetchAllData]);

  // Separate effect for cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  // Check if stock data is stale
  const isStockStale = useCallback((symbol: string, maxAge = 60000) => { // 1 minute
    const lastUpdate = lastUpdated[symbol];
    return !lastUpdate || (Date.now() - lastUpdate) > maxAge;
  }, [lastUpdated]);

  // Memoize the return object to prevent unnecessary re-renders
  const stockDataReturn = useMemo(() => ({
    stocks,
    sentimentData,
    newsData,
    loading,
    error,
    lastUpdated,
    refreshStock,
    refreshAllData,
    isStockStale
  }), [stocks, sentimentData, newsData, loading, error, lastUpdated, refreshStock, refreshAllData, isStockStale]);

  return stockDataReturn;
}
