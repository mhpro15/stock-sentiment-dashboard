"use client";

import { NewsItem } from '../types';
import { ExternalLink, Calendar } from 'lucide-react';

interface NewsPanelProps {
  news: NewsItem[];
}

export default function NewsPanel({ news }: NewsPanelProps) {
  if (news.length === 0) {
    return (
      <div className="text-center text-gray-500 dark:text-gray-400 py-8">
        <p>No recent news available for this stock.</p>
      </div>
    );
  }

  const getSentimentBadge = (sentiment?: string) => {
    if (!sentiment) return null;
    
    const colors = {
      positive: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      negative: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      neutral: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
    };

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[sentiment as keyof typeof colors]}`}>
        {sentiment.charAt(0).toUpperCase() + sentiment.slice(1)}
      </span>
    );
  };

  return (
    <div className="space-y-4 max-h-96 overflow-y-auto">
      {news.map((item, index) => (
        <div 
          key={index}
          className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        >
          <div className="flex justify-between items-start mb-2">
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2">
              {item.title}
            </h4>
            {getSentimentBadge(item.sentiment)}
          </div>
          
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
            {item.description}
          </p>
          
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <div className="flex items-center">
              <Calendar className="w-3 h-3 mr-1" />
              <span>{new Date(item.publishedAt).toLocaleDateString()}</span>
              <span className="mx-2">•</span>
              <span>{item.source}</span>
            </div>
            
            <a 
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              <ExternalLink className="w-3 h-3 mr-1" />
              Read more
            </a>
          </div>
          
          {item.sentimentScore && (
            <div className="mt-2 pt-2 border-t border-gray-100 dark:border-gray-600">
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Sentiment Score: {item.sentimentScore.toFixed(2)}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
