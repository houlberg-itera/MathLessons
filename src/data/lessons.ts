import type { Lesson } from '@/types';

export const grade1Lessons: Lesson[] = [
  {
    id: 1,
    gradeLevel: 1,
    topic: 'Counting',
    title: 'Counting to 20',
    description: 'Learn to count from 1 to 20 with fun exercises!',
    order: 1,
    difficulty: 'easy',
    isActive: true,
  },
  {
    id: 2,
    gradeLevel: 1,
    topic: 'Addition',
    title: 'Addition Basics (0-10)',
    description: 'Start adding numbers from 0 to 10',
    order: 2,
    difficulty: 'easy',
    isActive: true,
  },
  {
    id: 3,
    gradeLevel: 1,
    topic: 'Subtraction',
    title: 'Subtraction Basics (0-10)',
    description: 'Learn to subtract numbers from 0 to 10',
    order: 3,
    difficulty: 'easy',
    isActive: true,
  },
  {
    id: 4,
    gradeLevel: 1,
    topic: 'Shapes',
    title: 'Identifying Shapes',
    description: 'Learn about circles, squares, triangles, and more!',
    order: 4,
    difficulty: 'easy',
    isActive: true,
  },
];

export const grade2Lessons: Lesson[] = [
  {
    id: 11,
    gradeLevel: 2,
    topic: 'Addition',
    title: 'Addition to 100',
    description: 'Add two-digit numbers together',
    order: 1,
    difficulty: 'easy',
    isActive: true,
  },
  {
    id: 12,
    gradeLevel: 2,
    topic: 'Subtraction',
    title: 'Subtraction to 100',
    description: 'Subtract two-digit numbers',
    order: 2,
    difficulty: 'medium',
    isActive: true,
  },
  {
    id: 13,
    gradeLevel: 2,
    topic: 'Place Value',
    title: 'Tens and Ones',
    description: 'Understanding place value with tens and ones',
    order: 3,
    difficulty: 'medium',
    isActive: true,
  },
];

export const grade3Lessons: Lesson[] = [
  {
    id: 21,
    gradeLevel: 3,
    topic: 'Multiplication',
    title: 'Multiplication Tables (2, 5, 10)',
    description: 'Master the easy multiplication tables',
    order: 1,
    difficulty: 'easy',
    isActive: true,
  },
  {
    id: 22,
    gradeLevel: 3,
    topic: 'Multiplication',
    title: 'Multiplication Tables (3, 4, 6)',
    description: 'Continue learning multiplication tables',
    order: 2,
    difficulty: 'medium',
    isActive: true,
  },
  {
    id: 23,
    gradeLevel: 3,
    topic: 'Division',
    title: 'Introduction to Division',
    description: 'Learn the basics of division',
    order: 3,
    difficulty: 'medium',
    isActive: true,
  },
];

export const allLessons = [
  ...grade1Lessons,
  ...grade2Lessons,
  ...grade3Lessons,
];
