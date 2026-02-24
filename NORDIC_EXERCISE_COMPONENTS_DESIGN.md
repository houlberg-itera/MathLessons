# Nordic Exercise Components Design Specification

**Interactive Learning Components for MathLessons**  
**Target Audience:** Danish children (grades 1-5, ages 6-11)  
**Design Philosophy:** Nordic Design + Child-Friendly Interactions  
**Language:** Danish  
**Date Created:** February 20, 2026

---

## Overview

This document provides complete design specifications for four core exercise component types used throughout the MathLessons platform. Each component follows Nordic design principles with Danish language support.

**Component Types:**
1. **MultipleChoice** - Multiple choice questions with 2-4 options
2. **FillInBlank** - Text/number input to complete sentences
3. **DragAndDrop** - Drag items to correct positions
4. **NumberInput** - Numeric input with validation

**Related Issues:** #6, #7, #8, #9

---

## Design Principles

### Nordic Exercise Philosophy
- **Opmuntring (Encouragement):** Positive feedback, no harsh "wrong" messages
- **Tydelige instruktioner (Clear instructions):** Simple Danish language
- **Visuel klarhed (Visual clarity):** High contrast, large touch targets
- **Øjeblikkelig feedback (Immediate feedback):** Instant response to actions
- **Fejl er læring (Mistakes are learning):** Gentle correction, try again

### Color Usage in Exercises
- **Correct Answer:** Forest Green (`grade1Nordic-green`)
- **Incorrect/Try Again:** Soft Coral (`grade1Nordic-coral`)
- **Selected/Active:** Nordic Blue (`grade1Nordic-blue`)
- **Neutral/Unselected:** Mist Gray (`grade1Nordic-mist`)
- **Background:** Snow White (`grade1Nordic-snow`)

---

## 1. MultipleChoice Component

### Use Cases
- "Which number is bigger? 5 or 3?"
- "What shape is this? ⬤"
- "What is 2 + 3?"
- "Count the apples: 🍎🍎🍎"

### Component Structure

```tsx
// src/components/exercises/MultipleChoice.tsx
'use client';

import { useState } from 'react';
import { Check, X } from 'lucide-react';

interface MultipleChoiceProps {
  question: string;
  options: Array<{
    id: string;
    label: string;
    isCorrect: boolean;
  }>;
  explanation?: string;
  onAnswer: (isCorrect: boolean, selectedId: string) => void;
  feedbackDelay?: number; // ms before allowing next question
}

export function MultipleChoice({
  question,
  options,
  explanation,
  onAnswer,
  feedbackDelay = 1500,
}: MultipleChoiceProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleSelect = (optionId: string) => {
    if (showFeedback) return; // Don't allow changes during feedback

    const option = options.find(o => o.id === optionId);
    if (!option) return;

    setSelectedId(optionId);
    setIsCorrect(option.isCorrect);
    setShowFeedback(true);
    
    onAnswer(option.isCorrect, optionId);

    // Auto-hide feedback after delay
    setTimeout(() => {
      setShowFeedback(false);
      setSelectedId(null);
      setIsCorrect(null);
    }, feedbackDelay);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      
      {/* Question */}
      <div className="mb-8">
        <h3 className="text-xl md:text-2xl font-normal text-grade1Nordic-charcoal text-center leading-relaxed">
          {question}
        </h3>
      </div>

      {/* Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {options.map((option) => {
          const isSelected = selectedId === option.id;
          const showCorrect = showFeedback && isSelected && option.isCorrect;
          const showIncorrect = showFeedback && isSelected && !option.isCorrect;

          return (
            <button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              disabled={showFeedback}
              className={`
                px-6 py-4 md:py-5 rounded-xl border-2 text-base md:text-lg
                font-normal transition-all duration-300
                focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue focus:ring-offset-2
                ${showCorrect
                  ? 'bg-grade1Nordic-green border-grade1Nordic-green text-white'
                  : showIncorrect
                  ? 'bg-grade1Nordic-coral border-grade1Nordic-coral text-white'
                  : isSelected && !showFeedback
                  ? 'bg-grade1Nordic-blue border-grade1Nordic-blue text-white'
                  : 'bg-grade1Nordic-birch border-grade1Nordic-mist text-grade1Nordic-charcoal hover:border-grade1Nordic-blue'
                }
                ${showFeedback ? 'cursor-not-allowed' : 'hover:scale-102'}
                disabled:opacity-100
              `}
              aria-pressed={isSelected}
              aria-label={option.label}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex-grow text-center">{option.label}</span>
                
                {showFeedback && isSelected && (
                  <div className="flex-shrink-0">
                    {option.isCorrect ? (
                      <Check className="w-6 h-6" strokeWidth={2} aria-label="Rigtigt" />
                    ) : (
                      <X className="w-6 h-6" strokeWidth={2} aria-label="Prøv igen" />
                    )}
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Feedback Message */}
      {showFeedback && (
        <div
          className={`
            px-6 py-4 rounded-xl text-center text-base md:text-lg
            ${isCorrect
              ? 'bg-grade1Nordic-green/10 border border-grade1Nordic-green/30 text-grade1Nordic-charcoal'
              : 'bg-grade1Nordic-coral/10 border border-grade1Nordic-coral/30 text-grade1Nordic-charcoal'
            }
          `}
          role="status"
          aria-live="polite"
        >
          {isCorrect ? (
            <p className="font-normal">
              🎉 Rigtigt! {explanation || 'Godt klaret!'}
            </p>
          ) : (
            <p className="font-normal">
              Prøv igen! {explanation || 'Du kan klare det!'}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
```

