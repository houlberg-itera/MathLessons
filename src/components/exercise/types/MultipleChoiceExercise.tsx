/**
 * Multiple Choice Exercise Component
 * 
 * Render multiple choice options, handle selection
 */

'use client';

import { cn } from '@/lib/utils';

interface Option {
  id: string;
  label: string; // e.g., "5"
  value: string; // For validation
}

interface MultipleChoiceExerciseProps {
  options: Option[];
  selectedOption: string | null;
  onOptionSelect: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

export function MultipleChoiceExercise({
  options,
  selectedOption,
  onOptionSelect,
  disabled = false,
  className,
}: MultipleChoiceExerciseProps) {
  return (
    <div className={cn('grid grid-cols-2 md:grid-cols-3 gap-4', className)}>
      {options.map((option) => {
        const isSelected = selectedOption === option.value;

        return (
          <button
            key={option.id}
            onClick={() => !disabled && onOptionSelect(option.value)}
            disabled={disabled}
            className={cn(
              'min-h-[80px] p-6 rounded-2xl border-2 transition-all duration-200',
              'text-xl font-medium text-grade1Nordic-charcoal',
              'flex items-center justify-center',
              'focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue focus:ring-offset-2',
              isSelected && !disabled && [
                'border-grade1Nordic-blue',
                'bg-grade1Nordic-blue/10',
              ],
              !isSelected && !disabled && [
                'border-grade1Nordic-mist',
                'bg-white',
                'hover:border-grade1Nordic-blue/50',
              ],
              disabled && 'opacity-50 cursor-not-allowed'
            )}
            aria-pressed={isSelected}
            aria-label={`Option ${option.label}`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
