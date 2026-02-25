'use client';

import { Sparkles, Sprout } from 'lucide-react';
import { useTranslation } from '@/i18n/hooks';

interface WelcomeHeaderProps {
  name: string;
  skillsMastered: number;
  learningDays: number;
  gradeLevel: number;
}

/**
 * WelcomeHeader Component (Nordic Design)
 * Displays personalized greeting with student name, skills mastered, and learning days
 * Features minimal Nordic design with muted colors
 * Updated for Issue #35: Replaced streak with cumulative learning days
 * Updated for Issue #36: Replaced points with skills mastered count
 */
export default function WelcomeHeader({ name, skillsMastered, learningDays, gradeLevel }: WelcomeHeaderProps) {
  const t = useTranslation('common');
  const tDashboard = useTranslation('dashboard');
  const tSkills = useTranslation('skills');

  return (
    <header className="mb-12 md:mb-16">
      <div className="flex flex-col gap-10">
        {/* Greeting Section */}
        <div className="text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-3">
            {t('welcome')}, {name}!
          </h1>
          <p className="text-lg md:text-xl text-grade1Nordic-stone">
            {t('readyToLearn')}
          </p>
        </div>

        {/* Stats Bar */}
        <div className="flex gap-6 md:gap-8 justify-center md:justify-start flex-wrap">
          {/* Skills Mastered Badge */}
          <div className="flex items-center gap-4 bg-grade1Nordic-birch px-6 md:px-8 py-5 md:py-6 rounded-2xl border border-grade1Nordic-mist">
            <div className="w-14 h-14 rounded-full bg-grade1Nordic-coral/20 flex items-center justify-center">
              <Sparkles className="w-7 h-7 text-grade1Nordic-coral" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-sm text-grade1Nordic-stone mb-1">{tSkills('skillsMastered')}</p>
              <p className="text-2xl md:text-3xl font-medium text-grade1Nordic-charcoal">
                {(skillsMastered || 0).toLocaleString('da-DK')}
              </p>
            </div>
          </div>

          {/* Learning Days Badge */}
          <div className="flex items-center gap-4 bg-grade1Nordic-birch px-6 md:px-8 py-5 md:py-6 rounded-2xl border border-grade1Nordic-mist">
            <div className="w-14 h-14 rounded-full bg-grade1Nordic-green/20 flex items-center justify-center">
              <Sprout className="w-7 h-7 text-grade1Nordic-green" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-sm text-grade1Nordic-stone mb-1">{tDashboard('learningDays')}</p>
              <p className="text-2xl md:text-3xl font-medium text-grade1Nordic-charcoal">
                {(learningDays || 0).toLocaleString('da-DK')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
