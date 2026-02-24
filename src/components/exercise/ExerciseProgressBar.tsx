/**
 * Exercise Progress Bar Component
 * 
 * Shows visual progress through exercises
 */

'use client';

import { cn } from '@/lib/utils';

interface ExerciseProgressBarProps {
  current: number; // 1-based index (e.g., 3)
  total: number; // Total exercises (e.g., 10)
  className?: string; // Optional additional classes
}

export function ExerciseProgressBar({
  current,
  total,
  className,
}: ExerciseProgressBarProps) {
  const percentage = (current / total) * 100;

  return (
    <div className={cn('w-full', className)}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-grade1Nordic-stone">
          Øvelse {current} af {total}
        </span>
        <span className="text-sm font-medium text-grade1Nordic-charcoal">
          {Math.round(percentage)}%
        </span>
      </div>

      <div className="w-full h-2 bg-grade1Nordic-ice rounded-full overflow-hidden">
        <div
          className="h-full bg-grade1Nordic-blue transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={current}
          aria-valuemin={1}
          aria-valuemax={total}
          aria-label={`Øvelse ${current} af ${total}`}
        />
      </div>
    </div>
  );
}
