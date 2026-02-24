/**
 * VisualMathQuestion Component
 * 
 * Large math notation display for non-readers
 * Replaces "Hvad er halvdelen af 10?" with "10 ÷ 2 = ?"
 * Zero text required - pure visual math notation
 */

'use client';

import { cn } from '@/lib/utils';
import { MathSymbol } from './shared/MathSymbol';

export interface VisualMathQuestionProps {
  /** Left operand */
  operand1: number;
  /** Right operand */
  operand2: number;
  /** Math operation */
  operation: '+' | '-' | '×' | '÷';
  /** Answer options for multiple choice */
  options: number[];
  /** Currently selected value */
  selectedValue: number | null;
  /** Callback when option is selected */
  onSelect: (value: number) => void;
  /** Whether the exercise is disabled */
  disabled?: boolean;
  /** Optional className */
  className?: string;
}

export function VisualMathQuestion({
  operand1,
  operand2,
  operation,
  options,
  selectedValue,
  onSelect,
  disabled = false,
  className,
}: VisualMathQuestionProps) {
  return (
    <div className={cn('flex flex-col items-center gap-8 py-6', className)}>
      {/* Math Equation Display */}
      <div 
        className="flex items-center gap-4 md:gap-6 flex-wrap justify-center"
        role="math"
        aria-label={`${operand1} ${operation} ${operand2} equals what`}
      >
        {/* First Number */}
        <span 
          className="text-6xl md:text-7xl font-bold text-grade1Nordic-blue"
          aria-label={`${operand1}`}
        >
          {operand1}
        </span>

        {/* Operation Symbol */}
        <MathSymbol symbol={operation} size="lg" />

        {/* Second Number */}
        <span 
          className="text-6xl md:text-7xl font-bold text-grade1Nordic-blue"
          aria-label={`${operand2}`}
        >
          {operand2}
        </span>

        {/* Equals Sign */}
        <MathSymbol symbol="=" size="lg" />

        {/* Question Mark */}
        <span 
          className="text-6xl md:text-7xl font-bold text-grade1Nordic-coral"
          aria-label="unknown"
        >
          ?
        </span>
      </div>

      {/* Answer Options */}
      <div className="flex flex-wrap gap-3 md:gap-4 justify-center max-w-md">
        {options.map((option) => {
          const isSelected = selectedValue === option;

          return (
            <button
              key={option}
              onClick={() => !disabled && onSelect(option)}
              disabled={disabled}
              className={cn(
                // Minimum 60px touch target (WCAG AA)
                'min-w-[80px] min-h-[80px] px-6 py-4',
                'rounded-2xl border-3 transition-all duration-200',
                'text-4xl md:text-5xl font-bold',
                'flex items-center justify-center',
                'focus:outline-none focus:ring-4 focus:ring-grade1Nordic-blue focus:ring-offset-2',
                // Selected state
                isSelected && !disabled && [
                  'border-grade1Nordic-green bg-grade1Nordic-green/10',
                  'text-grade1Nordic-green',
                  'scale-105',
                ],
                // Unselected state
                !isSelected && !disabled && [
                  'border-grade1Nordic-mist bg-white',
                  'text-grade1Nordic-charcoal',
                  'hover:border-grade1Nordic-blue hover:scale-105',
                  'active:scale-95',
                ],
                // Disabled state
                disabled && 'opacity-50 cursor-not-allowed'
              )}
              aria-pressed={isSelected}
              aria-label={`Answer option ${option}`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
