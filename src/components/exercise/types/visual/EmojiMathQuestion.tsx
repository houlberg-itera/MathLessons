/**
 * EmojiMathQuestion Component
 * 
 * Emoji-based counting and arithmetic for visual learners
 * Shows operations like "🍎🍎🍎 + 🍎🍎 = ?"
 * Perfect for non-readers learning basic math concepts
 */

'use client';

import { cn } from '@/lib/utils';
import { EmojiGroup } from './shared/EmojiGroup';
import { MathSymbol } from './shared/MathSymbol';

export interface EmojiMathQuestionProps {
  /** The emoji to use for counting */
  emoji: string;
  /** Math operation (+ or - or count for pure counting or identify for shape recognition) */
  operation: '+' | '-' | '÷' | 'count' | 'identify';
  /** Count of emojis in left group */
  leftCount: number;
  /** Count of emojis in right group */
  rightCount: number;
  /** Answer options for multiple choice */
  options: number[];
  /** Currently selected value */
  selectedValue: number | null;
  /** Callback when option is selected */
  onSelect: (value: number) => void;
  /** Whether the exercise is disabled */
  disabled?: boolean;
  /** Enable animations */
  animate?: boolean;
  /** Optional className */
  className?: string;
}

export function EmojiMathQuestion({
  emoji,
  operation,
  leftCount,
  rightCount,
  options,
  selectedValue,
  onSelect,
  disabled = false,
  animate = true,
  className,
}: EmojiMathQuestionProps) {
  return (
    <div className={cn('flex flex-col items-center gap-8 py-4', className)}>
      {/* Emoji Math Expression */}
      <div 
        className="flex flex-col md:flex-row items-center gap-6 md:gap-8"
        role="math"
        aria-label={operation === 'count' 
          ? `Count ${leftCount} ${emoji}` 
          : operation === 'identify'
          ? `Identify shape ${emoji}`
          : `${leftCount} ${emoji} ${operation} ${rightCount} ${emoji} equals what`
        }
      >
        {/* Left Group */}
        <EmojiGroup 
          emoji={emoji} 
          count={leftCount}
          groupBy={5}
          animate={animate}
          size="xl"
        />

        {/* Operation Symbol (hide for counting and shape identification) */}
        {operation !== 'count' && operation !== 'identify' && (
          <MathSymbol symbol={operation} size="lg" />
        )}

        {/* Right Group (for addition/division) */}
        {(operation === '+' || operation === '÷') && rightCount > 0 && (
          <EmojiGroup 
            emoji={emoji} 
            count={rightCount}
            groupBy={5}
            animate={animate}
            size="xl"
          />
        )}

        {/* For subtraction, show crossed-out emojis */}
        {operation === '-' && rightCount > 0 && (
          <div className="relative">
            <EmojiGroup 
              emoji={emoji} 
              count={rightCount}
              groupBy={5}
              animate={animate}
              size="xl"
              className="opacity-50"
            />
            {/* Crossed out overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-1 bg-red-500 rotate-45 rounded-full" />
              <div className="w-full h-1 bg-red-500 -rotate-45 rounded-full absolute" />
            </div>
          </div>
        )}

        {/* Equals Sign */}
        <MathSymbol symbol="=" size="lg" />

        {/* Question Mark */}
        <span 
          className="text-6xl md:text-7xl font-bold text-grade1Nordic-coral"
          aria-label="unknown answer"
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
