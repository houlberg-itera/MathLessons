import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Trophy, Star } from 'lucide-react';

// This would typically come from a database
const gradeData = {
  1: {
    title: 'Grade 1 Math',
    color: 'grade1',
    lessons: [
      { id: 1, title: 'Counting to 20', status: 'available', stars: 0 },
      { id: 2, title: 'Addition Basics', status: 'locked', stars: 0 },
      { id: 3, title: 'Subtraction Basics', status: 'locked', stars: 0 },
    ],
  },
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

export default function GradePage({ params }: { params: { grade: string } }) {
  const grade = parseInt(params.grade);
  
  if (grade < 1 || grade > 5) {
    notFound();
  }

  const data = gradeData[grade as keyof typeof gradeData];

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <Link 
            href="/grade-select"
            className="inline-flex items-center gap-2 text-brand-blue hover:text-blue-600 mb-6 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Grade Selection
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

        {/* Lessons Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.lessons.map((lesson) => (
            <LessonCard 
              key={lesson.id}
              grade={grade}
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

function LessonCard({ grade, lesson, color }: any) {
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
            <BookOpen className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">Lesson {lesson.id}</span>
          </div>
        </div>
        
        {isCompleted && (
          <div className="flex items-center gap-1 text-warning">
            {[...Array(lesson.stars)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-current" />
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
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '0%' }}></div>
            </div>
          </div>

          <Link
            href={`/grade/${grade}/lesson/${lesson.id}`}
            className="btn-primary w-full justify-center"
          >
            <Trophy className="w-5 h-5" />
            Start Lesson
          </Link>
        </div>
      )}
    </div>
  );
}

export function generateStaticParams() {
  return [
    { grade: '1' },
    { grade: '2' },
    { grade: '3' },
    { grade: '4' },
    { grade: '5' },
  ];
}
