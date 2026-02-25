/**
 * Database Types for MathLessons
 * 
 * Core database table types matching supabase_schema.sql
 * Uses snake_case to match PostgreSQL conventions
 * 
 * @module types/database
 */

// ============================================================================
// ENUMS AND CONSTANTS
// ============================================================================

/**
 * Grade levels supported in the application (1-5)
 */
export type Grade = 1 | 2 | 3 | 4 | 5;

/**
 * Lesson difficulty levels
 */
export type LessonDifficulty = 'easy' | 'medium' | 'hard';

/**
 * Student progress status for lessons
 */
export type ProgressStatus = 'not_started' | 'in_progress' | 'completed';

/**
 * Exercise type identifiers
 */
export type ExerciseType = 'multiple_choice' | 'fill_blank' | 'drag_drop' | 'number_input' | 'visual';

// ============================================================================
// DATABASE TABLE TYPES
// ============================================================================

/**
 * Database table: profiles
 * Extended user profiles linked to Supabase auth.users
 * 
 * @example
 * const profile: DbProfile = {
 *   id: '123e4567-e89b-12d3-a456-426614174000',
 *   username: 'emma2019',
 *   display_name: 'Emma',
 *   avatar_url: 'https://...',
 *   grade_level: 3,
 *   points: 250,
 *   streak_days: 7,
 *   total_learning_days: 42,
 *   last_activity_date: '2026-02-25',
 *   skills_mastered_count: 12,
 *   last_active_at: '2026-02-20T10:30:00Z',
 *   created_at: '2026-01-15T08:00:00Z',
 *   updated_at: '2026-02-20T10:30:00Z'
 * }
 */
export interface DbProfile {
  /** UUID from auth.users - Primary Key */
  id: string;
  /** Unique username (3-50 characters) */
  username: string;
  /** Display name shown in UI */
  display_name: string;
  /** Optional avatar image URL */
  avatar_url: string | null;
  /** Student grade level (1-5) */
  grade_level: Grade;
  /** Total accumulated points */
  points: number;
  /** Consecutive days of practice (DEPRECATED - use total_learning_days) */
  streak_days: number;
  /** Total unique days with learning activity (replaces streak) */
  total_learning_days: number;
  /** Most recent date with learning activity (local date) */
  last_activity_date: string | null;
  /** Cached count of mastered skills for QuickStats (Skills Mastery System) */
  skills_mastered_count: number;
  /** Last activity timestamp */
  last_active_at: string;
  /** Record creation timestamp */
  created_at: string;
  /** Last update timestamp */
  updated_at: string;
}

/**
 * Database table: lessons
 * Mathematics lessons organized by grade, topic, and difficulty
 * 
 * @example
 * const lesson: DbLesson = {
 *   id: 1,
 *   grade_level: 1,
 *   topic: 'Addition',
 *   title: 'Læg tal sammen til 10',
 *   description: 'Lær at lægge små tal sammen',
 *   difficulty: 'easy',
 *   order_num: 1,
 *   is_active: true,
 *   thumbnail_url: '/images/lessons/addition-1.png',
 *   estimated_minutes: 15,
 *   created_at: '2026-01-01T00:00:00Z',
 *   updated_at: '2026-01-01T00:00:00Z'
 * }
 */
export interface DbLesson {
  /** Auto-incrementing primary key */
  id: number;
  /** Grade level (1-5) */
  grade_level: Grade;
  /** Math topic (e.g., 'Addition', 'Fractions') */
  topic: string;
  /** Lesson title in Danish */
  title: string;
  /** Optional lesson description */
  description: string | null;
  /** Difficulty level */
  difficulty: LessonDifficulty;
  /** Sequential order within grade level */
  order_num: number;
  /** Whether lesson is available to students */
  is_active: boolean;
  /** Optional thumbnail image URL */
  thumbnail_url: string | null;
  /** Estimated completion time in minutes */
  estimated_minutes: number;
  /** Record creation timestamp */
  created_at: string;
  /** Last update timestamp */
  updated_at: string;
}

