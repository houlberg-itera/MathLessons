/**
 * Auth Form Component
 * Combined Login/Signup form with toggle
 */

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { loginAction, signupAction } from '@/app/auth/login/actions';

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    console.log('🔐 Auth attempt:', { email, isLogin });

    try {
      // Validation
      if (!email || !password) {
        throw new Error('Venligst udfyld alle felter');
      }

      if (password.length < 6) {
        throw new Error('Adgangskoden skal være mindst 6 tegn');
      }

      if (!isLogin && password !== confirmPassword) {
        throw new Error('Adgangskoderne stemmer ikke overens');
      }

      // Create FormData for server action
      const formData = new FormData();
      formData.append('email', email);
      formData.append('password', password);

      if (isLogin) {
        // Login flow with server action
        console.log('📧 Attempting login via server action...');
        await loginAction(formData);
        // Server action will redirect on success
      } else {
        // Signup flow with server action
        console.log('📝 Attempting signup via server action...');
        await signupAction(formData);
        // Server action will redirect on success
      }
    } catch (err: any) {
      console.error('❌ Form submission error:', err);
      // Server actions throw redirect errors, which is normal
      if (err?.message?.includes('NEXT_REDIRECT')) {
        console.log('✅ Redirecting...');
        return; // Don't show error for redirects
      }
      const errorMessage = err instanceof Error ? err.message : 'Der opstod en fejl';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-grade1Nordic-snow flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-3">
            Mattelektioner
          </h1>
          <p className="text-base md:text-lg text-grade1Nordic-stone">
            {isLogin ? 'Log ind for at fortsætte' : 'Opret konto og kom i gang'}
          </p>
        </header>

        {/* Auth Card */}
        <div className="bg-grade1Nordic-birch rounded-2xl p-8 md:p-10 border border-grade1Nordic-mist">
          {/* Info Box for Parents */}
          <div className="mb-6 bg-grade1Nordic-blue/10 border border-grade1Nordic-blue/30 rounded-xl p-4">
            <p className="text-sm text-grade1Nordic-charcoal text-center">
              <strong>👨‍👩‍👧‍👦 Til forældre:</strong> Opret din konto her. Derefter opretter du en profil til dit barn.
            </p>
          </div>

          {/* Mode Toggle */}
          <div className="flex gap-2 mb-8 p-1 bg-grade1Nordic-snow rounded-xl">
            <button
              type="button"
              onClick={() => setIsLogin(true)}
              className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-normal transition-colors
                ${
                  isLogin
                    ? 'bg-grade1Nordic-birch text-grade1Nordic-charcoal border border-grade1Nordic-mist'
                    : 'text-grade1Nordic-stone hover:text-grade1Nordic-charcoal'
                }`}
            >
              Log ind
            </button>
            <button
              type="button"
              onClick={() => setIsLogin(false)}
              className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-normal transition-colors
                ${
                  !isLogin
                    ? 'bg-grade1Nordic-birch text-grade1Nordic-charcoal border border-grade1Nordic-mist'
                    : 'text-grade1Nordic-stone hover:text-grade1Nordic-charcoal'
                }`}
            >
              Opret konto
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-normal text-grade1Nordic-charcoal mb-2">
                E-mail {!isLogin && '(forælder)'}
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 md:py-4 text-base border border-grade1Nordic-mist rounded-xl 
                           bg-grade1Nordic-snow text-grade1Nordic-charcoal
                           focus:outline-none focus:border-grade1Nordic-blue focus:ring-2 
                           focus:ring-grade1Nordic-blue/20 transition-all
                           placeholder:text-grade1Nordic-stone"
                placeholder={isLogin ? 'din@email.dk' : 'forælder@email.dk'}
                required
                aria-required="true"
              />
            </div>

            {/* Password Field */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="password" className="text-sm font-normal text-grade1Nordic-charcoal">
                  Adgangskode
                </label>
                {isLogin && (
                  <Link
                    href="/auth/reset-password"
                    className="text-xs text-grade1Nordic-blue hover:text-grade1Nordic-blue/80"
                  >
                    Glemt?
                  </Link>
                )}
              </div>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 md:py-4 text-base border border-grade1Nordic-mist rounded-xl 
                           bg-grade1Nordic-snow text-grade1Nordic-charcoal
                           focus:outline-none focus:border-grade1Nordic-blue focus:ring-2 
                           focus:ring-grade1Nordic-blue/20 transition-all
                           placeholder:text-grade1Nordic-stone"
                placeholder={isLogin ? '••••••••' : 'Mindst 6 tegn'}
                required
                minLength={6}
                aria-required="true"
              />
              {!isLogin && (
                <p className="mt-2 text-xs text-grade1Nordic-stone">Mindst 6 tegn</p>
              )}
            </div>

            {/* Confirm Password (Signup only) */}
            {!isLogin && (
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-normal text-grade1Nordic-charcoal mb-2"
                >
                  Bekræft adgangskode
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 md:py-4 text-base border border-grade1Nordic-mist rounded-xl 
                             bg-grade1Nordic-snow text-grade1Nordic-charcoal
                             focus:outline-none focus:border-grade1Nordic-blue focus:ring-2 
                             focus:ring-grade1Nordic-blue/20 transition-all
                             placeholder:text-grade1Nordic-stone"
                  placeholder="Gentag adgangskode"
                  required
                  aria-required="true"
                />
              </div>
            )}

            {/* Error/Success Messages */}
            {error && (
              <div
                className="bg-grade1Nordic-coral/10 border border-grade1Nordic-coral/30 
                            text-grade1Nordic-charcoal px-4 py-3 rounded-xl text-sm"
                role="alert"
              >
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 md:py-4 bg-grade1Nordic-blue text-white text-base 
                         font-normal rounded-xl hover:bg-grade1Nordic-blue/90 
                         transition-colors disabled:opacity-50 disabled:cursor-not-allowed
                         focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue 
                         focus:ring-offset-2"
            >
              {loading
                ? isLogin
                  ? 'Logger ind...'
                  : 'Opretter konto...'
                : isLogin
                ? 'Log ind'
                : 'Fortsæt til barnets profil →'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
