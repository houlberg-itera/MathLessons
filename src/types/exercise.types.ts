/**
 * Exercise Types for MathLessons
 * 
 * Type definitions for different exercise types and their question data
 * Uses discriminated unions for type-safe exercise handling
 * 
 * @module types/exercise
 */

import { ExerciseType } from './database.types';

// ============================================================================
// QUESTION DATA TYPES (JSONB structures)
// ============================================================================

/**
 * Multiple Choice question data
 * Students select one option from a list
 * 
 * @example
 * const question: MultipleChoiceQuestion = {
 *   question: 'Hvad er 5 + 3?',
 *   options: ['6', '7', '8', '9'],
 *   correctIndex: 2,
 *   explanation: '5 + 3 = 8',
 *   imageUrl: '/images/exercises/addition-visual.png'
 * }
 */
export interface MultipleChoiceQuestion {
  /** Question text in Danish */
  question: string;
  /** Array of answer options (2-6 options) */
  options: string[];
  /** Index of the correct option (0-based) */
  correctIndex: number;
  /** Optional explanation shown after answer */
  explanation?: string;
  /** Optional image to accompany question */
  imageUrl?: string;
}

/**
 * Fill in the Blank question data
 * Students type in a text or number answer
 * 
 * @example
 * const question: FillBlankQuestion = {
 *   question: '3 + 4 = ___',
 *   correctAnswers: ['7', 'syv'],
 *   placeholder: 'Dit svar',
 *   caseSensitive: false,
 *   explanation: '3 + 4 giver 7'
 * }
 */
export interface FillBlankQuestion {
  /** Question text with ___ for blank */
  question: string;
  /** Array of acceptable answers (for variants) */
  correctAnswers: string[];
  /** Placeholder text for input field */
  placeholder?: string;
  /** Whether answer matching is case-sensitive */
  caseSensitive?: boolean;
  /** Optional explanation shown after answer */
  explanation?: string;
}

/**
 * Drag and Drop question data
 * Students drag items to correct drop zones
 * 
 * @example
 * const question: DragDropQuestion = {
 *   question: 'Match tallet med ordet',
 *   items: [
 *     { id: 'num1', content: '5' },
 *     { id: 'num2', content: '10' }
 *   ],
 *   dropZones: [
 *     { id: 'zone1', label: 'Fem' },
 *     { id: 'zone2', label: 'Ti' }
 *   ],
 *   correctPairs: [
 *     { itemId: 'num1', zoneId: 'zone1' },
 *     { itemId: 'num2', zoneId: 'zone2' }
 *   ],
 *   explanation: 'Godt lavet!'
 * }
 */
export interface DragDropQuestion {
  /** Question text */
  question: string;
  /** Draggable items */
  items: DragDropItem[];
  /** Drop zones where items can be placed */
  dropZones: DropZone[];
  /** Correct item-zone pairings */
  correctPairs: DragDropPair[];
  /** Optional explanation shown after answer */
  explanation?: string;
}

export interface DragDropItem {
  /** Unique identifier for item */
  id: string;
  /** Content to display (text or image URL) */
  content: string;
  /** Optional image URL if content is visual */
  imageUrl?: string;
}

export interface DropZone {
  /** Unique identifier for zone */
  id: string;
  /** Label shown in drop zone */
  label: string;
}

export interface DragDropPair {
  /** Item ID */
  itemId: string;
  /** Zone ID where item belongs */
  zoneId: string;
}

/**
 * Number Input question data
 * Students type a numeric answer
 * 
 * @example
 * const question: NumberInputQuestion = {
 *   question: 'Hvad er 12 ÷ 4?',
 *   correctAnswer: 3,
 *   acceptableRange: 0,
 *   unit: '',
 *   explanation: '12 delt med 4 er 3'
 * }
 */
export interface NumberInputQuestion {
  /** Question text */
  question: string;
  /** The correct numeric answer */
  correctAnswer: number;
  /** Optional acceptable range (e.g., ±0.1 for decimals) */
  acceptableRange?: number;
  /** Optional unit (e.g., 'kr', 'cm', 'kg') */
  unit?: string;
  /** Optional explanation shown after answer */
  explanation?: string;
  /** Minimum allowed value */
  min?: number;
  /** Maximum allowed value */
  max?: number;
}

