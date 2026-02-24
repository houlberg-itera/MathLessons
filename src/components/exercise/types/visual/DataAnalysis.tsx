'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export interface DataAnalysisProps {
  visualData: {
    analysisType: 'mean' | 'median' | 'mode' | 'range' | 'read_value';
    graphType?: 'bar' | 'line' | 'table';
    title: string;
    question: string;
    data: Array<{
      label: string;
      value: number;
      color?: string;
    }>;
    highlightValue?: number;
  };
  interactive?: boolean;
  selectedValue: string | null;
  onValueChange?: (value: string) => void;
}

const DataAnalysis: React.FC<DataAnalysisProps> = ({
  visualData,
  interactive = false,
  selectedValue,
  onValueChange,
}) => {
  const [localSelected, setLocalSelected] = useState<string | null>(selectedValue);
  const [showCalculation, setShowCalculation] = useState(false);

  useEffect(() => {
    setLocalSelected(selectedValue);
  }, [selectedValue]);

  const handleSelect = (value: string) => {
    if (!interactive) return;
    setLocalSelected(value);
    onValueChange?.(value);
  };

  const { data, analysisType, graphType = 'bar' } = visualData;
  const values = data.map(d => d.value);
  const maxValue = Math.max(...values);

  // Calculate statistics
  const calculateMean = () => {
    const sum = values.reduce((a, b) => a + b, 0);
    return (sum / values.length).toFixed(1);
  };

  const calculateMedian = () => {
    const sorted = [...values].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 !== 0
      ? sorted[mid]
      : ((sorted[mid - 1] + sorted[mid]) / 2).toFixed(1);
  };

  const calculateMode = () => {
    const frequency: { [key: number]: number } = {};
    values.forEach(val => {
      frequency[val] = (frequency[val] || 0) + 1;
    });
    const maxFreq = Math.max(...Object.values(frequency));
    return Object.keys(frequency).find(key => frequency[Number(key)] === maxFreq);
  };

  const calculateRange = () => {
    return Math.max(...values) - Math.min(...values);
  };

  const colors = [
    'bg-blue-400',
    'bg-green-400',
    'bg-yellow-400',
    'bg-red-400',
    'bg-purple-400',
    'bg-pink-400',
    'bg-indigo-400',
    'bg-teal-400',
  ];

  const renderBarGraph = () => {
    return (
      <div className="w-full">
        <div className="flex items-end justify-around gap-2 h-64 px-4 border-l-2 border-b-2 border-slate-400">
          {data.map((item, index) => {
            const heightPercent = (item.value / maxValue) * 100;
            const barColor = item.color || colors[index % colors.length];
            
            return (
              <div
                key={index}
                className="flex flex-col items-center gap-2 flex-1 max-w-20"
              >
                <div className="text-sm font-semibold text-slate-700 mb-1">
                  {item.value}
                </div>
                
                <div
                  className={cn(
                    "w-full rounded-t-lg transition-all duration-300",
                    barColor
                  )}
                  style={{ height: `${Math.max(heightPercent, 5)}%` }}
                />
                
                <div className="text-xs text-slate-700 text-center mt-2 whitespace-nowrap">
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderLineGraph = () => {
    const points = data.map((item, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = 100 - (item.value / maxValue) * 80; // Leave 20% margin
      return { x, y, value: item.value, label: item.label };
    });

    const pathData = points.map((p, i) => 
      `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`
    ).join(' ');

    return (
      <div className="relative w-full h-64 border-l-2 border-b-2 border-slate-400 p-4">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map(y => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="100"
              y2={y}
              stroke="#e2e8f0"
              strokeWidth="0.5"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          
          {/* Line path */}
          <path
            d={pathData}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          
          {/* Data points */}
          {points.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r="2"
              fill="#1e40af"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {/* Labels */}
        <div className="absolute -bottom-8 left-0 right-0 flex justify-between text-xs text-slate-600">
          {data.map((item, index) => (
            <span key={index} className="text-center">
              {item.label}
            </span>
          ))}
        </div>
      </div>
    );
  };

  const renderTable = () => {
    return (
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-100">
              <th className="border border-slate-300 px-4 py-2 text-left">
                Kategori
              </th>
              <th className="border border-slate-300 px-4 py-2 text-left">
                Værdi
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index} className="hover:bg-slate-50">
                <td className="border border-slate-300 px-4 py-2">
                  {item.label}
                </td>
                <td className="border border-slate-300 px-4 py-2 font-semibold">
                  {item.value}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-slate-100 font-semibold">
              <td className="border border-slate-300 px-4 py-2">
                Total / Antal
              </td>
              <td className="border border-slate-300 px-4 py-2">
                {values.reduce((a, b) => a + b, 0)} / {values.length}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    );
  };

  const renderCalculation = () => {
    if (!showCalculation) return null;

    const sortedValues = [...values].sort((a, b) => a - b);

    return (
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
        <div className="flex justify-between items-start mb-4">
          <h4 className="font-bold text-blue-900">Udregning:</h4>
          <button
            onClick={() => setShowCalculation(false)}
            className="text-blue-600 hover:text-blue-800 text-sm"
          >
            Skjul
          </button>
        </div>

        {analysisType === 'mean' && (
          <div className="space-y-2 text-sm text-slate-700">
            <p><strong>Gennemsnit (middel)</strong></p>
            <p>Alle værdier: {values.join(' + ')}</p>
            <p>Sum: {values.reduce((a, b) => a + b, 0)}</p>
            <p>Antal værdier: {values.length}</p>
            <p className="text-lg font-bold text-blue-700">
              Gennemsnit: {values.reduce((a, b) => a + b, 0)} ÷ {values.length} = {calculateMean()}
            </p>
          </div>
        )}

        {analysisType === 'median' && (
          <div className="space-y-2 text-sm text-slate-700">
            <p><strong>Median (midterste værdi)</strong></p>
            <p>Sorteret: {sortedValues.join(', ')}</p>
            <p>Midterste position: {Math.ceil(sortedValues.length / 2)}</p>
            <p className="text-lg font-bold text-blue-700">
              Median: {calculateMedian()}
            </p>
          </div>
        )}

        {analysisType === 'mode' && (
          <div className="space-y-2 text-sm text-slate-700">
            <p><strong>Typetal (hyppigst forekommende)</strong></p>
            <p>Værdier: {values.join(', ')}</p>
            {Object.entries(
              values.reduce((acc, val) => {
                acc[val] = (acc[val] || 0) + 1;
                return acc;
              }, {} as { [key: number]: number })
            ).map(([val, count]) => (
              <p key={val}>
                {val} forekommer {count} gang{count > 1 ? 'e' : ''}
              </p>
            ))}
            <p className="text-lg font-bold text-blue-700">
              Typetal: {calculateMode()}
            </p>
          </div>
        )}

        {analysisType === 'range' && (
          <div className="space-y-2 text-sm text-slate-700">
            <p><strong>Variationsbredde</strong></p>
            <p>Højeste værdi: {Math.max(...values)}</p>
            <p>Laveste værdi: {Math.min(...values)}</p>
            <p className="text-lg font-bold text-blue-700">
              Variationsbredde: {Math.max(...values)} - {Math.min(...values)} = {calculateRange()}
            </p>
          </div>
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
            Analyser dataene og find svaret
          </p>
        )}
      </div>

      {/* Title */}
      <div className="text-center mb-6">
        <h4 className="text-xl font-semibold text-slate-700">
          {visualData.title}
        </h4>
      </div>

      {/* Graph/Table */}
      <div className="bg-white p-6 rounded-xl border-2 border-slate-200 mb-6">
        {graphType === 'bar' && renderBarGraph()}
        {graphType === 'line' && renderLineGraph()}
        {graphType === 'table' && renderTable()}
      </div>

      {/* Show Calculation Button */}
      {!showCalculation && analysisType !== 'read_value' && (
        <div className="text-center mb-6">
          <button
            onClick={() => setShowCalculation(true)}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Vis udregning
          </button>
        </div>
      )}

      {/* Calculation Details */}
      {renderCalculation()}

      {/* Helper Text */}
      <div className="mt-6 p-4 bg-slate-50 rounded-lg space-y-2">
        <div className="text-sm text-slate-600">
          {analysisType === 'mean' && (
            <div>
              <p className="font-semibold mb-2">💡 Gennemsnit (middel):</p>
              <p>Læg alle værdier sammen og divider med antallet af værdier</p>
            </div>
          )}
          {analysisType === 'median' && (
            <div>
              <p className="font-semibold mb-2">💡 Median:</p>
              <p>Sorter værdierne fra mindst til størst. Median er den midterste værdi</p>
            </div>
          )}
          {analysisType === 'mode' && (
            <div>
              <p className="font-semibold mb-2">💡 Typetal:</p>
              <p>Den værdi der forekommer flest gange i datasættet</p>
            </div>
          )}
          {analysisType === 'range' && (
            <div>
              <p className="font-semibold mb-2">💡 Variationsbredde:</p>
              <p>Forskellen mellem den højeste og laveste værdi</p>
            </div>
          )}
          {analysisType === 'read_value' && (
            <div>
              <p className="font-semibold mb-2">💡 Aflæs værdien:</p>
              <p>Find den rigtige søjle/punkt på grafen og læs værdien af</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DataAnalysis;
