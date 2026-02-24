import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import WelcomeHeader from '@/components/dashboard/WelcomeHeader';
import QuickStats from '@/components/dashboard/QuickStats';
import LessonGrid from '@/components/dashboard/LessonGrid';
import type { Grade } from '@/types';

// Mock data for user progress - would come from database
const mockUserData = {
  name: 'Emma',
  points: 1234,
  streak: 7,
  lessonsCompleted: 2,
  badgesEarned: 3,
};

interface PageProps {
  params: Promise<{
    grade: string;
  }>;
}

/**
 * Grade Dashboard Page (Server Component)
 * Fetches lesson data and renders grade-specific dashboard
 * Currently supports Grade 1 with full design implementation
 */
export default async function GradePage({ params }: PageProps) {
  const { grade } = await params;
  const gradeNum = parseInt(grade);
  
  // Validate grade number
  if (isNaN(gradeNum) || gradeNum < 1 || gradeNum > 5) {
    notFound();
  }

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
    .eq('grade_level', gradeNum)
    .eq('is_active', true)
    .order('order_num', { ascending: true });

  if (lessonsError) {
    console.error('Error fetching lessons:', lessonsError);
  }

  const dbLessons = lessons || [];

  // For Grade 1, use the new dashboard design
  if (gradeNum === 1) {
    // Combine lesson data with mock progress data
    const lessonsWithProgress = dbLessons.map((lesson) => ({
      ...lesson,
      progress: 0, // TODO: Fetch from user_progress table
      starsEarned: 0, // TODO: Fetch from user_progress table
      isLocked: false, // TODO: Implement lesson locking logic
    }));

    return (
      <div className="min-h-screen bg-grade1-bg">
        {/* Back Navigation */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 md:px-8 py-4">
            <Link
              href="/auth/select-profile"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-grade1-primary transition-colors font-body focus:outline-none focus:ring-4 focus:ring-grade1-primary/30 rounded-lg px-2 py-1"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Profile Selection</span>
            </Link>
          </div>
        </div>

        {/* Main Dashboard Content */}
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-8">
          {/* Welcome Header with name, points, and streak */}
          <WelcomeHeader
            name={mockUserData.name}
            points={mockUserData.points}
            streak={mockUserData.streak}
            gradeLevel={1}
          />

          {/* Quick Stats: Lessons completed, points, badges */}
          <QuickStats
            lessonsCompleted={mockUserData.lessonsCompleted}
            totalPoints={mockUserData.points}
            badgesEarned={mockUserData.badgesEarned}
          />

          {/* Lesson Grid */}
          <LessonGrid
            lessons={lessonsWithProgress}
            gradeLevel={1}
          />
        </div>
      </div>
    );
  }

  // For Grade 3, use similar dashboard design if we have database lessons
  if (gradeNum === 3 && dbLessons.length > 0) {
    const lessonsWithProgress = dbLessons.map((lesson) => ({
      ...lesson,
      progress: 0,
      starsEarned: 0,
      isLocked: false,
    }));

    return (
      <div className="min-h-screen bg-grade1-bg">
        {/* Back Navigation */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 md:px-8 py-4">
            <Link
              href="/auth/select-profile"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-grade1-primary transition-colors font-body focus:outline-none focus:ring-4 focus:ring-grade1-primary/30 rounded-lg px-2 py-1"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Tilbage til profilvalg</span>
            </Link>
          </div>
        </div>

        {/* Main Dashboard Content */}
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-8">
          <WelcomeHeader
            name={mockUserData.name}
            points={mockUserData.points}
            streak={mockUserData.streak}
            gradeLevel={3}
          />

          <QuickStats
            lessonsCompleted={mockUserData.lessonsCompleted}
            totalPoints={mockUserData.points}
            badgesEarned={mockUserData.badgesEarned}
          />

          <LessonGrid
            lessons={lessonsWithProgress}
            gradeLevel={3}
          />
        </div>
      </div>
    );
  }

  // For other grades, use the old simple layout (to be updated later)
  const gradeData = {
    2: {
      title: 'Grade 2 Math',
      color: 'grade2',
      lessons: [
        { id: 1, title: 'Numbers to 100', status: 'available', stars: 0 },
        { id: 2, title: 'Two-Digit Addition', status: 'locked', stars: 0 },
        { id: 3, title: 'Place Value', status: 'locked', stars: 0 },
      ],
    },
    3: {
      title: 'Grade 3 Math',
      color: 'grade3',
      lessons: [
        { id: 1, title: 'Multiplication Tables', status: 'available', stars: 0 },
        { id: 2, title: 'Division Basics', status: 'locked', stars: 0 },
        { id: 3, title: 'Introduction to Fractions', status: 'locked', stars: 0 },
      ],
    },
    4: {
      title: 'Grade 4 Math',
      color: 'grade4',
      lessons: [
        { id: 1, title: 'Multi-Digit Multiplication', status: 'available', stars: 0 },
        { id: 2, title: 'Long Division', status: 'locked', stars: 0 },
        { id: 3, title: 'Decimals', status: 'locked', stars: 0 },
      ],
    },
    5: {
      title: 'Grade 5 Math',
      color: 'grade5',
      lessons: [
        { id: 1, title: 'Advanced Fractions', status: 'available', stars: 0 },
        { id: 2, title: 'Volume & Area', status: 'locked', stars: 0 },
        { id: 3, title: 'Coordinate Plane', status: 'locked', stars: 0 },
      ],
    },
  };

  const data = gradeData[gradeNum as keyof typeof gradeData];

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <Link 
            href="/auth/select-profile"
            className="inline-flex items-center gap-2 text-brand-blue hover:text-blue-600 mb-6 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Profile Selection
          </Link>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-5xl font-bold mb-2 text-gray-900">
                {data.title}
              </h1>
              <p className="text-xl text-gray-600">
                Choose a lesson to begin your adventure!
              </p>
            </div>
            
            {/* Progress Summary */}
            <div className="hidden md:flex gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-blue">0</div>
                <div className="text-sm text-gray-600">Lessons Done</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-warning">0</div>
                <div className="text-sm text-gray-600">Stars Earned</div>
              </div>
            </div>
          </div>
        </div>

        {/* Lessons Grid - Simple version for grades 2-5 */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.lessons.map((lesson: any) => (
            <SimpleLessonCard 
              key={lesson.id}
              grade={gradeNum}
              lesson={lesson}
              color={data.color}
            />
          ))}
        </div>

        {/* Coming Soon */}
        <div className="mt-12 text-center">
          <div className="bg-white rounded-2xl shadow-card p-8 max-w-2xl mx-auto">
            <h2 className="font-display text-2xl font-bold mb-3 text-gray-900">
              More Lessons Coming Soon! 🚀
            </h2>
            <p className="text-gray-600">
              We're adding new lessons every week. Complete the available lessons to unlock more!
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

// Simple lesson card for grades 2-5 (will be upgraded later)
function SimpleLessonCard({ grade, lesson, color }: any) {
  const isLocked = lesson.status === 'locked';
  const isCompleted = lesson.status === 'completed';

  return (
    <div className={`bg-white rounded-2xl shadow-card hover:shadow-float transition-all p-6 ${
      isLocked ? 'opacity-60' : 'hover:scale-105'
    }`}>
      {/* Lesson Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-display text-xl font-bold text-gray-900 mb-1">
            {lesson.title}
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Lesson {lesson.id}</span>
          </div>
        </div>
        
        {isCompleted && (
          <div className="flex items-center gap-1 text-warning">
            {[...Array(lesson.stars)].map((_: any, i: number) => (
              <span key={i}>⭐</span>
            ))}
          </div>
        )}
      </div>

      {/* Progress or Lock */}
      {isLocked ? (
        <div className="text-center py-4">
          <div className="text-4xl mb-2">🔒</div>
          <p className="text-sm text-gray-600">
            Complete previous lessons to unlock
          </p>
        </div>
      ) : (
        <div>
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">Progress</span>
              <span className="font-semibold text-brand-blue">0%</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-brand-blue" style={{ width: '0%' }}></div>
            </div>
          </div>

          <Link
            href={`/lesson/${lesson.id}`}
            className="block w-full text-center py-3 px-6 bg-brand-blue text-white rounded-xl font-semibold hover:bg-blue-600 transition-colors"
          >
            Start Lesson
          </Link>
        </div>
      )}
    </div>
  );
}

// Generate static paths for all grades
export function generateStaticParams() {
  return [
    { grade: '1' },
    { grade: '2' },
    { grade: '3' },
    { grade: '4' },
    { grade: '5' },
  ];
}
