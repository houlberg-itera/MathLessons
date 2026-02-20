import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const grades = [
  {
    grade: 1,
    age: '6-7',
    title: 'Grade 1',
    subtitle: 'First Steps in Math',
    topics: ['Counting', 'Addition (0-20)', 'Subtraction (0-20)', 'Shapes'],
    color: 'grade1',
  },
  {
    grade: 2,
    age: '7-8',
    title: 'Grade 2',
    subtitle: 'Building Skills',
    topics: ['Addition (0-100)', 'Subtraction (0-100)', 'Place Value', 'Time'],
    color: 'grade2',
  },
  {
    grade: 3,
    age: '8-9',
    title: 'Grade 3',
    subtitle: 'Growing Confident',
    topics: ['Multiplication', 'Division', 'Fractions', 'Measurement'],
    color: 'grade3',
  },
  {
    grade: 4,
    age: '9-10',
    title: 'Grade 4',
    subtitle: 'Mastering Math',
    topics: ['Multi-digit Multiplication', 'Division', 'Decimals', 'Geometry'],
    color: 'grade4',
  },
  {
    grade: 5,
    age: '10-11',
    title: 'Grade 5',
    subtitle: 'Math Champion',
    topics: ['Advanced Fractions', 'Volume', 'Coordinate Plane', 'Expressions'],
    color: 'grade5',
  },
];

export default function GradeSelectPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-brand-blue hover:text-blue-600 mb-6 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
          
          <h1 className="font-display text-5xl font-bold text-center mb-4 text-gray-900">
            Choose Your Grade
          </h1>
          <p className="text-center text-xl text-gray-600">
            Select your grade level to start your math adventure!
          </p>
        </div>

        {/* Grade Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {grades.map((grade) => (
            <GradeCard key={grade.grade} {...grade} />
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-16 text-center max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-card p-8">
            <h2 className="font-display text-2xl font-bold mb-4 text-gray-900">
              Not sure which grade to choose?
            </h2>
            <p className="text-gray-600 mb-6">
              No worries! You can always switch between grades and explore different topics.
              Our adaptive system will help you learn at your own pace.
            </p>
            <Link 
              href="/about"
              className="text-brand-blue hover:text-blue-600 font-semibold underline"
            >
              Learn more about how it works →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

function GradeCard({ grade, age, title, subtitle, topics, color }: {
  grade: number;
  age: string;
  title: string;
  subtitle: string;
  topics: string[];
  color: string;
}) {
  const colorClasses = {
    grade1: {
      bg: 'bg-grade1-bg',
      border: 'border-grade1-primary',
      text: 'text-grade1-primary',
      button: 'bg-grade1-primary hover:bg-grade1-secondary',
    },
    grade2: {
      bg: 'bg-grade2-bg',
      border: 'border-grade2-primary',
      text: 'text-grade2-primary',
      button: 'bg-grade2-primary hover:bg-grade2-secondary',
    },
    grade3: {
      bg: 'bg-grade3-bg',
      border: 'border-grade3-primary',
      text: 'text-grade3-primary',
      button: 'bg-grade3-primary hover:bg-grade3-secondary',
    },
    grade4: {
      bg: 'bg-grade4-bg',
      border: 'border-grade4-primary',
      text: 'text-grade4-primary',
      button: 'bg-grade4-primary hover:bg-grade4-secondary',
    },
    grade5: {
      bg: 'bg-grade5-bg',
      border: 'border-grade5-primary',
      text: 'text-grade5-primary',
      button: 'bg-grade5-primary hover:bg-grade5-secondary',
    },
  };

  const colors = colorClasses[color as keyof typeof colorClasses];

  return (
    <div className={`${colors.bg} border-4 ${colors.border} rounded-3xl p-8 hover:scale-105 transition-transform shadow-card hover:shadow-float`}>
      {/* Grade Number */}
      <div className={`${colors.text} font-display text-7xl font-bold mb-2 text-center`}>
        {grade}
      </div>
      
      {/* Title & Subtitle */}
      <div className="text-center mb-4">
        <h3 className="font-display text-2xl font-bold text-gray-900 mb-1">{title}</h3>
        <p className="text-gray-600 font-medium">Ages {age}</p>
        <p className={`${colors.text} font-semibold text-lg mt-1`}>{subtitle}</p>
      </div>

      {/* Topics */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-gray-700 mb-2">What you'll learn:</p>
        <ul className="space-y-1">
          {topics.map((topic, index) => (
            <li key={index} className="text-sm text-gray-600 flex items-center gap-2">
              <span className={`${colors.text} text-lg`}>•</span>
              {topic}
            </li>
          ))}
        </ul>
      </div>

      {/* CTA Button */}
      <Link 
        href={`/grade/${grade}`}
        className={`${colors.button} text-white w-full py-3 rounded-xl font-semibold text-lg hover:scale-105 transition-transform shadow-lg flex items-center justify-center`}
      >
        Start Grade {grade}
      </Link>
    </div>
  );
}
