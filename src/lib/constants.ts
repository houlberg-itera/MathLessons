import type { Grade, GradeConfig } from '@/types';

export const GRADES: GradeConfig[] = [
  {
    grade: 1,
    age: '6-7',
    title: 'Grade 1',
    subtitle: 'First Steps in Math',
    color: 'grade1',
    primaryColor: '#FF6B9D',
    secondaryColor: '#FFE66D',
    accentColor: '#95E1D3',
    bgColor: '#FFF8F3',
  },
  {
    grade: 2,
    age: '7-8',
    title: 'Grade 2',
    subtitle: 'Building Skills',
    color: 'grade2',
    primaryColor: '#A8E6CF',
    secondaryColor: '#FFD93D',
    accentColor: '#6BCF7F',
    bgColor: '#F8FCF9',
  },
  {
    grade: 3,
    age: '8-9',
    title: 'Grade 3',
    subtitle: 'Growing Confident',
    color: 'grade3',
    primaryColor: '#6C5CE7',
    secondaryColor: '#FFA502',
    accentColor: '#FF6348',
    bgColor: '#F9F7FF',
  },
  {
    grade: 4,
    age: '9-10',
    title: 'Grade 4',
    subtitle: 'Mastering Math',
    color: 'grade4',
    primaryColor: '#4ECDC4',
    secondaryColor: '#45B7D1',
    accentColor: '#F7B731',
    bgColor: '#F0FBFF',
  },
  {
    grade: 5,
    age: '10-11',
    title: 'Grade 5',
    subtitle: 'Math Champion',
    color: 'grade5',
    primaryColor: '#5F27CD',
    secondaryColor: '#00D2D3',
    accentColor: '#1DD1A1',
    bgColor: '#F5F3FF',
  },
];

export const APP_NAME = 'MathLessons';
export const APP_DESCRIPTION = 'Interactive math learning for kids';

export const POINTS_PER_CORRECT_ANSWER = 10;
export const POINTS_PER_LESSON_COMPLETE = 50;
export const POINTS_PER_PERFECT_LESSON = 100;

export const MAX_HINTS_PER_EXERCISE = 3;
export const HINT_PENALTY_POINTS = 2;

export const DIFFICULTY_SETTINGS = {
  easy: {
    timeMultiplier: 1.5,
    hintsAvailable: 3,
    pointsMultiplier: 1,
  },
  medium: {
    timeMultiplier: 1,
    hintsAvailable: 2,
    pointsMultiplier: 1.5,
  },
  hard: {
    timeMultiplier: 0.75,
    hintsAvailable: 1,
    pointsMultiplier: 2,
  },
};

export const ANIMATION_DURATIONS = {
  fast: 150,
  normal: 300,
  slow: 500,
};

export const ROUTES = {
  HOME: '/',
  GRADE_SELECT: '/grade-select',
  GRADE: (grade: number) => `/grade/${grade}`,
  LESSON: (grade: number, lesson: number) => `/grade/${grade}/lesson/${lesson}`,
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  SETTINGS: '/settings',
};
