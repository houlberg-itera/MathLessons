/**
 * Visual Exercise Component
 * 
 * Interactive visual exercises (basic implementation for MVP)
 * Can be extended for specific interaction types like number lines, clocks, etc.
 */

'use client';

import { cn } from '@/lib/utils';

interface VisualExerciseProps {
  interactionType: string; // 'number_line', 'shape_select', 'clock', etc.
  metadata: Record<string, any>;
  value: any;
  onChange: (value: any) => void;
  disabled?: boolean;
  className?: string;
}

export function VisualExercise({
  interactionType,
  metadata,
  value,
  onChange,
  disabled = false,
  className,
}: VisualExerciseProps) {
  // Basic implementation - can be extended for specific types
  
  if (interactionType === 'number_line') {
    return (
      <NumberLineInteraction
        min={metadata.min ?? 0}
        max={metadata.max ?? 10}
        visualItems={metadata.visualItems}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={className}
      />
    );
  }
  
  if (interactionType === 'shape_select') {
    return (
      <ShapeSelectInteraction
        shapes={metadata.shapes ?? []}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={className}
      />
    );
  }

  // Default fallback
  return (
    <div className={cn('text-center p-8', className)}>
      <p className="text-grade1Nordic-stone">
        Visual interaction type: {interactionType}
      </p>
      <p className="text-sm text-grade1Nordic-stone/70 mt-2">
        (Implementation coming soon)
      </p>
    </div>
  );
}

// Number Line Interaction
function NumberLineInteraction({
  min,
  max,
  visualItems,
  value,
  onChange,
  disabled,
  className,
}: {
  min: number;
  max: number;
  visualItems?: string;
  value: number | null;
  onChange: (value: number) => void;
  disabled: boolean;
  className?: string;
}) {
  const numbers = Array.from({ length: max - min + 1 }, (_, i) => i + min);

  return (
    <div className={cn('flex flex-col items-center gap-8', className)}>
      {/* Visual Items Display */}
      {visualItems && (
        <div className="bg-grade1Nordic-birch rounded-2xl p-8 border border-grade1Nordic-mist">
          <div className="text-6xl text-center tracking-wider">
            {visualItems}
          </div>
        </div>
      )}
      
      {/* Number Selection */}
      <div className="flex items-center gap-2 flex-wrap justify-center">
        {numbers.map((num) => (
          <button
            key={num}
            onClick={() => !disabled && onChange(num)}
            disabled={disabled}
            className={cn(
              'w-14 h-14 rounded-xl border-2 text-xl font-bold',
              'transition-all duration-200',
              'focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue',
              value === num && !disabled && [
                'border-grade1Nordic-blue bg-grade1Nordic-blue text-white',
              ],
              value !== num && !disabled && [
                'border-grade1Nordic-mist bg-white text-grade1Nordic-charcoal',
                'hover:border-grade1Nordic-blue/50',
              ],
              disabled && 'opacity-50 cursor-not-allowed'
            )}
            aria-label={`Number ${num}`}
            aria-pressed={value === num}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
}

// Shape Select Interaction
function ShapeSelectInteraction({
  shapes,
  value,
  onChange,
  disabled,
  className,
}: {
  shapes: Array<{ id: string; label: string; emoji: string }>;
  value: string | null;
  onChange: (value: string) => void;
  disabled: boolean;
  className?: string;
}) {
  return (
    <div className={cn('grid grid-cols-2 md:grid-cols-3 gap-4', className)}>
      {shapes.map((shape) => (
        <button
          key={shape.id}
          onClick={() => !disabled && onChange(shape.id)}
          disabled={disabled}
          className={cn(
            'min-h-[100px] p-6 rounded-2xl border-2',
            'flex flex-col items-center justify-center gap-2',
            'transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue',
            value === shape.id && !disabled && [
              'border-grade1Nordic-blue bg-grade1Nordic-blue/10',
            ],
            value !== shape.id && !disabled && [
              'border-grade1Nordic-mist bg-white',
              'hover:border-grade1Nordic-blue/50',
            ],
            disabled && 'opacity-50 cursor-not-allowed'
          )}
          aria-pressed={value === shape.id}
        >
          <span className="text-4xl">{shape.emoji}</span>
          <span className="text-sm text-grade1Nordic-charcoal font-medium">
            {shape.label}
          </span>
        </button>
      ))}
    </div>
  );
}
