/**
 * GeometryShapeQuestion Component
 * 
 * Visual geometry exercises showing actual shapes with dimensions
 * Displays rectangles, squares with labeled sides for area/perimeter calculations
 */

'use client';

import { cn } from '@/lib/utils';

export interface GeometryShapeQuestionProps {
  /** Shape type */
  shape: 'rectangle' | 'square';
  /** Width of the shape */
  width: number;
  /** Height of the shape */
  height: number;
  /** What to calculate: area or perimeter */
  calculationType: 'area' | 'perimeter';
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

export function GeometryShapeQuestion({
  shape,
  width,
  height,
  calculationType,
  options,
  selectedValue,
  onSelect,
  disabled = false,
  className,
}: GeometryShapeQuestionProps) {
  const isSquare = shape === 'square';
  const side = isSquare ? width : undefined;
  
  // Scale factor to make shapes visible but not too large
  const scale = 20; // pixels per unit
  const shapeWidth = width * scale;
  const shapeHeight = height * scale;
  
  const questionText = calculationType === 'area' ? 'Areal = ?' : 'Omkreds = ?';
  
  return (
    <div className={cn('flex flex-col items-center gap-8 py-6', className)}>
      {/* Question Text */}
      <div className="text-3xl md:text-4xl font-bold text-nord-polar-4">
        {questionText}
      </div>

      {/* Shape Visualization */}
      <div className="relative flex items-center justify-center p-12">
        <svg
          width={shapeWidth + 100}
          height={shapeHeight + 100}
          className="overflow-visible"
        >
          {/* The Rectangle/Square */}
          <rect
            x="50"
            y="50"
            width={shapeWidth}
            height={shapeHeight}
            fill="rgb(136, 192, 208)" // nord-frost-2
            stroke="rgb(94, 129, 172)" // nord-polar-3
            strokeWidth="3"
            rx={isSquare ? "8" : "4"}
          />
          
          {/* Width Label - Top */}
          <text
            x={50 + shapeWidth / 2}
            y="35"
            textAnchor="middle"
            fontSize="24"
            fontWeight="bold"
            fill="rgb(76, 86, 106)" // nord-polar-3
          >
            {width}
          </text>
          
          {/* Width Dimension Line - Top */}
          <line
            x1="50"
            y1="25"
            x2={50 + shapeWidth}
            y2="25"
            stroke="rgb(76, 86, 106)"
            strokeWidth="2"
            markerStart="url(#arrowStart)"
            markerEnd="url(#arrowEnd)"
          />
          
          {/* Height Label - Right */}
          <text
            x={50 + shapeWidth + 35}
            y={50 + shapeHeight / 2}
            textAnchor="middle"
            fontSize="24"
            fontWeight="bold"
            fill="rgb(76, 86, 106)"
            transform={`rotate(90, ${50 + shapeWidth + 35}, ${50 + shapeHeight / 2})`}
          >
            {height}
          </text>
          
          {/* Height Dimension Line - Right */}
          <line
            x1={50 + shapeWidth + 25}
            y1="50"
            x2={50 + shapeWidth + 25}
            y2={50 + shapeHeight}
            stroke="rgb(76, 86, 106)"
            strokeWidth="2"
            markerStart="url(#arrowStart)"
            markerEnd="url(#arrowEnd)"
          />
          
          {/* Arrow markers for dimension lines */}
          <defs>
            <marker
              id="arrowStart"
              markerWidth="10"
              markerHeight="10"
              refX="5"
              refY="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="rgb(76, 86, 106)" />
            </marker>
            <marker
              id="arrowEnd"
              markerWidth="10"
              markerHeight="10"
              refX="5"
              refY="5"
              orient="auto"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="rgb(76, 86, 106)" />
            </marker>
          </defs>
        </svg>
      </div>

      {/* Formula Hint */}
      <div className="text-lg md:text-xl text-nord-polar-3 font-medium">
        {calculationType === 'area' ? (
          <span>{width} × {height} = ?</span>
        ) : (
          <span>2 × ({width} + {height}) = ?</span>
        )}
      </div>

      {/* Answer Options */}
      <div className="flex flex-wrap gap-4 justify-center">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => !disabled && onSelect(option)}
            disabled={disabled}
            className={cn(
              'min-w-[100px] px-8 py-4 text-2xl md:text-3xl font-bold rounded-2xl',
              'transition-all duration-200 transform hover:scale-105',
              'border-4',
              selectedValue === option
                ? 'bg-nord-aurora-green text-white border-nord-aurora-green shadow-lg scale-105'
                : 'bg-white text-nord-polar-4 border-nord-polar-2 hover:border-nord-frost-2 shadow-md',
              disabled && 'opacity-50 cursor-not-allowed hover:scale-100'
            )}
            aria-label={`Answer option ${option}`}
            aria-pressed={selectedValue === option}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