/**
 * Database table: exercises
 * Individual exercises within lessons with JSONB question data
 * 
 * The question_data and correct_answer fields contain type-specific JSON
 * that varies based on the exercise type.
 * 
 * @example
 * const exercise: DbExercise = {
 *   id: 1,
 *   lesson_id: 1,
 *   type: 'multiple_choice',
 *   question_data: {
 *     question: 'Hvad er 2 + 3?',
 *     options: ['3', '4', '5', '6'],
 *     correctIndex: 2
 *   },
 *   correct_answer: { index: 2, value: '5' },
 *   points: 10,
 *   time_limit: 60,
 *   hints: ['Tæl på fingrene', 'Start med 2 og tilføj 3'],
 *   order_num: 1,
 *   explanation_text: 'Fordi du starter med 2 og tæller videre: 3, 4, 5!',
 *   explanation_visual_url: '/images/explanations/addition-2-3.svg',
 *   explanation_grade_adaptive: null,
 *   created_at: '2026-01-01T00:00:00Z',
 *   updated_at: '2026-01-01T00:00:00Z'
 * }
 */
export interface DbExercise {
  /** Auto-incrementing primary key */
  id: number;
  /** Foreign key to lessons table */
  lesson_id: number;
  /** Exercise type identifier */
  type: ExerciseType;
  /** JSONB containing question text, options, images, etc. */
  question_data: unknown;
  /** JSONB containing correct answer(s) for validation */
  correct_answer: unknown;
  /** Points awarded for correct answer */
  points: number;
  /** Optional time limit in seconds */
  time_limit: number | null;
  /** Array of hint strings to help students */
  hints: string[];
  /** Sequential order within lesson */
  order_num: number;
  /** Optional Danish explanation of why answer is correct (metacognitive support) */
  explanation_text: string | null;
  /** Optional URL to visual aid/diagram for explanation */
  explanation_visual_url: string | null;
  /** Age-specific explanations: { grades_1_2, grades_3_4, grades_5_6 } */
  explanation_grade_adaptive: ExplanationGradeAdaptive | null;
  /** Record creation timestamp */
  created_at: string;
  /** Last update timestamp */
  updated_at: string;
}

/**
 * Grade-adaptive explanation structure
 * Allows different explanation complexity by age group
 */
export interface ExplanationGradeAdaptive {
  /** Simple explanation for grades 1-2 (ages 6-7) */
  grades_1_2?: string;
  /** Medium complexity for grades 3-4 (ages 8-9) */
  grades_3_4?: string;
  /** Advanced explanation for grades 5-6 (ages 10-11) */
  grades_5_6?: string;
}

/**
 * Database table: user_progress
 * Track student progress through lessons
 * 
 * @example
 * const progress: DbUserProgress = {
 *   id: 1,
 *   user_id: '123e4567-e89b-12d3-a456-426614174000',
 *   lesson_id: 1,
 *   status: 'completed',
 *   score: 85,
 *   stars: 2,
 *   attempts: 2,
 *   started_at: '2026-02-15T14:00:00Z',
 *   completed_at: '2026-02-15T14:20:00Z',
 *   created_at: '2026-02-15T14:00:00Z',
 *   updated_at: '2026-02-15T14:20:00Z'
 * }
 */
export interface DbUserProgress {
  /** Auto-incrementing primary key */
  id: number;
  /** Foreign key to profiles table */
  user_id: string;
  /** Foreign key to lessons table */
  lesson_id: number;
  /** Current status of lesson */
  status: ProgressStatus;
  /** Percentage score (0-100) */
  score: number;
  /** Star rating (0-3) based on performance */
  stars: number;
  /** Number of times lesson was attempted */
  attempts: number;
  /** When student started the lesson */
  started_at: string | null;
  /** When student completed the lesson */
  completed_at: string | null;
  /** Record creation timestamp */
  created_at: string;
  /** Last update timestamp */
  updated_at: string;
}

