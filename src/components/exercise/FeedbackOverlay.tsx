/**
 * Feedback Overlay Component
 * 
 * Shows correct/incorrect feedback with animation
 */

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { cn } from '@/lib/utils';

interface FeedbackOverlayProps {
  type: 'correct' | 'incorrect';
  message: string; // e.g., "Rigtigt! Godt klaret!"
  pointsEarned?: number; // Only for correct
  onDismiss?: () => void; // Auto or manual dismiss
  autoDismissDelay?: number; // Milliseconds (default 1500 for correct)
}

export function FeedbackOverlay({
  type,
  message,
  pointsEarned,
  onDismiss,
  autoDismissDelay,
}: FeedbackOverlayProps) {
  const isCorrect = type === 'correct';
  const delay = autoDismissDelay ?? (isCorrect ? 1500 : 2000);

  useEffect(() => {
    if (onDismiss) {
      const timer = setTimeout(() => {
        onDismiss();
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [delay, onDismiss]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-white/95"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        role="alert"
        aria-live="assertive"
      >
        <motion.div
          className={cn(
            'max-w-md w-full mx-4 p-8 rounded-3xl border-4 bg-white shadow-float',
            isCorrect ? 'border-grade1Nordic-green' : 'border-grade1Nordic-coral'
          )}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{
            scale: 1,
            opacity: 1,
            ...(isCorrect ? {} : { x: [-10, 10, -10, 10, 0] }),
          }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: isCorrect ? 0.3 : 0.4, ease: 'easeOut' }}
        >
          <div className="text-center">
            <div
              className={cn(
                'text-6xl mb-4',
                isCorrect ? 'text-grade1Nordic-green' : 'text-grade1Nordic-coral'
              )}
            >
              {isCorrect ? '✓' : '↻'}
            </div>

            <p className="text-2xl font-medium text-grade1Nordic-charcoal mb-2">
              {message}
            </p>

            {isCorrect && pointsEarned && (
              <motion.p
                className="text-lg text-grade1Nordic-stone"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                +{pointsEarned} point
              </motion.p>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
