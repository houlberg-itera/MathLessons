/**
 * ColumnArithmetic Component
 * 
 * Visual component for column addition and subtraction (vertical method)
 * Shows numbers stacked vertically with place value columns (ones, tens, hundreds)
 * Displays carrying/borrowing markers for teaching the algorithm
 * Interactive digit-by-digit input option
 */

'use client';

import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

export interface ColumnArithmeticProps {
  /** First number (top) */
  number1: number;
  /** Second number (bottom) */
  number2: number;
  /** Operation: addition or subtraction */
  operation: '+' | '-';
  /** Answer options for multiple choice */
  options: number[];
  /** Currently selected value */
  selectedValue: number | null;
  /** Callback when option is selected */
  onSelect: (value: number) => void;
  /** Whether the exercise is disabled */
  disabled?: boolean;
  /** Enable interactive digit entry mode */
  interactive?: boolean;
  /** Optional className */
  className?: string;
}

export function ColumnArithmetic({
  number1,
  number2,
  operation,
  options,
  selectedValue,
  onSelect,
  disabled = false,
  interactive = true,
  className,
}: ColumnArithmeticProps) {
  const [showCarry, setShowCarry] = useState(false);
  const [digitInputs, setDigitInputs] = useState<(number | null)[]>([]);
  const [carryInputs, setCarryInputs] = useState<(number | null)[]>([]);
  const [borrowedDigits, setBorrowedDigits] = useState<(number | null)[]>([]);

  // Convert numbers to digit arrays (right-aligned)
  const digits1 = number1.toString().split('').map(Number);
  const digits2 = number2.toString().split('').map(Number);
  
  // Calculate correct answer
  const correctAnswer = operation === '+' ? number1 + number2 : number1 - number2;
  const answerDigits = correctAnswer.toString().split('').map(Number);
  
  // Pad to same length (account for potential carry in result)
  const maxLength = Math.max(digits1.length, digits2.length, answerDigits.length);
  const paddedDigits1 = Array(maxLength - digits1.length).fill(null).concat(digits1);
  const paddedDigits2 = Array(maxLength - digits2.length).fill(null).concat(digits2);

  // Initialize digit inputs
  useEffect(() => {
    if (interactive && digitInputs.length === 0) {
      setDigitInputs(Array(maxLength).fill(null));
      setCarryInputs(Array(maxLength).fill(null));
      setBorrowedDigits([...paddedDigits1]);
    }
  }, [interactive, maxLength, digitInputs.length]);

  // Reset inputs when exercise changes (new numbers)
  useEffect(() => {
    setDigitInputs(Array(maxLength).fill(null));
    setCarryInputs(Array(maxLength).fill(null));
    setBorrowedDigits([...paddedDigits1]);
    setShowCarry(false);
  }, [number1, number2, maxLength]);

  // Reset inputs when selectedValue is cleared (retry)
  useEffect(() => {
    if (selectedValue === null && digitInputs.some(d => d !== null)) {
      setDigitInputs(Array(maxLength).fill(null));
      setCarryInputs(Array(maxLength).fill(null));
      setBorrowedDigits([...paddedDigits1]);
      setShowCarry(false);
    }
  }, [selectedValue]);

  // Calculate carrying/borrowing for educational display
  const carries: (number | null)[] = Array(maxLength).fill(null);
  if (operation === '+') {
    let carry = 0;
    for (let i = maxLength - 1; i >= 0; i--) {
      const d1 = paddedDigits1[i] || 0;
      const d2 = paddedDigits2[i] || 0;
      const sum = d1 + d2 + carry;
      if (sum >= 10 && i > 0) {
        carries[i - 1] = 1;
        carry = 1;
      } else {
        carry = 0;
      }
    }
  }

  const placeLabels = ['Enere', 'Tiere', 'Hundredere', 'Tusindere', 'Titusindere'];
  const labels = placeLabels.slice(0, maxLength).reverse();

  // Handle carry input (for addition)
  const handleCarryChange = (index: number, value: string) => {
    const digit = value === '' ? null : parseInt(value, 10);
    if (value !== '' && (isNaN(digit!) || digit! < 0 || digit! > 1)) return; // Only 0 or 1 allowed
    
    const newCarries = [...carryInputs];
    newCarries[index] = digit;
    setCarryInputs(newCarries);
  };

  // Handle borrowed digit input (for subtraction)
  const handleBorrowedDigitChange = (index: number, value: string) => {
    const digit = value === '' ? null : parseInt(value, 10);
    if (value !== '' && (isNaN(digit!) || digit! < 0 || digit! > 19)) return; // Allow up to 19 for borrowing
    
    const newBorrowed = [...borrowedDigits];
    newBorrowed[index] = digit;
    setBorrowedDigits(newBorrowed);
  };

  // Handle digit input
  const handleDigitChange = (index: number, value: string) => {
    const digit = value === '' ? null : parseInt(value, 10);
    if (value !== '' && (isNaN(digit!) || digit! < 0 || digit! > 9)) return;
    
    const newInputs = [...digitInputs];
    newInputs[index] = digit;
    setDigitInputs(newInputs);

    // Check if all digits are filled
    if (newInputs.every(d => d !== null)) {
      const enteredAnswer = parseInt(newInputs.join(''), 10);
      onSelect(enteredAnswer);
    }
  };

  return (
    <div className={cn('flex flex-col items-center gap-8 py-6', className)}>
      {/* Question */}
      <div className="text-2xl md:text-3xl font-bold text-nord-polar-4 mb-4">
        {operation === '+' ? 'Læg sammen' : 'Træk fra'}
        <div className="text-sm text-nord-polar-3 mt-2 font-normal">
          {operation === '+' 
            ? 'Skriv eventuelt mente i de små felter' 
            : 'Skriv det nye tal efter lån i det lille felt'}
        </div>
      </div>

      {/* Column Arithmetic Display */}
      <div className="flex flex-col items-center gap-3 bg-white p-8 rounded-2xl shadow-lg border-2 border-nord-polar-1">
        {/* Carrying/Borrowing numbers (interactive inputs above top number) */}
        <div className="flex gap-3 mb-1">
          <div className="w-12"></div> {/* Spacer for operation column */}
          {paddedDigits1.map((digit, i) => (
            <div key={`carry-container-${i}`} className="w-16 h-8 flex items-center justify-center">
              {operation === '+' && i < maxLength - 1 ? (
                // Addition: Carry inputs (not needed for rightmost column)
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={carryInputs[i] ?? ''}
                  onChange={(e) => handleCarryChange(i, e.target.value)}
                  disabled={disabled}
                  placeholder="₁"
                  className={cn(
                    'w-10 h-7 text-center text-xs font-bold rounded',
                    'border-2 border-nord-aurora-red/30 bg-nord-aurora-red/5 text-nord-aurora-red',
                    'focus:outline-none focus:ring-2 focus:ring-nord-aurora-red focus:border-nord-aurora-red',
                    'placeholder:text-nord-aurora-red/30',
                    'transition-all duration-200',
                    disabled && 'opacity-50 cursor-not-allowed',
                    carryInputs[i] !== null && 'bg-nord-aurora-red/20 border-nord-aurora-red'
                  )}
                  aria-label={`Mente for ${labels[i]}`}
                />
              ) : (
                // Subtraction or rightmost column: Leave empty
                <div className="w-10 h-7"></div>
              )}
            </div>
          ))}
        </div>

        {/* Top number row */}
        <div className="flex gap-3 items-center">
          <div className="w-12"></div> {/* Spacer for operation column */}
          {paddedDigits1.map((digit, i) => (
            <div
              key={`top-${i}`}
              className={cn(
                'w-16 h-16 flex flex-col items-center justify-center rounded-lg relative',
                'border-2 border-nord-frost-2 bg-nord-frost-2/10',
                digit === null && 'border-transparent bg-transparent'
              )}
            >
              {digit !== null && operation === '-' ? (
                // For subtraction: show original digit with option to cross out and write new one
                <div className="flex flex-col items-center gap-1">
                  <div className={cn(
                    'text-lg font-bold text-nord-polar-3',
                    borrowedDigits[i] !== null && borrowedDigits[i] !== digit && 'line-through opacity-50'
                  )}>
                    {digit}
                  </div>
                  {i < maxLength - 1 && (
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={2}
                      value={borrowedDigits[i] !== digit && borrowedDigits[i] !== null ? borrowedDigits[i] : ''}
                      onChange={(e) => handleBorrowedDigitChange(i, e.target.value)}
                      disabled={disabled}
                      placeholder="lån"
                      className={cn(
                        'w-10 h-8 text-center text-sm font-bold rounded',
                        'border-2 border-nord-aurora-purple/50 bg-nord-aurora-purple/10 text-nord-polar-4',
                        'focus:outline-none focus:ring-2 focus:ring-nord-aurora-purple focus:border-nord-aurora-purple',
                        'placeholder:text-nord-aurora-purple/40 placeholder:text-xs',
                        'transition-all duration-200',
                        disabled && 'opacity-50 cursor-not-allowed'
                      )}
                      aria-label={`Lånt tal for ${labels[i]}`}
                    />
                  )}
                </div>
              ) : (
                // For addition: just show the digit
                <div className="text-3xl font-bold text-nord-polar-4">
                  {digit !== null ? digit : ''}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom number row with operation */}
        <div className="flex gap-3 items-center">
          <div className="w-12 h-16 flex items-center justify-center text-4xl font-bold text-nord-polar-4">
            {operation}
          </div>
          {paddedDigits2.map((digit, i) => (
            <div
              key={`bottom-${i}`}
              className={cn(
                'w-16 h-16 flex items-center justify-center text-3xl font-bold rounded-lg',
                'border-2 border-nord-frost-2 bg-nord-frost-2/10 text-nord-polar-4',
                digit === null && 'border-transparent bg-transparent'
              )}
            >
              {digit !== null ? digit : ''}
            </div>
          ))}
        </div>

        {/* Horizontal line */}
        <div className="flex gap-3 items-center w-full">
          <div className="w-12"></div>
          <div className="flex-1 h-1 bg-nord-polar-3 rounded-full" />
        </div>

        {/* Answer row - interactive digit inputs or question marks */}
        <div className="flex gap-3 items-center">
          <div className="w-12 h-16 flex items-center justify-center text-3xl font-bold text-nord-frost-3">
            =
          </div>
          {interactive ? (
            // Interactive digit inputs
            digitInputs.map((digit, i) => (
              <input
                key={`input-${i}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit ?? ''}
                onChange={(e) => handleDigitChange(i, e.target.value)}
                disabled={disabled}
                className={cn(
                  'w-16 h-16 text-center text-3xl font-bold rounded-lg',
                  'border-3 border-nord-aurora-green bg-white text-nord-polar-4',
                  'focus:outline-none focus:ring-4 focus:ring-nord-frost-2 focus:border-nord-frost-3',
                  'transition-all duration-200',
                  disabled && 'opacity-50 cursor-not-allowed',
                  digit !== null && 'bg-nord-aurora-green/10'
                )}
                aria-label={`${labels[i]} ciffer`}
              />
            ))
          ) : (
            // Static question marks
            Array(maxLength).fill(0).map((_, i) => (
              <div
                key={`answer-${i}`}
                className="w-16 h-16 flex items-center justify-center text-4xl font-bold text-nord-aurora-green border-2 border-nord-aurora-green border-dashed rounded-lg"
              >
                ?
              </div>
            ))
          )}
        </div>

        {/* Place value labels */}
        <div className="flex gap-3 items-center mt-2">
          <div className="w-12 text-xs text-transparent">op</div>
          {labels.map((label, i) => (
            <div
              key={`label-${i}`}
              className="w-16 text-center text-xs text-nord-polar-3 font-semibold tracking-wide"
            >
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* Helper text */}
      <div className="text-sm text-nord-polar-3 text-center max-w-md">
        {operation === '+' 
          ? 'Tips: Start fra højre (enere). Hvis summen er over 9, skriv mente i feltet ovenfor.' 
          : 'Tips: Start fra højre. Hvis du skal låne, kryds det oprindelige tal ud og skriv det nye tal.'}
      </div>

      {/* Multiple Choice Answer Options (fallback if not interactive) */}
      {!interactive && (
        <div className="flex flex-wrap gap-4 justify-center mt-4">
          {options.map((option) => (
            <button
              key={option}
              onClick={() => !disabled && onSelect(option)}
              disabled={disabled}
              className={cn(
                'min-w-[120px] px-8 py-4 text-2xl md:text-3xl font-bold rounded-2xl',
                'transition-all duration-200 transform hover:scale-105',
                'border-4',
                selectedValue === option
                  ? 'bg-nord-aurora-green text-white border-nord-aurora-green shadow-lg scale-105'
                  : 'bg-white text-nord-polar-4 border-nord-polar-2 hover:border-nord-frost-2 shadow-md',
                disabled && 'opacity-50 cursor-not-allowed hover:scale-100'
              )}
              aria-label={`Svar mulighed ${option}`}
              aria-pressed={selectedValue === option}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
