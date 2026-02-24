'use client';

/**
 * Custom Error Pages
 */

import Link from 'next/link';
import { Home, RefreshCw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-warm-sand">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm p-8 text-center">
        <div className="text-6xl mb-4">😵</div>
        
        <h1 className="text-3xl font-bold text-charcoal mb-2">
          Noget gik galt
        </h1>
        
        <p className="text-stone-600 mb-6">
          Vi beklager ulejligheden. Prøv at genindlæse eller gå tilbage til forsiden.
        </p>
        
        {process.env.NODE_ENV === 'development' && (
          <details className="text-left text-sm text-stone-500 mb-4 p-4 bg-stone-50 rounded-lg">
            <summary className="cursor-pointer font-semibold mb-2">
              Fejldetaljer
            </summary>
            <pre className="whitespace-pre-wrap text-xs overflow-auto">
              {error.message}
              {error.digest && `\nDigest: ${error.digest}`}
            </pre>
          </details>
        )}
        
        <div className="flex gap-3 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 px-6 py-3 bg-nordic-blue text-white rounded-xl hover:bg-nordic-blue/90 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            Prøv igen
          </button>
          
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-nordic-blue border-2 border-nordic-blue rounded-xl hover:bg-stone-50 transition-all"
          >
            <Home className="w-4 h-4" />
            Til forsiden
          </Link>
        </div>
      </div>
    </div>
  );
}
