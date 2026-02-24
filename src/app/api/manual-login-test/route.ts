import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

/**
 * Manual login test endpoint
 * Test if authentication works at all
 */
export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    console.log('Testing login for:', email);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    console.log('Login result:', { data, error });

    if (error) {
      return NextResponse.json({
        success: false,
        error: error.message,
        details: error,
      }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      user: data.user,
      session: {
        accessToken: data.session?.access_token ? 'exists' : 'missing',
        refreshToken: data.session?.refresh_token ? 'exists' : 'missing',
      },
    });
  } catch (err) {
    console.error('Manual login test error:', err);
    return NextResponse.json({
      success: false,
      error: err instanceof Error ? err.message : 'Unknown error',
    }, { status: 500 });
  }
}
