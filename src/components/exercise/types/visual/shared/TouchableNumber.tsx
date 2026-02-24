/**
 * TouchableNumber Component
 * 
 * Large, touch-friendly number button for visual exercises
 * Used for answer options in visual math questions
 */

'use client';

import { cn } from '@/lib/utils';

interface TouchableNumberProps {
  value: number | string;
  selected?: boolean;
  onSelect: () => void;
  disabled?: boolean;
  className?: string;
}

export function TouchableNumber({
  value,
  selected = false,
  onSelect,
  disabled = false,
  className,
}: TouchableNumberProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={disabled}
      className={cn(
        // Base styles - minimum 60×60px touch target
        'min-w-[60px] min-h-[60px] rounded-2xl',
        'font-semibold text-2xl transition-all duration-200',
        'border-2 flex items-center justify-center',
        
        // Default state
        'bg-grade1Nordic-birch border-grade1Nordic-mist',
        'text-grade1Nordic-charcoal',
        
        // Hover state
        'hover:bg-grade1Nordic-snow hover:border-grade1Nordic-blue/30',
        'hover:scale-105',
        
        // Selected state
        selected && 'bg-grade1Nordic-blue border-grade1Nordic-blue',
        selected && 'text-white shadow-lg',
        
        // Active/pressed state
        'active:scale-95',
        
        // Disabled state
        disabled && 'opacity-50 cursor-not-allowed',
        disabled && 'hover:scale-100 hover:bg-grade1Nordic-birch',
        
        className
      )}
      aria-pressed={selected}
      aria-label={`Vælg ${value}`}
    >
      {value}
    </button>
  );
}
