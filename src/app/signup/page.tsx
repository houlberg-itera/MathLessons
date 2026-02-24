'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import type { Grade } from '@/types';

export default function SignupPage() {
  const router = useRouter();
  const { signUp, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [gradeLevel, setGradeLevel] = useState<Grade>(1);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!email || !password || !confirmPassword || !username || !displayName) {
      setError('Venligst udfyld alle felter');
      return;
    }

    if (password !== confirmPassword) {
      setError('Adgangskoderne stemmer ikke overens');
      return;
    }

    if (password.length < 6) {
      setError('Adgangskoden skal være mindst 6 tegn');
      return;
    }

    if (username.length < 3) {
      setError('Brugernavnet skal være mindst 3 tegn');
      return;
    }

    const { error: signUpError } = await signUp(email, password, {
      username,
      display_name: displayName,
      grade_level: gradeLevel,
    });

    if (signUpError) {
      setError(signUpError.message);
    } else {
      router.push('/grade-select');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-display text-4xl font-bold text-gray-900 mb-2">
            Opret konto
          </h1>
          <p className="text-lg text-gray-600">
            Begynd din matematikrejse i dag!
          </p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-brand-blue focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                placeholder="din@email.dk"
                disabled={loading}
              />
            </div>

            <div>
              <label htmlFor="username" className="block text-sm font-semibold text-gray-700 mb-2">
                Brugernavn
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-brand-blue focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                placeholder="mitbrugernavn"
                disabled={loading}
              />
            </div>

            <div>
              <label htmlFor="displayName" className="block text-sm font-semibold text-gray-700 mb-2">
                Dit navn
              </label>
              <input
                id="displayName"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-brand-blue focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                placeholder="Emma Hansen"
                disabled={loading}
              />
            </div>

            <div>
              <label htmlFor="gradeLevel" className="block text-sm font-semibold text-gray-700 mb-2">
                Klassetrin
              </label>
              <select
                id="gradeLevel"
                value={gradeLevel}
                onChange={(e) => setGradeLevel(parseInt(e.target.value) as Grade)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-brand-blue focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                disabled={loading}
              >
                <option value={1}>1. klasse (6-7 år)</option>
                <option value={2}>2. klasse (7-8 år)</option>
                <option value={3}>3. klasse (8-9 år)</option>
                <option value={4}>4. klasse (9-10 år)</option>
                <option value={5}>5. klasse (10-11 år)</option>
              </select>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                Adgangskode
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-brand-blue focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                placeholder="••••••••"
                disabled={loading}
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 mb-2">
                Bekræft adgangskode
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-brand-blue focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                placeholder="••••••••"
                disabled={loading}
              />
            </div>

            {error && (
              <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-blue hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl transition-all"
            >
              {loading ? 'Opretter konto...' : 'Opret konto'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Har du allerede en konto?{' '}
              <Link href="/login" className="text-brand-blue font-semibold hover:underline">
                Log ind
              </Link>
            </p>
          </div>
        </Card>

        <div className="mt-6 text-center">
          <Link href="/" className="text-gray-600 hover:text-gray-900 font-medium">
            ← Tilbage til forsiden
          </Link>
        </div>
      </div>
    </div>
  );
}
