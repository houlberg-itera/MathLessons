/**
 * SkillCelebration Component (Nordic Design)
 * 
 * Modal/overlay for celebrating skill mastery achievement
 * Features:
 * - Triggered when skill reaches "mastered" status
 * - Fade + scale animation
 * - Auto-dismiss after 3 seconds or click to close
 * - Nordic sand background
 * - Subtle, age-appropriate celebration
 */

'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import { useTranslation } from '@/i18n/hooks';
import type { SkillCelebrationData } from '@/types/skills.types';
import { getCategoryMetadata } from '@/services/skillsMastery';

interface SkillCelebrationProps {
  skill: SkillCelebrationData | null;
  onDismiss: () => void;
  autoDismissMs?: number;
}

export default function SkillCelebration({
  skill,
  onDismiss,
  autoDismissMs = 3000,
}: SkillCelebrationProps) {
  const t = useTranslation('skills');
  const [progress, setProgress] = useState(100);

  // Auto-dismiss timer
  useEffect(() => {
    if (!skill) {
      setProgress(100);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev - (100 / (autoDismissMs / 100));
        if (newProgress <= 0) {
          onDismiss();
          return 0;
        }
        return newProgress;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [skill, autoDismissMs, onDismiss]);

  const categoryMetadata = skill ? getCategoryMetadata(skill.category) : null;

  return (
    <AnimatePresence>
      {skill && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onDismiss}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            {/* Celebration Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-br from-grade1Nordic-sand via-grade1Nordic-birch to-white rounded-3xl shadow-2xl border-2 border-grade1Nordic-sand/50 p-8 md:p-10 max-w-md w-full relative overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={onDismiss}
                className="absolute top-4 right-4 text-grade1Nordic-stone hover:text-grade1Nordic-charcoal transition-colors p-2 rounded-full hover:bg-white/50"
                aria-label={t('close')}
              >
                <X className="w-5 h-5" />
              </button>

              {/* Celebration Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="text-center mb-6"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/80 shadow-lg mb-4">
                  <span className="text-5xl">⭐</span>
                </div>
              </motion.div>

              {/* Message */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-center space-y-4"
              >
                <h2 className="text-2xl md:text-3xl font-medium text-grade1Nordic-charcoal">
                  {t('skillsMasteredCelebration')}
                </h2>

                {/* Skill Info */}
                <div className="flex items-center justify-center gap-3 py-4 px-6 bg-white/60 rounded-2xl">
                  <span className="text-4xl">{skill.skillIcon}</span>
                  <div className="text-left">
                    <p className="text-lg font-medium text-grade1Nordic-charcoal">
                      {skill.skillName}
                    </p>
                    {categoryMetadata && (
                      <p className="text-sm text-grade1Nordic-stone flex items-center gap-1">
                        <span>{categoryMetadata.icon}</span>
                        <span>{t(`skillCategories.${skill.category}`)}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Encouragement */}
                <p className="text-grade1Nordic-stone text-base">
                  {t('keepLearning')}
                </p>
              </motion.div>

              {/* Sparkles Animation */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-8 left-8"
              >
                <Sparkles className="w-6 h-6 text-grade1Nordic-blue/40" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, delay: 0.5, repeat: Infinity }}
                className="absolute top-12 right-12"
              >
                <Sparkles className="w-5 h-5 text-grade1Nordic-coral/40" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, delay: 1, repeat: Infinity }}
                className="absolute bottom-16 left-16"
              >
                <Sparkles className="w-4 h-4 text-grade1Nordic-green/40" />
              </motion.div>

              {/* Auto-dismiss Progress Bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30">
                <motion.div
                  initial={{ width: '100%' }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-grade1Nordic-blue/50 transition-all duration-100"
                />
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/**
 * Hook to manage skill celebration state
 * Tracks shown celebrations in localStorage to avoid duplicates
 */
export function useSkillCelebration() {
  const [celebration, setCelebration] = useState<SkillCelebrationData | null>(null);
  const [shownCelebrations, setShownCelebrations] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Load shown celebrations from localStorage
    try {
      const stored = localStorage.getItem('skillCelebrations');
      if (stored) {
        setShownCelebrations(new Set(JSON.parse(stored)));
      }
    } catch (error) {
      console.error('Error loading skill celebrations:', error);
    }
  }, []);

  const showCelebration = (skill: SkillCelebrationData) => {
    // Only show if not already shown
    const key = `${skill.skillName}`;
    if (!shownCelebrations.has(key)) {
      setCelebration(skill);
      // Mark as shown
      const newShown = new Set(shownCelebrations).add(key);
      setShownCelebrations(newShown);
      try {
        localStorage.setItem('skillCelebrations', JSON.stringify(Array.from(newShown)));
      } catch (error) {
        console.error('Error saving skill celebration:', error);
      }
    }
  };

  const dismissCelebration = () => {
    setCelebration(null);
  };

  return {
    celebration,
    showCelebration,
    dismissCelebration,
  };
}
