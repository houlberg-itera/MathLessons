/**
 * Avatar Selector Component
 * Grid of 12 animal avatars for child profile creation
 */

'use client';

import { AVATARS } from '@/lib/constants/avatars';
import type { Avatar } from '@/types/auth.types';

interface AvatarSelectorProps {
  selectedAvatarId: string | null;
  onSelect: (avatarId: string) => void;
  label?: string;
}

export default function AvatarSelector({
  selectedAvatarId,
  onSelect,
  label = 'Vælg din avatar',
}: AvatarSelectorProps) {
  return (
    <div>
      <label className="block text-base md:text-lg font-normal text-grade1Nordic-charcoal mb-4">
        {label}
      </label>
      <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
        {AVATARS.map((avatar) => (
          <button
            key={avatar.id}
            type="button"
            onClick={() => onSelect(avatar.id)}
            className={`
              aspect-square rounded-2xl border-2 p-3
              flex items-center justify-center text-4xl md:text-5xl
              transition-all hover:scale-105
              ${
                selectedAvatarId === avatar.id
                  ? 'border-grade1Nordic-blue bg-grade1Nordic-blue/10 scale-105'
                  : 'border-grade1Nordic-mist bg-grade1Nordic-snow hover:border-grade1Nordic-blue/50'
              }
            `}
            aria-label={`Vælg ${avatar.name} avatar`}
            aria-pressed={selectedAvatarId === avatar.id}
          >
            {avatar.emoji}
          </button>
        ))}
      </div>
    </div>
  );
}
