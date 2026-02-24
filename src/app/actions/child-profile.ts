/**
 * Server Actions for Child Profile
 * Handle cookie-based child profile selection
 */

'use server';

import { cookies } from 'next/headers';

/**
 * Set selected child profile in cookie
 * @param childId - Child profile ID
 */
export async function setSelectedChildCookie(childId: string) {
  const cookieStore = await cookies();
  
  // Set cookie that expires in 7 days
  cookieStore.set('selectedChildId', childId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  });
  
  return { success: true };
}

/**
 * Get selected child profile from cookie
 * @returns Child profile ID or null
 */
export async function getSelectedChildCookie(): Promise<string | null> {
  const cookieStore = await cookies();
  const childId = cookieStore.get('selectedChildId');
  return childId?.value || null;
}

/**
 * Clear selected child profile cookie
 */
export async function clearSelectedChildCookie() {
  const cookieStore = await cookies();
  cookieStore.delete('selectedChildId');
  return { success: true };
}
