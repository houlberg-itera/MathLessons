'use client';

import { 
  Star, 
  Lock, 
  Hash, 
  Plus, 
  Minus, 
  Shapes, 
  BookOpen,
  X,
  Divide,
  Grid3x3,
  ArrowLeftRight,
  Ruler,
  BarChart3,
  Calculator,
  Percent,
  PieChart
} from 'lucide-react';
import Link from 'next/link';
import type { Lesson } from '@/types';
import { useTranslation } from '@/i18n/hooks';

interface LessonCardProps {
  lesson: Lesson;
  progress: number;
  starsEarned: number;
  isLocked: boolean;
  gradeLevel: number;
}

/**
 * LessonCard Component (Nordic Design)
 * Individual lesson card with progress bar, stars, and lock state
 * Features minimal Nordic design with muted colors
 */
export default function LessonCard({ 
  lesson, 
  progress, 
  starsEarned, 
  isLocked, 
  gradeLevel 
}: LessonCardProps) {
  const t = useTranslation('lessons');
  
  // Topic icon mapping (using Lucide icons)
  const topicIcons: Record<string, typeof Hash> = {
    'Tælling': Hash,
    'Addition': Plus,
    'Subtraktion': Minus,
    'Former': Shapes,
    'Multiplikation': X,
    'Division': Divide,
    'Tal': Hash,
    'Mønstre': Grid3x3,
    'Sammenligning': ArrowLeftRight,
    'Måling': Ruler,
    'Statistik': BarChart3,
    'Decimaler': Calculator,
    'Procenter': Percent,
    'Dataanalyse': PieChart,
  };

  // Topic color mapping (for icon background and accent bar)
  const topicColors: Record<string, { bg: string; icon: string; accent: string }> = {
    'Tælling': { bg: 'bg-grade1Nordic-blue/20', icon: 'text-grade1Nordic-blue', accent: 'bg-grade1Nordic-blue' },
    'Addition': { bg: 'bg-grade1Nordic-green/20', icon: 'text-grade1Nordic-green', accent: 'bg-grade1Nordic-green' },
    'Subtraktion': { bg: 'bg-grade1Nordic-coral/20', icon: 'text-grade1Nordic-coral', accent: 'bg-grade1Nordic-coral' },
    'Former': { bg: 'bg-grade1Nordic-green/20', icon: 'text-grade1Nordic-green', accent: 'bg-grade1Nordic-green' },
    'Multiplikation': { bg: 'bg-grade1Nordic-blue/20', icon: 'text-grade1Nordic-blue', accent: 'bg-grade1Nordic-blue' },
    'Division': { bg: 'bg-grade1Nordic-coral/20', icon: 'text-grade1Nordic-coral', accent: 'bg-grade1Nordic-coral' },
    'Tal': { bg: 'bg-grade1Nordic-blue/20', icon: 'text-grade1Nordic-blue', accent: 'bg-grade1Nordic-blue' },
    'Mønstre': { bg: 'bg-grade1Nordic-sand/20', icon: 'text-grade1Nordic-sand', accent: 'bg-grade1Nordic-sand' },
    'Sammenligning': { bg: 'bg-grade1Nordic-blue/20', icon: 'text-grade1Nordic-blue', accent: 'bg-grade1Nordic-blue' },
    'Måling': { bg: 'bg-grade1Nordic-green/20', icon: 'text-grade1Nordic-green', accent: 'bg-grade1Nordic-green' },
    'Statistik': { bg: 'bg-grade1Nordic-blue/20', icon: 'text-grade1Nordic-blue', accent: 'bg-grade1Nordic-blue' },
    'Decimaler': { bg: 'bg-grade1Nordic-coral/20', icon: 'text-grade1Nordic-coral', accent: 'bg-grade1Nordic-coral' },
    'Procenter': { bg: 'bg-grade1Nordic-blue/20', icon: 'text-grade1Nordic-blue', accent: 'bg-grade1Nordic-blue' },
    'Dataanalyse': { bg: 'bg-grade1Nordic-blue/20', icon: 'text-grade1Nordic-blue', accent: 'bg-grade1Nordic-blue' },
  };

  const TopicIcon = topicIcons[lesson.topic] || BookOpen;
  const colors = topicColors[lesson.topic] || { 
    bg: 'bg-grade1Nordic-blue/20', 
    icon: 'text-grade1Nordic-blue', 
    accent: 'bg-grade1Nordic-blue' 
  };

  // Card content
  const cardContent = (
    <div className="group h-full">
      <div className={`bg-grade1Nordic-birch rounded-3xl overflow-hidden border ${
        !isLocked 
          ? 'border-grade1Nordic-mist hover:border-grade1Nordic-blue' 
          : 'border-grade1Nordic-mist opacity-75'
      } transition-all duration-300 ${
        !isLocked ? 'cursor-pointer' : 'cursor-not-allowed'
      } h-full flex flex-col`}>
        
        {/* Top Accent Bar */}
        <div className={`h-1 ${colors.accent}`} />
        
        {/* Card Content */}
        <div className="p-8 md:p-10 flex flex-col flex-grow">
          
          {/* Icon/Illustration Area */}
          <div className="mb-6 flex items-center justify-between">
            <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center`}>
              <TopicIcon className={`w-6 h-6 ${colors.icon}`} strokeWidth={1.5} aria-hidden="true" />
            </div>
            
            {/* Lock Indicator */}
            {isLocked && (
              <div className="w-10 h-10 rounded-full bg-grade1Nordic-mist flex items-center justify-center">
                <Lock className="w-5 h-5 text-grade1Nordic-stone" />
              </div>
            )}
          </div>
          
          {/* Lesson Title */}
          <h3 className="text-xl md:text-2xl font-medium text-grade1Nordic-charcoal mb-3 leading-relaxed">
            {lesson.title}
          </h3>
          
          {/* Lesson Description */}
          <p className="text-base text-grade1Nordic-stone mb-6 leading-relaxed flex-grow">
            {lesson.description}
          </p>
          
          {!isLocked && (
            <>
              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-grade1Nordic-stone">{t('progress')}</span>
                  <span className="text-sm font-medium text-grade1Nordic-blue">
                    {progress}%
                  </span>
                </div>
                <div className="w-full h-2 bg-grade1Nordic-mist rounded-full overflow-hidden">
                  <div 
                    style={{ width: `${progress}%` }}
                    className="h-full bg-grade1Nordic-blue rounded-full transition-all duration-500"
                  />
                </div>
              </div>
              
              {/* Stars Earned */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-sm text-grade1Nordic-stone">{t('stars')}:</span>
                <div className="flex gap-2" aria-label={`${starsEarned} ud af 3 stjerner optjent`}>
                  {[1, 2, 3].map((star) => (
                    <Star
                      key={star}
                      className={`w-6 h-6 ${
                        star <= starsEarned
                          ? 'text-grade1Nordic-blue fill-grade1Nordic-blue'
                          : 'text-grade1Nordic-mist'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </>
          )}
          
          {/* Action Button */}
          {!isLocked ? (
            <button 
              className="w-full py-4 px-6 rounded-2xl bg-grade1Nordic-blue text-white font-medium text-lg hover:bg-grade1Nordic-blue/90 active:scale-95 transition-all duration-200"
              aria-label={`${
                progress === 0 
                  ? t('startLesson') 
                  : progress === 100 
                    ? t('repeatLesson')
                    : t('continueLesson')
              } ${lesson.title}`}
            >
              {progress === 0 
                ? t('startLesson') 
                : progress === 100 
                  ? t('repeatLesson')
                  : t('continueLesson')
              }
            </button>
          ) : (
            <button 
              disabled 
              className="w-full py-4 px-6 rounded-2xl bg-grade1Nordic-mist text-grade1Nordic-stone font-medium text-lg cursor-not-allowed flex items-center justify-center gap-2"
              aria-label={`${lesson.title} er låst`}
            >
              <Lock className="w-5 h-5" aria-hidden="true" />
              {t('locked')}
            </button>
          )}
          
        </div>
      </div>
    </div>
  );

  // Wrap in Link if not locked
  if (!isLocked) {
    return (
      <Link 
        href={`/lesson/${lesson.id}`}
        className="block h-full focus:outline-none focus:ring-4 focus:ring-grade1Nordic-blue/30 rounded-3xl"
        aria-label={`Go to ${lesson.title}`}
      >
        {cardContent}
      </Link>
    );
  }

  return cardContent;
}
