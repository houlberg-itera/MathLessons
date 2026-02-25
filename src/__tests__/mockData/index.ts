/**
 * Mock data for testing
 */

import type {
  MultipleChoiceQuestion,
  FillBlankQuestion,
  DragDropQuestion,
  NumberInputQuestion,
  VisualQuestion,
} from '@/types/exercise.types';

// Mock Multiple Choice Question
export const mockMultipleChoiceQuestion: MultipleChoiceQuestion = {
  type: 'multiple_choice',
  question: 'Hvad er 2 + 2?',
  options: ['3', '4', '5', '6'],
};

export const mockMultipleChoiceCorrectAnswer = {
  index: 1,
  value: '4',
};

// Mock Fill Blank Question
export const mockFillBlankQuestion: FillBlankQuestion = {
  type: 'fill_blank',
  question: 'Hovedstaden i Danmark er ___',
  placeholder: 'Skriv dit svar her',
};

export const mockFillBlankCorrectAnswer = {
  value: 'København',
};

export const mockFillBlankCorrectAnswerMultiple = {
  values: ['København', 'copenhagen', 'kobenhavn'],
};

// Mock Drag Drop Question
export const mockDragDropQuestion: DragDropQuestion = {
  type: 'drag_drop',
  question: 'Match tallene med deres navne',
  items: [
    { id: 'item-1', content: '1', type: 'draggable' },
    { id: 'item-2', content: '2', type: 'draggable' },
  ],
  zones: [
    { id: 'zone-1', label: 'Et', type: 'dropzone' },
    { id: 'zone-2', label: 'To', type: 'dropzone' },
  ],
};

export const mockDragDropCorrectAnswer = {
  pairs: [
    { itemId: 'item-1', zoneId: 'zone-1' },
    { itemId: 'item-2', zoneId: 'zone-2' },
  ],
};

// Mock Number Input Question
export const mockNumberInputQuestion: NumberInputQuestion = {
  type: 'number_input',
  question: 'Hvad er 10 + 5?',
  placeholder: 'Indtast et tal',
  acceptableRange: 0,
};

export const mockNumberInputQuestionWithRange: NumberInputQuestion = {
  type: 'number_input',
  question: 'Cirka hvor mange cm er i en meter?',
  placeholder: 'Indtast et tal',
  acceptableRange: 5,
};

export const mockNumberInputCorrectAnswer = {
  value: 15,
};

// Mock Visual Question
export const mockVisualQuestion: VisualQuestion = {
  type: 'visual',
  question: 'Hvor mange æbler er der?',
  visualType: 'counting',
  visualData: {
    items: ['🍎', '🍎', '🍎'],
  },
};

export const mockVisualCorrectAnswer = {
  value: 3,
};

export const mockVisualCorrectAnswerData = {
  data: 3,
};

// Mock Lesson Data
export const mockLesson = {
  id: 'lesson-1',
  title: 'Addition 1-10',
  topic: 'Addition',
  grade: 1,
  order: 1,
  exercises_count: 5,
  description: 'Lær at lægge tal sammen',
  emoji: '➕',
};

// Mock Exercise Session
export const mockExerciseSession = {
  lessonId: 'lesson-1',
  exercises: [
    {
      id: 'ex-1',
      question_data: mockMultipleChoiceQuestion,
      correct_answer: mockMultipleChoiceCorrectAnswer,
      exercise_type: 'multiple_choice' as const,
      base_points: 10,
    },
  ],
  currentExerciseIndex: 0,
  totalPoints: 0,
  maxPossiblePoints: 10,
};

// Mock User Data
export const mockUser = {
  id: 'user-1',
  name: 'Test Elev',
  grade: 1,
  total_points: 150,
  created_at: new Date('2024-01-01'),
};

// Mock Progress Data
export const mockProgress = {
  user_id: 'user-1',
  lesson_id: 'lesson-1',
  completed: true,
  score: 85,
  stars: 2,
  time_spent: 120,
  points_earned: 45,
  completed_at: new Date('2024-01-15'),
};