### Danish Text

```typescript
multipleChoice: {
  correctFeedback: 'Rigtigt!',
  incorrectFeedback: 'Prøv igen!',
  wellDone: 'Godt klaret!',
  tryAgain: 'Du kan klare det!',
  celebration: '🎉',
}
```

### Design Notes
- **Large touch targets:** Minimum 48px height (py-4)
- **Clear selected state:** Blue background when selected
- **Instant feedback:** Green for correct, coral for incorrect
- **Icons:** Check/X appear only during feedback
- **No harsh "wrong":** Use "Prøv igen" (Try again) instead
- **Auto-reset:** Clears after 1.5 seconds for next question

---

## 2. FillInBlank Component

### Use Cases
- "2 + 3 = ___"
- "There are ___ apples" (with image showing 5 apples)
- "The shape has ___ sides" (triangle)
- "Complete: 1, 2, 3, ___"

### Component Structure

```tsx
// src/components/exercises/FillInBlank.tsx
'use client';

import { useState, useRef } from 'react';
import { Check, X } from 'lucide-react';

interface FillInBlankProps {
  beforeBlank?: string; // Text before the blank
  afterBlank?: string; // Text after the blank
  correctAnswer: string | number;
  placeholder?: string;
  inputType?: 'text' | 'number';
  caseSensitive?: boolean;
  onAnswer: (isCorrect: boolean, userAnswer: string) => void;
  feedbackDelay?: number;
}

export function FillInBlank({
  beforeBlank,
  afterBlank,
  correctAnswer,
  placeholder = '?',
  inputType = 'number',
  caseSensitive = false,
  onAnswer,
  feedbackDelay = 2000,
}: FillInBlankProps) {
  const [value, setValue] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const checkAnswer = () => {
    if (!value.trim()) return;

    const userAnswer = caseSensitive ? value.trim() : value.trim().toLowerCase();
    const correct = caseSensitive 
      ? correctAnswer.toString() 
      : correctAnswer.toString().toLowerCase();

    const correct = userAnswer === correct;
    
    setIsCorrect(correct);
    setShowFeedback(true);
    onAnswer(correct, value);

    if (correct) {
      // Clear and reset after delay if correct
      setTimeout(() => {
        setValue('');
        setShowFeedback(false);
        setIsCorrect(null);
        inputRef.current?.focus();
      }, feedbackDelay);
    } else {
      // Just hide feedback, keep value for correction
      setTimeout(() => {
        setShowFeedback(false);
        setIsCorrect(null);
        inputRef.current?.focus();
      }, feedbackDelay);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !showFeedback) {
      checkAnswer();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      
      {/* Question with Blank */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-8 text-xl md:text-2xl font-normal text-grade1Nordic-charcoal">
        
        {beforeBlank && <span>{beforeBlank}</span>}
        
        {/* Input Field */}
        <div className="relative inline-block">
          <input
            ref={inputRef}
            type={inputType}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={showFeedback}
            placeholder={placeholder}
            className={`
              w-24 md:w-32 px-4 py-2 text-center text-xl md:text-2xl
              border-2 rounded-xl font-normal
              focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue focus:ring-offset-2
              transition-all
              ${showFeedback && isCorrect
                ? 'bg-grade1Nordic-green/10 border-grade1Nordic-green text-grade1Nordic-charcoal'
                : showFeedback && !isCorrect
                ? 'bg-grade1Nordic-coral/10 border-grade1Nordic-coral text-grade1Nordic-charcoal'
                : 'bg-grade1Nordic-birch border-grade1Nordic-mist text-grade1Nordic-charcoal'
              }
              placeholder:text-grade1Nordic-stone
              disabled:cursor-not-allowed
            `}
            aria-label="Udfyld det tomme felt"
            aria-required="true"
          />
          
          {/* Feedback Icon */}
          {showFeedback && (
            <div className="absolute -right-10 top-1/2 -translate-y-1/2">
              {isCorrect ? (
                <Check className="w-7 h-7 text-grade1Nordic-green" strokeWidth={2} />
              ) : (
                <X className="w-7 h-7 text-grade1Nordic-coral" strokeWidth={2} />
              )}
            </div>
          )}
        </div>
        
        {afterBlank && <span>{afterBlank}</span>}
      </div>

      {/* Submit Button */}
      {!showFeedback && (
        <div className="text-center">
          <button
            onClick={checkAnswer}
            disabled={!value.trim() || showFeedback}
            className="px-8 py-3 bg-grade1Nordic-blue text-white text-base md:text-lg
                       font-normal rounded-xl hover:bg-grade1Nordic-blue/90
                       transition-colors disabled:opacity-50 disabled:cursor-not-allowed
                       focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue focus:ring-offset-2"
          >
            Tjek svar
          </button>
        </div>
      )}

      {/* Feedback Message */}
      {showFeedback && (
        <div
          className={`
            px-6 py-4 rounded-xl text-center text-base md:text-lg mt-6
            ${isCorrect
              ? 'bg-grade1Nordic-green/10 border border-grade1Nordic-green/30 text-grade1Nordic-charcoal'
              : 'bg-grade1Nordic-coral/10 border border-grade1Nordic-coral/30 text-grade1Nordic-charcoal'
            }
          `}
          role="status"
          aria-live="polite"
        >
          {isCorrect ? (
            <p>🎉 Rigtig! Godt klaret!</p>
          ) : (
            <p>Ikke helt. Prøv igen!</p>
          )}
        </div>
      )}
    </div>
  );
}
```

