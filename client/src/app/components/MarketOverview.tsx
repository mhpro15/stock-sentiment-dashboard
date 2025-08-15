"use client";

import { useState, useEffect } from 'react';
import { NewsItem } from '../types';
import { Newspaper, Clock, TrendingUp } from 'lucide-react';

export default function MarketOverview() {
  const [marketNews, setMarketNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMarketNews = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:3003/api/news/market');
        const news = await response.json();
        setMarketNews(news.slice(0, 5)); // Show only top 5 news items
      } catch (error) {
        console.error('Error fetching market news:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMarketNews();
    // Refresh market news every 5 minutes
    const interval = setInterval(fetchMarketNews, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <div className="flex items-center mb-4">
          <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Market Overview</h2>
        </div>
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="flex items-center mb-4">
        <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">Market Overview</h2>
      </div>
      
      <div className="space-y-4">
        {marketNews.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-sm">No market news available</p>
        ) : (
          marketNews.map((item, index) => (
            <div key={index} className="border-b border-gray-200 dark:border-gray-700 last:border-b-0 pb-3 last:pb-0">
              <div className="flex items-start space-x-3">
                <Newspaper className="w-4 h-4 mt-1 text-gray-400 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white line-clamp-2 mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
                    {item.description}
                  </p>
                  <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                    <Clock className="w-3 h-3 mr-1" />
                    <span>{new Date(item.publishedAt).toLocaleDateString()}</span>
                    <span className="mx-2">•</span>
                    <span>{item.source}</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
        
        {marketNews.length > 0 && (
          <div className="pt-2">
            <a 
              href="https://finance.yahoo.com/news" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 text-xs font-medium"
            >
              View more market news →
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
