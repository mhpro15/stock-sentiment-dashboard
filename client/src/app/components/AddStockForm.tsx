"use client";

import { useState } from 'react';
import { Plus, Loader } from 'lucide-react';

interface AddStockFormProps {
  onAddStock: (symbol: string) => void;
  isLoading?: boolean;
  existingSymbols?: string[];
}

export default function AddStockForm({ 
  onAddStock, 
  isLoading = false,
  existingSymbols = []
}: AddStockFormProps) {
  const [symbol, setSymbol] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedSymbol = symbol.trim().toUpperCase();
    
    if (!trimmedSymbol) {
      setError('Please enter a stock symbol');
      return;
    }

    if (existingSymbols.includes(trimmedSymbol)) {
      setError('Stock already added to your portfolio');
      return;
    }

    // Basic validation for stock symbol format
    if (!/^[A-Z]{1,5}$/.test(trimmedSymbol)) {
      setError('Please enter a valid stock symbol (1-5 letters)');
      return;
    }

    setError('');
    onAddStock(trimmedSymbol);
    setSymbol('');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSymbol(e.target.value);
    if (error) setError(''); // Clear error when user starts typing
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <label htmlFor="stock-symbol" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Add Stock Symbol
          </label>
          <input
            id="stock-symbol"
            type="text"
            value={symbol}
            onChange={handleInputChange}
            placeholder="e.g., AAPL, GOOGL, MSFT"
            disabled={isLoading}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-colors ${
              error 
                ? 'border-red-300 dark:border-red-600' 
                : 'border-gray-300 dark:border-gray-600'
            } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
          />
          {error && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          )}
        </div>
        <div className="flex items-end">
          <button
            type="submit"
            disabled={isLoading || !symbol.trim()}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <Loader className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Plus className="w-4 h-4 mr-2" />
            )}
            Add Stock
          </button>
        </div>
      </div>
    </form>
  );
}