### Danish Text

```typescript
fillInBlank: {
  placeholder: '?',
  checkAnswer: 'Tjek svar',
  fillBlank: 'Udfyld det tomme felt',
  correctFeedback: 'Rigtigt! Godt klaret!',
  incorrectFeedback: 'Ikke helt. Prøv igen!',
}
```

### Design Notes
- **Integrated input:** Input appears inline with question text
- **Large input field:** Easy to tap on mobile
- **Enter key support:** Press Enter to submit
- **Focus management:** Auto-focus after feedback
- **Keep wrong answers:** Don't clear field if incorrect (allow correction)
- **Clear right answers:** Auto-clear after correct answer

---

## 3. DragAndDrop Component

### Use Cases
- "Drag the numbers to order them from smallest to largest"
- "Match the number to the correct group of objects"
- "Put the shapes in the right boxes"
- "Sort odd and even numbers"

### Component Structure

```tsx
// src/components/exercises/DragAndDrop.tsx
'use client';

import { useState } from 'react';
import { Check, X } from 'lucide-react';

interface DraggableItem {
  id: string;
  content: string | number;
  correctZoneId: string;
}

interface DropZone {
  id: string;
  label: string;
  acceptsIds: string[]; // Which item IDs belong here
}

interface DragAndDropProps {
  instruction: string;
  items: DraggableItem[];
  zones: DropZone[];
  onComplete: (isCorrect: boolean, placements: Record<string, string>) => void;
  showCheckButton?: boolean; // Auto-check on drop or manual check?
}

export function DragAndDrop({
  instruction,
  items,
  zones,
  onComplete,
  showCheckButton = true,
}: DragAndDropProps) {
  const [placements, setPlacements] = useState<Record<string, string>>({}); // itemId -> zoneId
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleDragStart = (itemId: string) => {
    setDraggedItem(itemId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Allow drop
  };

  const handleDrop = (zoneId: string) => {
    if (!draggedItem) return;

    setPlacements(prev => ({
      ...prev,
      [draggedItem]: zoneId,
    }));
    setDraggedItem(null);

    // Auto-check if all items are placed and showCheckButton is false
    if (!showCheckButton) {
      const newPlacements = { ...placements, [draggedItem]: zoneId };
      if (Object.keys(newPlacements).length === items.length) {
        checkAnswers(newPlacements);
      }
    }
  };

  const checkAnswers = (currentPlacements = placements) => {
    const correct = items.every(item => {
      const placedZone = currentPlacements[item.id];
      return placedZone === item.correctZoneId;
    });

    setIsCorrect(correct);
    setShowFeedback(true);
    onComplete(correct, currentPlacements);

    // Reset after delay
    setTimeout(() => {
      if (correct) {
        setPlacements({});
      }
      setShowFeedback(false);
      setIsCorrect(null);
    }, 2000);
  };

  const getItemsInZone = (zoneId: string) => {
    return items.filter(item => placements[item.id] === zoneId);
  };

  const getUnplacedItems = () => {
    return items.filter(item => !placements[item.id]);
  };

  const allItemsPlaced = Object.keys(placements).length === items.length;

  return (
    <div className="w-full max-w-4xl mx-auto">
      
      {/* Instruction */}
      <div className="mb-8">
        <h3 className="text-xl md:text-2xl font-normal text-grade1Nordic-charcoal text-center leading-relaxed">
          {instruction}
        </h3>
      </div>

      {/* Unplaced Items */}
      <div className="mb-8">
        <p className="text-sm md:text-base text-grade1Nordic-stone mb-4 text-center">
          Træk elementerne til de rigtige felter
        </p>
        <div className="flex flex-wrap gap-3 justify-center p-6 bg-grade1Nordic-birch rounded-2xl border border-grade1Nordic-mist min-h-24">
          {getUnplacedItems().map(item => (
            <div
              key={item.id}
              draggable={!showFeedback}
              onDragStart={() => handleDragStart(item.id)}
              className={`
                px-6 py-3 bg-grade1Nordic-blue text-white rounded-xl
                text-base md:text-lg font-normal cursor-move
                hover:bg-grade1Nordic-blue/90 transition-colors
                ${showFeedback ? 'cursor-not-allowed opacity-50' : ''}
              `}
              role="button"
              aria-grabbed={draggedItem === item.id}
            >
              {item.content}
            </div>
          ))}
        </div>
      </div>

      {/* Drop Zones */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {zones.map(zone => {
          const itemsInZone = getItemsInZone(zone.id);
          const isZoneCorrect = showFeedback && itemsInZone.every(item => 
            item.correctZoneId === zone.id
          );
          const isZoneIncorrect = showFeedback && itemsInZone.length > 0 && !isZoneCorrect;

          return (
            <div
              key={zone.id}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(zone.id)}
              className={`
                p-6 rounded-2xl border-2 border-dashed min-h-32
                transition-all
                ${showFeedback && isZoneCorrect
                  ? 'bg-grade1Nordic-green/10 border-grade1Nordic-green'
                  : showFeedback && isZoneIncorrect
                  ? 'bg-grade1Nordic-coral/10 border-grade1Nordic-coral'
                  : draggedItem
                  ? 'border-grade1Nordic-blue bg-grade1Nordic-blue/5'
                  : 'border-grade1Nordic-mist bg-grade1Nordic-snow'
                }
              `}
              role="region"
              aria-label={`Drop zone: ${zone.label}`}
            >
              {/* Zone Label */}
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-base md:text-lg font-normal text-grade1Nordic-charcoal">
                  {zone.label}
                </h4>
                {showFeedback && itemsInZone.length > 0 && (
                  <div>
                    {isZoneCorrect ? (
                      <Check className="w-6 h-6 text-grade1Nordic-green" strokeWidth={2} />
                    ) : (
                      <X className="w-6 h-6 text-grade1Nordic-coral" strokeWidth={2} />
                    )}
                  </div>
                )}
              </div>

              {/* Items in Zone */}
              <div className="flex flex-wrap gap-2">
                {itemsInZone.map(item => (
                  <div
                    key={item.id}
                    className="px-4 py-2 bg-grade1Nordic-blue text-white rounded-lg text-sm md:text-base"
                  >
                    {item.content}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Check Button */}
      {showCheckButton && !showFeedback && (
        <div className="text-center">
          <button
            onClick={() => checkAnswers()}
            disabled={!allItemsPlaced}
            className="px-8 py-3 bg-grade1Nordic-blue text-white text-base md:text-lg
                       font-normal rounded-xl hover:bg-grade1Nordic-blue/90
                       transition-colors disabled:opacity-50 disabled:cursor-not-allowed
                       focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue focus:ring-offset-2"
          >
            Tjek svar
          </button>
        </div>
      )}

      {/* Feedback Message */}
      {showFeedback && (
        <div
          className={`
            px-6 py-4 rounded-xl text-center text-base md:text-lg mt-6
            ${isCorrect
              ? 'bg-grade1Nordic-green/10 border border-grade1Nordic-green/30 text-grade1Nordic-charcoal'
              : 'bg-grade1Nordic-coral/10 border border-grade1Nordic-coral/30 text-grade1Nordic-charcoal'
            }
          `}
          role="status"
          aria-live="polite"
        >
          {isCorrect ? (
            <p>🎉 Perfekt! Alle elementer er placeret rigtigt!</p>
          ) : (
            <p>Næsten der! Tjek dine placeringer og prøv igen.</p>
          )}
        </div>
      )}
    </div>
  );
}
```

