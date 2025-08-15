export interface Stock {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  timestamp: number;
  volume?: number;
  marketCap?: number;
  peRatio?: number;
  high52Week?: number;
  low52Week?: number;
}

export interface NewsItem {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  source: string;
  sentiment?: 'positive' | 'negative' | 'neutral';
  sentimentScore?: number;
  content?: string;
  urlToImage?: string;
}

export interface SentimentData {
  symbol: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  score: number;
  confidence?: number;
  reasoning?: string;
  timestamp: number;
  newsCount?: number;
}

export interface HistoricalData {
  date: Date;
  price: number;
  volume: number;
  high: number;
  low: number;
  open: number;
}

export interface SentimentResult {
  sentiment: 'positive' | 'negative' | 'neutral';
  score: number;
  confidence: number;
  reasoning?: string;
}
