/**
 * Exercise Engine Utility Functions
 * 
 * Validation, scoring, and calculation logic for exercises
 */

import type {
  MultipleChoiceQuestion,
  FillBlankQuestion,
  DragDropQuestion,
  NumberInputQuestion,
  VisualQuestion,
  MultipleChoiceAnswer,
  FillBlankAnswer,
  DragDropAnswer,
  NumberInputAnswer,
  VisualAnswer,
  QuestionData,
  AnswerData,
} from '@/types/exercise.types';
import type { ExerciseType } from '@/types/database.types';

// ============================================================================
// ANSWER VALIDATION
// ============================================================================

/**
 * Validate a multiple choice answer
 * Uses correctAnswer from database (format: {index: number, value: string})
 */
export function validateMultipleChoice(
  question: MultipleChoiceQuestion,
  answer: MultipleChoiceAnswer,
  correctAnswer: { index: number; value: string }
): boolean {
  return answer.index === correctAnswer.index;
}

/**
 * Validate a fill-in-the-blank answer
 * Uses correctAnswer from database (format: {value: string})
 */
export function validateFillBlank(
  question: FillBlankQuestion,
  answer: FillBlankAnswer,
  correctAnswer: { value: string } | { values: string[] }
): boolean {
  const normalizedAnswer = answer.value.trim().toLowerCase();
  
  // Handle both single value and array of values
  const correctValues = 'value' in correctAnswer 
    ? [correctAnswer.value]
    : correctAnswer.values || [];
    
  return correctValues.some((correct) => {
    const normalizedCorrect = correct.trim().toLowerCase();
    return normalizedAnswer === normalizedCorrect;
  });
}

/**
 * Validate a drag-and-drop answer
 * Uses correctAnswer from database (format: {pairs: Array<{itemId: string, zoneId: string}>})
 */
export function validateDragDrop(
  question: DragDropQuestion,
  answer: DragDropAnswer,
  correctAnswer: { pairs: Array<{ itemId: string; zoneId: string }> }
): boolean {
  const correctPairs = correctAnswer.pairs;
  
  // Check if all correct pairs are present
  if (answer.pairs.length !== correctPairs.length) {
    return false;
  }

  // Check each pair matches
  return correctPairs.every((correctPair) => {
    return answer.pairs.some(
      (pair) =>
        pair.itemId === correctPair.itemId &&
        pair.zoneId === correctPair.zoneId
    );
  });
}

/**
 * Validate a number input answer
 * Uses correctAnswer from database (format: {value: number})
 */
export function validateNumberInput(
  question: NumberInputQuestion,
  answer: NumberInputAnswer,
  correctAnswer: { value: number }
): boolean {
  const acceptableRange = question.acceptableRange ?? 0;
  const diff = Math.abs(answer.value - correctAnswer.value);
  return diff <= acceptableRange;
}

/**
 * Validate a visual answer
 * Uses correctAnswer from database (format: {value: any})
 */
export function validateVisual(
  question: VisualQuestion,
  answer: VisualAnswer,
  correctAnswer: { value: any } | { data: any }
): boolean {
  // Handle both {value: X} and {data: X} formats from database
  const expectedValue = 'value' in correctAnswer ? correctAnswer.value : correctAnswer.data;
  const actualValue = answer.data;
  
  // For simple values (numbers, strings), do direct comparison
  if (typeof expectedValue === 'number' || typeof expectedValue === 'string') {
    return actualValue === expectedValue;
  }
  
  // For complex objects, do JSON comparison
  return JSON.stringify(expectedValue) === JSON.stringify(actualValue);
}

/**
 * Validate any exercise type
 * Now accepts correct_answer from database separately
 */
export function validateAnswer(
  type: ExerciseType,
  questionData: QuestionData,
  answerData: AnswerData,
  correctAnswer: any
): boolean {
  switch (type) {
    case 'multiple_choice':
      return validateMultipleChoice(
        questionData as MultipleChoiceQuestion,
        answerData as MultipleChoiceAnswer,
        correctAnswer
      );
    case 'fill_blank':
      return validateFillBlank(
        questionData as FillBlankQuestion,
        answerData as FillBlankAnswer,
        correctAnswer
      );
    case 'drag_drop':
      return validateDragDrop(
        questionData as DragDropQuestion,
        answerData as DragDropAnswer,
        correctAnswer
      );
    case 'number_input':
      return validateNumberInput(
        questionData as NumberInputQuestion,
        answerData as NumberInputAnswer,
        correctAnswer
      );
    case 'visual':
      return validateVisual(
        questionData as VisualQuestion,
        answerData as VisualAnswer,
        correctAnswer
      );
    default:
      return false;
  }
}

