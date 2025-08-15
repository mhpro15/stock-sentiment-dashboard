"use client";

import React, { memo } from 'react';
import { Stock, SentimentData } from '../types';
import StockCard from './StockCard';

interface MemoizedStockCardProps {
  stock: Stock;
  sentiment?: SentimentData;
  onClick: () => void;
  onRemove: () => void;
  onRefresh?: () => Promise<void>;
  isSelected: boolean;
  isStale?: boolean;
  lastUpdated?: number;
}

const MemoizedStockCard = memo(function MemoizedStockCard({
  stock,
  sentiment,
  onClick,
  onRemove,
  onRefresh,
  isSelected,
  isStale,
  lastUpdated
}: MemoizedStockCardProps) {
  return (
    <StockCard
      stock={stock}
      sentiment={sentiment}
      onClick={onClick}
      onRemove={onRemove}
      onRefresh={onRefresh}
      isSelected={isSelected}
      isStale={isStale}
      lastUpdated={lastUpdated}
    />
  );
}, (prevProps, nextProps) => {
  // Custom comparison function to prevent unnecessary re-renders
  return (
    prevProps.stock.symbol === nextProps.stock.symbol &&
    prevProps.stock.price === nextProps.stock.price &&
    prevProps.stock.change === nextProps.stock.change &&
    prevProps.stock.changePercent === nextProps.stock.changePercent &&
    JSON.stringify(prevProps.sentiment) === JSON.stringify(nextProps.sentiment) &&
    prevProps.isSelected === nextProps.isSelected &&
    prevProps.isStale === nextProps.isStale &&
    prevProps.lastUpdated === nextProps.lastUpdated
  );
});

export default MemoizedStockCard;
