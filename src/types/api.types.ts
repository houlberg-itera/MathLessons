/**
 * API Types for MathLessons
 * 
 * Type definitions for API requests, responses, and endpoints
 * Follows RESTful conventions with proper error handling
 * 
 * @module types/api
 */

import { UserProfile, UserProfileWithStats } from './user.types';
import { Lesson, LessonWithProgress, LessonWithExercises, LessonProgress, LessonSessionResult } from './lesson.types';
import { ExerciseCheckResult, ExerciseSubmission } from './exercise.types';
import { Achievement, AchievementWithStatus, UserAchievement } from './achievement.types';

// ============================================================================
// GENERIC API RESPONSE TYPES
// ============================================================================

/**
 * Standard API response wrapper
 * All API endpoints should return this structure
 * 
 * @example Success response:
 * {
 *   success: true,
 *   data: { id: 1, name: "Emma" },
 *   message: "Profile retrieved successfully"
 * }
 * 
 * @example Error response:
 * {
 *   success: false,
 *   error: {
 *     code: "PROFILE_NOT_FOUND",
 *     message: "Profile not found",
 *     details: { userId: "123" }
 *   }
 * }
 */
export interface ApiResponse<T = unknown> {
  /** Whether the request was successful */
  success: boolean;
  /** Response data (only present on success) */
  data?: T;
  /** Optional success message */
  message?: string;
  /** Error information (only present on failure) */
  error?: ApiError;
}

/**
 * API error structure
 */
export interface ApiError {
  /** Error code for client-side handling */
  code: string;
  /** Human-readable error message */
  message: string;
  /** Additional error details */
  details?: Record<string, unknown>;
  /** Field-specific validation errors */
  fieldErrors?: Record<string, string[]>;
}

/**
 * Paginated API response
 */
export interface PaginatedResponse<T> {
  /** Array of results */
  data: T[];
  /** Pagination metadata */
  pagination: PaginationMetadata;
}

/**
 * Pagination metadata
 */
export interface PaginationMetadata {
  /** Current page number (1-based) */
  page: number;
  /** Results per page */
  pageSize: number;
  /** Total number of pages */
  totalPages: number;
  /** Total number of results */
  totalCount: number;
  /** Whether there's a next page */
  hasNext: boolean;
  /** Whether there's a previous page */
  hasPrevious: boolean;
}

/**
 * Standard pagination query parameters
 */
export interface PaginationParams {
  /** Page number (1-based) */
  page?: number;
  /** Results per page (default: 20, max: 100) */
  pageSize?: number;
  /** Sort field */
  sortBy?: string;
  /** Sort order */
  sortOrder?: 'asc' | 'desc';
}

// ============================================================================
// AUTHENTICATION API TYPES
// ============================================================================

/**
 * Sign up request
 */
export interface SignUpRequest {
  email: string;
  password: string;
  username: string;
  displayName: string;
  gradeLevel: number;
}

/**
 * Sign up response
 */
export interface SignUpResponse {
  user: UserProfile;
  session: {
    accessToken: string;
    refreshToken: string;
    expiresAt: string;
  };
}

/**
 * Login request
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Login response
 */
export interface LoginResponse {
  user: UserProfile;
  session: {
    accessToken: string;
    refreshToken: string;
    expiresAt: string;
  };
}

/**
 * Logout request (empty body, session from headers)
 */
export interface LogoutRequest {
  // Session handled via Authorization header
}

/**
 * Refresh token request
 */
export interface RefreshTokenRequest {
  refreshToken: string;
}

/**
 * Refresh token response
 */
export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
}

// ============================================================================
// USER/PROFILE API TYPES
// ============================================================================

/**
 * Get profile request (userId from session)
 */
export interface GetProfileRequest {
  includeStats?: boolean;
}

/**
 * Get profile response
 */
export type GetProfileResponse = UserProfile | UserProfileWithStats;

/**
 * Update profile request
 */
export interface UpdateProfileRequest {
  displayName?: string;
  username?: string;
  avatarUrl?: string | null;
  gradeLevel?: number;
}

/**
 * Update profile response
 */
export type UpdateProfileResponse = UserProfile;

/**
 * Get user statistics request
 */