// ============================================================================
// SCORING AND STARS CALCULATION
// ============================================================================

/**
 * Calculate points earned for an exercise
 * Points are reduced based on attempts and hints used
 */
export function calculatePointsEarned(
  basePoints: number,
  isCorrect: boolean,
  attempts: number,
  hintsUsed: number
): number {
  if (!isCorrect) return 0;

  let points = basePoints;

  // Reduce points for multiple attempts
  if (attempts === 2) points *= 0.8; // -20% for 2nd attempt
  if (attempts >= 3) points *= 0.6; // -40% for 3rd attempt

  // Reduce points for hints (10% per hint, max 30%)
  const hintPenalty = Math.min(hintsUsed * 0.1, 0.3);
  points *= 1 - hintPenalty;

  return Math.max(Math.round(points), 1); // Minimum 1 point
}

/**
 * Calculate overall score (0-100) for a lesson
 */
export function calculateScore(
  totalPoints: number,
  maxPossiblePoints: number
): number {
  if (maxPossiblePoints === 0) return 0;
  return Math.round((totalPoints / maxPossiblePoints) * 100);
}

/**
 * Calculate stars earned (0-3) based on score and hints
 * 
 * Star criteria:
 * - 3 stars: 90-100% score, 0-1 hints used
 * - 2 stars: 70-89% score, or 90-100% with 2+ hints
 * - 1 star:  50-69% score
 * - 0 stars: <50% score
 */
export function calculateStars(
  score: number,
  totalHintsUsed: number
): number {
  if (score >= 90 && totalHintsUsed <= 1) return 3;
  if (score >= 90 && totalHintsUsed >= 2) return 2;
  if (score >= 70) return 2;
  if (score >= 50) return 1;
  return 0;
}

// ============================================================================
// FEEDBACK MESSAGES
// ============================================================================

/**
 * Get a random encouragement message for correct answers
 */
