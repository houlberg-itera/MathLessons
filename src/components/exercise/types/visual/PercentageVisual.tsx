'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export interface PercentageVisualProps {
  visualData: {
    visualizationType: 'circle' | 'bar' | 'grid';
    percentage: number;
    fraction?: {
      numerator: number;
      denominator: number;
    };
    question: string;
    showBoth?: boolean;
  };
  interactive?: boolean;
  selectedValue: string | null;
  onValueChange?: (value: string) => void;
}

const PercentageVisual: React.FC<PercentageVisualProps> = ({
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

  const { percentage, fraction, visualizationType } = visualData;

  const renderCircleVisual = () => {
    // SVG circle progress
    const radius = 80;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className="flex flex-col items-center gap-6">
        <div className="relative w-64 h-64">
          <svg className="transform -rotate-90 w-full h-full">
            {/* Background circle */}
            <circle
              cx="128"
              cy="128"
              r={radius}
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="32"
            />
            {/* Progress circle */}
            <circle
              cx="128"
              cy="128"
              r={radius}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="32"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
          </svg>
          
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-4xl font-bold text-blue-600">
              {percentage}%
            </div>
            {fraction && (
              <div className="text-2xl text-slate-600 mt-2">
                <span className="text-3xl">{fraction.numerator}</span>
                <span className="mx-1">/</span>
                <span className="text-3xl">{fraction.denominator}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderBarVisual = () => {
    return (
      <div className="flex flex-col items-center gap-6">
        <div className="w-full max-w-2xl">
          {/* Bar container */}
          <div className="relative h-24 bg-slate-200 rounded-full overflow-hidden">
            {/* Filled portion */}
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-1000 flex items-center justify-center"
              style={{ width: `${percentage}%` }}
            >
              {percentage > 15 && (
                <span className="text-white font-bold text-2xl">
                  {percentage}%
                </span>
              )}
            </div>
            
            {/* Empty portion label */}
            {percentage < 85 && (
              <div
                className="absolute top-0 right-0 h-full flex items-center pr-6"
                style={{ width: `${100 - percentage}%` }}
              >
                <span className="text-slate-600 font-bold text-xl ml-auto">
                  {100 - percentage}%
                </span>
              </div>
            )}
          </div>

          {/* Labels */}
          <div className="flex justify-between mt-4 text-sm text-slate-600">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>

        {/* Fraction representation */}
        {fraction && (
          <div className="text-center">
            <div className="text-3xl text-slate-700">
              <span className="font-bold">{fraction.numerator}</span>
              <span className="mx-2">/</span>
              <span className="font-bold">{fraction.denominator}</span>
            </div>
            <div className="text-sm text-slate-500 mt-2">
              {fraction.numerator} ud af {fraction.denominator} dele
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderGridVisual = () => {
    // 10x10 grid = 100 squares
    const totalSquares = 100;
    const filledSquares = Math.round(percentage);

    return (
      <div className="flex flex-col items-center gap-6">
        {/* 10x10 Grid */}
        <div className="grid grid-cols-10 gap-1 p-4 bg-slate-100 rounded-xl">
          {Array.from({ length: totalSquares }).map((_, index) => (
            <div
              key={index}
              className={cn(
                "w-8 h-8 rounded transition-all duration-75",
                index < filledSquares ? "bg-blue-500" : "bg-white border border-slate-300"
              )}
              style={{ transitionDelay: `${index * 10}ms` }}
            />
          ))}
        </div>

        {/* Info */}
        <div className="text-center">
          <div className="text-4xl font-bold text-blue-600 mb-2">
            {percentage}%
          </div>
          <div className="text-slate-600">
            {filledSquares} ud af 100 kvadrater
          </div>
          {fraction && (
            <div className="text-2xl text-slate-700 mt-4">
              <span className="font-bold">{fraction.numerator}</span>
              <span className="mx-2">/</span>
              <span className="font-bold">{fraction.denominator}</span>
            </div>
          )}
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
            Se på visualiseringen og find procenten
          </p>
        )}
      </div>

      {/* Visual */}
      <div className="bg-white p-8 rounded-xl border-2 border-slate-200">
        {visualizationType === 'circle' && renderCircleVisual()}
        {visualizationType === 'bar' && renderBarVisual()}
        {visualizationType === 'grid' && renderGridVisual()}
      </div>

      {/* Helper Text */}
      <div className="mt-6 p-4 bg-slate-50 rounded-lg space-y-2">
        <div className="text-sm text-slate-600 text-center font-medium">
          <p className="mb-2">💡 Procent betyder &ldquo;ud af 100&rdquo;</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
            <div className="bg-white p-3 rounded border border-slate-200">
              <div className="text-lg font-bold text-slate-700">25%</div>
              <div className="text-xs text-slate-500">¼ = 1/4</div>
            </div>
            <div className="bg-white p-3 rounded border border-slate-200">
              <div className="text-lg font-bold text-slate-700">50%</div>
              <div className="text-xs text-slate-500">½ = 1/2</div>
            </div>
            <div className="bg-white p-3 rounded border border-slate-200">
              <div className="text-lg font-bold text-slate-700">75%</div>
              <div className="text-xs text-slate-500">¾ = 3/4</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PercentageVisual;