export interface GetUserStatsRequest {
  userId: string;
  periodStart?: string;
  periodEnd?: string;
}

/**
 * Get user statistics response
 */
export interface GetUserStatsResponse {
  totalLessons: number;
  completedLessons: number;
  totalExercises: number;
  correctExercises: number;
  totalPoints: number;
  currentStreak: number;
  longestStreak: number;
  averageScore: number;
  totalTimeSpent: number;
  achievementsUnlocked: number;
}

// ============================================================================
// LESSON API TYPES
// ============================================================================

/**
 * Get lessons request
 */
export interface GetLessonsRequest extends PaginationParams {
  gradeLevel?: number;
  topic?: string;
  difficulty?: string;
  isActive?: boolean;
  includeProgress?: boolean;
}

/**
 * Get lessons response
 */
export type GetLessonsResponse = PaginatedResponse<LessonWithProgress>;

/**
 * Get lesson by ID request
 */
export interface GetLessonRequest {
  lessonId: number;
  includeExercises?: boolean;
  includeProgress?: boolean;
}

/**
 * Get lesson by ID response
 */
export type GetLessonResponse = Lesson | LessonWithProgress | LessonWithExercises;

/**
 * Start lesson request
 */
export interface StartLessonRequest {
  lessonId: number;
}

/**
 * Start lesson response
 */
export interface StartLessonResponse {
  sessionId: string;
  lesson: LessonWithExercises;
  progress: LessonProgress;
}

/**
 * Complete lesson request
 */
export interface CompleteLessonRequest {
  lessonId: number;
  sessionId: string;
  score: number;
  stars: number;
  pointsEarned: number;
  timeTaken: number;
  exerciseResults: {
    exerciseId: number;
    isCorrect: boolean;
    pointsEarned: number;
    timeTaken: number;
    hintsUsed: number;
  }[];
}

/**
 * Complete lesson response
 */
export interface CompleteLessonResponse {
  progress: LessonProgress;
  result: LessonSessionResult;
  achievementsUnlocked: Achievement[];
  newTotalPoints: number;
  newStreak: number;
}

/**
 * Get lesson progress request
 */
export interface GetLessonProgressRequest {
  lessonId: number;
}

/**
 * Get lesson progress response
 */
export type GetLessonProgressResponse = LessonProgress | null;

// ============================================================================
// EXERCISE API TYPES
// ============================================================================

/**
 * Submit exercise answer request
 */
export interface SubmitExerciseRequest {
  exerciseId: number;
  answerGiven: unknown;
  timeTaken: number;
  hintsUsed: number;
  sessionId: string;
}

/**
 * Submit exercise answer response
 */
export interface SubmitExerciseResponse extends ExerciseCheckResult {
  /** Updated session state */
  nextExerciseId?: number;
  /** Whether this was the last exercise */
  isLastExercise: boolean;
}

/**
 * Get exercise hint request
 */
export interface GetExerciseHintRequest {
  exerciseId: number;
  hintIndex: number;
}

/**
 * Get exercise hint response
 */
export interface GetExerciseHintResponse {
  hint: string;
  hintsRemaining: number;
}

// ============================================================================
// ACHIEVEMENT API TYPES
// ============================================================================

/**
 * Get achievements request
 */
export interface GetAchievementsRequest {
  isActive?: boolean;
  category?: string;
  includeProgress?: boolean;
}

/**
 * Get achievements response
 */
export type GetAchievementsResponse = Achievement[] | AchievementWithStatus[];

/**
 * Get user achievements request
 */
export interface GetUserAchievementsRequest {
  unlockedOnly?: boolean;
}

/**
 * Get user achievements response
 */
export interface GetUserAchievementsResponse {
  achievements: AchievementWithStatus[];
  totalAchievements: number;
  unlockedAchievements: number;
  totalPoints: number;
}

/**
 * Check achievement unlock request (internal)
 */
export interface CheckAchievementUnlockRequest {
  userId: string;
  achievementId: number;
}

/**
 * Check achievement unlock response
 */
export interface CheckAchievementUnlockResponse {
  canUnlock: boolean;
  progress: number;
  currentValue: number;
  requiredValue: number;
}

// ============================================================================
// ANALYTICS API TYPES
// ============================================================================

