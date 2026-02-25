/**
 * ExplanationPanel Component
 * 
 * Displays "Hvorfor?" (Why?) explanations for exercises
 * Builds metacognitive awareness by showing why an answer is correct
 * 
 * Design: Nordic minimalist with sand/birch colors
 * Animation: Smooth slide-up from bottom with Framer Motion
 * Accessibility: Keyboard navigation (Escape to close)
 */

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, X } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export interface ExplanationPanelProps {
  /** Main explanation text in Danish (age-appropriate) */
  explanationText: string;
  /** Optional visual aid URL (SVG or PNG) */
  visualUrl?: string | null;
  /** Exercise metadata for context */
  exerciseId: number;
  exerciseType: 'multiple_choice' | 'fill_blank' | 'number_input' | 'drag_drop' | 'visual';
  grade: 1 | 2 | 3 | 4 | 5 | 6;
  /** Callback when panel is opened (for analytics) */
  onExplanationView?: () => void;
  /** Callback when panel is dismissed */
  onDismiss?: () => void;
  /** Controlled open state */
  isOpen?: boolean;
}

export function ExplanationPanel({
  explanationText,
  visualUrl,
  exerciseId,
  exerciseType,
  grade,
  onExplanationView,
  onDismiss,
  isOpen = false,
}: ExplanationPanelProps) {
  const [showPanel, setShowPanel] = useState(isOpen);

  // Sync with external isOpen prop
  useEffect(() => {
    setShowPanel(isOpen);
  }, [isOpen]);

  // Handle keyboard events (Escape to close)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showPanel) {
        handleDismiss();
      }
    };

    if (showPanel) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [showPanel]);

  const handleOpen = () => {
    setShowPanel(true);
    onExplanationView?.();
  };

  const handleDismiss = () => {
    setShowPanel(false);
    onDismiss?.();
  };

  // Don't render if no explanation
  if (!explanationText) {
    return null;
  }

  return (
    <div className="w-full">
      {/* Trigger Button (shows when panel is closed) */}
      {!showPanel && (
        <motion.button
          onClick={handleOpen}
          className={cn(
            'w-full mt-6 px-6 md:px-8 py-4 rounded-2xl',
            'bg-grade1Nordic-sand/20 border-2 border-grade1Nordic-sand',
            'text-grade1Nordic-charcoal font-medium text-base md:text-lg',
            'hover:bg-grade1Nordic-sand/30 transition-colors duration-200',
            'focus:outline-none focus:ring-2 focus:ring-grade1Nordic-sand focus:ring-offset-2',
            'flex items-center justify-center gap-3',
            'min-h-[44px]' // Minimum touch target size (WCAG)
          )}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          aria-label="Vis forklaring"
        >
          <Lightbulb className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2} />
          <span>Hvorfor?</span>
        </motion.button>
      )}

      {/* Explanation Panel (shows when opened) */}
      <AnimatePresence>
        {showPanel && (
          <motion.div
            className={cn(
              'mt-6 p-6 md:p-8 rounded-3xl',
              'bg-grade1Nordic-birch border-2 border-grade1Nordic-sand',
              'shadow-soft'
            )}
            initial={{ opacity: 0, height: 0, y: 20 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <Lightbulb
                  className="w-6 h-6 md:w-7 md:h-7 text-grade1Nordic-sand flex-shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <h3 className="text-xl md:text-2xl font-semibold text-grade1Nordic-charcoal">
                  Sådan er det fordi...
                </h3>
              </div>
              <button
                onClick={handleDismiss}
                className={cn(
                  'p-2 rounded-full',
                  'text-grade1Nordic-stone hover:text-grade1Nordic-charcoal',
                  'hover:bg-grade1Nordic-sand/10 transition-colors',
                  'focus:outline-none focus:ring-2 focus:ring-grade1Nordic-sand'
                )}
                aria-label="Luk forklaring"
              >
                <X className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>

            {/* Visual (if provided) */}
            {visualUrl && (
              <div className="mb-6 rounded-2xl overflow-hidden bg-white/50 p-4">
                <div className="relative w-full" style={{ minHeight: '200px' }}>
                  <Image
                    src={visualUrl}
                    alt="Forklaringsillustration"
                    width={600}
                    height={400}
                    className="w-full h-auto object-contain"
                    priority={false}
                  />
                </div>
              </div>
            )}

            {/* Explanation Text */}
            <div className="prose prose-lg max-w-none">
              <p
                className={cn(
                  'text-grade1Nordic-charcoal leading-relaxed',
                  // Font size based on grade (younger = larger)
                  grade <= 2 ? 'text-xl md:text-2xl' : 'text-lg md:text-xl'
                )}
              >
                {explanationText}
              </p>
            </div>

            {/* Dismiss Button (for mobile friendliness) */}
            <div className="mt-6 pt-4 border-t border-grade1Nordic-sand/30">
              <button
                onClick={handleDismiss}
                className={cn(
                  'w-full px-6 py-3 rounded-2xl',
                  'bg-grade1Nordic-sand/20 hover:bg-grade1Nordic-sand/30',
                  'text-grade1Nordic-charcoal font-medium text-base',
                  'transition-colors duration-200',
                  'focus:outline-none focus:ring-2 focus:ring-grade1Nordic-sand focus:ring-offset-2'
                )}
              >
                Forstået! 👍
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
