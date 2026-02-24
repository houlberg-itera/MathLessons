/**
 * Number Line Question Component
 * 
 * Visual number line with jumps for addition/subtraction
 * Shows operations as animated jump arcs on a number line
 */

'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface NumberLineQuestionProps {
  /** Starting number on the number line */
  start: number;
  /** Jump amount (positive for forward, negative for backward) */
  jump: number;
  /** Operation to perform (+ or -) */
  operation: '+' | '-';
  /** Range of the number line [min, max] */
  range: [number, number];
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

export function NumberLineQuestion({
  start,
  jump,
  operation,
  range,
  options,
  value,
  onChange,
  disabled = false,
  className,
}: NumberLineQuestionProps) {
  const [min, max] = range;
  const [showJump, setShowJump] = useState(false);

  // Calculate end position based on operation
  const end = operation === '+' ? start + jump : start - jump;

  // Animate jump after component mounts
  useEffect(() => {
    const timer = setTimeout(() => setShowJump(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={cn('flex flex-col items-center gap-8 p-4', className)}>
      {/* Math Equation */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex items-center gap-4 text-5xl font-bold"
      >
        <span className="text-grade1Nordic-blue">{start}</span>
        <span className="text-grade1Nordic-coral">
          {operation === '+' ? '+' : '−'}
        </span>
        <span className="text-grade1Nordic-blue">{Math.abs(jump)}</span>
        <span className="text-grade1Nordic-charcoal">=</span>
        <span className="text-grade1Nordic-stone">?</span>
      </motion.div>

      {/* Number Line */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="w-full max-w-md md:max-w-lg bg-grade1Nordic-birch rounded-2xl p-6 md:p-8 border-2 border-grade1Nordic-mist"
      >
        <NumberLine
          min={min}
          max={max}
          start={start}
          end={end}
          operation={operation}
          showJump={showJump}
        />
      </motion.div>

      {/* Helper text */}
      <p className="text-xl text-grade1Nordic-charcoal font-medium">
        Hvor ender du?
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

// Number Line Component
function NumberLine({
  min,
  max,
  start,
  end,
  operation,
  showJump,
}: {
  min: number;
  max: number;
  start: number;
  end: number;
  operation: '+' | '-';
  showJump: boolean;
}) {
  const width = 480;
  const height = 120;
  const padding = 40;
  const lineY = height - 40;
  
  const range = max - min;
  const lineWidth = width - 2 * padding;

  // Calculate positions
  const getX = (value: number) => {
    return padding + ((value - min) / range) * lineWidth;
  };

  // Generate tick marks
  const ticks = Array.from({ length: range + 1 }, (_, i) => i + min);
  
  // Arc color based on operation
  const arcColor = operation === '+' ? '#A8C5A6' : '#E6A89C'; // green for +, coral for -

  return (
    <svg
      width="100%"
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
    >
      {/* Main line */}
      <line
        x1={padding}
        y1={lineY}
        x2={width - padding}
        y2={lineY}
        stroke="#4A4A4A"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Tick marks and labels */}
      {ticks.map((tick) => {
        const x = getX(tick);
        const showLabel = tick % 5 === 0 || tick === start || tick === end;

        return (
          <g key={tick}>
            {/* Tick mark */}
            <line
              x1={x}
              y1={lineY - 8}
              x2={x}
              y2={lineY + 8}
              stroke="#4A4A4A"
              strokeWidth="2"
            />
            {/* Label */}
            {showLabel && (
              <text
                x={x}
                y={lineY + 28}
                textAnchor="middle"
                className="text-sm font-semibold fill-grade1Nordic-charcoal"
              >
                {tick}
              </text>
            )}
          </g>
        );
      })}

      {/* Start position marker */}
      <motion.circle
        cx={getX(start)}
        cy={lineY}
        r="8"
        fill="#8FB9D9"
        stroke="#4A4A4A"
        strokeWidth="2"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      />

      {/* Jump arc */}
      {showJump && (
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <JumpArc
            startX={getX(start)}
            endX={getX(end)}
            y={lineY}
            color={arcColor}
          />
        </motion.g>
      )}

      {/* End position marker (animated) */}
      {showJump && (
        <motion.circle
          cx={getX(end)}
          cy={lineY}
          r="8"
          fill={arcColor}
          stroke="#4A4A4A"
          strokeWidth="2"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.2, 1] }}
          transition={{ duration: 0.4, delay: 1 }}
        />
      )}
    </svg>
  );
}

// Jump Arc Component
function JumpArc({
  startX,
  endX,
  y,
  color,
}: {
  startX: number;
  endX: number;
  y: number;
  color: string;
}) {
  const midX = (startX + endX) / 2;
  const arcHeight = 40;
  const controlY = y - arcHeight;

  // Quadratic bezier curve
  const pathData = `M ${startX} ${y} Q ${midX} ${controlY} ${endX} ${y}`;

  return (
    <g>
      {/* Arc path */}
      <motion.path
        d={pathData}
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      />
      
      {/* Arrow head */}
      <motion.polygon
        points={
          endX > startX
            ? `${endX},${y} ${endX - 8},${y - 6} ${endX - 8},${y + 6}` // Right arrow
            : `${endX},${y} ${endX + 8},${y - 6} ${endX + 8},${y + 6}` // Left arrow
        }
        fill={color}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2, delay: 1 }}
      />
    </g>
  );
}