/**
 * Database table: exercise_attempts
 * Detailed tracking of individual exercise attempts
 * 
 * @example
 * const attempt: DbExerciseAttempt = {
 *   id: 1,
 *   user_id: '123e4567-e89b-12d3-a456-426614174000',
 *   exercise_id: 1,
 *   answer_given: { value: '5' },
 *   is_correct: true,
 *   time_taken: 12,
 *   hints_used: 0,
 *   points_earned: 10,
 *   created_at: '2026-02-15T14:05:00Z'
 * }
 */
export interface DbExerciseAttempt {
  /** Auto-incrementing primary key */
  id: number;
  /** Foreign key to profiles table */
  user_id: string;
  /** Foreign key to exercises table */
  exercise_id: number;
  /** JSONB containing student's answer */
  answer_given: unknown;
  /** Whether the answer was correct */
  is_correct: boolean;
  /** Time taken in seconds */
  time_taken: number;
  /** Number of hints viewed */
  hints_used: number;
  /** Points earned for this attempt */
  points_earned: number;
  /** When attempt was made */
  created_at: string;
}

/**
 * Database table: explanation_views
 * Track when students view "Hvorfor?" (Why?) explanations
 * 
 * @example
 * const view: DbExplanationView = {
 *   id: '123e4567-e89b-12d3-a456-426614174000',
 *   user_id: 'abc12345-e89b-12d3-a456-426614174000',
 *   exercise_id: 5,
 *   viewed_at: '2026-02-25T10:30:00Z',
 *   session_id: 'def67890-e89b-12d3-a456-426614174000',
 *   time_spent_seconds: 15,
 *   created_at: '2026-02-25T10:30:00Z'
 * }
 */
export interface DbExplanationView {
  /** UUID primary key */
  id: string;
  /** Foreign key to auth.users */
  user_id: string;
  /** Foreign key to exercises table */
  exercise_id: number;
  /** When explanation was viewed */
  viewed_at: string;
  /** UUID grouping views by lesson session */
  session_id: string;
  /** Optional: duration spent reading explanation in seconds */
  time_spent_seconds: number | null;
  /** Record creation timestamp */
  created_at: string;
}

/**
 * Database table: learning_activity_days
 * Track unique dates when user had learning activity
 * Part of Learning Days system (Issue #35)
 * 
 * @example
 * const activity: DbLearningActivityDay = {
 *   id: '123e4567-e89b-12d3-a456-426614174000',
 *   user_id: 'abc12345-e89b-12d3-a456-426614174000',
 *   activity_date: '2026-02-25',
 *   exercises_completed: 5,
 *   lessons_completed: 1,
 *   stars_earned: 2,
 *   created_at: '2026-02-25T14:30:00Z',
 *   updated_at: '2026-02-25T16:45:00Z'
 * }
 */
export interface DbLearningActivityDay {
  /** UUID primary key */
  id: string;
  /** Foreign key to auth.users */
  user_id: string;
  /** Local date of activity (DATE type, no timezone) */
  activity_date: string;
  /** Number of exercises completed on this date */
  exercises_completed: number;
  /** Number of lessons completed on this date */
  lessons_completed: number;
  /** Total stars earned on this date */
  stars_earned: number;
  /** Record creation timestamp */
  created_at: string;
  /** Last update timestamp */
  updated_at: string;
}

/**
 * Learning Days Summary View
 * Aggregated statistics for learning activity
 * 
 * @example
 * const summary: DbLearningDaysSummary = {
 *   user_id: '123e4567-e89b-12d3-a456-426614174000',
 *   username: 'emma2019',
 *   display_name: 'Emma',
 *   grade_level: 3,
 *   total_learning_days: 42,
 *   last_activity_date: '2026-02-25',
 *   days_last_week: 5,
 *   days_last_month: 18,
 *   total_exercises: 150,
 *   total_lessons: 30,
 *   total_stars: 75,
 *   avg_exercises_per_day: 3.57
 * }
 */