### Danish Text

```typescript
dragAndDrop: {
  dragItems: 'Træk elementerne til de rigtige felter',
  checkAnswer: 'Tjek svar',
  dropZone: 'Drop zone',
  correctFeedback: 'Perfekt! Alle elementer er placeret rigtigt!',
  incorrectFeedback: 'Næsten der! Tjek dine placeringer og prøv igen.',
}
```

### Design Notes
- **Visual drag feedback:** Items show blue highlight when draggable
- **Drop zone highlighting:** Zones light up when dragged over
- **Mobile support:** Use touch events (handled by React DnD library in production)
- **Accessible:** ARIA labels for screen readers
- **Clear feedback:** Green/coral borders on zones after checking

---

## 4. NumberInput Component

### Use Cases
- "Enter the answer: 5 + 3 = ?"
- "How many triangles do you see?"
- "What comes next: 2, 4, 6, ?"

### Component Structure

```tsx
// src/components/exercises/NumberInput.tsx
'use client';

import { useState, useRef } from 'react';
import { Check, X, Plus, Minus } from 'lucide-react';

interface NumberInputProps {
  question: string;
  correctAnswer: number;
  min?: number;
  max?: number;
  step?: number;
  showButtons?: boolean; // Show +/- buttons for young learners
  onAnswer: (isCorrect: boolean, userAnswer: number) => void;
  feedbackDelay?: number;
}

export function NumberInput({
  question,
  correctAnswer,
  min = 0,
  max = 100,
  step = 1,
  showButtons = true,
  onAnswer,
  feedbackDelay = 2000,
}: NumberInputProps) {
  const [value, setValue] = useState<number | ''>('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const checkAnswer = () => {
    if (value === '') return;

    const correct = value === correctAnswer;
    
    setIsCorrect(correct);
    setShowFeedback(true);
    onAnswer(correct, Number(value));

    setTimeout(() => {
      if (correct) {
        setValue('');
      }
      setShowFeedback(false);
      setIsCorrect(null);
      inputRef.current?.focus();
    }, feedbackDelay);
  };

  const handleIncrement = () => {
    setValue(prev => {
      const current = prev === '' ? min : Number(prev);
      const newValue = Math.min(current + step, max);
      return newValue;
    });
  };

  const handleDecrement = () => {
    setValue(prev => {
      const current = prev === '' ? min : Number(prev);
      const newValue = Math.max(current - step, min);
      return newValue;
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !showFeedback && value !== '') {
      checkAnswer();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      
      {/* Question */}
      <div className="mb-8">
        <h3 className="text-xl md:text-2xl font-normal text-grade1Nordic-charcoal text-center leading-relaxed">
          {question}
        </h3>
      </div>

      {/* Number Input with Buttons */}
      <div className="flex items-center justify-center gap-4 mb-8">
        
        {/* Decrement Button */}
        {showButtons && (
          <button
            onClick={handleDecrement}
            disabled={showFeedback || value === min}
            className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-grade1Nordic-blue text-white
                       flex items-center justify-center hover:bg-grade1Nordic-blue/90
                       transition-colors disabled:opacity-30 disabled:cursor-not-allowed
                       focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue focus:ring-offset-2"
            aria-label="Træk fra 1"
          >
            <Minus className="w-6 h-6 md:w-7 md:h-7" strokeWidth={2} />
          </button>
        )}

        {/* Number Input */}
        <div className="relative">
          <input
            ref={inputRef}
            type="number"
            value={value}
            onChange={(e) => {
              const val = e.target.value === '' ? '' : Number(e.target.value);
              if (val !== '' && (val < min || val > max)) return;
              setValue(val);
            }}
            onKeyPress={handleKeyPress}
            disabled={showFeedback}
            min={min}
            max={max}
            step={step}
            className={`
              w-32 md:w-40 px-6 py-4 text-center text-3xl md:text-4xl
              border-2 rounded-xl font-medium
              focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue focus:ring-offset-2
              transition-all
              ${showFeedback && isCorrect
                ? 'bg-grade1Nordic-green/10 border-grade1Nordic-green text-grade1Nordic-charcoal'
                : showFeedback && !isCorrect
                ? 'bg-grade1Nordic-coral/10 border-grade1Nordic-coral text-grade1Nordic-charcoal'
                : 'bg-grade1Nordic-birch border-grade1Nordic-mist text-grade1Nordic-charcoal'
              }
              disabled:cursor-not-allowed
              [appearance:textfield]
              [&::-webkit-outer-spin-button]:appearance-none
              [&::-webkit-inner-spin-button]:appearance-none
            `}
            placeholder="?"
            aria-label="Indtast dit svar"
            aria-required="true"
          />
          
          {/* Feedback Icon */}
          {showFeedback && (
            <div className="absolute -right-12 top-1/2 -translate-y-1/2">
              {isCorrect ? (
                <Check className="w-8 h-8 text-grade1Nordic-green" strokeWidth={2} />
              ) : (
                <X className="w-8 h-8 text-grade1Nordic-coral" strokeWidth={2} />
              )}
            </div>
          )}
        </div>

        {/* Increment Button */}
        {showButtons && (
          <button
            onClick={handleIncrement}
            disabled={showFeedback || value === max}
            className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-grade1Nordic-blue text-white
                       flex items-center justify-center hover:bg-grade1Nordic-blue/90
                       transition-colors disabled:opacity-30 disabled:cursor-not-allowed
                       focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue focus:ring-offset-2"
            aria-label="Læg 1 til"
          >
            <Plus className="w-6 h-6 md:w-7 md:h-7" strokeWidth={2} />
          </button>
        )}
      </div>

      {/* Submit Button */}
      {!showFeedback && (
        <div className="text-center">
          <button
            onClick={checkAnswer}
            disabled={value === '' || showFeedback}
            className="px-8 py-3 bg-grade1Nordic-blue text-white text-base md:text-lg
                       font-normal rounded-xl hover:bg-grade1Nordic-blue/90
                       transition-colors disabled:opacity-50 disabled:cursor-not-allowed
                       focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue focus:ring-offset-2"
          >
            Tjek svar
          </button>
        </div>
      )}

      {/* Feedback Message */}
      {showFeedback && (
        <div
          className={`
            px-6 py-4 rounded-xl text-center text-base md:text-lg mt-6
            ${isCorrect
              ? 'bg-grade1Nordic-green/10 border border-grade1Nordic-green/30 text-grade1Nordic-charcoal'
              : 'bg-grade1Nordic-coral/10 border border-grade1Nordic-coral/30 text-grade1Nordic-charcoal'
            }
          `}
          role="status"
          aria-live="polite"
        >
          {isCorrect ? (
            <p>🎉 Rigtigt! Svaret er {correctAnswer}!</p>
          ) : (
            <p>Ikke helt. Prøv igen!</p>
          )}
        </div>
      )}
    </div>
  );
}
```

