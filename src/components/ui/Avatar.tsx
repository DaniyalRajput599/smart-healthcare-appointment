import React from 'react';
import * as AvatarPrimitive from '@radix-ui/react-avatar';
import { cn } from '../../lib/utils';

export interface AvatarProps extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root> {
  src?: string;
  alt?: string;
  fallbackText?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'busy' | 'away' | 'offline';
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = '',
  fallbackText,
  size = 'md',
  status,
  className,
  ...props
}) => {
  const sizeMap = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base',
    xl: 'h-16 w-16 text-lg',
  };

  const statusMap = {
    online: 'bg-emerald-500',
    busy: 'bg-amber-500',
    away: 'bg-orange-400',
    offline: 'bg-slate-400',
  };

  const statusSizeMap = {
    sm: 'h-2 w-2 border',
    md: 'h-2.5 w-2.5 border-2',
    lg: 'h-3.5 w-3.5 border-2',
    xl: 'h-4 w-4 border-2',
  };

  return (
    <div className="relative inline-block">
      <AvatarPrimitive.Root
        className={cn(
          'relative flex shrink-0 overflow-hidden rounded-full border border-border shadow-sm',
          sizeMap[size],
          className
        )}
        {...props}
      >
        <AvatarPrimitive.Image
          src={src}
          alt={alt}
          className="aspect-square h-full w-full object-cover"
        />
        <AvatarPrimitive.Fallback
          className="flex h-full w-full items-center justify-center rounded-full bg-primary/10 font-medium text-primary uppercase select-none"
        >
          {fallbackText || alt.slice(0, 2) || 'HC'}
        </AvatarPrimitive.Fallback>
      </AvatarPrimitive.Root>
      {status && (
        <span
          className={cn(
            'absolute bottom-0 end-0 rounded-full border-card',
            statusMap[status],
            statusSizeMap[size]
          )}
        />
      )}
    </div>
  );
};
