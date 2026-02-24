/**
 * 404 Not Found Page
 */

import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-warm-sand">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm p-8 text-center">
        <div className="text-6xl mb-4">🔍</div>
        
        <h1 className="text-6xl font-bold text-nordic-blue mb-2">
          404
        </h1>
        
        <h2 className="text-2xl font-bold text-charcoal mb-2">
          Siden blev ikke fundet
        </h2>
        
        <p className="text-stone-600 mb-6">
          Vi kunne ikke finde den side, du leder efter. Den er måske flyttet eller eksisterer ikke længere.
        </p>
        
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-nordic-blue text-white rounded-xl hover:bg-nordic-blue/90 transition-all"
        >
          <Home className="w-4 h-4" />
          Tilbage til forsiden
        </Link>
      </div>
    </div>
  );
}
