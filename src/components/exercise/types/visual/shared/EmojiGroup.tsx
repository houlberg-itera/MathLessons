/**
 * EmojiGroup Component
 * 
 * Renders counted emojis in groups for visual counting
 * Supports animation and grouping by specified count (default 5)
 */

'use client';

import { cn } from '@/lib/utils';

export interface EmojiGroupProps {
  /** The emoji to display */
  emoji: string;
  /** Number of emojis to render */
  count: number;
  /** Group emojis by this number (default 5) */
  groupBy?: number;
  /** Enable animation on mount */
  animate?: boolean;
  /** Size of emojis */
  size?: 'md' | 'lg' | 'xl';
  /** Additional className */
  className?: string;
}

const sizeClasses = {
  md: 'text-5xl',
  lg: 'text-6xl',
  xl: 'text-7xl',
};

export function EmojiGroup({
  emoji,
  count,
  groupBy = 5,
  animate = false,
  size = 'xl',
  className,
}: EmojiGroupProps) {
  const groups: number[] = [];
  let remaining = count;
  
  while (remaining > 0) {
    const groupSize = Math.min(remaining, groupBy);
    groups.push(groupSize);
    remaining -= groupSize;
  }

  return (
    <div 
      className={cn('flex flex-wrap items-center gap-4', className)}
      role="img"
      aria-label={`${count} ${emoji}`}
    >
      {groups.map((groupSize, groupIndex) => (
        <div
          key={groupIndex}
          className={cn(
            'flex flex-wrap gap-2 p-3 rounded-xl',
            'bg-grade1Nordic-birch border-2 border-grade1Nordic-mist',
            animate && 'animate-in fade-in slide-in-from-bottom-2 duration-300'
          )}
          style={animate ? { animationDelay: `${groupIndex * 100}ms` } : undefined}
        >
          {Array.from({ length: groupSize }, (_, i) => (
            <span
              key={i}
              className={cn(
                sizeClasses[size],
                'inline-block',
                animate && 'animate-in zoom-in duration-200'
              )}
              style={animate ? { animationDelay: `${groupIndex * 100 + i * 50}ms` } : undefined}
              aria-hidden="true"
            >
              {emoji}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
