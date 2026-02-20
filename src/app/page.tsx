import Link from 'next/link';
import { Rocket, Star, BookOpen, Award } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-blue via-brand-purple to-purple-600 text-white">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-display text-5xl font-bold sm:text-6xl lg:text-7xl mb-6 animate-float">
              Welcome to MathLessons! 🎉
            </h1>
            <p className="font-body text-xl sm:text-2xl mb-8 max-w-3xl mx-auto">
              Learn math through fun, interactive exercises designed just for you!
            </p>
            <p className="font-body text-lg mb-12 opacity-90">
              Perfect for Grades 1-5 • Ages 6-11
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/grade-select"
                className="inline-flex items-center justify-center gap-2 bg-white text-brand-blue px-8 py-4 rounded-xl text-lg font-semibold hover:scale-105 transition-transform shadow-lg"
              >
                <Rocket className="w-5 h-5" />
                Start Learning
              </Link>
              <Link 
                href="/about"
                className="inline-flex items-center justify-center gap-2 bg-brand-purple/30 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-brand-purple/40 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="font-display text-4xl font-bold text-center mb-4 text-gray-900">
          Why Kids Love MathLessons
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Making math fun, one problem at a time!
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard
            icon={<Star className="w-12 h-12 text-grade1-primary" />}
            title="Fun & Engaging"
            description="Colorful, interactive exercises that make learning feel like playing!"
          />
          <FeatureCard
            icon={<BookOpen className="w-12 h-12 text-grade2-primary" />}
            title="Grade-Specific"
            description="Lessons tailored perfectly for each grade from 1st to 5th."
          />
          <FeatureCard
            icon={<Award className="w-12 h-12 text-grade3-primary" />}
            title="Earn Rewards"
            description="Collect points, stars, and badges as you master new skills!"
          />
          <FeatureCard
            icon={<Rocket className="w-12 h-12 text-grade4-primary" />}
            title="Track Progress"
            description="Watch your skills grow with our easy-to-read progress dashboard."
          />
        </div>
      </section>

      {/* Grade Selection Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-4xl font-bold text-center mb-12 text-gray-900">
            Choose Your Grade
          </h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            <GradeCard grade={1} color="grade1" />
            <GradeCard grade={2} color="grade2" />
            <GradeCard grade={3} color="grade3" />
            <GradeCard grade={4} color="grade4" />
            <GradeCard grade={5} color="grade5" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-brand-blue to-brand-purple text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl font-bold mb-6">
            Ready to Start Your Math Adventure?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of students learning math the fun way!
          </p>
          <Link 
            href="/grade-select"
            className="inline-flex items-center gap-2 bg-white text-brand-blue px-10 py-5 rounded-2xl text-xl font-bold hover:scale-105 transition-transform shadow-xl"
          >
            <Rocket className="w-6 h-6" />
            Get Started Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-lg font-display mb-4">MathLessons</p>
          <p className="text-gray-400">
            Making math fun for kids • Grades 1-5
          </p>
          <p className="text-gray-500 text-sm mt-4">
            © 2026 MathLessons. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-card hover:shadow-float transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="font-display text-xl font-semibold mb-2 text-gray-900">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function GradeCard({ grade, color }: { grade: number; color: string }) {
  const colorClasses = {
    grade1: 'bg-grade1-bg border-grade1-primary text-grade1-primary',
    grade2: 'bg-grade2-bg border-grade2-primary text-grade2-primary',
    grade3: 'bg-grade3-bg border-grade3-primary text-grade3-primary',
    grade4: 'bg-grade4-bg border-grade4-primary text-grade4-primary',
    grade5: 'bg-grade5-bg border-grade5-primary text-grade5-primary',
  };

  return (
    <Link
      href={`/grade/${grade}`}
      className={`${colorClasses[color as keyof typeof colorClasses]} border-4 p-8 rounded-2xl text-center hover:scale-105 transition-transform cursor-pointer shadow-card hover:shadow-float`}
    >
      <div className="font-display text-6xl font-bold mb-2">{grade}</div>
      <div className="font-body text-lg font-semibold">Grade {grade}</div>
    </Link>
  );
}
