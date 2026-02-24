/**
 * Visual Array Question Component
 * 
 * Grid arrays for multiplication - shows rows × columns with visual items
 * Example: 3×4 as a grid of 3 rows × 4 columns with emoji/colored dots
 */

'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface VisualArrayQuestionProps {
  /** Number of rows in the array */
  rows: number;
  /** Number of columns in the array */
  cols: number;
  /** Emoji or symbol to display in each cell */
  emoji: string;
  /** Whether to show multiplication notation above the array */
  showMultiplication?: boolean;
  /** Answer options for the question */
  options: number[];
  /** Currently selected answer */
  value: number | null;
  /** Callback when answer is selected */
  onChange: (value: number) => void;
  /** Whether the component is disabled */
  disabled?: boolean;
  /** Additional CSS classes */
  className?: string;
}

export function VisualArrayQuestion({
  rows,
  cols,
  emoji,
  showMultiplication = true,
  options,
  value,
  onChange,
  disabled = false,
  className,
}: VisualArrayQuestionProps) {
  const totalItems = rows * cols;

  // Create grid items with stagger animation
  const gridItems = Array.from({ length: totalItems }, (_, i) => i);

  return (
    <div className={cn('flex flex-col items-center gap-8 p-4', className)}>
      {/* Multiplication notation */}
      {showMultiplication && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-4 text-5xl font-bold"
        >
          <span className="text-grade1Nordic-blue">{rows}</span>
          <span className="text-grade1Nordic-coral">×</span>
          <span className="text-grade1Nordic-blue">{cols}</span>
          <span className="text-grade1Nordic-charcoal">=</span>
          <span className="text-grade1Nordic-stone">?</span>
        </motion.div>
      )}

      {/* Visual Array Grid */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="bg-grade1Nordic-birch rounded-2xl p-6 md:p-8 border-2 border-grade1Nordic-mist"
      >
        <div
          className="grid gap-2"
          style={{
            gridTemplateColumns: `repeat(${cols}, 48px)`,
            gridTemplateRows: `repeat(${rows}, 48px)`,
          }}
        >
          {gridItems.map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.3,
                delay: 0.2 + (i * 0.05), // Stagger animation
                ease: 'backOut',
              }}
              className="flex items-center justify-center text-4xl w-12 h-12"
              aria-hidden="true"
            >
              {emoji}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Optional helper text */}
      <p className="text-xl text-grade1Nordic-charcoal font-medium">
        Hvor mange i alt?
      </p>

      {/* Answer Options */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        {options.map((option) => (
          <motion.button
            key={option}
            onClick={() => !disabled && onChange(option)}
            disabled={disabled}
            whileHover={!disabled ? { scale: 1.05 } : {}}
            whileTap={!disabled ? { scale: 0.95 } : {}}
            className={cn(
              'min-w-[80px] min-h-[80px] rounded-2xl border-2',
              'text-3xl font-bold transition-all duration-200',
              'focus:outline-none focus:ring-4 focus:ring-grade1Nordic-blue/30',
              value === option && !disabled && [
                'bg-grade1Nordic-blue border-grade1Nordic-blue text-white',
                'shadow-lg shadow-grade1Nordic-blue/30',
              ],
              value !== option && !disabled && [
                'bg-white border-grade1Nordic-mist text-grade1Nordic-charcoal',
                'hover:border-grade1Nordic-blue/50 hover:shadow-md',
              ],
              disabled && 'opacity-50 cursor-not-allowed'
            )}
            aria-label={`Svar ${option}`}
            aria-pressed={value === option}
          >
            {option}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