export interface DbLearningDaysSummary {
  /** User UUID */
  user_id: string;
  /** Username */
  username: string;
  /** Display name */
  display_name: string;
  /** Grade level */
  grade_level: Grade;
  /** Total unique learning days */
  total_learning_days: number;
  /** Most recent activity date */
  last_activity_date: string | null;
  /** Days active in last 7 days */
  days_last_week: number;
  /** Days active in last 30 days */
  days_last_month: number;
  /** Total exercises completed all-time */
  total_exercises: number;
  /** Total lessons completed all-time */
  total_lessons: number;
  /** Total stars earned all-time */
  total_stars: number;
  /** Average exercises per active day */
  avg_exercises_per_day: number;
}

/**
 * Activity Statistics Function Return Type
 * Returned by get_activity_stats() database function
 */
export interface DbActivityStats {
  /** Total unique learning days all-time */
  total_days: number;
  /** Days active in last 30 days (or specified period) */
  days_last_30: number;
  /** Total exercises completed all-time */
  total_exercises: number;
  /** Total lessons completed all-time */
  total_lessons: number;
  /** Total stars earned all-time */
  total_stars: number;
  /** Average exercises per active day */
  avg_exercises_per_day: number;
  /** Date with most activity */
  most_active_date: string | null;
  /** Longest gap between activity days */
  longest_gap_days: number;
}

// ============================================================================
// SKILLS MASTERY SYSTEM (Issue #36)
// ============================================================================

/**
 * Skill categories aligned with Danish mathematics curriculum
 */
export type SkillCategory = 
  | 'counting' 
  | 'addition' 
  | 'subtraction' 
  | 'multiplication' 
  | 'division' 
  | 'fractions' 
  | 'geometry' 
  | 'word_problems';

/**
 * Mastery level progression
 * learning: 1-4 correct attempts
 * practicing: 5-9 correct attempts
 * mastered: 10+ correct attempts
 */
export type MasteryLevel = 'learning' | 'practicing' | 'mastered';

/**
 * Skill mastery event types
 */
export type SkillEventType = 'level_up' | 'mastered' | 'attempted';

/**
 * Database table: skills
 * Master table of all trackable math skills across all grades
 * 
 * @example
 * const skill: DbSkill = {
 *   id: 1,
 *   skill_key: 'addition_within_10',
 *   name_da: 'Addition inden for 10',
 *   name_en: 'Addition within 10',
 *   category: 'addition',
 *   grade_level: 1,
 *   icon_emoji: '➕',
 *   description_da: 'Lægge tal sammen inden for 10',
 *   description_en: 'Add numbers within 10',
 *   order_index: 1,
 *   is_active: true,
 *   created_at: '2026-02-25T00:00:00Z'
 * }
 */
export interface DbSkill {
  /** Auto-incrementing primary key */
  id: number;
  /** Unique URL-safe identifier (lowercase, underscores) */
  skill_key: string;
  /** Danish name of the skill */
  name_da: string;
  /** English name of the skill */
  name_en: string;
  /** Skill category aligned with curriculum */
  category: SkillCategory;
  /** Recommended grade level (1-6) */
  grade_level: number;
  /** Emoji icon for visual representation */
  icon_emoji: string | null;
  /** Detailed description in Danish */
  description_da: string | null;
  /** Detailed description in English */
  description_en: string | null;
  /** Display order within category */
  order_index: number;
  /** Whether skill is currently active */
  is_active: boolean;
  /** Record creation timestamp */
  created_at: string;
}

/**
 * Database table: user_skills
 * Tracks each user's mastery progress for individual skills
 * 
 * @example
 * const userSkill: DbUserSkill = {
 *   id: '123e4567-e89b-12d3-a456-426614174000',
 *   user_id: 'abc12345-e89b-12d3-a456-426614174000',
 *   skill_id: 1,
 *   mastery_level: 'practicing',
 *   correct_attempts: 7,
 *   total_attempts: 10,
 *   first_practiced_at: '2026-02-20T10:00:00Z',
 *   mastered_at: null,
 *   last_practiced_at: '2026-02-25T14:30:00Z',
 *   created_at: '2026-02-20T10:00:00Z',
 *   updated_at: '2026-02-25T14:30:00Z'
 * }
 */