/**
 * Get dashboard data request
 */
export interface GetDashboardRequest {
  gradeLevel: number;
}

/**
 * Get dashboard data response
 */
export interface GetDashboardResponse {
  profile: UserProfileWithStats;
  recentLessons: LessonWithProgress[];
  suggestedLessons: LessonWithProgress[];
  recentAchievements: UserAchievement[];
  stats: {
    todayPoints: number;
    weekPoints: number;
    currentStreak: number;
    lessonsCompleted: number;
  };
}

/**
 * Get leaderboard request
 */
export interface GetLeaderboardRequest extends PaginationParams {
  gradeLevel?: number;
  period?: 'all_time' | 'monthly' | 'weekly';
}

/**
 * Get leaderboard response
 */
export interface GetLeaderboardResponse extends PaginatedResponse<LeaderboardEntry> {
  currentUserRank?: number;
}

/**
 * Leaderboard entry
 */
export interface LeaderboardEntry {
  rank: number;
  userId: string;
  displayName: string;
  avatarUrl: string | null;
  points: number;
  lessonsCompleted: number;
  streakDays: number;
}

// ============================================================================
// ERROR CODES
// ============================================================================

/**
 * Standard API error codes
 */
export enum ApiErrorCode {
  // Authentication errors (401)
  UNAUTHORIZED = 'UNAUTHORIZED',
  INVALID_CREDENTIALS = 'INVALID_CREDENTIALS',
  SESSION_EXPIRED = 'SESSION_EXPIRED',
  
  // Authorization errors (403)
  FORBIDDEN = 'FORBIDDEN',
  INSUFFICIENT_PERMISSIONS = 'INSUFFICIENT_PERMISSIONS',
  
  // Not found errors (404)
  NOT_FOUND = 'NOT_FOUND',
  USER_NOT_FOUND = 'USER_NOT_FOUND',
  LESSON_NOT_FOUND = 'LESSON_NOT_FOUND',
  EXERCISE_NOT_FOUND = 'EXERCISE_NOT_FOUND',
  ACHIEVEMENT_NOT_FOUND = 'ACHIEVEMENT_NOT_FOUND',
  
  // Validation errors (400)
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  INVALID_INPUT = 'INVALID_INPUT',
  INVALID_EXERCISE_ANSWER = 'INVALID_EXERCISE_ANSWER',
  
  // Conflict errors (409)
  CONFLICT = 'CONFLICT',
  USERNAME_TAKEN = 'USERNAME_TAKEN',
  EMAIL_TAKEN = 'EMAIL_TAKEN',
  
  // Business logic errors (422)
  LESSON_LOCKED = 'LESSON_LOCKED',
  LESSON_INACTIVE = 'LESSON_INACTIVE',
  ACHIEVEMENT_ALREADY_UNLOCKED = 'ACHIEVEMENT_ALREADY_UNLOCKED',
  INVALID_SESSION = 'INVALID_SESSION',
  
  // Server errors (500)
  INTERNAL_ERROR = 'INTERNAL_ERROR',
  DATABASE_ERROR = 'DATABASE_ERROR',
  EXTERNAL_SERVICE_ERROR = 'EXTERNAL_SERVICE_ERROR',
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

/**
 * Helper to create success response
 */
export function createSuccessResponse<T>(data: T, message?: string): ApiResponse<T> {
  return {
    success: true,
    data,
    message,
  };
}

/**
 * Helper to create error response
 */
export function createErrorResponse(
  code: ApiErrorCode | string,
  message: string,
  details?: Record<string, unknown>,
  fieldErrors?: Record<string, string[]>
): ApiResponse<never> {
  return {
    success: false,
    error: {
      code,
      message,
      details,
      fieldErrors,
    },
  };
}

/**
 * Helper to create paginated response
 */
export function createPaginatedResponse<T>(
  data: T[],
  page: number,
  pageSize: number,
  totalCount: number
): PaginatedResponse<T> {
  const totalPages = Math.ceil(totalCount / pageSize);
  
  return {
    data,
    pagination: {
      page,
      pageSize,
      totalPages,
      totalCount,
      hasNext: page < totalPages,
      hasPrevious: page > 1,
    },
  };
}
