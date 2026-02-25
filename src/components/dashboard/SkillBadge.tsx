/**
 * SkillBadge Component (Nordic Design)
 * 
 * Displays individual skill progress with mastery level indicator
 * Features:
 * - Emoji icon for skill
 * - Skill name
 * - Progress bar showing correct attempts / threshold
 * - Mastery level indicator (🌱 learning, 🔄 practicing, ⭐ mastered)
 * - Color-coded by mastery level
 * - Subtle hover animation
 */

'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { UserSkill } from '@/types/skills.types';
import { getMasteryIcon, getMasteryColor, calculateSkillProgress } from '@/services/skillsMastery';
import { useTranslation } from '@/i18n/hooks';

interface SkillBadgeProps {
  skill: UserSkill;
  showProgress?: boolean;
}

export default function SkillBadge({ skill, showProgress = true }: SkillBadgeProps) {
  const t = useTranslation('skills');
  const progress = calculateSkillProgress(skill.correctAttempts);
  const masteryIcon = getMasteryIcon(skill.masteryLevel);
  const threshold = 10; // Mastered at 10 correct attempts

  // Determine background color based on mastery level
  const bgColor = {
    learning: 'bg-gray-50 border-grade1Nordic-stone/20',
    practicing: 'bg-grade1Nordic-blue/10 border-grade1Nordic-blue/30',
    mastered: 'bg-grade1Nordic-sand/30 border-grade1Nordic-sand/50',
  }[skill.masteryLevel];

  // Determine progress bar color
  const progressColor = {
    learning: 'bg-grade1Nordic-stone',
    practicing: 'bg-grade1Nordic-blue',
    mastered: 'bg-grade1Nordic-sand',
  }[skill.masteryLevel];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className={cn(
        'rounded-2xl border-2 p-5 transition-all',
        bgColor
      )}
    >
      {/* Header: Icon + Name + Mastery Badge */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {/* Skill Icon */}
          <div className="text-3xl flex-shrink-0">
            {skill.iconEmoji || '📚'}
          </div>

          {/* Skill Name */}
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-medium text-grade1Nordic-charcoal truncate">
              {skill.name}
            </h3>
          </div>
        </div>

        {/* Mastery Level Badge */}
        <div className="flex-shrink-0 text-xl" title={t(skill.masteryLevel)}>
          {masteryIcon}
        </div>
      </div>

      {/* Progress Bar */}
      {showProgress && (
        <div className="space-y-2">
          {/* Progress Text */}
          <div className="flex items-center justify-between text-sm text-grade1Nordic-stone">
            <span>{t('progress')}</span>
            <span className="font-medium">
              {skill.correctAttempts}/{threshold}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 bg-white/50 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className={cn('h-full rounded-full', progressColor)}
            />
          </div>

          {/* Mastery Level Label */}
          <div className="text-xs text-grade1Nordic-stone text-center">
            {t(skill.masteryLevel)}
          </div>
        </div>
      )}
    </motion.div>
  );
}

/**
 * Loading skeleton for SkillBadge
 */
export function SkillBadgeSkeleton() {
  return (
    <div className="rounded-2xl border-2 border-grade1Nordic-mist bg-grade1Nordic-birch p-5 animate-pulse">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 flex-1">
          <div className="w-8 h-8 bg-grade1Nordic-mist rounded" />
          <div className="h-5 bg-grade1Nordic-mist rounded w-32" />
        </div>
        <div className="w-6 h-6 bg-grade1Nordic-mist rounded" />
      </div>
      <div className="space-y-2">
        <div className="flex justify-between">
          <div className="h-4 bg-grade1Nordic-mist rounded w-16" />
          <div className="h-4 bg-grade1Nordic-mist rounded w-12" />
        </div>
        <div className="w-full h-2 bg-grade1Nordic-mist rounded-full" />
        <div className="h-3 bg-grade1Nordic-mist rounded w-20 mx-auto" />
      </div>
    </div>
  );
}