export interface DbUserSkill {
  /** UUID primary key */
  id: string;
  /** Foreign key to auth.users */
  user_id: string;
  /** Foreign key to skills table */
  skill_id: number;
  /** Current mastery level: learning (1-4), practicing (5-9), mastered (10+) */
  mastery_level: MasteryLevel;
  /** Count of correct exercise attempts for this skill */
  correct_attempts: number;
  /** Total exercise attempts (correct + incorrect) */
  total_attempts: number;
  /** When skill was first practiced */
  first_practiced_at: string | null;
  /** When skill reached "mastered" status */
  mastered_at: string | null;
  /** Most recent practice timestamp */
  last_practiced_at: string | null;
  /** Record creation timestamp */
  created_at: string;
  /** Last update timestamp */
  updated_at: string;
}

/**
 * Database table: skill_mastery_events
 * Event log for skill progression analytics and history
 * 
 * @example
 * const event: DbSkillMasteryEvent = {
 *   id: '123e4567-e89b-12d3-a456-426614174000',
 *   user_id: 'abc12345-e89b-12d3-a456-426614174000',
 *   skill_id: 1,
 *   event_type: 'level_up',
 *   from_level: 'learning',
 *   to_level: 'practicing',
 *   correct_attempts_at_event: 5,
 *   created_at: '2026-02-25T14:30:00Z'
 * }
 */
export interface DbSkillMasteryEvent {
  /** UUID primary key */
  id: string;
  /** Foreign key to auth.users */
  user_id: string;
  /** Foreign key to skills table */
  skill_id: number;
  /** Type of event: level_up, mastered, or attempted */
  event_type: SkillEventType;
  /** Previous mastery level (null for first attempt) */
  from_level: MasteryLevel | null;
  /** New mastery level */
  to_level: MasteryLevel | null;
  /** Correct attempts count when event occurred */
  correct_attempts_at_event: number | null;
  /** Event timestamp */
  created_at: string;
}

/**
 * Database table: exercise_skills_mapping
 * Maps exercises to the skills they practice
 * 
 * @example
 * const mapping: DbExerciseSkillMapping = {
 *   id: 1,
 *   exercise_id: 5,
 *   skill_id: 1,
 *   is_primary: true
 * }
 */
export interface DbExerciseSkillMapping {
  /** Auto-incrementing primary key */
  id: number;
  /** Foreign key to exercises table */
  exercise_id: number;
  /** Foreign key to skills table */
  skill_id: number;
  /** Whether this is the primary skill (vs. secondary/reinforcement) */
  is_primary: boolean;
}

/**
 * View: user_skills_overview
 * Combines user_skills with skills data for easy dashboard display
 * 
 * @example
 * const overview: DbUserSkillOverview = {
 *   id: '123e4567-e89b-12d3-a456-426614174000',
 *   user_id: 'abc12345-e89b-12d3-a456-426614174000',
 *   skill_id: 1,
 *   skill_key: 'addition_within_10',
 *   name_da: 'Addition inden for 10',
 *   name_en: 'Addition within 10',
 *   category: 'addition',
 *   grade_level: 1,
 *   icon_emoji: '➕',
 *   description_da: 'Lægge tal sammen inden for 10',
 *   description_en: 'Add numbers within 10',
 *   mastery_level: 'practicing',
 *   correct_attempts: 7,
 *   total_attempts: 10,
 *   accuracy_percentage: 70.0,
 *   first_practiced_at: '2026-02-20T10:00:00Z',
 *   mastered_at: null,
 *   last_practiced_at: '2026-02-25T14:30:00Z',
 *   updated_at: '2026-02-25T14:30:00Z'
 * }
 */
