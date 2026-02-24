/**
 * Fill in the Blank Exercise Component
 * 
 * Students type in a text or number answer
 */

'use client';

import { cn } from '@/lib/utils';

interface FillInBlankExerciseProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  inputType?: 'text' | 'number';
  disabled?: boolean;
  className?: string;
}

export function FillInBlankExercise({
  value,
  onChange,
  placeholder = 'Dit svar',
  inputType = 'text',
  disabled = false,
  className,
}: FillInBlankExerciseProps) {
  return (
    <div className={cn('flex flex-col items-center gap-4', className)}>
      <input
        type={inputType}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder={placeholder}
        className={cn(
          'w-full max-w-xs px-6 py-4 text-2xl text-center',
          'border-2 border-grade1Nordic-mist rounded-2xl',
          'bg-white text-grade1Nordic-charcoal',
          'focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue focus:border-grade1Nordic-blue',
          'transition-all duration-200',
          'placeholder:text-grade1Nordic-stone/50',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
        aria-label="Indtast dit svar"
      />
    </div>
  );
}
