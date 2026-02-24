'use client';

import { CheckCircle2, Star, Trophy } from 'lucide-react';
import StatsCard from './StatsCard';
import { useTranslation } from '@/i18n/hooks';

interface QuickStatsProps {
  lessonsCompleted: number;
  totalPoints: number;
  badgesEarned: number;
}

/**
 * QuickStats Component (Nordic Design)
 * Displays three key metrics in a responsive grid
 * Features minimal Nordic design with muted colors
 */
export default function QuickStats({ lessonsCompleted, totalPoints, badgesEarned }: QuickStatsProps) {
  const t = useTranslation('dashboard');
  const tCommon = useTranslation('common');
  
  const stats = [
    {
      icon: CheckCircle2,
      value: lessonsCompleted,
      label: t('lessonsCompleted'),
      iconBg: 'bg-grade1Nordic-green/20',
      iconColor: 'text-grade1Nordic-green',
      delay: 0,
    },
    {
      icon: Star,
      value: totalPoints,
      label: t('totalPoints'),
      iconBg: 'bg-grade1Nordic-blue/20',
      iconColor: 'text-grade1Nordic-blue',
      delay: 0.1,
    },
    {
      icon: Trophy,
      value: badgesEarned,
      label: tCommon('badges'),
      iconBg: 'bg-grade1Nordic-coral/20',
      iconColor: 'text-grade1Nordic-coral',
      delay: 0.2,
    },
  ];

  return (
    <section className="grid grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
      {stats.map((stat) => (
        <StatsCard
          key={stat.label}
          icon={stat.icon}
          value={stat.value}
          label={stat.label}
          iconColor={stat.iconColor}
          iconBg={stat.iconBg}
          delay={stat.delay}
        />
      ))}
    </section>
  );
}
