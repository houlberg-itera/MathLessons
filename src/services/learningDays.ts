/**
 * Learning Days Service
 * 
 * Helper functions for interacting with the Learning Days system
 * Migration 006 - Issue #35
 * 
 * @module services/learningDays
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { 
  DbLearningActivityDay, 
  DbLearningDaysSummary, 
  DbActivityStats 
} from '@/types/database.types';

// ============================================================================
// CORE FUNCTIONS
// ============================================================================

/**
 * Record daily learning activity for a user
 * 
 * Call this after a user completes an exercise or lesson.
 * Automatically handles:
 * - UPSERT (creates new or updates existing record for today)
 * - Incrementing counters (exercises, lessons, stars)
 * - Updating total_learning_days counter (via trigger)
 * - Setting last_activity_date
 * 
 * @param supabase - Supabase client instance
 * @param userId - User UUID
 * @param activity - Activity details
 * @returns Promise with success/error
 * 
 * @example
 * // After user completes an exercise
 * await recordDailyActivity(supabase, userId, {
 *   exercises: 1,
 *   lessons: 0,
 *   stars: 2
 * });
 * 
 * // After user completes a lesson
 * await recordDailyActivity(supabase, userId, {
 *   exercises: 0,
 *   lessons: 1,
 *   stars: 3
 * });
 */
export async function recordDailyActivity(
  supabase: SupabaseClient,
  userId: string,
  activity: {
    exercises?: number;
    lessons?: number;
    stars?: number;
    activityDate?: string; // YYYY-MM-DD format, defaults to today
  }
) {
  const { exercises = 0, lessons = 0, stars = 0, activityDate } = activity;
  
  // Use provided date or today's date in YYYY-MM-DD format
  const dateStr = activityDate || new Date().toISOString().split('T')[0];
  
  const { data, error } = await supabase.rpc('record_daily_activity', {
    p_user_id: userId,
    p_exercises: exercises,
    p_lessons: lessons,
    p_stars: stars,
    p_activity_date: dateStr
  });
  
  if (error) {
    console.error('Error recording daily activity:', error);
    return { success: false, error };
  }
  
  return { success: true, data };
}

/**
 * Get total learning days for a user
 * 
 * Returns the count of unique dates when user had any learning activity.
 * This is recalculated on the fly from learning_activity_days table.
 * 
 * For better performance, prefer reading from profiles.total_learning_days
 * instead (unless you need real-time accuracy).
 * 
 * @param supabase - Supabase client instance
 * @param userId - User UUID
 * @returns Promise with learning days count
 * 
 * @example
 * const { days, error } = await getTotalLearningDays(supabase, userId);
 * console.log(`Total learning days: ${days}`);
 */
export async function getTotalLearningDays(
  supabase: SupabaseClient,
  userId: string
): Promise<{ days: number | null; error: any }> {
  const { data, error } = await supabase.rpc('get_total_learning_days', {
    p_user_id: userId
  });
  
  if (error) {
    console.error('Error getting total learning days:', error);
    return { days: null, error };
  }
  
  return { days: data as number, error: null };
}

/**
 * Update learning days counter in profiles table
 * 
 * Recalculates total_learning_days from learning_activity_days and updates
 * the profiles table. This is normally done automatically by triggers,
 * but can be called manually if needed.
 * 
 * @param supabase - Supabase client instance
 * @param userId - User UUID
 * @returns Promise with updated count
 * 
 * @example
 * const { count, error } = await updateLearningDaysCounter(supabase, userId);
 */
export async function updateLearningDaysCounter(
  supabase: SupabaseClient,
  userId: string
): Promise<{ count: number | null; error: any }> {
  const { data, error } = await supabase.rpc('update_learning_days_counter', {
    p_user_id: userId
  });
  
  if (error) {
    console.error('Error updating learning days counter:', error);
    return { count: null, error };
  }
  
  return { count: data as number, error: null };
}

