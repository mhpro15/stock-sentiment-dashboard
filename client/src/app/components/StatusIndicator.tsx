"use client";

import { useState, useEffect } from 'react';
import { Wifi, WifiOff, Clock } from 'lucide-react';

interface StatusIndicatorProps {
  lastUpdated: number;
  isOnline?: boolean;
  nextUpdateIn?: number;
}

export default function StatusIndicator({ 
  lastUpdated, 
  isOnline = true, 
  nextUpdateIn 
}: StatusIndicatorProps) {
  const [timeAgo, setTimeAgo] = useState('');
  const [countdown, setCountdown] = useState(nextUpdateIn || 0);

  useEffect(() => {
    const updateTimeAgo = () => {
      const now = Date.now();
      const diff = now - lastUpdated;
      const minutes = Math.floor(diff / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);

      if (minutes === 0) {
        setTimeAgo(`${seconds}s ago`);
      } else if (minutes < 60) {
        setTimeAgo(`${minutes}m ${seconds}s ago`);
      } else {
        const hours = Math.floor(minutes / 60);
        setTimeAgo(`${hours}h ${minutes % 60}m ago`);
      }
    };

    updateTimeAgo();
    const interval = setInterval(updateTimeAgo, 1000);
    return () => clearInterval(interval);
  }, [lastUpdated]);

  useEffect(() => {
    if (nextUpdateIn && nextUpdateIn > 0) {
      setCountdown(nextUpdateIn);
      const interval = setInterval(() => {
        setCountdown(prev => Math.max(0, prev - 1000));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [nextUpdateIn]);

  const formatCountdown = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    
    if (minutes > 0) {
      return `${minutes}m ${remainingSeconds}s`;
    }
    return `${remainingSeconds}s`;
  };

  return (
    <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
      {/* Connection Status */}
      <div className="flex items-center space-x-1">
        {isOnline ? (
          <Wifi className="w-4 h-4 text-green-500" />
        ) : (
          <WifiOff className="w-4 h-4 text-red-500" />
        )}
        <span className={isOnline ? 'text-green-600' : 'text-red-600'}>
          {isOnline ? 'Online' : 'Offline'}
        </span>
      </div>

      {/* Last Updated */}
      <div className="flex items-center space-x-1">
        <Clock className="w-4 h-4" />
        <span>Updated {timeAgo}</span>
      </div>

      {/* Next Update Countdown */}
      {countdown > 0 && (
        <div className="text-blue-600 dark:text-blue-400">
          Next update in {formatCountdown(countdown)}
        </div>
      )}
    </div>
  );
}
