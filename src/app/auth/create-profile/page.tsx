/**
 * Create/Edit Child Profile Page
 * Form for creating or editing a child profile
 */

'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import AvatarSelector from '@/components/auth/AvatarSelector';
import GradeSelector from '@/components/auth/GradeSelector';
import { createChildProfile, updateChildProfile, getChildProfile } from '@/lib/auth/child-profile';

export default function CreateProfilePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const childId = searchParams.get('id');
  const isEdit = !!childId;
  const isSignupFlow = searchParams.get('signup') === 'true';

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form state
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState('');
  const [gradeLevel, setGradeLevel] = useState<number | null>(null);

  // Load existing profile if editing
  useEffect(() => {
    if (isEdit && childId) {
      loadProfile(childId);
    }
  }, [isEdit, childId]);

  const loadProfile = async (id: string) => {
    try {
      const { profile, error: loadError } = await getChildProfile(id);
      if (loadError || !profile) throw new Error('Kunne ikke hente profil');

      setDisplayName(profile.display_name);
      setSelectedAvatar(profile.avatar_id);
      setGradeLevel(profile.grade_level);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Kunne ikke hente profil');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // Validation
      if (!selectedAvatar) {
        throw new Error('Vælg en avatar');
      }
      if (!displayName.trim()) {
        throw new Error('Indtast et navn');
      }
      if (displayName.length > 20) {
        throw new Error('Navnet må være højst 20 tegn');
      }
      if (!gradeLevel) {
        throw new Error('Vælg klassetrin');
      }

      const profileData = {
        displayName: displayName.trim(),
        avatarId: selectedAvatar,
        gradeLevel,
      };

      if (isEdit && childId) {
        // Update existing profile
        const { profile, error: updateError } = await updateChildProfile(childId, profileData);
        if (updateError) throw updateError;

        router.push('/auth/select-profile');
      } else {
        // Create new profile
        const { profile, error: createError } = await createChildProfile(profileData);
        if (createError) throw createError;

        // Redirect to select-profile
        router.push('/auth/select-profile');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Der opstod en fejl');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="min-h-screen bg-grade1Nordic-snow flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        {/* Back Button (if not signup) */}
        {!isSignupFlow && (
          <button
            onClick={handleBack}
            className="mb-6 flex items-center gap-2 text-grade1Nordic-stone 
                       hover:text-grade1Nordic-charcoal transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Tilbage
          </button>
        )}

        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-3">
            {isEdit ? 'Rediger profil' : 'Opret barnets profil'}
          </h1>
          <p className="text-base md:text-lg text-grade1Nordic-stone">
            {isEdit ? 'Opdater barnets oplysninger' : 'Lad dit barn vælge navn og avatar'}
          </p>
        </header>

        {/* Profile Form Card */}
        <div className="bg-grade1Nordic-birch rounded-2xl p-8 md:p-10 border border-grade1Nordic-mist">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Avatar Selection */}
            <AvatarSelector selectedAvatarId={selectedAvatar} onSelect={setSelectedAvatar} />

            {/* Display Name */}
            <div>
              <label
                htmlFor="displayName"
                className="block text-base md:text-lg font-normal text-grade1Nordic-charcoal mb-3"
              >
                Hvad vil du hedde?
              </label>
              <input
                id="displayName"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-4 py-3 md:py-4 text-base md:text-lg border border-grade1Nordic-mist rounded-xl 
                           bg-grade1Nordic-snow text-grade1Nordic-charcoal
                           focus:outline-none focus:border-grade1Nordic-blue focus:ring-2 
                           focus:ring-grade1Nordic-blue/20 transition-all
                           placeholder:text-grade1Nordic-stone"
                placeholder="F.eks. Emma"
                maxLength={20}
                required
                aria-required="true"
              />
              <p className="mt-2 text-xs text-grade1Nordic-stone">
                Dette er navnet, der vises på dit dashboard
              </p>
            </div>

            {/* Grade Level Selection */}
            <GradeSelector selectedGrade={gradeLevel} onSelect={setGradeLevel} />

            {/* Error Messages */}
            {error && (
              <div
                className="bg-grade1Nordic-coral/10 border border-grade1Nordic-coral/30 
                            text-grade1Nordic-charcoal px-4 py-3 rounded-xl text-sm"
                role="alert"
              >
                {error}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
              {!isSignupFlow && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="flex-1 px-6 py-3 md:py-4 border border-grade1Nordic-mist 
                             text-grade1Nordic-charcoal rounded-xl hover:border-grade1Nordic-charcoal 
                             transition-colors focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue/20"
                >
                  Annuller
                </button>
              )}
              <button
                type="submit"
                disabled={loading || !selectedAvatar || !displayName || !gradeLevel}
                className={`${isSignupFlow ? 'w-full' : 'flex-1'} 
                            px-6 py-3 md:py-4 bg-grade1Nordic-green text-white text-base md:text-lg
                            font-normal rounded-xl hover:bg-grade1Nordic-green/90 
                            transition-colors disabled:opacity-50 disabled:cursor-not-allowed
                            focus:outline-none focus:ring-2 focus:ring-grade1Nordic-green focus:ring-offset-2`}
              >
                {loading
                  ? isEdit
                    ? 'Gemmer...'
                    : 'Opretter...'
                  : isEdit
                  ? 'Gem ændringer'
                  : 'Start min matematikrejse! 🚀'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
