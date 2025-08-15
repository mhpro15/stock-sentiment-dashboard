"use client";

interface StockCardSkeletonProps {
  count?: number;
}

export default function StockCardSkeleton({ count = 3 }: StockCardSkeletonProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 animate-pulse"
        >
          {/* Header skeleton */}
          <div className="flex justify-between items-start mb-4">
            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
            <div className="h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </div>

          {/* Price skeleton */}
          <div className="mb-4">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-24 mb-2"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-32 mb-3"></div>
            
            {/* Metrics skeleton */}
            <div className="space-y-1">
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-18"></div>
            </div>
          </div>

          {/* Sentiment skeleton */}
          <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3">
            <div className="flex justify-between items-center mb-2">
              <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-24"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-16"></div>
            </div>
            <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded w-full mb-1"></div>
            <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-32"></div>
          </div>
        </div>
      ))}
    </>
  );
}
