/**
 * Parent Dashboard Page
 * /parent
 */

import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { BarChart3, TrendingUp, Award, Clock } from 'lucide-react';

export default async function ParentDashboard() {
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

  // Check auth
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect('/auth/login');
  }

  const userId = user.id;

  // Get profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  // Get all progress
  const { data: progress } = await supabase
    .from('user_progress')
    .select('*, lessons(*)')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false });

  // Get recent attempts
  const { data: recentAttempts } = await supabase
    .from('exercise_attempts')
    .select('*, exercises(*, lessons(title))')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(10);

  // Calculate stats
  const stats = {
    totalLessons: progress?.filter(p => p.status === 'completed').length || 0,
    totalPoints: profile?.points || 0,
    currentStreak: profile?.streak_days || 0,
    averageScore: progress?.length 
      ? Math.round(progress.reduce((sum, p) => sum + (p.score || 0), 0) / progress.length || 0)
      : 0,
  };

  return (
    <main className="min-h-screen bg-warm-sand p-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-charcoal mb-2">
            📊 For forældre
          </h1>
          <p className="text-stone-600">
            Se {profile?.display_name}s fremskridt og aktivitet
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            icon={<Award className="w-6 h-6" />}
            label="Færdige lektioner"
            value={stats.totalLessons}
            color="bg-blue-100 text-blue-600"
          />
          <StatCard
            icon={<TrendingUp className="w-6 h-6" />}
            label="Gennemsnitsscore"
            value={`${stats.averageScore}%`}
            color="bg-green-100 text-green-600"
          />
          <StatCard
            icon={<BarChart3 className="w-6 h-6" />}
            label="Samlet point"
            value={stats.totalPoints}
            color="bg-yellow-100 text-yellow-600"
          />
          <StatCard
            icon={<Clock className="w-6 h-6" />}
            label="Dages stribe"
            value={stats.currentStreak}
            color="bg-orange-100 text-orange-600"
          />
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            Seneste aktivitet
          </h2>
          
          {recentAttempts && recentAttempts.length > 0 ? (
            <div className="space-y-3">
              {recentAttempts.map((attempt) => (
                <div
                  key={attempt.id}
                  className="flex items-center justify-between p-4 bg-stone-50 rounded-xl"
                >
                  <div className="flex-1">
                    <p className="font-medium text-charcoal">
                      {(attempt.exercises as any)?.lessons?.title || 'Øvelse'}
                    </p>
                    <p className="text-sm text-stone-600">
                      {attempt.is_correct ? '✅ Korrekt' : '❌ Forkert'} · 
                      {' '}{attempt.time_taken}s · 
                      {' '}{attempt.points_earned} point
                    </p>
                  </div>
                  <div className="text-sm text-stone-500">
                    {new Date(attempt.created_at).toLocaleDateString('da-DK')}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-stone-500 text-center py-8">
              Ingen aktivitet endnu
            </p>
          )}
        </div>

        {/* Lesson Progress */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-2xl font-bold text-charcoal mb-4">
            Lektionsfremskridt
          </h2>
          
          {progress && progress.length > 0 ? (
            <div className="space-y-3">
              {progress.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between p-4 bg-stone-50 rounded-xl"
                >
                  <div className="flex-1">
                    <p className="font-medium text-charcoal">
                      {(p.lessons as any)?.title || 'Lektion'}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex gap-1">
                        {[1, 2, 3].map((n) => (
                          <span
                            key={n}
                            className={n <= (p.stars || 0) ? 'text-yellow-500' : 'text-stone-300'}
                          >
                            ⭐
                          </span>
                        ))}
                      </div>
                      <span className="text-sm text-stone-600">
                        {p.score}% · {p.attempts} forsøg
                      </span>
                    </div>
                  </div>
                  <div className="text-sm font-medium">
                    {p.status === 'completed' && '✅ Fuldført'}
                    {p.status === 'in_progress' && '🔄 I gang'}
                    {p.status === 'not_started' && '⏳ Ikke startet'}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-stone-500 text-center py-8">
              Ingen lektioner startet endnu
            </p>
          )}
        </div>

      </div>
    </main>
  );
}

function StatCard({ icon, label, value, color }: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color: string;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-3`}>
        {icon}
      </div>
      <div className="text-3xl font-bold text-charcoal mb-1">{value}</div>
      <div className="text-sm text-stone-600">{label}</div>
    </div>
  );
}