export interface DbUserSkillOverview {
  /** User skill record ID */
  id: string;
  /** User UUID */
  user_id: string;
  /** Skill ID */
  skill_id: number;
  /** Unique skill identifier */
  skill_key: string;
  /** Danish skill name */
  name_da: string;
  /** English skill name */
  name_en: string;
  /** Skill category */
  category: SkillCategory;
  /** Recommended grade level */
  grade_level: number;
  /** Emoji icon */
  icon_emoji: string | null;
  /** Danish description */
  description_da: string | null;
  /** English description */
  description_en: string | null;
  /** Current mastery level */
  mastery_level: MasteryLevel;
  /** Correct attempts count */
  correct_attempts: number;
  /** Total attempts count */
  total_attempts: number;
  /** Accuracy percentage (0-100) */
  accuracy_percentage: number;
  /** First practice timestamp */
  first_practiced_at: string | null;
  /** Mastered timestamp */
  mastered_at: string | null;
  /** Last practice timestamp */
  last_practiced_at: string | null;
  /** Last update timestamp */
  updated_at: string;
}

/**
 * Function return type: get_user_skills_summary()
 * Returns count of skills by mastery level
 * 
 * @example
 * const summary: DbSkillsSummary = {
 *   mastery_level: 'mastered',
 *   skill_count: 12
 * }
 */
export interface DbSkillsSummary {
  /** Mastery level */
  mastery_level: MasteryLevel;
  /** Number of skills at this level */
  skill_count: number;
}

/**
 * Function return type: get_skills_for_exercise()
 * Returns skills associated with an exercise
 * 
 * @example
 * const exerciseSkill: DbExerciseSkillInfo = {
 *   skill_id: 1,
 *   skill_key: 'addition_within_10',
 *   name_da: 'Addition inden for 10',
 *   name_en: 'Addition within 10',
 *   is_primary: true
 * }
 */
export interface DbExerciseSkillInfo {
  /** Skill ID */
  skill_id: number;
  /** Skill key */
  skill_key: string;
  /** Danish name */
  name_da: string;
  /** English name */
  name_en: string;
  /** Whether primary skill for this exercise */
  is_primary: boolean;
}

/**
 * Function return type: get_recommended_practice_skills()
 * Returns skills in "practicing" state for recommended practice
 * 
 * @example
 * const recommendedSkill: DbRecommendedSkill = {
 *   skill_id: 1,
 *   skill_key: 'addition_within_10',
 *   name_da: 'Addition inden for 10',
 *   name_en: 'Addition within 10',
 *   category: 'addition',
 *   correct_attempts: 7,
 *   total_attempts: 10,
 *   last_practiced_at: '2026-02-20T10:00:00Z'
 * }
 */
export interface DbRecommendedSkill {
  /** Skill ID */
  skill_id: number;
  /** Skill key */
  skill_key: string;
  /** Danish name */
  name_da: string;
  /** English name */
  name_en: string;
  /** Skill category */
  category: SkillCategory;
  /** Correct attempts */
  correct_attempts: number;
  /** Total attempts */
  total_attempts: number;
  /** Last practiced timestamp */
  last_practiced_at: string | null;
}

/**
 * Function return type: get_user_mastery_progress()
 * Get detailed progression by category
 * 
 * @example
 * const progress: DbMasteryProgress = {
 *   category: 'addition',
 *   total_skills: 5,
 *   learning_count: 1,
 *   practicing_count: 2,
 *   mastered_count: 2,
 *   completion_percentage: 40.0
 * }
 */
export interface DbMasteryProgress {
  /** Skill category */
  category: SkillCategory;
  /** Total skills in category */
  total_skills: number;
  /** Skills in learning state */
  learning_count: number;
  /** Skills in practicing state */
  practicing_count: number;
  /** Skills mastered */
  mastered_count: number;
  /** Percentage mastered */
  completion_percentage: number;
}

// ============================================================================
// ACHIEVEMENTS SYSTEM
// ============================================================================

