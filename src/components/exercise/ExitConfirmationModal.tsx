/**
 * Exit Confirmation Modal Component
 * 
 * Confirm before exiting exercise session
 */

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface ExitConfirmationModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ExitConfirmationModal({
  isOpen,
  onConfirm,
  onCancel,
}: ExitConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onCancel}
      >
        <motion.div
          className="bg-white rounded-3xl p-8 max-w-md w-full mx-4 shadow-float"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-labelledby="exit-modal-title"
          aria-describedby="exit-modal-description"
        >
          <div className="flex items-start justify-between mb-4">
            <h2
              id="exit-modal-title"
              className="text-2xl font-medium text-grade1Nordic-charcoal"
            >
              Vil du afslutte?
            </h2>
            <button
              onClick={onCancel}
              className="text-grade1Nordic-stone hover:text-grade1Nordic-charcoal transition-colors"
              aria-label="Luk"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <p
            id="exit-modal-description"
            className="text-grade1Nordic-stone mb-6 leading-relaxed"
          >
            Din fremgang gemmes ikke, hvis du afslutter nu.
          </p>

          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 py-3 px-6 rounded-2xl border-2 border-grade1Nordic-mist text-grade1Nordic-charcoal font-medium transition-colors hover:bg-grade1Nordic-snow"
            >
              Annuller
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 py-3 px-6 rounded-2xl bg-grade1Nordic-coral text-white font-medium transition-colors hover:bg-grade1Nordic-coral/90"
            >
              Afslut
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
