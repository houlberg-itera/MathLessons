/**
 * Zod Schemas for Exercise Types
 * 
 * Runtime validation schemas for exercise questions and answers
 * Use these for API input validation and exercise validation
 * 
 * @module types/exercise.schema
 */

import { z } from 'zod';

// ============================================================================
// QUESTION DATA SCHEMAS
// ============================================================================

/**
 * Multiple Choice question validation schema
 */
export const MultipleChoiceQuestionSchema = z.object({
  question: z.string().min(1, 'Question is required'),
  options: z.array(z.string().min(1)).min(2).max(6, 'Must have 2-6 options'),
  correctIndex: z.number().int().min(0),
  explanation: z.string().optional(),
  imageUrl: z.string().url().optional(),
}).refine(
  (data) => data.correctIndex < data.options.length,
  { message: 'correctIndex must be within options array bounds' }
);

/**
 * Fill in the Blank question validation schema
 */
export const FillBlankQuestionSchema = z.object({
  question: z.string().min(1, 'Question is required'),
  correctAnswers: z.array(z.string().min(1)).min(1, 'At least one correct answer required'),
  placeholder: z.string().optional(),
  caseSensitive: z.boolean().default(false),
  explanation: z.string().optional(),
});

/**
 * Drag and Drop item schema
 */
export const DragDropItemSchema = z.object({
  id: z.string().min(1),
  content: z.string().min(1),
  imageUrl: z.string().url().optional(),
});

/**
 * Drop zone schema
 */
export const DropZoneSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
});

/**
 * Drag-drop pair schema
 */
export const DragDropPairSchema = z.object({
  itemId: z.string().min(1),
  zoneId: z.string().min(1),
});

/**
 * Drag and Drop question validation schema
 */
export const DragDropQuestionSchema = z.object({
  question: z.string().min(1, 'Question is required'),
  items: z.array(DragDropItemSchema).min(1),
  dropZones: z.array(DropZoneSchema).min(1),
  correctPairs: z.array(DragDropPairSchema).min(1),
  explanation: z.string().optional(),
}).refine(
  (data) => {
    // Validate that all pairs reference valid items and zones
    const itemIds = new Set(data.items.map(i => i.id));
    const zoneIds = new Set(data.dropZones.map(z => z.id));
    return data.correctPairs.every(
      pair => itemIds.has(pair.itemId) && zoneIds.has(pair.zoneId)
    );
  },
  { message: 'All pairs must reference valid items and zones' }
);

/**
 * Number Input question validation schema
 */
export const NumberInputQuestionSchema = z.object({
  question: z.string().min(1, 'Question is required'),
  correctAnswer: z.number(),
  acceptableRange: z.number().min(0).optional(),
  unit: z.string().optional(),
  explanation: z.string().optional(),
  min: z.number().optional(),
  max: z.number().optional(),
}).refine(
  (data) => {
    if (data.min !== undefined && data.max !== undefined) {
      return data.min <= data.max;
    }
    return true;
  },
  { message: 'min must be less than or equal to max' }
);

/**
 * Visual interaction type schema
 */
export const VisualInteractionTypeSchema = z.enum([
  'number_line',
  'shape_select',
  'clock',
  'clock_time',
  'fraction_bar',
  'fraction_visual',
  'fraction-visual',
  'base_ten_blocks',
  'pattern_complete',
  'visual_math_notation',
  'visual-math',
  'emoji_math',
  'emoji-math',
  'visual_array',
  'visual-array',
  'geometry_shape',
  'column_arithmetic',
  'measurement_comparison',
  'simple_data_graph',
  'decimal_number_line',
  'percentage_visual',
  'data_analysis',
]);

/**
 * Visual question validation schema
 */
export const VisualQuestionSchema = z.object({
  question: z.string().min(1, 'Question is required'),
  interactionType: VisualInteractionTypeSchema,
  correctAnswer: z.unknown(),
  metadata: z.record(z.unknown()),
  explanation: z.string().optional(),
});

// ============================================================================
// ANSWER DATA SCHEMAS
// ============================================================================

/**
 * Multiple Choice answer validation schema
 */
export const MultipleChoiceAnswerSchema = z.object({
  index: z.number().int().min(0),
  value: z.string(),
});

/**
 * Fill Blank answer validation schema
 */
export const FillBlankAnswerSchema = z.object({
  value: z.string().min(1, 'Answer cannot be empty'),
});

/**
 * Drag and Drop answer validation schema
 */
export const DragDropAnswerSchema = z.object({
  pairs: z.array(DragDropPairSchema),
});

/**
 * Number Input answer validation schema
 */
export const NumberInputAnswerSchema = z.object({
  value: z.number(),
});

/**
 * Visual answer validation schema
 */
export const VisualAnswerSchema = z.object({
  data: z.unknown(),
  interactionType: VisualInteractionTypeSchema,
});

// ============================================================================
// EXERCISE SUBMISSION SCHEMAS
// ============================================================================

/**
 * Exercise submission validation schema
 */
export const ExerciseSubmissionSchema = z.object({
  exerciseId: z.number().int().positive(),
  answerGiven: z.union([
    MultipleChoiceAnswerSchema,
    FillBlankAnswerSchema,
    DragDropAnswerSchema,
    NumberInputAnswerSchema,
    VisualAnswerSchema,
  ]),
  timeTaken: z.number().int().min(0),
  hintsUsed: z.number().int().min(0),
});

/**
 * Exercise check result validation schema
 */
export const ExerciseCheckResultSchema = z.object({
  isCorrect: z.boolean(),
  pointsEarned: z.number().int().min(0),
  feedback: z.string(),
  explanation: z.string().optional(),
  correctAnswer: z.union([
    MultipleChoiceAnswerSchema,
    FillBlankAnswerSchema,
    DragDropAnswerSchema,
    NumberInputAnswerSchema,
    VisualAnswerSchema,
  ]).optional(),
});

// ============================================================================
// HELPER FUNCTIONS FOR VALIDATION
// ============================================================================

/**
 * Validate question data based on exercise type
 */
export function validateQuestionData(type: string, questionData: unknown) {
  switch (type) {
    case 'multiple_choice':
      return MultipleChoiceQuestionSchema.parse(questionData);
    case 'fill_blank':
      return FillBlankQuestionSchema.parse(questionData);
    case 'drag_drop':
      return DragDropQuestionSchema.parse(questionData);
    case 'number_input':
      return NumberInputQuestionSchema.parse(questionData);
    case 'visual':
      return VisualQuestionSchema.parse(questionData);
    default:
      throw new Error(`Unknown exercise type: ${type}`);
  }
}

/**
 * Validate answer data based on exercise type
 */
export function validateAnswerData(type: string, answerData: unknown) {
  switch (type) {
    case 'multiple_choice':
      return MultipleChoiceAnswerSchema.parse(answerData);
    case 'fill_blank':
      return FillBlankAnswerSchema.parse(answerData);
    case 'drag_drop':
      return DragDropAnswerSchema.parse(answerData);
    case 'number_input':
      return NumberInputAnswerSchema.parse(answerData);
    case 'visual':
      return VisualAnswerSchema.parse(answerData);
    default:
      throw new Error(`Unknown exercise type: ${type}`);
  }
}