/**
 * Database table: achievements
 * Achievement definitions and unlock criteria
 * 
 * @example
 * const achievement: DbAchievement = {
 *   id: 1,
 *   name: 'First Steps',
 *   description: 'Complete your first lesson',
 *   icon: '🎯',
 *   criteria: { type: 'lessons_completed', value: 1 },
 *   points: 10,
 *   is_active: true,
 *   created_at: '2026-01-01T00:00:00Z',
 *   updated_at: '2026-01-01T00:00:00Z'
 * }
 */
export interface DbAchievement {
  /** Auto-incrementing primary key */
  id: number;
  /** Unique achievement name */
  name: string;
  /** Description shown to users */
  description: string;
  /** Icon emoji or URL */
  icon: string;
  /** JSONB containing unlock logic */
  criteria: unknown;
  /** Points awarded when unlocked */
  points: number;
  /** Whether achievement is available */
  is_active: boolean;
  /** Record creation timestamp */
  created_at: string;
  /** Last update timestamp */
  updated_at: string;
}

/**
 * Database table: user_achievements
 * Track which achievements users have unlocked
 * 
 * @example
 * const userAchievement: DbUserAchievement = {
 *   id: 1,
 *   user_id: '123e4567-e89b-12d3-a456-426614174000',
 *   achievement_id: 1,
 *   unlocked_at: '2026-02-15T14:25:00Z'
 * }
 */
export interface DbUserAchievement {
  /** Auto-incrementing primary key */
  id: number;
  /** Foreign key to profiles table */
  user_id: string;
  /** Foreign key to achievements table */
  achievement_id: number;
  /** When achievement was unlocked */
  unlocked_at: string;
}

// ============================================================================
// UTILITY TYPES FOR DATABASE OPERATIONS
// ============================================================================

/**
 * Helper type for creating new records (omits auto-generated fields)
 */
export type DbInsert<T> = Omit<T, 'id' | 'created_at' | 'updated_at'>;

/**
 * Helper type for updating records (makes all fields except id optional)
 */
export type DbUpdate<T> = Partial<Omit<T, 'id' | 'created_at' | 'updated_at'>>;

/**
 * Helper type for records with timestamps
 */
export type WithTimestamps = {
  created_at: string;
  updated_at: string;
};

/**
 * Type guard to check if a value is a valid Grade
 */
export function isGrade(value: unknown): value is Grade {
  return typeof value === 'number' && value >= 1 && value <= 5 && Number.isInteger(value);
}

/**
 * Type guard to check if a value is a valid LessonDifficulty
 */
export function isLessonDifficulty(value: unknown): value is LessonDifficulty {
  return value === 'easy' || value === 'medium' || value === 'hard';
}

/**
 * Type guard to check if a value is a valid ProgressStatus
 */
export function isProgressStatus(value: unknown): value is ProgressStatus {
  return value === 'not_started' || value === 'in_progress' || value === 'completed';
}

/**
 * Type guard to check if a value is a valid ExerciseType
 */
export function isExerciseType(value: unknown): value is ExerciseType {
  return (
    value === 'multiple_choice' ||
    value === 'fill_blank' ||
    value === 'drag_drop' ||
    value === 'number_input' ||
    value === 'visual'
  );
}

/**
 * Type guard to check if a value is a valid SkillCategory
 */
export function isSkillCategory(value: unknown): value is SkillCategory {
  return (
    value === 'counting' ||
    value === 'addition' ||
    value === 'subtraction' ||
    value === 'multiplication' ||
    value === 'division' ||
    value === 'fractions' ||
    value === 'geometry' ||
    value === 'word_problems'
  );
}

/**
 * Type guard to check if a value is a valid MasteryLevel
 */
export function isMasteryLevel(value: unknown): value is MasteryLevel {
  return value === 'learning' || value === 'practicing' || value === 'mastered';
}

/**
 * Type guard to check if a value is a valid SkillEventType
 */
export function isSkillEventType(value: unknown): value is SkillEventType {
  return value === 'level_up' || value === 'mastered' || value === 'attempted';
}
