'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Lock, Star, Trophy, Sparkles, CheckCircle2 } from 'lucide-react';

interface GradeOption {
  grade: 1 | 2 | 3 | 4 | 5;
  age: string;
  title: string;
  subtitle: string;
  topics: string[];
  description: string;
  lessonCount: number;
  isLocked?: boolean;
  completionPercentage?: number;
}

const gradeOptions: GradeOption[] = [
  {
    grade: 1,
    age: '6-7',
    title: '1. klasse',
    subtitle: 'Legende begyndelser',
    description: 'Start din matematikrejse med sjov tælling og simpel addition!',
    topics: ['Tælling til 100', 'Addition (0-20)', 'Subtraktion (0-20)', 'Grundlæggende former'],
    lessonCount: 24,
    completionPercentage: 0,
  },
  {
    grade: 2,
    age: '7-8',
    title: '2. klasse',
    subtitle: 'Voksende færdigheder',
    description: 'Byg selvtillid med større tal og spændende nye koncepter!',
    topics: ['Addition (0-100)', 'Subtraktion (0-100)', 'Cifre og pladsværdi', 'Tid & penge'],
    lessonCount: 28,
    completionPercentage: 0,
  },
  {
    grade: 3,
    age: '8-9',
    title: '3. klasse',
    subtitle: 'Modig opdagelsesrejsende',
    description: 'Opdag verdenen af multiplikation og brøker!',
    topics: ['Multiplikation', 'Division', 'Brøker', 'Måling'],
    lessonCount: 32,
    completionPercentage: 0,
  },
  {
    grade: 4,
    age: '9-10',
    title: '4. klasse',
    subtitle: 'Smart navigatør',
    description: 'Mestr komplekse problemer og lås nye matematiske superkræfter op!',
    topics: ['Flercifrede beregninger', 'Decimaler', 'Geometri', 'Data & grafer'],
    lessonCount: 36,
    completionPercentage: 0,
  },
  {
    grade: 5,
    age: '10-11',
    title: '5. klasse',
    subtitle: 'Galaksemester',
    description: 'Nå stjernerne med avancerede matematikudfordringer!',
    topics: ['Avancerede brøker', 'Rumfang', 'Koordinatsystem', 'Udtryk'],
    lessonCount: 40,
    completionPercentage: 0,
  },
];

// Grade-specific styling configuration
const gradeStyles = {
  1: {
    bg: 'bg-grade1-bg',
    borderColor: 'border-grade1-primary',
    primaryColor: 'text-grade1-primary',
    buttonBg: 'bg-grade1-primary',
    buttonHover: 'hover:bg-grade1-secondary',
    cardGradient: 'bg-gradient-to-br from-grade1-bg to-white',
    accentDot: 'bg-grade1-accent',
    icon: '🎈',
    emoji: '✨',
  },
  2: {
    bg: 'bg-grade2-bg',
    borderColor: 'border-grade2-primary',
    primaryColor: 'text-grade2-primary',
    buttonBg: 'bg-grade2-primary',
    buttonHover: 'hover:bg-grade2-secondary',
    cardGradient: 'bg-gradient-to-br from-grade2-bg to-white',
    accentDot: 'bg-grade2-accent',
    icon: '🌱',
    emoji: '🌟',
  },
  3: {
    bg: 'bg-grade3-bg',
    borderColor: 'border-grade3-primary',
    primaryColor: 'text-grade3-primary',
    buttonBg: 'bg-grade3-primary',
    buttonHover: 'hover:bg-grade3-secondary',
    cardGradient: 'bg-gradient-to-br from-grade3-bg to-white',
    accentDot: 'bg-grade3-accent',
    icon: '🚀',
    emoji: '⭐',
  },
  4: {
    bg: 'bg-grade4-bg',
    borderColor: 'border-grade4-primary',
    primaryColor: 'text-grade4-primary',
    buttonBg: 'bg-grade4-primary',
    buttonHover: 'hover:bg-grade4-secondary',
    cardGradient: 'bg-gradient-to-br from-grade4-bg to-white',
    accentDot: 'bg-grade4-accent',
    icon: '🏆',
    emoji: '💫',
  },
  5: {
    bg: 'bg-grade5-bg',
    borderColor: 'border-grade5-primary',
    primaryColor: 'text-grade5-primary',
    buttonBg: 'bg-grade5-primary',
    buttonHover: 'hover:bg-grade5-secondary',
    cardGradient: 'bg-gradient-to-br from-grade5-bg to-white',
    accentDot: 'bg-grade5-accent',
    icon: '🌟',
    emoji: '🎯',
  },
};

