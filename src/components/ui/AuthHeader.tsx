'use client';

import { signOut } from '@/app/actions/auth';

interface AuthHeaderProps {
  user: {
    email?: string;
  } | null;
}

export function AuthHeader({ user }: AuthHeaderProps) {
  const handleLogout = async () => {
    const result = await signOut();
    if (result.success) {
      // Force full page reload to clear all client-side state
      window.location.href = '/';
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="font-display text-2xl font-bold text-brand-blue">
          Mattelektioner
        </div>
        
        <div className="flex items-center gap-4">
          {user && user.email ? (
            <>
              <span className="text-sm text-gray-600">
                Logget ind som: <span className="font-semibold text-gray-800">{user.email}</span>
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
              >
                Log ud
              </button>
            </>
          ) : (
            <a
              href="/auth/login"
              className="bg-brand-blue hover:bg-brand-purple text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Log ind
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
