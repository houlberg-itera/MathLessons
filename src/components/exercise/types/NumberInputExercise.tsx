/**
 * Number Input Exercise Component
 * 
 * Students type a numeric answer with optional stepper
 */

'use client';

import { cn } from '@/lib/utils';
import { Plus, Minus } from 'lucide-react';

interface NumberInputExerciseProps {
  value: number | null;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export function NumberInputExercise({
  value,
  onChange,
  min,
  max,
  step = 1,
  placeholder = 'Indtast tal',
  disabled = false,
  className,
}: NumberInputExerciseProps) {
  const handleIncrement = () => {
    const newValue = (value ?? 0) + step;
    if (max === undefined || newValue <= max) {
      onChange(newValue);
    }
  };

  const handleDecrement = () => {
    const newValue = (value ?? 0) - step;
    if (min === undefined || newValue >= min) {
      onChange(newValue);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (!isNaN(val)) {
      if (
        (min === undefined || val >= min) &&
        (max === undefined || val <= max)
      ) {
        onChange(val);
      }
    } else if (e.target.value === '') {
      onChange(0);
    }
  };

  return (
    <div className={cn('flex flex-col items-center gap-4', className)}>
      <div className="flex items-center gap-3">
        <button
          onClick={handleDecrement}
          disabled={disabled || (min !== undefined && (value ?? 0) <= min)}
          className={cn(
            'w-12 h-12 rounded-xl border-2 border-grade1Nordic-mist',
            'bg-white text-grade1Nordic-charcoal',
            'flex items-center justify-center',
            'transition-all duration-200',
            'hover:bg-grade1Nordic-blue hover:text-white hover:border-grade1Nordic-blue',
            'focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue',
            'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-grade1Nordic-charcoal'
          )}
          aria-label="Træk 1 fra"
        >
          <Minus className="w-5 h-5" />
        </button>

        <input
          type="number"
          value={value ?? ''}
          onChange={handleInputChange}
          disabled={disabled}
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          className={cn(
            'w-32 px-6 py-4 text-3xl text-center font-bold',
            'border-2 border-grade1Nordic-mist rounded-2xl',
            'bg-white text-grade1Nordic-charcoal',
            'focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue focus:border-grade1Nordic-blue',
            'transition-all duration-200',
            'placeholder:text-grade1Nordic-stone/50',
            disabled && 'opacity-50 cursor-not-allowed',
            // Hide number input spinner arrows
            '[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none'
          )}
          aria-label="Indtast tal"
        />

        <button
          onClick={handleIncrement}
          disabled={disabled || (max !== undefined && (value ?? 0) >= max)}
          className={cn(
            'w-12 h-12 rounded-xl border-2 border-grade1Nordic-mist',
            'bg-white text-grade1Nordic-charcoal',
            'flex items-center justify-center',
            'transition-all duration-200',
            'hover:bg-grade1Nordic-blue hover:text-white hover:border-grade1Nordic-blue',
            'focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue',
            'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-grade1Nordic-charcoal'
          )}
          aria-label="Læg 1 til"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
