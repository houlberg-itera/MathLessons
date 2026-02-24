/**
 * Supabase Client Configuration
 * 
 * This file provides Supabase client instances for both client-side and server-side usage.
 * 
 * @see https://supabase.com/docs/guides/getting-started/quickstarts/nextjs
 */

import { createClient } from '@supabase/supabase-js'

// Environment variables validation
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase environment variables. Please check your .env.local file.\n' +
    'Required variables:\n' +
    '- NEXT_PUBLIC_SUPABASE_URL\n' +
    '- NEXT_PUBLIC_SUPABASE_ANON_KEY'
  )
}

/**
 * Client-side Supabase client for use in React components
 * 
 * Usage in Client Components:
 * ```tsx
 * 'use client'
 * import { supabase } from '@/lib/supabase'
 * 
 * const { data, error } = await supabase.from('lessons').select('*')
 * ```
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    flowType: 'pkce', // More secure auth flow
  },
})

/**
 * Create a Supabase client for use in Server Components, Server Actions, and Route Handlers
 * 
 * Usage in Server Components:
 * ```tsx
 * import { createServerSupabaseClient } from '@/lib/supabase'
 * 
 * export default async function ServerComponent() {
 *   const supabase = createServerSupabaseClient()
 *   const { data } = await supabase.from('lessons').select('*')
 *   return <div>{JSON.stringify(data)}</div>
 * }
 * ```
 * 
 * @returns Supabase client instance
 */
export function createServerSupabaseClient() {
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false, // Server-side doesn't need session persistence
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  })
}

/**
 * Admin Supabase client with elevated privileges (service role)
 * 
 * ⚠️ WARNING: This client bypasses Row Level Security (RLS)
 * Only use in Server Actions, API Routes, or server-side code
 * NEVER expose this to the client
 * 
 * Usage in API Routes:
 * ```tsx
 * import { createAdminSupabaseClient } from '@/lib/supabase'
 * 
 * export async function POST(request: Request) {
 *   const adminClient = createAdminSupabaseClient()
 *   const { data, error } = await adminClient.from('users').update({ role: 'admin' })
 *   return Response.json({ data, error })
 * }
 * ```
 */
export function createAdminSupabaseClient() {
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

  if (!supabaseServiceRoleKey) {
    throw new Error(
      'Missing SUPABASE_SERVICE_ROLE_KEY environment variable. ' +
      'This is required for admin operations.'
    )
  }

  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  })
}

/**
 * Type-safe database types will be generated here in the future
 * 
 * To generate types:
 * 1. Install Supabase CLI: npm install -g supabase
 * 2. Login: supabase login
 * 3. Generate types: npx supabase gen types typescript --project-id vvrcgroxipwgpoghkdrs > src/types/supabase.ts
 * 
 * Then import and use:
 * import type { Database } from '@/types/supabase'
 * export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)
 */

// Export types for convenience
export type { SupabaseClient } from '@supabase/supabase-js'
