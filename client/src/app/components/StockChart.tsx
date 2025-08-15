"use client";

import { useState, useEffect } from 'react';
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Bar } from 'recharts';

interface StockChartProps {
  symbol: string;
  currentPrice: number;
}

interface ChartData {
  time: string;
  price: number;
  sentimentScore: number;
}

export default function StockChart({ symbol, currentPrice }: StockChartProps) {
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistoricalData = async () => {
      try {
        setLoading(true);
        // Fetch sentiment history
        const response = await fetch(`http://localhost:3003/api/sentiment/${symbol}/history?days=7`);
        const sentimentHistory = await response.json();

        // Generate mock price history based on current price
        const data: ChartData[] = sentimentHistory.map((item: { timestamp: number; score: number }, index: number) => {
          const variation = (Math.random() - 0.5) * 0.1; // ±5% variation
          const price = currentPrice * (1 + variation - (index * 0.01)); // Slight downward trend for older data
          
          return {
            time: new Date(item.timestamp).toLocaleDateString(),
            price: Math.max(price, currentPrice * 0.8), // Minimum 80% of current price
            sentimentScore: item.score
          };
        });

        setChartData(data.reverse()); // Show oldest to newest
      } catch (error) {
        console.error('Error fetching chart data:', error);
        // Generate fallback data
        const fallbackData: ChartData[] = [];
        for (let i = 6; i >= 0; i--) {
          const date = new Date();
          date.setDate(date.getDate() - i);
          fallbackData.push({
            time: date.toLocaleDateString(),
            price: currentPrice * (0.95 + Math.random() * 0.1),
            sentimentScore: (Math.random() - 0.5) * 2
          });
        }
        setChartData(fallbackData);
      } finally {
        setLoading(false);
      }
    };

    if (symbol && currentPrice) {
      fetchHistoricalData();
    }
  }, [symbol, currentPrice]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis 
            dataKey="time" 
            className="text-xs"
            tick={{ fontSize: 12 }}
          />
          <YAxis 
            yAxisId="price"
            orientation="left"
            className="text-xs"
            tick={{ fontSize: 12 }}
          />
          <YAxis 
            yAxisId="sentiment"
            orientation="right"
            domain={[-1, 1]}
            className="text-xs"
            tick={{ fontSize: 12 }}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              border: 'none',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
            formatter={(value: number | string, name: string) => [
              name === 'price' ? `$${typeof value === 'number' ? value.toFixed(2) : value}` : typeof value === 'number' ? value.toFixed(2) : value,
              name === 'price' ? 'Stock Price' : 'Sentiment Score'
            ]}
          />
          <Legend />
          <Line
            yAxisId="price"
            type="monotone"
            dataKey="price"
            stroke="#3B82F6"
            strokeWidth={2}
            dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
            name="Stock Price"
          />
          <Bar
            yAxisId="sentiment"
            dataKey="sentimentScore"
            fill="#10B981"
            opacity={0.6}
            name="Sentiment Score"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
