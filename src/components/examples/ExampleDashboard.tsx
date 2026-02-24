/**
 * Example Component - Danish i18n Usage
 * 
 * This component demonstrates how to use the i18n system
 * with Danish translations and formatting
 */

'use client';

import { useTranslation, useGreeting, useNumberFormatter, useDateFormatter } from '@/i18n/hooks';
import { Star, Flame, CheckCircle2 } from 'lucide-react';

interface ExampleDashboardProps {
  userName: string;
  points: number;
  streak: number;
  lessonsCompleted: number;
}

/**
 * Example dashboard component showing i18n usage
 */
export default function ExampleDashboard({
  userName,
  points,
  streak,
  lessonsCompleted,
}: ExampleDashboardProps) {
  // Translation hooks
  const tCommon = useTranslation('common');
  const tDashboard = useTranslation('dashboard');
  const tLessons = useTranslation('lessons');
  
  // Formatting hooks
  const { formatNumber } = useNumberFormatter();
  const { formatDate } = useDateFormatter();
  
  // Time-based greeting
  const greeting = useGreeting();

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header with greeting */}
      <header className="text-center">
        <h1 className="text-4xl font-medium text-grade1Nordic-charcoal mb-3">
          {greeting}, {userName}!
        </h1>
        <p className="text-xl text-grade1Nordic-stone">
          {tCommon('readyToLearn')}
        </p>
      </header>

      {/* Stats display */}
      <section>
        <h2 className="text-3xl font-medium text-grade1Nordic-charcoal mb-6">
          {tDashboard('yourProgress')}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Lessons Completed */}
          <div className="bg-grade1Nordic-birch rounded-2xl p-8 border border-grade1Nordic-mist">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-grade1Nordic-green/20 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-grade1Nordic-green" strokeWidth={1.5} />
            </div>
            <p className="text-4xl font-medium text-grade1Nordic-charcoal text-center mb-2">
              {formatNumber(lessonsCompleted)}
            </p>
            <p className="text-base text-grade1Nordic-stone text-center">
              {tDashboard('lessonsCompleted')}
            </p>
          </div>

          {/* Total Points */}
          <div className="bg-grade1Nordic-birch rounded-2xl p-8 border border-grade1Nordic-mist">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-grade1Nordic-blue/20 flex items-center justify-center">
              <Star className="w-8 h-8 text-grade1Nordic-blue" strokeWidth={1.5} />
            </div>
            <p className="text-4xl font-medium text-grade1Nordic-charcoal text-center mb-2">
              {formatNumber(points)}
            </p>
            <p className="text-base text-grade1Nordic-stone text-center">
              {tDashboard('totalPoints')}
            </p>
          </div>

          {/* Day Streak */}
          <div className="bg-grade1Nordic-birch rounded-2xl p-8 border border-grade1Nordic-mist">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-grade1Nordic-coral/20 flex items-center justify-center">
              <Flame className="w-8 h-8 text-grade1Nordic-coral" strokeWidth={1.5} />
            </div>
            <p className="text-4xl font-medium text-grade1Nordic-charcoal text-center mb-2">
              {formatNumber(streak)}
            </p>
            <p className="text-base text-grade1Nordic-stone text-center">
              {tDashboard('dayStreak')}
            </p>
          </div>
        </div>
      </section>

      {/* Lesson action button */}
      <section className="text-center">
        <button className="bg-grade1Nordic-blue hover:bg-grade1Nordic-blue/90 text-white px-8 py-4 rounded-full text-lg font-medium transition-colors">
          {tLessons('startLesson')}
        </button>
      </section>

      {/* Date formatting example */}
      <footer className="text-center text-sm text-grade1Nordic-stone">
        <p>
          {tCommon('today')}: {formatDate(new Date(), { dateStyle: 'long' })}
        </p>
      </footer>
    </div>
  );
}

/**
 * USAGE EXAMPLES:
 * 
 * 1. Basic translation:
 *    const t = useTranslation('common');
 *    <h1>{t('welcome')}</h1>
 * 
 * 2. Translation with parameters:
 *    const t = useTranslation('dashboard');
 *    <h1>{t('welcomeName', { name: 'Emma' })}</h1>
 * 
 * 3. Number formatting (Danish: 1.234,56):
 *    const { formatNumber } = useNumberFormatter();
 *    <p>{formatNumber(1234.56)}</p>
 * 
 * 4. Date formatting:
 *    const { formatDate } = useDateFormatter();
 *    <p>{formatDate(new Date(), { dateStyle: 'medium' })}</p>
 * 
 * 5. Time-based greeting:
 *    const greeting = useGreeting();
 *    <h1>{greeting}</h1> // "God morgen" / "God eftermiddag" / "God aften"
 * 
 * 6. Check locale:
 *    const isDanish = useIsDanish();
 *    if (isDanish) { ... }
 */
