'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export interface MeasurementComparisonProps {
  visualData: {
    measurementType: 'weight' | 'volume' | 'length';
    items: Array<{
      name: string;
      value: number;
      unit: string;
      emoji?: string;
    }>;
    question: string;
  };
  interactive?: boolean;
  selectedValue: string | null;
  onValueChange?: (value: string) => void;
}

const MeasurementComparison: React.FC<MeasurementComparisonProps> = ({
  visualData,
  interactive = false,
  selectedValue,
  onValueChange,
}) => {
  const [localSelected, setLocalSelected] = useState<string | null>(selectedValue);

  useEffect(() => {
    setLocalSelected(selectedValue);
  }, [selectedValue]);

  const handleSelect = (itemName: string) => {
    if (!interactive) return;
    setLocalSelected(itemName);
    onValueChange?.(itemName);
  };

  const renderWeightVisual = () => {
    const maxValue = Math.max(...visualData.items.map(item => item.value));
    
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
        {visualData.items.map((item, index) => {
          const heightPercent = (item.value / maxValue) * 100;
          const isSelected = localSelected === item.name;
          
          return (
            <div
              key={index}
              onClick={() => handleSelect(item.name)}
              className={cn(
                "flex flex-col items-center gap-3 p-4 rounded-xl transition-all",
                interactive && "cursor-pointer hover:bg-slate-50",
                isSelected && "bg-blue-50 ring-2 ring-blue-400"
              )}
            >
              {/* Balance Scale Visualization */}
              <div className="relative w-full h-40 flex items-end justify-center">
                <div 
                  className="w-20 bg-gradient-to-t from-slate-600 to-slate-400 rounded-t-lg transition-all duration-300"
                  style={{ height: `${Math.max(heightPercent, 20)}%` }}
                >
                  <div className="w-full h-8 bg-slate-700 rounded-t-lg flex items-center justify-center">
                    {item.emoji && <span className="text-2xl">{item.emoji}</span>}
                  </div>
                </div>
              </div>
              
              {/* Item Info */}
              <div className="text-center">
                <div className="font-semibold text-slate-800 text-lg">{item.name}</div>
                <div className="text-slate-600 text-sm mt-1">
                  {item.value} {item.unit}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderVolumeVisual = () => {
    const maxValue = Math.max(...visualData.items.map(item => item.value));
    
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
        {visualData.items.map((item, index) => {
          const fillPercent = (item.value / maxValue) * 100;
          const isSelected = localSelected === item.name;
          
          return (
            <div
              key={index}
              onClick={() => handleSelect(item.name)}
              className={cn(
                "flex flex-col items-center gap-3 p-4 rounded-xl transition-all",
                interactive && "cursor-pointer hover:bg-slate-50",
                isSelected && "bg-blue-50 ring-2 ring-blue-400"
              )}
            >
              {/* Container/Cup Visualization */}
              <div className="relative w-24 h-40 border-4 border-slate-600 rounded-b-2xl flex items-end overflow-hidden bg-white">
                <div 
                  className="w-full bg-gradient-to-t from-blue-500 to-blue-300 transition-all duration-300"
                  style={{ height: `${Math.max(fillPercent, 10)}%` }}
                />
                {item.emoji && (
                  <div className="absolute top-2 left-1/2 transform -translate-x-1/2 text-2xl">
                    {item.emoji}
                  </div>
                )}
              </div>
              
              {/* Item Info */}
              <div className="text-center">
                <div className="font-semibold text-slate-800 text-lg">{item.name}</div>
                <div className="text-slate-600 text-sm mt-1">
                  {item.value} {item.unit}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderLengthVisual = () => {
    const maxValue = Math.max(...visualData.items.map(item => item.value));
    
    return (
      <div className="flex flex-col gap-6 mb-8">
        {visualData.items.map((item, index) => {
          const widthPercent = (item.value / maxValue) * 100;
          const isSelected = localSelected === item.name;
          
          return (
            <div
              key={index}
              onClick={() => handleSelect(item.name)}
              className={cn(
                "p-4 rounded-xl transition-all",
                interactive && "cursor-pointer hover:bg-slate-50",
                isSelected && "bg-blue-50 ring-2 ring-blue-400"
              )}
            >
              {/* Length Bar Visualization */}
              <div className="flex items-center gap-4">
                <div className="w-32 text-right">
                  <div className="font-semibold text-slate-800">{item.name}</div>
                  <div className="text-slate-600 text-sm">
                    {item.value} {item.unit}
                  </div>
                </div>
                <div className="flex-1 flex items-center gap-2">
                  <div 
                    className="h-12 bg-gradient-to-r from-green-400 to-green-600 rounded-lg transition-all duration-300 flex items-center justify-end px-2"
                    style={{ width: `${Math.max(widthPercent, 10)}%` }}
                  >
                    {item.emoji && <span className="text-xl">{item.emoji}</span>}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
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
            Klik på din svaret
          </p>
        )}
      </div>

      {/* Visual based on measurement type */}
      {visualData.measurementType === 'weight' && renderWeightVisual()}
      {visualData.measurementType === 'volume' && renderVolumeVisual()}
      {visualData.measurementType === 'length' && renderLengthVisual()}

      {/* Legend for units */}
      <div className="mt-6 p-4 bg-slate-50 rounded-lg">
        <div className="flex flex-wrap gap-4 justify-center text-sm text-slate-600">
          {visualData.measurementType === 'weight' && (
            <>
              <div>g = gram</div>
              <div>kg = kilogram</div>
              <div>1 kg = 1000 g</div>
            </>
          )}
          {visualData.measurementType === 'volume' && (
            <>
              <div>ml = milliliter</div>
              <div>L = liter</div>
              <div>1 L = 1000 ml</div>
            </>
          )}
          {visualData.measurementType === 'length' && (
            <>
              <div>mm = millimeter</div>
              <div>cm = centimeter</div>
              <div>m = meter</div>
              <div>1 m = 100 cm</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default MeasurementComparison;
