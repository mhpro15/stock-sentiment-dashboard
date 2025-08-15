"use client";

import { Stock } from '../types';

// Utility function for deep comparison with performance optimization
export function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  
  if (a == null || b == null) return false;
  
  if (typeof a !== typeof b) return false;
  
  if (typeof a !== 'object') return a === b;
  
  // Fast check for arrays
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  
  if (Array.isArray(a)) {
    if (a.length !== (b as unknown[]).length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!deepEqual(a[i], (b as unknown[])[i])) return false;
    }
    return true;
  }
  
  // Object comparison
  const keysA = Object.keys(a as Record<string, unknown>);
  const keysB = Object.keys(b as Record<string, unknown>);
  
  if (keysA.length !== keysB.length) return false;
  
  for (const key of keysA) {
    if (!keysB.includes(key)) return false;
    if (!deepEqual((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key])) return false;
  }
  
  return true;
}

// Utility function for shallow comparison of stock data
export function stocksEqual(a: Stock[], b: Stock[]): boolean {
  if (a.length !== b.length) return false;
  
  for (let i = 0; i < a.length; i++) {
    const stockA = a[i];
    const stockB = b[i];
    
    if (
      stockA.symbol !== stockB.symbol ||
      stockA.price !== stockB.price ||
      stockA.change !== stockB.change ||
      stockA.changePercent !== stockB.changePercent ||
      stockA.volume !== stockB.volume
    ) {
      return false;
    }
  }
  
  return true;
}
