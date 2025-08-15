"use client";

import { useEffect, useRef } from 'react';

interface AutoRefreshManagerProps {
  isEnabled: boolean;
  intervalMs: number;
  onRefresh: () => Promise<void>;
  dependencyString: string; // Use a string representation for dependencies
}

export function AutoRefreshManager({ 
  isEnabled, 
  intervalMs, 
  onRefresh, 
  dependencyString 
}: AutoRefreshManagerProps) {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  
  useEffect(() => {
    if (!isEnabled) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    // Clear existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    // Set up new interval
    intervalRef.current = setInterval(() => {
      onRefresh().catch(console.error);
    }, intervalMs);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isEnabled, intervalMs, onRefresh, dependencyString]);

  return null; // This component doesn't render anything
}
