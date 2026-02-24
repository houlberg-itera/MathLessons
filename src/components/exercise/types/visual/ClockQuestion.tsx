/**
 * ClockQuestion Component
 * 
 * Analog clock for time reading exercises
 * Replaces tiny emoji with full-size interactive SVG clock
 */

'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { TouchableNumber } from './shared/TouchableNumber';

interface ClockQuestionProps {
  hour: number;           // 1-12
  minute: number;         // 0, 15, 30, 45
  options: string[];      // e.g., ["3:00", "3:30", "4:00", "4:30"]
  value: string | null;
  onChange: (value: string) => void;
  disabled?: boolean;
  clockSize?: number;
  showMinuteMarks?: boolean;
  className?: string;
}

export function ClockQuestion({
  hour,
  minute,
  options,
  value,
  onChange,
  disabled = false,
  clockSize = 280,
  showMinuteMarks = false,
  className,
}: ClockQuestionProps) {
  const [hoveredOption, setHoveredOption] = useState<string | null>(null);

  // Calculate hand angles
  // Hour hand: 30° per hour + 0.5° per minute
  const hourAngle = ((hour % 12) * 30) + (minute * 0.5);
  // Minute hand: 6° per minute
  const minuteAngle = minute * 6;

  const radius = clockSize / 2;
  const center = radius;

  // Hand dimensions
  const hourHandLength = radius * 0.5;
  const minuteHandLength = radius * 0.7;
  const hourHandWidth = 6;
  const minuteHandWidth = 4;

  // Calculate hand endpoints
  const getHandEndpoint = (angle: number, length: number) => {
    const radians = ((angle - 90) * Math.PI) / 180;
    return {
      x: center + length * Math.cos(radians),
      y: center + length * Math.sin(radians),
    };
  };

  const hourHandEnd = getHandEndpoint(hourAngle, hourHandLength);
  const minuteHandEnd = getHandEndpoint(minuteAngle, minuteHandLength);

  return (
    <div className={cn('flex flex-col items-center gap-8', className)}>
      {/* Question Text */}
      <h3 className="text-2xl font-medium text-grade1Nordic-charcoal">
        Hvad viser uret?
      </h3>

      {/* Analog Clock */}
      <div className="relative">
        <svg
          width={clockSize}
          height={clockSize}
          viewBox={`0 0 ${clockSize} ${clockSize}`}
          className="drop-shadow-lg"
        >
          {/* Clock face background */}
          <circle
            cx={center}
            cy={center}
            r={radius - 4}
            fill="#FDFCFB"
            stroke="#4A4A4A"
            strokeWidth="4"
          />

          {/* Hour markers */}
          {Array.from({ length: 12 }, (_, i) => {
            const angle = (i * 30 - 90) * (Math.PI / 180);
            const markerRadius = radius - 20;
            const x = center + markerRadius * Math.cos(angle);
            const y = center + markerRadius * Math.sin(angle);
            const number = i === 0 ? 12 : i;

            return (
              <g key={i}>
                {/* Number */}
                <text
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="text-2xl font-semibold fill-grade1Nordic-charcoal"
                  style={{ fontFamily: 'var(--font-number), sans-serif' }}
                >
                  {number}
                </text>

                {/* Minute marks (optional) */}
                {showMinuteMarks && i > 0 && (
                  <>
                    {[1, 2, 3, 4].map((j) => {
                      const minuteAngle = ((i * 30 + j * 6) - 90) * (Math.PI / 180);
                      const startR = radius - 12;
                      const endR = radius - 8;
                      return (
                        <line
                          key={`${i}-${j}`}
                          x1={center + startR * Math.cos(minuteAngle)}
                          y1={center + startR * Math.sin(minuteAngle)}
                          x2={center + endR * Math.cos(minuteAngle)}
                          y2={center + endR * Math.sin(minuteAngle)}
                          stroke="#D8D8D8"
                          strokeWidth="1"
                        />
                      );
                    })}
                  </>
                )}
              </g>
            );
          })}

          {/* Minute hand (behind hour hand) */}
          <line
            x1={center}
            y1={center}
            x2={minuteHandEnd.x}
            y2={minuteHandEnd.y}
            stroke="#8FB9D9"
            strokeWidth={minuteHandWidth}
            strokeLinecap="round"
          />

          {/* Hour hand */}
          <line
            x1={center}
            y1={center}
            x2={hourHandEnd.x}
            y2={hourHandEnd.y}
            stroke="#4A4A4A"
            strokeWidth={hourHandWidth}
            strokeLinecap="round"
          />

          {/* Center dot */}
          <circle
            cx={center}
            cy={center}
            r="8"
            fill="#4A4A4A"
          />
        </svg>
      </div>

      {/* Time Options */}
      <div className="flex flex-wrap gap-4 justify-center max-w-md">
        {options.map((option) => (
          <TouchableNumber
            key={option}
            value={option}
            selected={value === option}
            onSelect={() => onChange(option)}
            disabled={disabled}
            className="px-6"
          />
        ))}
      </div>
    </div>
  );
}
