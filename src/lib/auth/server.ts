/**
 * Server-side authentication utilities
 * For use in Server Components and Server Actions
 */

import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';

/**
 * Create Supabase client for Server Components
 */
export async function createServerSupabaseClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Ignore errors in Server Components
          }
        },
      },
    }
  );
}

/**
 * Get current user in Server Component
 */
export async function getServerUser() {
  const supabase = await createServerSupabaseClient();
  
  try {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  } catch (error) {
    console.error('Server get user error:', error);
    return null;
  }
}

/**
 * Get current user's profile in Server Component
 */
export async function getServerProfile() {
  const supabase = await createServerSupabaseClient();
  const user = await getServerUser();
  
  if (!user) return null;

  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Server get profile error:', error);
    return null;
  }
}