/**
 * Get array of active dates for calendar visualization
 * 
 * Returns dates (in YYYY-MM-DD format) when user had activity within
 * the specified time period. Perfect for highlighting active days in a calendar.
 * 
 * @param supabase - Supabase client instance
 * @param userId - User UUID
 * @param days - Number of days to look back (default: 30)
 * @returns Promise with array of date strings
 * 
 * @example
 * // Get last 30 days
 * const { dates, error } = await getLearningCalendar(supabase, userId);
 * // dates = ['2026-02-25', '2026-02-24', '2026-02-22', ...]
 * 
 * // Get last 7 days
 * const { dates, error } = await getLearningCalendar(supabase, userId, 7);
 */
export async function getLearningCalendar(
  supabase: SupabaseClient,
  userId: string,
  days: number = 30
): Promise<{ dates: string[] | null; error: any }> {
  const { data, error } = await supabase.rpc('get_learning_streak_calendar', {
    p_user_id: userId,
    p_days: days
  });
  
  if (error) {
    console.error('Error getting learning calendar:', error);
    return { dates: null, error };
  }
  
  return { dates: (data as string[]) || [], error: null };
}

/**
 * Get comprehensive activity statistics for a user
 * 
 * Returns detailed analytics including:
 * - Total learning days (all-time)
 * - Recent activity (last N days)
 * - Exercise/lesson/star counts
 * - Averages and trends
 * - Most active date and gaps
 * 
 * @param supabase - Supabase client instance
 * @param userId - User UUID
 * @param days - Days to include in "recent" calculations (default: 30)
 * @returns Promise with activity statistics
 * 
 * @example
 * const { stats, error } = await getActivityStats(supabase, userId);
 * console.log(`Learning Days: ${stats.total_days}`);
 * console.log(`Last 30 Days: ${stats.days_last_30}`);
 * console.log(`Avg per Day: ${stats.avg_exercises_per_day}`);
 */
export async function getActivityStats(
  supabase: SupabaseClient,
  userId: string,
  days: number = 30
): Promise<{ stats: DbActivityStats | null; error: any }> {
  const { data, error } = await supabase.rpc('get_activity_stats', {
    p_user_id: userId,
    p_days: days
  });
  
  if (error) {
    console.error('Error getting activity stats:', error);
    return { stats: null, error };
  }
  
  // Database function returns single row, extract first element
  const stats = Array.isArray(data) && data.length > 0 ? data[0] : data;
  
  return { stats: stats as DbActivityStats, error: null };
}

// ============================================================================
// QUERY HELPERS
// ============================================================================

/**
 * Get user's learning days from profile (fast)
 * 
 * Reads the cached total_learning_days value from profiles table.
 * This is faster than calling get_total_learning_days() function.
 * 
 * @param supabase - Supabase client instance
 * @param userId - User UUID
 * @returns Promise with learning days and last activity date
 * 
 * @example
 * const { profile, error } = await getUserLearningDays(supabase, userId);
 * console.log(`${profile.total_learning_days} days`);
 * console.log(`Last active: ${profile.last_activity_date}`);
 */
export async function getUserLearningDays(
  supabase: SupabaseClient,
  userId: string
) {
  const { data, error } = await supabase
    .from('profiles')
    .select('total_learning_days, last_activity_date')
    .eq('id', userId)
    .single();
  
  if (error) {
    console.error('Error getting user learning days:', error);
    return { profile: null, error };
  }
  
  return { 
    profile: {
      total_learning_days: data.total_learning_days,
      last_activity_date: data.last_activity_date
    }, 
    error: null 
  };
}

/**
 * Get learning days summary for multiple users or leaderboard
 * 
 * Queries the learning_days_summary view which includes aggregated stats.
 * Perfect for leaderboards, class dashboards, or analytics.
 * 
 * @param supabase - Supabase client instance
 * @param options - Query options (grade level, limit, order)
 * @returns Promise with array of user summaries
 * 
 * @example
 * // Top 10 learners
 * const { summaries, error } = await getLearningDaysSummaries(supabase, {
 *   orderBy: 'total_learning_days',
 *   limit: 10
 * });
 * 
 * // Grade 3 students, most active last week
 * const { summaries, error } = await getLearningDaysSummaries(supabase, {
 *   gradeLevel: 3,
 *   orderBy: 'days_last_week',
 *   limit: 20
 * });
 */