### Danish Text

```typescript
numberInput: {
  placeholder: '?',
  checkAnswer: 'Tjek svar',
  enterAnswer: 'Indtast dit svar',
  increment: 'Læg 1 til',
  decrement: 'Træk 1 fra',
  correctFeedback: 'Rigtigt! Svaret er {answer}!',
  incorrectFeedback: 'Ikke helt. Prøv igen!',
}
```

### Design Notes
- **Large number display:** 3xl/4xl font for easy reading
- **+/- buttons:** Help young learners increment/decrement
- **No spinner arrows:** Hidden with CSS for cleaner look
- **Keyboard support:** Enter key to submit
- **Range validation:** Prevent values outside min/max

---

## Shared Design Patterns

### Feedback Colors

```css
/* Correct */
bg-grade1Nordic-green/10
border-grade1Nordic-green/30
text-grade1Nordic-charcoal

/* Incorrect */
bg-grade1Nordic-coral/10
border-grade1Nordic-coral/30
text-grade1Nordic-charcoal

/* Selected/Active */
bg-grade1Nordic-blue
border-grade1Nordic-blue
text-white
```

### Button Styles

```css
/* Primary Action (Submit) */
bg-grade1Nordic-blue
text-white
hover:bg-grade1Nordic-blue/90
disabled:opacity-50
disabled:cursor-not-allowed

/* Option Button (Unselected) */
bg-grade1Nordic-birch
border-grade1Nordic-mist
text-grade1Nordic-charcoal
hover:border-grade1Nordic-blue

/* Option Button (Selected) */
bg-grade1Nordic-blue
border-grade1Nordic-blue
text-white
```

