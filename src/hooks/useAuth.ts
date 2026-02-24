/**
 * Client-side authentication hook
 * Provides auth state and methods to components
 */

'use client';

import { useEffect, useState } from 'react';
import { User } from '@supabase/supabase-js';
import { 
  signIn as authSignIn, 
  signOut as authSignOut, 
  signUp as authSignUp,
  getCurrentUser,
  getCurrentProfile,
  onAuthStateChange 
} from '@/lib/auth/client';
import type { Profile, CreateProfileInput } from '@/types';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    getCurrentUser().then(({ user }) => {
      setUser(user);
      if (user) {
        getCurrentProfile().then(({ profile }) => {
          setProfile(profile);
          setLoading(false);
        });
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = onAuthStateChange(async (event, session) => {
      setUser(session?.user ?? null);
      
      if (session?.user) {
        const { profile } = await getCurrentProfile();
        setProfile(profile);
      } else {
        setProfile(null);
      }
      
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signUp = async (email: string, password: string, profileData: CreateProfileInput) => {
    setLoading(true);
    const result = await authSignUp(email, password, profileData);
    setLoading(false);
    return result;
  };

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    const result = await authSignIn(email, password);
    setLoading(false);
    return result;
  };

  const signOut = async () => {
    setLoading(true);
    const result = await authSignOut();
    setUser(null);
    setProfile(null);
    setLoading(false);
    return result;
  };

  return {
    user,
    profile,
    loading,
    signUp,
    signIn,
    signOut,
    isAuthenticated: !!user,
  };
}