/**
 * Visual/Interactive question data
 * Students interact with visual elements (number line, shapes, clock, etc.)
 * 
 * @example
 * const question: VisualQuestion = {
 *   question: 'Peg på tallet 7 på tallinjen',
 *   interactionType: 'number_line',
 *   correctAnswer: { position: 7 },
 *   metadata: {
 *     min: 0,
 *     max: 10,
 *     step: 1
 *   },
 *   explanation: 'Flot! 7 er her på tallinjen'
 * }
 */
export interface VisualQuestion {
  /** Question text */
  question: string;
  /** Type of visual interaction */
  interactionType: VisualInteractionType;
  /** The correct answer (structure varies by interaction type) */
  correctAnswer: unknown;
  /** Additional metadata for rendering the interaction */
  metadata: Record<string, unknown>;
  /** Optional explanation shown after answer */
  explanation?: string;
}

export type VisualInteractionType = 
  | 'number_line'
  | 'shape_select'
  | 'clock'
  | 'clock_time'
  | 'fraction_bar'
  | 'fraction_visual'
  | 'fraction-visual'
  | 'base_ten_blocks'
  | 'pattern_complete'
  | 'visual_math_notation'
  | 'visual-math'
  | 'emoji_math'
  | 'emoji-math'
  | 'visual_array'
  | 'visual-array'
  | 'geometry_shape'
  | 'column_arithmetic'
  | 'measurement_comparison'
  | 'simple_data_graph'
  | 'decimal_number_line'
  | 'percentage_visual'
  | 'data_analysis';

/**
 * Visual Math Notation question metadata
 * Displays math operations using large symbols instead of text
 * Perfect for non-readers learning basic arithmetic
 * 
 * @example
 * const metadata: VisualMathNotationMetadata = {
 *   operand1: 10,
 *   operand2: 2,
 *   operation: '÷',
 *   options: [3, 4, 5, 6]
 * }
 */
export interface VisualMathNotationMetadata {
  /** First number in operation */
  operand1: number;
  /** Second number in operation */
  operand2: number;
  /** Math operation symbol */
  operation: '+' | '-' | '×' | '÷';
  /** Answer options for multiple choice */
  options: number[];
  /** Symbol color (default: Nordic coral) */
  symbolColor?: string;
  /** Number color (default: Nordic blue) */
  numberColor?: string;
}

/**
 * Emoji Math question metadata
 * Uses emojis for visual counting and arithmetic
 * Shows operations like "🍎🍎🍎 + 🍎🍎 = ?"
 * 
 * @example
 * const metadata: EmojiMathMetadata = {
 *   emoji: '🍎',
 *   leftCount: 3,
 *   rightCount: 2,
 *   operation: '+',
 *   options: [4, 5, 6, 7]
 * }
 */
export interface EmojiMathMetadata {
  /** Emoji to use for counting */
  emoji: string;
  /** Count in left group */
  leftCount: number;
  /** Count in right group */
  rightCount: number;
  /** Math operation (+ or -) */
  operation: '+' | '-';
  /** Answer options for multiple choice */
  options: number[];
  /** Group emojis by this count (default 5) */
  groupBy?: number;
  /** Enable animations (default true) */
  animate?: boolean;
}

// ============================================================================
// ANSWER DATA TYPES (for correct_answer and answer_given fields)
// ============================================================================

/**
 * Answer for Multiple Choice questions
 */
export interface MultipleChoiceAnswer {
  /** Index of selected option */
  index: number;
  /** Value of selected option */
  value: string;
}

/**
 * Answer for Fill Blank questions
 */
export interface FillBlankAnswer {
  /** Student's input */
  value: string;
}

/**
 * Answer for Drag and Drop questions
 */
export interface DragDropAnswer {
  /** Array of item-zone pairs */
  pairs: DragDropPair[];
}

/**
 * Answer for Number Input questions
 */
export interface NumberInputAnswer {
  /** Numeric value entered */
  value: number;
}

/**
 * Answer for Visual questions (varies by interaction type)
 */