export default function GradeSelector() {
  const [hoveredGrade, setHoveredGrade] = useState<number | null>(null);

  return (
    <div className="w-full">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1
          className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-4"
          style={{
            background: 'linear-gradient(135deg, #4A90E2 0%, #7B68EE 50%, #FF6B9D 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Vælg dit klassetrin
        </h1>
        <p className="font-body text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
          Vælg dit klassetrin og start et fantastisk matematikeventyr! 🎉
        </p>
      </div>

      {/* Grade Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12">
        {gradeOptions.map((gradeOption) => (
          <GradeCard
            key={gradeOption.grade}
            gradeOption={gradeOption}
            isHovered={hoveredGrade === gradeOption.grade}
            onHoverStart={() => setHoveredGrade(gradeOption.grade)}
            onHoverEnd={() => setHoveredGrade(null)}
          />
        ))}
      </div>

      {/* Info Footer */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-card p-8 border-2 border-gray-100">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <Sparkles className="w-8 h-8 text-brand-purple" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">
                Er du ikke sikker på, hvilket klassetrin du skal vælge?
              </h3>
              <p className="font-body text-lg text-gray-600 mb-4">
                Ingen bekymringer! Du kan udforske alle klassetrin og skifte når som helst. Vores adaptive læringssystem vil hjælpe dig med at lære i dit eget tempo, uanset om du vil gentage grundlæggende emner eller udfordre dig selv med avancerede emner.
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 text-success">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium">Skift når som helst</span>
                </div>
                <div className="flex items-center gap-2 text-success">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium">Følg dine fremskridt</span>
                </div>
                <div className="flex items-center gap-2 text-success">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium">Lær i dit eget tempo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Individual Grade Card Component
function GradeCard({
  gradeOption,
  isHovered,
  onHoverStart,
  onHoverEnd,
}: {
  gradeOption: GradeOption;
  isHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}) {
  const styles = gradeStyles[gradeOption.grade];
  const isLocked = gradeOption.isLocked || false;
  const hasProgress = (gradeOption.completionPercentage || 0) > 0;

  return (
    <div
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className={`relative ${isLocked ? 'opacity-75' : ''}`}
    >
      <Link
        href={isLocked ? '#' : `/grade/${gradeOption.grade}`}
        className={`block h-full ${isLocked ? 'pointer-events-none' : ''}`}
        aria-disabled={isLocked}
        aria-label={`Start ${gradeOption.title} - Alder ${gradeOption.age}`}
      >
        <div
          className={`
            relative h-full min-h-[480px] rounded-3xl p-6 shadow-card
            border-4 ${styles.borderColor} ${styles.cardGradient}
            flex flex-col overflow-hidden
            transition-all duration-200
            ${!isLocked ? 'cursor-pointer hover:shadow-float hover:scale-105 hover:-translate-y-2' : ''}
          `}
        >
          {/* Lock Overlay */}
          {isLocked && (
            <div className="absolute inset-0 bg-white/60 backdrop-blur-sm z-10 flex items-center justify-center rounded-3xl">
              <div className="text-center">
                <Lock className="w-16 h-16 text-gray-400 mx-auto mb-3" />
                <p className="font-display text-lg font-semibold text-gray-600">
                  Gennemfør {gradeOption.grade - 1}. klasse for at låse op
                </p>
              </div>
            </div>
          )}

          {/* Decorative Background Elements */}
          <div className="absolute top-4 right-4 opacity-20">
            <div className={`w-24 h-24 rounded-full ${styles.accentDot} blur-2xl`} />
          </div>
          <div className="absolute bottom-4 left-4 opacity-20">
            <div className={`w-32 h-32 rounded-full ${styles.accentDot} blur-3xl`} />
          </div>

          {/* Grade Number & Icon */}
          <div className="relative z-10 text-center mb-4">
            <div className="text-6xl mb-2">
              {styles.icon}
            </div>
            <div className={`${styles.primaryColor} font-display text-8xl font-bold leading-none`}>
              {gradeOption.grade}
            </div>
          </div>

          {/* Title & Age */}
          <div className="relative z-10 text-center mb-4">
            <h3 className="font-display text-2xl font-bold text-gray-900 mb-1">
              {gradeOption.title}
            </h3>
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="inline-block px-3 py-1 rounded-full bg-white/80 text-sm font-semibold text-gray-700 border-2 border-gray-200">
                Alder {gradeOption.age}
              </span>
              <span className={`inline-block px-3 py-1 rounded-full bg-white/80 text-sm font-semibold ${styles.primaryColor} border-2 ${styles.borderColor}`}>
                {gradeOption.lessonCount} lektioner
              </span>
            </div>
            <p className={`${styles.primaryColor} font-display text-lg font-semibold`}>
              {gradeOption.subtitle}
            </p>
          </div>

          {/* Description */}
          <p className="relative z-10 font-body text-sm text-gray-700 text-center mb-4 px-2">
            {gradeOption.description}
          </p>

          {/* Topics List */}
          <div className="relative z-10 flex-grow mb-4">
            <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2 text-center">
              What You&apos;ll Learn:
            </p>
            <ul className="space-y-1.5">
              {gradeOption.topics.map((topic, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-sm text-gray-700"
                >
                  <span className={`${styles.primaryColor} text-lg flex-shrink-0 leading-none`}>
                    {styles.emoji}
                  </span>
                  <span className="font-medium">{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Progress Bar (if has progress) */}
          {hasProgress && (
            <div className="relative z-10 mb-4">
              <div className="flex items-center justify-between text-xs font-semibold text-gray-600 mb-1">
                <span>Progress</span>
                <span>{gradeOption.completionPercentage}%</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  style={{ width: `${gradeOption.completionPercentage}%` }}
                  className={`h-full ${styles.buttonBg} rounded-full transition-all duration-1000`}
                />
              </div>
            </div>
          )}

          {/* CTA Button */}
          <div className="relative z-10">
            <button
              className={`
                w-full py-4 rounded-xl font-display text-lg font-bold text-white
                ${styles.buttonBg} ${styles.buttonHover}
                shadow-lg transition-all duration-200
                flex items-center justify-center gap-2
                focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-opacity-50
                hover:scale-105 active:scale-95
              `}
              disabled={isLocked}
            >
              {hasProgress ? (
                <>
                  <Trophy className="w-5 h-5" />
                  Fortsæt læring
                </>
              ) : (
                <>
                  <Star className="w-5 h-5" />
                  Start eventyr
                </>
              )}
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
}
