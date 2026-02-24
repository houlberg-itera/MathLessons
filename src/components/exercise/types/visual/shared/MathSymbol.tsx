/**
 * MathSymbol Component
 * 
 * Reusable math symbol component for visual exercises
 * Renders +, -, ×, ÷, = with consistent sizing and colors
 */

'use client';

import { cn } from '@/lib/utils';

export interface MathSymbolProps {
  /** The math symbol to display */
  symbol: '+' | '-' | '×' | '÷' | '=';
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Custom color (defaults to Nordic coral) */
  color?: string;
  /** Additional className */
  className?: string;
}

const sizeClasses = {
  sm: 'text-4xl',   // 36px
  md: 'text-5xl',   // 48px
  lg: 'text-6xl',   // 64px
};

export function MathSymbol({
  symbol,
  size = 'lg',
  color,
  className,
}: MathSymbolProps) {
  return (
    <span
      className={cn(
        'font-bold inline-flex items-center justify-center',
        sizeClasses[size],
        color ? '' : 'text-grade1Nordic-coral',
        className
      )}
      style={color ? { color } : undefined}
      aria-label={`Math symbol ${symbol}`}
    >
      {symbol}
    </span>
  );
}
