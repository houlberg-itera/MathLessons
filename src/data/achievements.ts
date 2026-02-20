import type { Achievement } from '@/types';

export const achievements: Achievement[] = [
  {
    id: 1,
    name: 'First Steps',
    description: 'Complete your first lesson',
    icon: '👟',
    pointsRequired: 0,
  },
  {
    id: 2,
    name: 'Quick Learner',
    description: 'Score 100% on any lesson',
    icon: '⚡',
    pointsRequired: 0,
  },
  {
    id: 3,
    name: 'Bronze Badge',
    description: 'Earn 100 points',
    icon: '🥉',
    pointsRequired: 100,
  },
  {
    id: 4,
    name: 'Silver Star',
    description: 'Earn 500 points',
    icon: '🥈',
    pointsRequired: 500,
  },
  {
    id: 5,
    name: 'Gold Champion',
    description: 'Earn 1000 points',
    icon: '🏆',
    pointsRequired: 1000,
  },
  {
    id: 6,
    name: 'Week Warrior',
    description: 'Maintain a 7-day streak',
    icon: '🔥',
    pointsRequired: 0,
  },
  {
    id: 7,
    name: 'Math Master',
    description: 'Complete all lessons in a grade',
    icon: '🎓',
    pointsRequired: 0,
  },
  {
    id: 8,
    name: 'Perfect Score',
    description: 'Get 100% on 5 lessons',
    icon: '💯',
    pointsRequired: 0,
  },
  {
    id: 9,
    name: 'Speed Demon',
    description: 'Complete a lesson in under 2 minutes',
    icon: '🚀',
    pointsRequired: 0,
  },
  {
    id: 10,
    name: 'Practice Makes Perfect',
    description: 'Complete 50 exercises',
    icon: '📝',
    pointsRequired: 0,
  },
];
