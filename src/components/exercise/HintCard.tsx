/**
 * Hint Card Component
 * 
 * Display progressive hints to help students
 */

'use client';

import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HintCardProps {
  hintText: string;
  hintNumber: number; // 1, 2, 3 (for progressive hints)
  onDismiss?: () => void; // Optional close button
  className?: string;
}

export function HintCard({
  hintText,
  hintNumber,
  onDismiss,
  className,
}: HintCardProps) {
  return (
    <motion.div
      className={cn(
        'bg-grade1Nordic-sand/10 border-2 border-grade1Nordic-sand',
        'rounded-2xl p-6 mb-6',
        className
      )}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      role="region"
      aria-label={`Hint ${hintNumber}`}
    >
      <div className="flex items-start gap-3">
        <div className="text-2xl flex-shrink-0" aria-hidden="true">
          💡
        </div>

        <div className="flex-grow">
          <p className="text-sm font-medium text-grade1Nordic-stone mb-1">
            HINT {hintNumber}
          </p>
          <p className="text-grade1Nordic-charcoal leading-relaxed">
            {hintText}
          </p>
        </div>

        {onDismiss && (
          <button
            onClick={onDismiss}
            className="flex-shrink-0 text-grade1Nordic-stone hover:text-grade1Nordic-charcoal transition-colors"
            aria-label="Luk hint"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    </motion.div>
  );
}