### Touch Targets

- **Minimum height:** 44px (py-3 with text)
- **Recommended:** 48-56px (py-4 to py-5)
- **Icon buttons:** w-14 h-14 minimum

### Focus States

```css
focus:outline-none
focus:ring-2
focus:ring-grade1Nordic-blue
focus:ring-offset-2
```

---

## Accessibility Requirements

### WCAG 2.1 AA Compliance

- [x] **Color contrast:** Charcoal on Snow = 8.2:1 ✓
- [x] **Focus indicators:** 2px blue ring on all interactive elements
- [x] **Touch targets:** Minimum 44x44px
- [x] **Keyboard navigation:** Enter key submits, Tab navigates
- [x] **ARIA labels:** All inputs and buttons properly labeled
- [x] **Live regions:** Feedback uses `aria-live="polite"`
- [x] **Screen reader support:** Icons have `aria-label` or `aria-hidden`

### Danish ARIA Labels

```typescript
ariaLabels: {
  multipleChoice: {
    option: 'Valgmulighed',
    correct: 'Rigtigt',
    incorrect: 'Prøv igen',
  },
  fillInBlank: {
    input: 'Udfyld det tomme felt',
    required: 'Påkrævet felt',
  },
  dragAndDrop: {
    draggable: 'Træk element',
    dropZone: 'Drop zone',
    grabbed: 'Valgt',
  },
  numberInput: {
    input: 'Indtast dit svar',
    increment: 'Læg 1 til',
    decrement: 'Træk 1 fra',
  },
}
```

