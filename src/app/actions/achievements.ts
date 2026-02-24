/**
 * Achievements Server Actions
 */

'use server';

import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

/**
 * Create authenticated Supabase client for server actions
 */
async function createAuthenticatedClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Ignore
          }
        },
      },
    }
  );
}

/**
 * Check and unlock achievements for user
 */
export async function checkAndUnlockAchievements() {
  const supabase = await createAuthenticatedClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { newAchievements: [] };

  try {
    // Get user profile
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (!profile) return { newAchievements: [] };

    // Get all active achievements
    const { data: allAchievements } = await supabase
      .from('achievements')
      .select('*')
      .eq('is_active', true);

    if (!allAchievements) return { newAchievements: [] };

    // Get already unlocked achievements
    const { data: unlockedIds } = await supabase
      .from('user_achievements')
      .select('achievement_id')
      .eq('user_id', user.id);

    const alreadyUnlocked = new Set(unlockedIds?.map(u => u.achievement_id) || []);

    // Get user progress stats
    const { data: progressData } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', user.id);

    const completedLessons = progressData?.filter(p => p.status === 'completed').length || 0;
    const perfectLessons = progressData?.filter(p => p.stars === 3).length || 0;

    // Check each achievement
    const newlyUnlocked = [];

    for (const achievement of allAchievements) {
      if (alreadyUnlocked.has(achievement.id)) continue;

      const criteria = achievement.criteria as any;
      let shouldUnlock = false;

      switch (criteria.type) {
        case 'lessons_completed':
          shouldUnlock = completedLessons >= criteria.value;
          break;
        case 'perfect_lesson':
          shouldUnlock = perfectLessons >= criteria.value;
          break;
        case 'total_points':
          shouldUnlock = profile.points >= criteria.value;
          break;
        case 'streak_days':
          shouldUnlock = profile.streak_days >= criteria.value;
          break;
        case 'grade_complete':
          // Check if all lessons in grade completed
          const { data: gradeLessons } = await supabase
            .from('lessons')
            .select('id')
            .eq('grade_level', profile.grade_level);
          const gradeCompleted = gradeLessons?.every(lesson => 
            progressData?.some(p => p.lesson_id === lesson.id && p.status === 'completed')
          );
          shouldUnlock = gradeCompleted || false;
          break;
      }

      if (shouldUnlock) {
        const { error } = await supabase
          .from('user_achievements')
          .insert({
            user_id: user.id,
            achievement_id: achievement.id,
          });

        if (!error) {
          newlyUnlocked.push(achievement);
        }
      }
    }

    return { newAchievements: newlyUnlocked };
  } catch (error) {
    console.error('Check achievements error:', error);
    return { newAchievements: [] };
  }
}

/**
 * Get user's achievements
 */
export async function getUserAchievements() {
  const supabase = await createAuthenticatedClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  try {
    const { data } = await supabase
      .from('user_achievements')
      .select('*, achievements(*)')
      .eq('user_id', user.id)
      .order('unlocked_at', { ascending: false });

    return data;
  } catch (error) {
    console.error('Get achievements error:', error);
    return null;
  }
}
