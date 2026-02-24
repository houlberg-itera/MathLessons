/**
 * Fraction Visual Question Component
 * 
 * Pizza/bar fraction diagrams for visual fraction selection
 * Supports halves, quarters, thirds with interactive SVG diagrams
 */

'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface FractionVisualQuestionProps {
  /** Type of visual representation: pizza or bar */
  fractionType: 'pizza' | 'bar';
  /** Numerator of the fraction */
  numerator: number;
  /** Denominator of the fraction */
  denominator: number;
  /** Number of parts to shade */
  shaded: number;
  /** Answer options for the question */
  options: string[];
  /** Currently selected answer */
  value: string | null;
  /** Callback when answer is selected */
  onChange: (value: string) => void;
  /** Whether the component is disabled */
  disabled?: boolean;
  /** Additional CSS classes */
  className?: string;
}

export function FractionVisualQuestion({
  fractionType,
  numerator,
  denominator,
  shaded,
  options,
  value,
  onChange,
  disabled = false,
  className,
}: FractionVisualQuestionProps) {
  return (
    <div className={cn('flex flex-col items-center gap-8 p-4', className)}>
      {/* Visual Diagram */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative"
      >
        {fractionType === 'pizza' ? (
          <PizzaDiagram
            denominator={denominator}
            shaded={shaded}
          />
        ) : (
          <BarDiagram
            denominator={denominator}
            shaded={shaded}
          />
        )}
      </motion.div>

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
              'min-w-[80px] min-h-[80px] rounded-2xl border-2 px-6',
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
            aria-label={`Brøk ${option}`}
            aria-pressed={value === option}
          >
            {option}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

// Pizza Diagram Component
function PizzaDiagram({
  denominator,
  shaded,
}: {
  denominator: number;
  shaded: number;
}) {
  const diameter = 280;
  const radius = diameter / 2;
  const center = radius;

  // Calculate slice angles
  const sliceAngle = 360 / denominator;

  // Generate pizza slices
  const slices = Array.from({ length: denominator }, (_, i) => i);

  return (
    <svg
      width={diameter}
      height={diameter}
      viewBox={`0 0 ${diameter} ${diameter}`}
      className="drop-shadow-lg"
    >
      {/* Background circle */}
      <circle
        cx={center}
        cy={center}
        r={radius - 2}
        fill="#FDFCFB"
        stroke="#4A4A4A"
        strokeWidth="3"
      />

      {/* Pizza slices */}
      {slices.map((i) => {
        const startAngle = i * sliceAngle - 90;
        const endAngle = (i + 1) * sliceAngle - 90;
        const isShaded = i < shaded;

        return (
          <g key={i}>
            <PizzaSlice
              center={center}
              radius={radius - 5}
              startAngle={startAngle}
              endAngle={endAngle}
              fill={isShaded ? '#8FB9D9' : '#F9F8F6'}
              stroke="#4A4A4A"
              strokeWidth={2}
            />
          </g>
        );
      })}
    </svg>
  );
}

// Pizza Slice Path Component
function PizzaSlice({
  center,
  radius,
  startAngle,
  endAngle,
  fill,
  stroke,
  strokeWidth,
}: {
  center: number;
  radius: number;
  startAngle: number;
  endAngle: number;
  fill: string;
  stroke: string;
  strokeWidth: number;
}) {
  const startRad = (startAngle * Math.PI) / 180;
  const endRad = (endAngle * Math.PI) / 180;

  const x1 = center + radius * Math.cos(startRad);
  const y1 = center + radius * Math.sin(startRad);
  const x2 = center + radius * Math.cos(endRad);
  const y2 = center + radius * Math.sin(endRad);

  const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;

  const pathData = [
    `M ${center} ${center}`,
    `L ${x1} ${y1}`,
    `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
    'Z',
  ].join(' ');

  return (
    <motion.path
      d={pathData}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: 0.1 }}
    />
  );
}

// Bar Diagram Component
function BarDiagram({
  denominator,
  shaded,
}: {
  denominator: number;
  shaded: number;
}) {
  const width = 320;
  const height = 80;
  const segmentWidth = width / denominator;

  const segments = Array.from({ length: denominator }, (_, i) => i);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="drop-shadow-lg"
    >
      {/* Background bar */}
      <rect
        x="0"
        y="0"
        width={width}
        height={height}
        fill="#FDFCFB"
        stroke="#4A4A4A"
        strokeWidth="3"
        rx="8"
      />

      {/* Bar segments */}
      {segments.map((i) => {
        const isShaded = i < shaded;
        const x = i * segmentWidth;

        return (
          <motion.g key={i}>
            <rect
              x={x + 2}
              y={2}
              width={segmentWidth - 4}
              height={height - 4}
              fill={isShaded ? '#8FB9D9' : '#F9F8F6'}
              rx="6"
            />
            {/* Divider line (except for last segment) */}
            {i < denominator - 1 && (
              <line
                x1={(i + 1) * segmentWidth}
                y1={8}
                x2={(i + 1) * segmentWidth}
                y2={height - 8}
                stroke="#4A4A4A"
                strokeWidth="2"
              />
            )}
          </motion.g>
        );
      })}
    </svg>
  );
}
