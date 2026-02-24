import Link from 'next/link';
import { Rocket, Star, BookOpen, Award } from 'lucide-react';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { AuthHeader } from '@/components/ui/AuthHeader';

export default async function HomePage() {
  // Check if user is authenticated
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

  const { data: { user } } = await supabase.auth.getUser();

  return (
    <main className="min-h-screen">
      <AuthHeader user={user} />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-blue via-brand-purple to-purple-600 text-white">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-display text-5xl font-bold sm:text-6xl lg:text-7xl mb-6 animate-float">
              Velkommen til Mattelektioner! 🎉
            </h1>
            <p className="font-body text-xl sm:text-2xl mb-8 max-w-3xl mx-auto">
              Lær matematik gennem sjove, interaktive øvelser designet til dig!
            </p>
            <p className="font-body text-lg mb-12 opacity-90">
              Perfekt til 1.-5. klasse • 6-11 år
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href={user ? "/auth/select-profile" : "/auth/login"}
                className="inline-flex items-center justify-center gap-2 bg-white text-brand-blue px-8 py-4 rounded-xl text-lg font-semibold hover:scale-105 transition-transform shadow-lg"
              >
                <Rocket className="w-5 h-5" />
                {user ? "Gå til mine profiler" : "Kom i gang"}
              </Link>
              <Link 
                href="#hvordan"
                className="inline-flex items-center justify-center gap-2 bg-brand-purple/30 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-brand-purple/40 transition-colors"
              >
                Sådan virker det
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="hvordan" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gradient-to-b from-white to-gray-50">
        <h2 className="font-display text-4xl font-bold text-center mb-4 text-gray-900">
          Sådan kommer I i gang
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Simpel 3-trins proces for forældre og børn
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          <div className="text-center">
            <div className="w-16 h-16 bg-grade1Nordic-blue rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">1</div>
            <h3 className="font-display text-xl font-semibold mb-2 text-gray-900">Forælder opretter konto</h3>
            <p className="text-gray-600">Opret en gratis konto med din e-mail og adgangskode</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-grade1Nordic-green rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">2</div>
            <h3 className="font-display text-xl font-semibold mb-2 text-gray-900">Opret barnets profil</h3>
            <p className="text-gray-600">Tilføj barnets navn, klassetrin og vælg en sjov avatar</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-grade1Nordic-coral rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">3</div>
            <h3 className="font-display text-xl font-semibold mb-2 text-gray-900">Barnet logger ind</h3>
            <p className="text-gray-600">Barnet vælger sin profil og kan begynde at lære matematik!</p>
          </div>
        </div>

        <div className="bg-grade1Nordic-blue/10 border-2 border-grade1Nordic-blue/30 rounded-2xl p-6 max-w-2xl mx-auto">
          <p className="text-center text-gray-700">
            <strong className="text-grade1Nordic-charcoal">💡 Vigtigt:</strong> Børn logger ikke ind med e-mail. 
            De vælger deres profil og kan straks komme i gang med at lære.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="font-display text-4xl font-bold text-center mb-4 text-gray-900">
          Derfor elsker børn Mattelektioner
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Matematik der gør læring sjovt!
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard
            icon={<Star className="w-12 h-12 text-grade1-primary" />}
            title="Sjovt & Engagerende"
            description="Farverige, interaktive øvelser der får læring til at føles som leg!"
          />
          <FeatureCard
            icon={<BookOpen className="w-12 h-12 text-grade2-primary" />}
            title="Klassespecifikt"
            description="Lektioner tilpasset perfekt til hver klasse fra 1. til 5. klasse."
          />
          <FeatureCard
            icon={<Award className="w-12 h-12 text-grade3-primary" />}
            title="Optjen Belønninger"
            description="Saml point, stjerner og badges mens du mestrer nye færdigheder!"
          />
          <FeatureCard
            icon={<Rocket className="w-12 h-12 text-grade4-primary" />}
            title="Følg Fremskridt"
            description="Se dine evner vokse med vores letlæselige dashboard."
          />
        </div>
      </section>

      {/* Grade Selection Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-4xl font-bold text-center mb-12 text-gray-900">
            Vælg din klasse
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
            Klar til at starte dit matematik-eventyr?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            {user ? "Vælg dit barns profil og kom i gang!" : "Kom i gang gratis - ingen kreditkort påkrævet!"}
          </p>
          <Link 
            href={user ? "/auth/select-profile" : "/auth/login"}
            className="inline-flex items-center gap-2 bg-white text-brand-blue px-10 py-5 rounded-2xl text-xl font-bold hover:scale-105 transition-transform shadow-xl"
          >
            <Rocket className="w-6 h-6" />
            {user ? "Vælg profil" : "Kom i gang nu"}
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-lg font-display mb-4">Mattelektioner</p>
          <p className="text-gray-400">
            Gør matematik sjovt for børn • 1.-5. klasse
          </p>
          <p className="text-gray-500 text-sm mt-4">
            © 2026 Mattelektioner. Alle rettigheder forbeholdes.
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
      <div className="font-body text-lg font-semibold">{grade}. klasse</div>
    </Link>
  );
}