export interface VisualAnswer {
  /** Answer data (structure varies by interaction type) */
  data: unknown;
  /** Interaction type for validation */
  interactionType: VisualInteractionType;
}

// ============================================================================
// DISCRIMINATED UNION TYPES
// ============================================================================

/**
 * Typed exercise with question data matching exercise type
 * Use this for type-safe exercise handling
 */
export type ExerciseWithQuestion =
  | {
      type: 'multiple_choice';
      question_data: MultipleChoiceQuestion;
      correct_answer: MultipleChoiceAnswer;
    }
  | {
      type: 'fill_blank';
      question_data: FillBlankQuestion;
      correct_answer: FillBlankAnswer;
    }
  | {
      type: 'drag_drop';
      question_data: DragDropQuestion;
      correct_answer: DragDropAnswer;
    }
  | {
      type: 'number_input';
      question_data: NumberInputQuestion;
      correct_answer: NumberInputAnswer;
    }
  | {
      type: 'visual';
      question_data: VisualQuestion;
      correct_answer: VisualAnswer;
    };

/**
 * Union of all question data types
 */
export type QuestionData =
  | MultipleChoiceQuestion
  | FillBlankQuestion
  | DragDropQuestion
  | NumberInputQuestion
  | VisualQuestion;

/**
 * Union of all answer types
 */
export type AnswerData =
  | MultipleChoiceAnswer
  | FillBlankAnswer
  | DragDropAnswer
  | NumberInputAnswer
  | VisualAnswer;

// ============================================================================
// EXERCISE RESULT TYPES
// ============================================================================

/**
 * Result of checking an exercise answer
 */
export interface ExerciseCheckResult {
  /** Whether the answer is correct */
  isCorrect: boolean;
  /** Points earned (may be reduced for hints used) */
  pointsEarned: number;
  /** Feedback message to show student */
  feedback: string;
  /** Explanation (if available) */
  explanation?: string;
  /** The correct answer (shown if incorrect) */
  correctAnswer?: AnswerData;
}

/**
 * Exercise submission from student
 */
export interface ExerciseSubmission {
  /** Exercise ID */
  exerciseId: number;
  /** Student's answer */
  answerGiven: AnswerData;
  /** Time taken in seconds */
  timeTaken: number;
  /** Number of hints used */
  hintsUsed: number;
}

/**
 * Exercise statistics for analytics
 */
export interface ExerciseStats {
  /** Exercise ID */
  exerciseId: number;
  /** Total number of attempts */
  totalAttempts: number;
  /** Number of correct attempts */
  correctAttempts: number;
  /** Success rate (0-100) */
  successRate: number;
  /** Average time taken in seconds */
  averageTimeTaken: number;
  /** Average hints used */
  averageHintsUsed: number;
}

// ============================================================================
// TYPE GUARDS
// ============================================================================

/**
 * Type guard for Multiple Choice question
 */
export function isMultipleChoiceQuestion(data: QuestionData): data is MultipleChoiceQuestion {
  return (
    'question' in data &&
    'options' in data &&
    'correctIndex' in data &&
    Array.isArray((data as MultipleChoiceQuestion).options)
  );
}

/**
 * Type guard for Fill Blank question
 */
export function isFillBlankQuestion(data: QuestionData): data is FillBlankQuestion {
  return (
    'question' in data &&
    'correctAnswers' in data &&
    Array.isArray((data as FillBlankQuestion).correctAnswers)
  );
}

/**
 * Type guard for Drag Drop question
 */
export function isDragDropQuestion(data: QuestionData): data is DragDropQuestion {
  return (
    'question' in data &&
    'items' in data &&
    'dropZones' in data &&
    'correctPairs' in data
  );
}

/**
 * Type guard for Number Input question
 */
export function isNumberInputQuestion(data: QuestionData): data is NumberInputQuestion {
  return (
    'question' in data &&
    'correctAnswer' in data &&
    typeof (data as NumberInputQuestion).correctAnswer === 'number'
  );
}

/**
 * Type guard for Visual question
 */
export function isVisualQuestion(data: QuestionData): data is VisualQuestion {
  return (
    'question' in data &&
    'interactionType' in data &&
    'metadata' in data
  );
}