export async function getLearningDaysSummaries(
  supabase: SupabaseClient,
  options: {
    gradeLevel?: number;
    orderBy?: keyof DbLearningDaysSummary;
    ascending?: boolean;
    limit?: number;
  } = {}
) {
  const { gradeLevel, orderBy = 'total_learning_days', ascending = false, limit = 10 } = options;
  
  let query = supabase
    .from('learning_days_summary')
    .select('*');
  
  if (gradeLevel) {
    query = query.eq('grade_level', gradeLevel);
  }
  
  query = query
    .order(orderBy, { ascending })
    .limit(limit);
  
  const { data, error } = await query;
  
  if (error) {
    console.error('Error getting learning days summaries:', error);
    return { summaries: null, error };
  }
  
  return { summaries: data as DbLearningDaysSummary[], error: null };
}

/**
 * Get recent activity days for a user
 * 
 * Retrieve detailed activity records for specific date range.
 * Useful for showing "what did I do on this day?" details.
 * 
 * @param supabase - Supabase client instance
 * @param userId - User UUID
 * @param days - Number of days to look back (default: 7)
 * @returns Promise with array of activity day records
 * 
 * @example
 * const { activities, error } = await getRecentActivityDays(supabase, userId, 7);
 * activities.forEach(day => {
 *   console.log(`${day.activity_date}: ${day.exercises_completed} exercises`);
 * });
 */
export async function getRecentActivityDays(
  supabase: SupabaseClient,
  userId: string,
  days: number = 7
) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  const startDateStr = startDate.toISOString().split('T')[0];
  
  const { data, error } = await supabase
    .from('learning_activity_days')
    .select('*')
    .eq('user_id', userId)
    .gte('activity_date', startDateStr)
    .order('activity_date', { ascending: false });
  
  if (error) {
    console.error('Error getting recent activity days:', error);
    return { activities: null, error };
  }
  
  return { activities: data as DbLearningActivityDay[], error: null };
}

// ============================================================================
// UTILITY HELPERS
// ============================================================================

/**
 * Check if user was active today
 * 
 * @param supabase - Supabase client instance
 * @param userId - User UUID
 * @returns Promise with boolean indicating if user was active today
 */
export async function wasActiveToday(
  supabase: SupabaseClient,
  userId: string
): Promise<{ active: boolean; error: any }> {
  const today = new Date().toISOString().split('T')[0];
  
  const { data, error } = await supabase
    .from('learning_activity_days')
    .select('id')
    .eq('user_id', userId)
    .eq('activity_date', today)
    .single();
  
  if (error && error.code !== 'PGRST116') { // PGRST116 = no rows returned
    console.error('Error checking today activity:', error);
    return { active: false, error };
  }
  
  return { active: !!data, error: null };
}

/**
 * Get current week activity summary
 * 
 * Returns activity for each day of the current week (Monday-Sunday)
 * 
 * @param supabase - Supabase client instance
 * @param userId - User UUID
 * @returns Promise with week summary
 */
export async function getWeekSummary(
  supabase: SupabaseClient,
  userId: string
) {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const monday = new Date(now);
  monday.setDate(now.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
  const mondayStr = monday.toISOString().split('T')[0];
  
  const { data, error } = await supabase
    .from('learning_activity_days')
    .select('*')
    .eq('user_id', userId)
    .gte('activity_date', mondayStr)
    .order('activity_date', { ascending: true });
  
  if (error) {
    console.error('Error getting week summary:', error);
    return { weekData: null, error };
  }
  
  return { weekData: data as DbLearningActivityDay[], error: null };
}

/**
 * Format learning days for display
 * 
 * @param days - Number of learning days
 * @param locale - Locale for formatting (default: 'da')
 * @returns Formatted string
 * 
 * @example
 * formatLearningDays(42, 'da') // "42 læringsdage"
 * formatLearningDays(1, 'en') // "1 learning day"
 */
export function formatLearningDays(days: number, locale: 'da' | 'en' = 'da'): string {
  if (locale === 'da') {
    return days === 1 ? `${days} læringsdag` : `${days} læringsdage`;
  }
  return days === 1 ? `${days} learning day` : `${days} learning days`;
}
