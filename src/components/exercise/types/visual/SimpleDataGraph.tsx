'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export interface SimpleDataGraphProps {
  visualData: {
    graphType: 'bar' | 'pictograph';
    title: string;
    question: string;
    categories: Array<{
      name: string;
      value: number;
      color?: string;
      emoji?: string;
    }>;
    yAxisLabel?: string;
  };
  interactive?: boolean;
  selectedValue: string | null;
  onValueChange?: (value: string) => void;
}

const SimpleDataGraph: React.FC<SimpleDataGraphProps> = ({
  visualData,
  interactive = false,
  selectedValue,
  onValueChange,
}) => {
  const [localSelected, setLocalSelected] = useState<string | null>(selectedValue);

  useEffect(() => {
    setLocalSelected(selectedValue);
  }, [selectedValue]);

  const handleSelect = (value: string) => {
    if (!interactive) return;
    setLocalSelected(value);
    onValueChange?.(value);
  };

  const maxValue = Math.max(...visualData.categories.map(cat => cat.value), 1);
  const colors = [
    'bg-blue-400',
    'bg-green-400',
    'bg-yellow-400',
    'bg-red-400',
    'bg-purple-400',
    'bg-pink-400',
  ];

  const renderBarGraph = () => {
    return (
      <div className="w-full">
        {/* Graph Area */}
        <div className="flex items-end justify-around gap-4 h-64 px-4 border-l-2 border-b-2 border-slate-400">
          {visualData.categories.map((category, index) => {
            const heightPercent = (category.value / maxValue) * 100;
            const barColor = category.color || colors[index % colors.length];
            
            return (
              <div
                key={index}
                className="flex flex-col items-center gap-2 flex-1 max-w-24"
              >
                {/* Value Label */}
                <div className="text-sm font-semibold text-slate-700 mb-1">
                  {category.value}
                </div>
                
                {/* Bar */}
                <div
                  className={cn(
                    "w-full rounded-t-lg transition-all duration-300",
                    barColor
                  )}
                  style={{ height: `${Math.max(heightPercent, 5)}%` }}
                />
                
                {/* Category Label */}
                <div className="text-sm text-slate-700 text-center font-medium mt-2">
                  {category.emoji && (
                    <div className="text-2xl mb-1">{category.emoji}</div>
                  )}
                  <div className="whitespace-nowrap">{category.name}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* X-Axis Label */}
        <div className="text-center mt-4 text-slate-600 text-sm">
          {visualData.title}
        </div>

        {/* Y-Axis Label */}
        {visualData.yAxisLabel && (
          <div className="absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 text-slate-600 text-sm origin-center">
            {visualData.yAxisLabel}
          </div>
        )}
      </div>
    );
  };

  const renderPictograph = () => {
    return (
      <div className="w-full space-y-4">
        {visualData.categories.map((category, index) => {
          const fullIcons = Math.floor(category.value);
          const hasHalf = category.value % 1 >= 0.5;
          
          return (
            <div key={index} className="flex items-center gap-4">
              {/* Category Name */}
              <div className="w-32 text-right">
                <div className="font-semibold text-slate-800">{category.name}</div>
              </div>
              
              {/* Icons */}
              <div className="flex-1 flex items-center gap-1 flex-wrap">
                {Array.from({ length: fullIcons }).map((_, i) => (
                  <div key={i} className="text-2xl">
                    {category.emoji || '⬛'}
                  </div>
                ))}
                {hasHalf && (
                  <div className="text-2xl opacity-50">
                    {category.emoji || '⬛'}
                  </div>
                )}
              </div>
              
              {/* Value */}
              <div className="w-16 text-left">
                <div className="text-sm font-semibold text-slate-700">
                  = {category.value}
                </div>
              </div>
            </div>
          );
        })}

        {/* Title */}
        <div className="text-center mt-4 text-slate-600 text-sm">
          {visualData.title}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full">
      {/* Question */}
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          {visualData.question}
        </h3>
        {interactive && (
          <p className="text-slate-600 text-sm">
            Se på grafen og vælg dit svar
          </p>
        )}
      </div>

      {/* Graph */}
      <div className="relative bg-white p-6 rounded-xl border-2 border-slate-200">
        {visualData.graphType === 'bar' ? renderBarGraph() : renderPictograph()}
      </div>

      {/* Helper Text */}
      <div className="mt-6 p-4 bg-slate-50 rounded-lg text-center text-sm text-slate-600">
        {visualData.graphType === 'bar' && (
          <p>Hver søjle viser hvor mange. Jo højere søjle, jo flere.</p>
        )}
        {visualData.graphType === 'pictograph' && (
          <p>Hvert symbol tæller én. Tæl symbolerne for at finde svaret.</p>
        )}
      </div>
    </div>
  );
};

export default SimpleDataGraph;