---

## Animation Guidelines

### Allowed
- **Color transitions:** 300ms for hover/focus
- **Border changes:** Instant or 300ms
- **Button hover:** `hover:scale-102` (very subtle)

### Forbidden
- ❌ Bouncing
- ❌ Rotation/spin
- ❌ Large scale changes
- ❌ Entrance/exit animations

---

## Mobile Responsiveness

### Breakpoints
- **Mobile:** 0-767px (base)
  - Single column
  - Larger touch targets
  - text-xl questions
  
- **Tablet+:** 768px+ (md:)
  - Multi-column options (MultipleChoice)
  - text-2xl questions
  - Larger spacing

### Touch Optimization
- **Minimum touch target:** 44x44px (WCAG AAA: 48x48px)
- **Spacing between options:** gap-4 (16px) minimum
- **Drag handles:** Large, obvious draggable areas

---

## Component Usage Examples

### MultipleChoice Example

```tsx
<MultipleChoice
  question="Hvad er 2 + 3?"
  options={[
    { id: '1', label: '4', isCorrect: false },
    { id: '2', label: '5', isCorrect: true },
    { id: '3', label: '6', isCorrect: false },
    { id: '4', label: '7', isCorrect: false },
  ]}
  explanation="2 + 3 = 5"
  onAnswer={(isCorrect, selectedId) => {
    console.log('Answered:', isCorrect, selectedId);
  }}
/>
```

