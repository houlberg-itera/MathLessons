/**
 * VisualFeedback Component
 * 
 * Animated feedback for correct/incorrect answers
 * Shows ✓ for correct, ✗ for incorrect with smooth animation
 */

'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface VisualFeedbackProps {
  isCorrect: boolean;
  show: boolean;
  className?: string;
}

export function VisualFeedback({
  isCorrect,
  show,
  className,
}: VisualFeedbackProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (show) {
      // Small delay for smooth appearance
      const timer = setTimeout(() => setIsVisible(true), 50);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [show]);

  if (!show) return null;

  return (
    <div
      className={cn(
        'absolute inset-0 flex items-center justify-center',
        'pointer-events-none z-10',
        className
      )}
    >
      <div
        className={cn(
          'flex items-center justify-center',
          'w-24 h-24 rounded-full',
          'transform transition-all duration-500 ease-out',
          isVisible ? 'scale-100 opacity-100' : 'scale-50 opacity-0',
          isCorrect ? 'bg-grade1Nordic-green/90' : 'bg-grade1Nordic-coral/90',
          'shadow-2xl'
        )}
      >
        <span className="text-6xl text-white font-bold">
          {isCorrect ? '✓' : '✗'}
        </span>
      </div>
    </div>
  );
}
