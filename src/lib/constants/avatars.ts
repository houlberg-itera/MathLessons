/**
 * Avatar Options for Child Profiles
 * 12 child-friendly avatar choices
 */

import type { Avatar } from '@/types/auth.types';

export const AVATARS: readonly Avatar[] = [
  { id: 'fox', emoji: '🦊', name: 'Ræv' },
  { id: 'bear', emoji: '🐻', name: 'Bjørn' },
  { id: 'rabbit', emoji: '🐰', name: 'Kanin' },
  { id: 'panda', emoji: '🐼', name: 'Panda' },
  { id: 'koala', emoji: '🐨', name: 'Koala' },
  { id: 'lion', emoji: '🦁', name: 'Løve' },
  { id: 'tiger', emoji: '🐯', name: 'Tiger' },
  { id: 'unicorn', emoji: '🦄', name: 'Enhjørning' },
  { id: 'dragon', emoji: '🐉', name: 'Drage' },
  { id: 'owl', emoji: '🦉', name: 'Ugle' },
  { id: 'penguin', emoji: '🐧', name: 'Pingvin' },
  { id: 'dolphin', emoji: '🐬', name: 'Delfin' },
] as const;

/**
 * Get avatar by ID
 * @param id - Avatar ID
 * @returns Avatar object or undefined
 */
export function getAvatarById(id: string): Avatar | undefined {
  return AVATARS.find(avatar => avatar.id === id);
}

/**
 * Get avatar emoji by ID
 * @param id - Avatar ID
 * @returns Emoji string or fallback
 */
export function getAvatarEmoji(id: string): string {
  return AVATARS.find(avatar => avatar.id === id)?.emoji || '🎯';
}

/**
 * Get avatar name by ID
 * @param id - Avatar ID
 * @returns Avatar name or fallback
 */
export function getAvatarName(id: string): string {
  return AVATARS.find(avatar => avatar.id === id)?.name || 'Avatar';
}
