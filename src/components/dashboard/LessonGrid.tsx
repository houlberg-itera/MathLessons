'use client';

import LessonCard from './LessonCard';
import type { Lesson } from '@/types';

interface LessonWithProgress extends Lesson {
  progress: number;
  starsEarned: number;
  isLocked: boolean;
}

interface LessonGridProps {
  lessons: LessonWithProgress[];
  gradeLevel: number;
}

/**
 * LessonGrid Component (Nordic Design)
 * Responsive grid layout for lesson cards
 * Features minimal Nordic design with generous spacing
 */
export default function LessonGrid({ lessons, gradeLevel }: LessonGridProps) {
  return (
    <section>
      {/* Section Header */}
      <div className="mb-10 md:mb-12">
        <h2 className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-4 leading-relaxed">
          Dine matematiklektioner
        </h2>
        <p className="text-lg md:text-xl text-grade1Nordic-stone leading-relaxed">
          Vælg en lektion for at begynde at lære!
        </p>
      </div>

      {/* Lesson Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12 mb-16">
        {lessons.map((lesson) => (
          <div key={lesson.id} className="h-full">
            <LessonCard
              lesson={lesson}
              progress={lesson.progress}
              starsEarned={lesson.starsEarned}
              isLocked={lesson.isLocked}
              gradeLevel={gradeLevel}
            />
          </div>
        ))}
      </div>

      {/* No lessons message */}
      {lessons.length === 0 && (
        <div className="text-center py-16">
          <p className="text-xl text-grade1Nordic-stone leading-relaxed">
            Der er ingen lektioner tilgængelige endnu. Kom tilbage snart!
          </p>
        </div>
      )}
    </section>
  );
}
