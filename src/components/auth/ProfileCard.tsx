/**
 * Profile Card Component
 * Child profile selection card with stats
 */

'use client';

import { getAvatarEmoji } from '@/lib/constants/avatars';
import type { ChildProfile } from '@/types/auth.types';

interface ProfileCardProps {
  profile: ChildProfile;
  onSelect: (profileId: string) => void;
}

export default function ProfileCard({ profile, onSelect }: ProfileCardProps) {
  return (
    <button
      onClick={() => onSelect(profile.id)}
      className="group bg-grade1Nordic-birch rounded-2xl p-8 border-2 border-grade1Nordic-mist
                 hover:border-grade1Nordic-blue hover:shadow-lg transition-all
                 focus:outline-none focus:border-grade1Nordic-blue focus:ring-4 
                 focus:ring-grade1Nordic-blue/20 text-left w-full"
    >
      {/* Avatar */}
      <div className="flex justify-center mb-6">
        <div
          className="w-24 h-24 rounded-full bg-grade1Nordic-ice 
                      flex items-center justify-center text-5xl
                      group-hover:scale-110 transition-transform"
        >
          {getAvatarEmoji(profile.avatar_id)}
        </div>
      </div>

      {/* Child Name */}
      <h2 className="text-2xl font-medium text-grade1Nordic-charcoal text-center mb-2">
        {profile.display_name}
      </h2>

      {/* Grade Badge */}
      <div className="flex justify-center mb-4">
        <span className="px-3 py-1 bg-grade1Nordic-blue/10 text-grade1Nordic-blue text-sm rounded-full">
          {profile.grade_level}. klasse
        </span>
      </div>

      {/* Quick Stats */}
      <div className="flex justify-around pt-4 border-t border-grade1Nordic-mist">
        <div className="text-center">
          <div className="text-lg font-medium text-grade1Nordic-charcoal">
            {profile.lessons_completed}
          </div>
          <div className="text-xs text-grade1Nordic-stone">Lektioner</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-medium text-grade1Nordic-charcoal">
            {profile.points}
          </div>
          <div className="text-xs text-grade1Nordic-stone">Point</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-medium text-grade1Nordic-charcoal">
            {profile.streak_days} 🔥
          </div>
          <div className="text-xs text-grade1Nordic-stone">Stribe</div>
        </div>
      </div>
    </button>
  );
}