export function getCorrectFeedback(): string {
  const messages = [
    'Rigtigt! Godt klaret!',
    'Fremragende! Det er korrekt!',
    'Fantastisk! Du har ret!',
    'Godt gået! Rigtigt svar!',
    'Perfekt! Du er dygtig!',
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

/**
 * Get feedback message for incorrect answer based on attempt number
 */
export function getIncorrectFeedback(attempt: number): string {
  if (attempt === 1) return 'Prøv igen!';
  if (attempt === 2) return 'Du er tæt på! Prøv endnu en gang.';
  return 'Ikke helt rigtigt. Lad os se svaret sammen.';
}

/**
 * Get a random encouragement message for completion
 */
export function getCompletionEncouragement(topic: string): string {
  const messages = [
    `Du er ved at blive rigtig god til ${topic.toLowerCase()}!`,
    'Fantastisk arbejde! Du lærer hurtigt!',
    'Godt klaret! Fortsæt det gode arbejde!',
    'Du klarer det så godt! Øv videre!',
    'Du er en stjerne! Bliv ved!',
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

// ============================================================================
// TIME FORMATTING
// ============================================================================

/**
 * Format time in seconds to Danish time string
 * Examples: "45 sek", "2 min 30 sek", "15 min"
 */
export function formatTimeSpent(seconds: number): string {
  if (seconds < 60) {
    return `${seconds} sek`;
  }

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  if (secs === 0) {
    return `${mins} min`;
  }

  return `${mins} min ${secs} sek`;
}

/**
 * Estimate reading time for a question (in seconds)
 * Used for timer features
 */
export function estimateQuestionTime(questionText: string): number {
  // Average reading speed: 3 words per second for children
  const words = questionText.split(/\s+/).length;
  const readingTime = Math.ceil(words / 3);
  
  // Add base time for interaction (15 seconds minimum)
  return Math.max(readingTime + 15, 30);
}

// ============================================================================
// ANSWER PARSING
// ============================================================================

/**
 * Parse a multiple choice answer from user selection
 * Accepts either index or value and returns proper answer format
 */
export function parseMultipleChoiceAnswer(
  selectedValue: number | string,
  options: string[]
): MultipleChoiceAnswer {
  // If it's already an index (number), use it directly
  if (typeof selectedValue === 'number') {
    return {
      index: selectedValue,
      value: options[selectedValue],
    };
  }
  
  // If it's a value (string), find the index
  const index = options.indexOf(selectedValue);
  return {
    index,
    value: selectedValue,
  };
}

/**
 * Parse a fill blank answer from text input
 */
export function parseFillBlankAnswer(value: string): FillBlankAnswer {
  return {
    value: value.trim(),
  };
}

/**
 * Parse a drag-drop answer from item-zone mappings
 */
export function parseDragDropAnswer(
  mappings: Record<string, string>
): DragDropAnswer {
  const pairs = Object.entries(mappings).map(([itemId, zoneId]) => ({
    itemId,
    zoneId,
  }));
  return { pairs };
}

/**
 * Parse a number input answer
 */
export function parseNumberInputAnswer(value: number): NumberInputAnswer {
  return { value };
}

// ============================================================================
// PROGRESS CALCULATIONS
// ============================================================================

/**
 * Calculate progress percentage
 */
export function calculateProgress(current: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((current / total) * 100);
}

/**
 * Check if student should get bonus for speed
 * Returns true if completed within 75% of estimated time
 */
export function isSpeedBonus(
  actualTime: number,
  estimatedTime: number
): boolean {
  return actualTime <= estimatedTime * 0.75;
}

/**
 * Check if student should get perfect score bonus
 * All correct on first attempt, no hints
 */
export function isPerfectScore(
  correctCount: number,
  totalCount: number,
  totalAttempts: number,
  totalHints: number
): boolean {
  return (
    correctCount === totalCount &&
    totalAttempts === totalCount &&
    totalHints === 0
  );
}

// ============================================================================
// EXPLANATION SUPPORT ("Hvorfor?" Feature - Issue #34)
// ============================================================================

import type { DbExercise, ExplanationGradeAdaptive } from '@/types/database.types';

/**
 * Get age-appropriate explanation text for an exercise
 * Uses grade-adaptive explanations if available, falls back to default
 * 
 * @param exercise - The exercise with explanation data
 * @param grade - Student's current grade level (1-6)
 * @returns Age-appropriate explanation text or null if no explanation exists
 */
export function getExplanationForGrade(
  exercise: DbExercise,
  grade: 1 | 2 | 3 | 4 | 5 | 6
): string | null {
  // Check if exercise has any explanation
  if (!exercise.explanation_text && !exercise.explanation_grade_adaptive) {
    return null;
  }

  // Try to get age-adaptive explanation first
  if (exercise.explanation_grade_adaptive) {
    const adaptive = exercise.explanation_grade_adaptive as ExplanationGradeAdaptive;
    
    // Map grade to adaptive category
    if (grade <= 2 && adaptive.grades_1_2) {
      return adaptive.grades_1_2;
    }
    if (grade >= 3 && grade <= 4 && adaptive.grades_3_4) {
      return adaptive.grades_3_4;
    }
    if (grade >= 5 && adaptive.grades_5_6) {
      return adaptive.grades_5_6;
    }
  }

  // Fall back to default explanation text
  return exercise.explanation_text || null;
}

/**
 * Record that a student viewed an explanation (for analytics)
 * Calls Supabase to track explanation views
 * 
 * @param userId - The authenticated user ID
 * @param exerciseId - The exercise ID
 * @param sessionId - The current lesson session ID (UUID)
 * @param timeSpentSeconds - Optional: how long they viewed the explanation
 * @returns Promise that resolves when tracking is complete
 */
export async function recordExplanationView(
  userId: string,
  exerciseId: number,
  sessionId: string,
  timeSpentSeconds?: number
): Promise<void> {
  try {
    // Import supabase only when needed to avoid issues in test environments
    const { supabase } = await import('./supabase');
    
    const { error } = await supabase
      .from('explanation_views')
      .insert({
        user_id: userId,
        exercise_id: exerciseId,
        session_id: sessionId,
        time_spent_seconds: timeSpentSeconds || null,
        viewed_at: new Date().toISOString(),
      });

    if (error) {
      console.error('[ExplanationTracking] Failed to record view:', error);
      // Don't throw - analytics failures shouldn't block UI
    } else {
      console.log('[ExplanationTracking] View recorded:', {
        userId,
        exerciseId,
        sessionId,
      });
    }
  } catch (error) {
    console.error('[ExplanationTracking] Unexpected error:', error);
    // Don't throw - analytics failures shouldn't block UI
  }
}

/**
 * Check if an exercise has an explanation available
 * 
 * @param exercise - The exercise to check
 * @returns true if explanation exists
 */
export function hasExplanation(exercise: DbExercise): boolean {
  return !!(exercise.explanation_text || exercise.explanation_grade_adaptive);
}
