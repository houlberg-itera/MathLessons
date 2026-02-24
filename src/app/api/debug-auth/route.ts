import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function GET() {
  try {
    const cookieStore = await cookies();

    const supabase = createServerClient(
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
              // Ignore
            }
          },
        },
      }
    );

    // Check auth
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    // Try to fetch lessons
    const { data: lessons, error: lessonsError } = await supabase
      .from('lessons')
      .select('*')
      .eq('is_active', true);

    // Try to fetch exercises
    const { data: exercises, error: exercisesError } = await supabase
      .from('exercises')
      .select('*')
      .limit(5);

    return NextResponse.json({
      auth: {
        authenticated: !!user,
        userId: user?.id,
        email: user?.email,
        error: userError?.message,
      },
      lessons: {
        count: lessons?.length || 0,
        error: lessonsError?.message,
        sample: lessons?.[0],
      },
      exercises: {
        count: exercises?.length || 0,
        error: exercisesError?.message,
        sample: exercises?.[0],
      },
    });
  } catch (err) {
    return NextResponse.json({
      error: err instanceof Error ? err.message : 'Unknown error',
    }, { status: 500 });
  }
}
