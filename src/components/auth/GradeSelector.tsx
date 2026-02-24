/**
 * Grade Selector Component
 * Grade level selection buttons (1-5) with age ranges
 */

'use client';

interface GradeSelectorProps {
  selectedGrade: number | null;
  onSelect: (grade: number) => void;
  label?: string;
}

const GRADE_AGES = {
  1: '6-7 år',
  2: '7-8 år',
  3: '8-9 år',
  4: '9-10 år',
  5: '10-11 år',
} as const;

export default function GradeSelector({
  selectedGrade,
  onSelect,
  label = 'Hvilken klasse går du i?',
}: GradeSelectorProps) {
  return (
    <div>
      <label className="block text-base md:text-lg font-normal text-grade1Nordic-charcoal mb-4">
        {label}
      </label>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[1, 2, 3, 4, 5].map((grade) => (
          <button
            key={grade}
            type="button"
            onClick={() => onSelect(grade)}
            className={`
              px-4 py-4 rounded-xl border-2 transition-all
              ${
                selectedGrade === grade
                  ? 'border-grade1Nordic-blue bg-grade1Nordic-blue text-white'
                  : 'border-grade1Nordic-mist bg-grade1Nordic-snow text-grade1Nordic-charcoal hover:border-grade1Nordic-blue/50'
              }
            `}
            aria-pressed={selectedGrade === grade}
          >
            <div className="text-2xl font-medium mb-1">{grade}.</div>
            <div className="text-xs">{GRADE_AGES[grade as keyof typeof GRADE_AGES]}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
