import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import WelcomeHeader from '@/components/dashboard/WelcomeHeader';
import QuickStats from '@/components/dashboard/QuickStats';
import LessonGrid from '@/components/dashboard/LessonGrid';
import SkillsOverview from '@/components/dashboard/SkillsOverview';

// Mock data for user progress - TODO: Replace with Supabase queries
const mockUserData = {
  name: 'Emma',
  skillsMastered: 0, // Will be fetched from database (Issue #36)
  learningDays: 7, // Replaced streak with learning days (Issue #35)
  lessonsCompleted: 2,
  badgesEarned: 3,
};

/**
 * Grade 1 Dashboard Page (Server Component) - Nordic Design
 * 
 * Features:
 * - Personalized welcome header with skills mastered and learning days
 * - Skills overview section showing progress by category
 * - Quick stats showing progress overview
 * - Lesson grid with progress tracking
 * - Nordic design system (muted colors, minimal design)
 * - Full Danish language support
 * 
 * Design: Based on NORDIC_COMPONENT_SPECS.md
 * Updated for Issue #36: Skills Mastery System
 */
export default async function Grade1Page() {
  const cookieStore = await cookies();

  const supabase = createServerClient(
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

  // Fetch lessons from database
  const { data: lessons, error: lessonsError } = await supabase
    .from('lessons')
    .select('*')
    .eq('grade_level', 1)
    .eq('is_active', true)
    .order('order_num', { ascending: true });

  if (lessonsError) {
    console.error('Error fetching lessons:', lessonsError);
  }

  const dbLessons = lessons || [];

  // Combine lesson data with mock progress data
  const lessonsWithProgress = dbLessons.map((lesson) => ({
    ...lesson,
    progress: 0, // TODO: Fetch from user_progress table
    starsEarned: 0, // TODO: Fetch from user_progress table
    isLocked: false, // TODO: Implement lesson locking logic
  }));

  return (
    <div className="min-h-screen bg-grade1Nordic-snow">
      {/* Back Navigation */}
      <div className="bg-grade1Nordic-birch border-b border-grade1Nordic-mist">
        <div className="max-w-6xl mx-auto px-8 md:px-12 py-5">
          <Link
            href="/auth/select-profile"
            className="inline-flex items-center gap-2 text-grade1Nordic-stone hover:text-grade1Nordic-blue transition-colors font-normal focus:outline-none focus:ring-4 focus:ring-grade1Nordic-blue/30 rounded-lg px-3 py-2"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Tilbage til profilvalg</span>
          </Link>
        </div>
      </div>

      {/* Main Dashboard Content */}
      <div className="max-w-6xl mx-auto px-8 md:px-12 py-12 md:py-16">
        {/* Welcome Header with name, skills mastered, and learning days */}
        <WelcomeHeader
          name={mockUserData.name}
          skillsMastered={mockUserData.skillsMastered}
          learningDays={mockUserData.learningDays}
          gradeLevel={1}
        />

        {/* Quick Stats: Lessons completed, points, badges */}
        <QuickStats
          lessonsCompleted={mockUserData.lessonsCompleted}
          totalPoints={0}
          badgesEarned={mockUserData.badgesEarned}
        />

        {/* Skills Overview - Shows user's skills grouped by category (Issue #36) */}
        <SkillsOverview />

        {/* Lesson Grid */}
        <LessonGrid
          lessons={lessonsWithProgress}
          gradeLevel={1}
        />
      </div>
    </div>
  );
}

/**
 * Metadata for the page
 */
export const metadata = {
  title: '1. klasse matematik - MathLessons',
  description: 'Interaktive matematiklektioner til elever i 1. klasse. Lær at tælle, addere, subtrahere og udforske former!',
};