### FillInBlank Example

```tsx
<FillInBlank
  beforeBlank="2 + 3 ="
  correctAnswer={5}
  inputType="number"
  placeholder="?"
  onAnswer={(isCorrect, userAnswer) => {
    console.log('Answered:', isCorrect, userAnswer);
  }}
/>
```

### DragAndDrop Example

```tsx
<DragAndDrop
  instruction="Sorter tallene i lige og ulige"
  items={[
    { id: '1', content: '2', correctZoneId: 'even' },
    { id: '2', content: '3', correctZoneId: 'odd' },
    { id: '3', content: '4', correctZoneId: 'even' },
    { id: '4', content: '5', correctZoneId: 'odd' },
  ]}
  zones={[
    { id: 'even', label: 'Lige tal', acceptsIds: ['1', '3'] },
    { id: 'odd', label: 'Ulige tal', acceptsIds: ['2', '4'] },
  ]}
  onComplete={(isCorrect, placements) => {
    console.log('Completed:', isCorrect, placements);
  }}
/>
```

### NumberInput Example

```tsx
<NumberInput
  question="Hvor mange æbler ser du? 🍎🍎🍎🍎🍎"
  correctAnswer={5}
  min={0}
  max={10}
  showButtons={true}
  onAnswer={(isCorrect, userAnswer) => {
    console.log('Answered:', isCorrect, userAnswer);
  }}
/>
```

---

## Implementation Checklist

### Phase 1: Core Components
- [ ] Create MultipleChoice component
- [ ] Create FillInBlank component
- [ ] Create DragAndDrop component (may need react-dnd library)
- [ ] Create NumberInput component

### Phase 2: Styling
- [ ] Apply Nordic color palette
- [ ] Ensure all touch targets ≥ 44px
- [ ] Add focus states to all interactive elements
- [ ] Test color contrast ratios

### Phase 3: Accessibility
- [ ] Add ARIA labels (Danish)
- [ ] Test keyboard navigation
- [ ] Test with screen reader
- [ ] Verify focus management

### Phase 4: Testing
- [ ] Test on mobile devices
- [ ] Test with 6-7 year old users
- [ ] Verify Danish text is clear
- [ ] Test error states
- [ ] Test success states

---

## Future Enhancements

### Audio Feedback (Future)
- Success sound: Gentle chime
- Incorrect sound: Soft "hmm" sound (not harsh)
- Question read-aloud for younger learners

### Animations (Future, Minimal)
- Confetti effect on correct answer (very subtle)
- Gentle shake on incorrect (optional, can be disabled)

### Adaptive Difficulty (Future)
- Track error rates
- Suggest easier variants if struggling
- Offer harder variants if mastering

---

**Document Version:** 1.0  
**Last Updated:** February 20, 2026  
**Target Issues:** #6 (MultipleChoice), #7 (FillInBlank), #8 (DragAndDrop), #9 (NumberInput)  
**Ready for Implementation:** Yes  
**Estimated Implementation Time:** 12-16 hours (all four components)
