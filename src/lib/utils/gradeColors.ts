/**
 * Grade-specific color utilities
 * Provides consistent color schemes for each grade level
 */

import type { Grade } from '@/types';

export interface GradeColorScheme {
  primary: string;
  secondary: string;
  accent: string;
  bg: string;
  gradient: {
    primary: string;
    secondary: string;
    accent: string;
    topBand: string;
    points: string;
    streak: string;
  };
}

/**
 * Color schemes for each grade level
 * Matches the Tailwind config colors
 */
export const gradeColors: Record<Grade, GradeColorScheme> = {
  1: {
    primary: '#FF6B9D',      // Bubblegum Pink
    secondary: '#FFE66D',     // Sunshine Yellow
    accent: '#95E1D3',        // Mint Green
    bg: '#FFF8F3',           // Warm Cream
    gradient: {
      primary: 'from-grade1-primary to-pink-500',
      secondary: 'from-grade1-secondary to-amber-400',
      accent: 'from-grade1-accent to-emerald-400',
      topBand: 'from-grade1-primary via-grade1-secondary to-grade1-accent',
      points: 'from-grade1-secondary to-grade1-primary',
      streak: 'from-grade1-accent to-grade1-secondary',
    },
  },
  2: {
    primary: '#A8E6CF',      // Mint
    secondary: '#FFD93D',     // Golden Yellow
    accent: '#6BCF7F',        // Kelly Green
    bg: '#F8FCF9',           // Mint Cream
    gradient: {
      primary: 'from-grade2-primary to-teal-500',
      secondary: 'from-grade2-secondary to-yellow-400',
      accent: 'from-grade2-accent to-green-400',
      topBand: 'from-grade2-primary via-grade2-secondary to-grade2-accent',
      points: 'from-grade2-secondary to-grade2-primary',
      streak: 'from-grade2-accent to-grade2-secondary',
    },
  },
  3: {
    primary: '#6C5CE7',      // Purple
    secondary: '#FFA502',     // Orange
    accent: '#FF6348',        // Coral
    bg: '#F9F7FF',           // Lavender Mist
    gradient: {
      primary: 'from-grade3-primary to-purple-600',
      secondary: 'from-grade3-secondary to-orange-500',
      accent: 'from-grade3-accent to-red-400',
      topBand: 'from-grade3-primary via-grade3-secondary to-grade3-accent',
      points: 'from-grade3-secondary to-grade3-primary',
      streak: 'from-grade3-accent to-grade3-secondary',
    },
  },
  4: {
    primary: '#4ECDC4',      // Turquoise
    secondary: '#45B7D1',     // Sky Blue
    accent: '#F7B731',        // Sunshine
    bg: '#F0FBFF',           // Azure Mist
    gradient: {
      primary: 'from-grade4-primary to-teal-400',
      secondary: 'from-grade4-secondary to-blue-400',
      accent: 'from-grade4-accent to-yellow-500',
      topBand: 'from-grade4-primary via-grade4-secondary to-grade4-accent',
      points: 'from-grade4-secondary to-grade4-primary',
      streak: 'from-grade4-accent to-grade4-secondary',
    },
  },
  5: {
    primary: '#5F27CD',      // Royal Purple
    secondary: '#00D2D3',     // Cyan
    accent: '#1DD1A1',        // Seafoam
    bg: '#F5F3FF',           // Purple Mist
    gradient: {
      primary: 'from-grade5-primary to-purple-700',
      secondary: 'from-grade5-secondary to-cyan-400',
      accent: 'from-grade5-accent to-teal-400',
      topBand: 'from-grade5-primary via-grade5-secondary to-grade5-accent',
      points: 'from-grade5-secondary to-grade5-primary',
      streak: 'from-grade5-accent to-grade5-secondary',
    },
  },
};

/**
 * Get color scheme for a specific grade
 */
export function getGradeColors(grade: Grade): GradeColorScheme {
  return gradeColors[grade];
}

/**
 * Get Tailwind class names for grade-specific colors
 */
export function getGradeClasses(grade: Grade) {
  return {
    bg: `bg-grade${grade}-bg` as const,
    primary: `text-grade${grade}-primary` as const,
    secondary: `text-grade${grade}-secondary` as const,
    accent: `text-grade${grade}-accent` as const,
    bgPrimary: `bg-grade${grade}-primary` as const,
    bgSecondary: `bg-grade${grade}-secondary` as const,
    bgAccent: `bg-grade${grade}-accent` as const,
    borderPrimary: `border-grade${grade}-primary` as const,
    borderSecondary: `border-grade${grade}-secondary` as const,
    borderAccent: `border-grade${grade}-accent` as const,
  };
}

/**
 * Get emoji for time-based greeting
 */
export function getGreetingEmoji(): string {
  const emojis = ['🎈', '✨', '🌟', '🎉'];
  return emojis[Math.floor(Math.random() * emojis.length)];
}

/**
 * Get time-based greeting message
 */
export function getTimeBasedGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}
