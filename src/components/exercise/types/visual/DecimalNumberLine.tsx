'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export interface DecimalNumberLineProps {
  visualData: {
    operation: 'add' | 'subtract' | 'compare' | 'identify';
    startValue: number;
    endValue: number;
    targetValue?: number;
    operand?: number;
    question: string;
    decimalPlaces: 1 | 2;
    showTenths?: boolean;
    showHundredths?: boolean;
  };
  interactive?: boolean;
  selectedValue: string | null;
  onValueChange?: (value: string) => void;
}

const DecimalNumberLine: React.FC<DecimalNumberLineProps> = ({
  visualData,
  interactive = false,
  selectedValue,
  onValueChange,
}) => {
  const [localSelected, setLocalSelected] = useState<string | null>(selectedValue);
  const [hoveredValue, setHoveredValue] = useState<number | null>(null);

  useEffect(() => {
    setLocalSelected(selectedValue);
  }, [selectedValue]);

  const handleSelect = (value: string) => {
    if (!interactive) return;
    setLocalSelected(value);
    onValueChange?.(value);
  };

  const { startValue, endValue, targetValue, operand, decimalPlaces } = visualData;
  const range = endValue - startValue;
  
  // Generate tick marks based on decimal places
  const generateTicks = () => {
    const ticks: number[] = [];
    const step = decimalPlaces === 2 ? 0.1 : 0.1;
    
    for (let i = startValue; i <= endValue; i += step) {
      ticks.push(Math.round(i * 10) / 10);
    }
    
    return ticks;
  };

  const ticks = generateTicks();

  const getPositionPercent = (value: number) => {
    return ((value - startValue) / range) * 100;
  };

  const renderNumberLine = () => {
    return (
      <div className="relative w-full h-32 my-8">
        {/* Main Line */}
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-400 transform -translate-y-1/2" />

        {/* Tick Marks */}
        {ticks.map((tick, index) => {
          const position = getPositionPercent(tick);
          const isWhole = tick % 1 === 0;
          const isFifth = (tick * 10) % 5 === 0;
          
          return (
            <div
              key={index}
              className="absolute top-1/2 transform -translate-x-1/2"
              style={{ left: `${position}%` }}
            >
              {/* Tick mark */}
              <div
                className={cn(
                  "bg-slate-600 transform -translate-y-1/2",
                  isWhole ? "h-8 w-0.5" : isFifth ? "h-6 w-0.5" : "h-4 w-0.5"
                )}
              />
              
              {/* Label */}
              {(isWhole || isFifth) && (
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2 text-sm font-medium text-slate-700 whitespace-nowrap">
                  {tick.toFixed(decimalPlaces === 2 ? 1 : 1)}
                </div>
              )}
            </div>
          );
        })}

        {/* Target Value (if identifying or comparing) */}
        {targetValue !== undefined && visualData.operation !== 'add' && visualData.operation !== 'subtract' && (
          <div
            className="absolute top-1/2 transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${getPositionPercent(targetValue)}%` }}
          >
            <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse" />
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold whitespace-nowrap">
              ?
            </div>
          </div>
        )}

        {/* Operation Visualization (add/subtract) */}
        {visualData.operation === 'add' && targetValue !== undefined && operand !== undefined && (
          <>
            {/* Start point */}
            <div
              className="absolute top-1/2 transform -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${getPositionPercent(targetValue)}%` }}
            >
              <div className="w-3 h-3 bg-blue-500 rounded-full" />
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-sm font-bold text-blue-600">
                {targetValue}
              </div>
            </div>
            
            {/* Arrow showing addition */}
            <div
              className="absolute top-1/2 transform -translate-y-1/2 h-0.5 bg-green-500"
              style={{
                left: `${getPositionPercent(targetValue)}%`,
                width: `${(operand / range) * 100}%`
              }}
            >
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-sm font-bold text-green-600">
                + {operand}
              </div>
              <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2">
                <div className="w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-8 border-l-green-500" />
              </div>
            </div>
            
            {/* End point */}
            <div
              className="absolute top-1/2 transform -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${getPositionPercent(targetValue + operand)}%` }}
            >
              <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse" />
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                ?
              </div>
            </div>
          </>
        )}

        {visualData.operation === 'subtract' && targetValue !== undefined && operand !== undefined && (
          <>
            {/* Start point */}
            <div
              className="absolute top-1/2 transform -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${getPositionPercent(targetValue)}%` }}
            >
              <div className="w-3 h-3 bg-blue-500 rounded-full" />
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-sm font-bold text-blue-600">
                {targetValue}
              </div>
            </div>
            
            {/* Arrow showing subtraction */}
            <div
              className="absolute top-1/2 transform -translate-y-1/2 h-0.5 bg-orange-500"
              style={{
                left: `${getPositionPercent(targetValue - operand)}%`,
                width: `${(operand / range) * 100}%`
              }}
            >
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-sm font-bold text-orange-600">
                - {operand}
              </div>
              <div className="absolute left-0 top-1/2 transform -translate-x-1/2 -translate-y-1/2 rotate-180">
                <div className="w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-8 border-l-orange-500" />
              </div>
            </div>
            
            {/* End point */}
            <div
              className="absolute top-1/2 transform -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${getPositionPercent(targetValue - operand)}%` }}
            >
              <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse" />
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                ?
              </div>
            </div>
          </>
        )}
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
            Brug tallinjen til at finde svaret
          </p>
        )}
      </div>

      {/* Number Line */}
      <div className="bg-white p-8 rounded-xl border-2 border-slate-200">
        {renderNumberLine()}
      </div>

      {/* Helper Text */}
      <div className="mt-6 p-4 bg-slate-50 rounded-lg space-y-2">
        <div className="text-sm text-slate-600 text-center">
          {visualData.decimalPlaces === 1 && (
            <p>Hver lille streg er 0,1 (en tiendedel)</p>
          )}
          {visualData.decimalPlaces === 2 && (
            <p>Hver lille streg er 0,01 (en hundredel). Hver femte streg er 0,05</p>
          )}
        </div>
        {visualData.operation === 'add' && (
          <p className="text-sm text-slate-600 text-center">
            Find slutpunktet ved at bevæge dig til højre på tallinjen
          </p>
        )}
        {visualData.operation === 'subtract' && (
          <p className="text-sm text-slate-600 text-center">
            Find slutpunktet ved at bevæge dig til venstre på tallinjen
          </p>
        )}
      </div>
    </div>
  );
};

export default DecimalNumberLine;
