import React from 'react';
import { cn } from '../../lib/utils';

export interface LoadingSkeletonProps {
  type?: 'card' | 'table' | 'stat' | 'profile' | 'queue';
  count?: number;
  className?: string;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  type = 'card',
  count = 1,
  className = '',
}) => {
  const renderItem = (index: number) => {
    switch (type) {
      case 'stat':
        return (
          <div
            key={index}
            className="p-5 rounded-2xl border border-border bg-card animate-pulse space-y-3"
          >
            <div className="flex justify-between items-start">
              <div className="h-3 bg-muted rounded w-1/3" />
              <div className="h-9 w-9 rounded-xl bg-muted" />
            </div>
            <div className="h-7 bg-muted rounded w-1/2" />
            <div className="h-4 bg-muted rounded w-2/5" />
          </div>
        );

      case 'queue':
        return (
          <div
            key={index}
            className="p-6 rounded-2xl border border-border bg-card animate-pulse space-y-4"
          >
            <div className="flex justify-between items-center">
              <div className="h-5 bg-muted rounded w-1/4" />
              <div className="h-6 bg-muted rounded-full w-20" />
            </div>
            <div className="flex items-center gap-6 py-4">
              <div className="h-24 w-24 rounded-full bg-muted shrink-0" />
              <div className="space-y-2 flex-1">
                <div className="h-8 bg-muted rounded w-1/3" />
                <div className="h-4 bg-muted rounded w-1/2" />
              </div>
            </div>
          </div>
        );

      case 'table':
        return (
          <div
            key={index}
            className="rounded-2xl border border-border bg-card p-4 space-y-3 animate-pulse"
          >
            <div className="h-8 bg-muted rounded w-full" />
            <div className="h-10 bg-muted/70 rounded w-full" />
            <div className="h-10 bg-muted/70 rounded w-full" />
            <div className="h-10 bg-muted/70 rounded w-full" />
          </div>
        );

      case 'profile':
        return (
          <div
            key={index}
            className="p-4 rounded-xl border border-border bg-card flex items-center gap-3 animate-pulse"
          >
            <div className="h-11 w-11 rounded-full bg-muted shrink-0" />
            <div className="space-y-1.5 flex-1">
              <div className="h-4 bg-muted rounded w-2/5" />
              <div className="h-3 bg-muted rounded w-1/4" />
            </div>
          </div>
        );

      case 'card':
      default:
        return (
          <div
            key={index}
            className="p-6 rounded-2xl border border-border bg-card animate-pulse space-y-4"
          >
            <div className="h-5 bg-muted rounded w-1/3" />
            <div className="h-4 bg-muted rounded w-3/4" />
            <div className="h-20 bg-muted/60 rounded-xl w-full" />
          </div>
        );
    }
  };

  return (
    <div className={cn('grid gap-4', className)}>
      {Array.from({ length: count }).map((_, i) => renderItem(i))}
    </div>
  );
};
