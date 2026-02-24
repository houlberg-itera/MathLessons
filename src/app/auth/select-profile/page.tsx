/**
 * Child Profile Selection Page
 * Shows grid of child profiles for parent to select
 */

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
import { getChildProfiles, selectChildProfile } from '@/lib/auth/child-profile';
import { setSelectedChildCookie } from '@/app/actions/child-profile';
import { signOut } from '@/app/actions/auth';
import ProfileCard from '@/components/auth/ProfileCard';
import type { ChildProfile } from '@/types/auth.types';

export default function SelectProfilePage() {
  const router = useRouter();
  const [profiles, setProfiles] = useState<ChildProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProfiles();
  }, []);

  const loadProfiles = async () => {
    try {
      const { profiles: childProfiles, error: loadError } = await getChildProfiles();
      if (loadError) throw loadError;

      setProfiles(childProfiles);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Kunne ikke hente profiler');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectProfile = async (profileId: string) => {
    try {
      const profile = profiles.find((p) => p.id === profileId);
      if (!profile) return;

      // Select profile in session storage
      const { error: selectError } = await selectChildProfile(profileId);
      if (selectError) throw selectError;

      // Also set in cookie for server components
      await setSelectedChildCookie(profileId);

      // Redirect to grade dashboard
      router.push(`/grade/${profile.grade_level}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Kunne ikke vælge profil');
    }
  };

  const handleLogout = async () => {
    const result = await signOut();
    if (result.success) {
      window.location.href = '/';
    }
  };

  const handleAddChild = () => {
    router.push('/auth/create-profile');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-grade1Nordic-snow flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg text-grade1Nordic-stone">Indlæser...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-grade1Nordic-snow flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-3">
            Vælg profil
          </h1>
          <p className="text-base md:text-lg text-grade1Nordic-stone">
            Hvem skal lære matematik i dag?
          </p>
        </header>

        {/* Error Message */}
        {error && (
          <div
            className="mb-8 bg-grade1Nordic-coral/10 border border-grade1Nordic-coral/30 
                        text-grade1Nordic-charcoal px-4 py-3 rounded-xl text-sm text-center"
            role="alert"
          >
            {error}
          </div>
        )}

        {/* Profile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Existing Child Profiles */}
          {profiles.map((profile) => (
            <ProfileCard key={profile.id} profile={profile} onSelect={handleSelectProfile} />
          ))}

          {/* Add New Child Card */}
          <button
            onClick={handleAddChild}
            className="bg-grade1Nordic-snow rounded-2xl p-8 border-2 border-dashed 
                       border-grade1Nordic-mist hover:border-grade1Nordic-blue 
                       hover:bg-grade1Nordic-birch transition-all
                       focus:outline-none focus:border-grade1Nordic-blue focus:ring-4 
                       focus:ring-grade1Nordic-blue/20 flex flex-col items-center justify-center
                       min-h-[320px]"
          >
            <div className="w-24 h-24 rounded-full bg-grade1Nordic-blue/10 flex items-center justify-center mb-4">
              <Plus className="w-12 h-12 text-grade1Nordic-blue" strokeWidth={2} />
            </div>
            <p className="text-lg font-medium text-grade1Nordic-charcoal mb-1">Tilføj barn</p>
            <p className="text-sm text-grade1Nordic-stone">Opret en ny profil</p>
          </button>
        </div>

        {/* Parent Actions */}
        <div className="flex justify-center gap-4">
          <button
            onClick={handleLogout}
            className="px-6 py-2.5 border border-grade1Nordic-mist rounded-xl 
                       text-grade1Nordic-stone hover:text-grade1Nordic-charcoal 
                       hover:border-grade1Nordic-charcoal transition-colors
                       focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue/20"
          >
            Log ud
          </button>
        </div>
      </div>
    </div>
  );
}
