/**
 * Lesson Page (redirects to exercise session)
 * 
 * This page redirects to the exercise session page
 */

import { redirect } from 'next/navigation';

interface LessonPageProps {
  params: Promise<{
    grade: string;
    lessonId: string;
  }>;
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { grade, lessonId } = await params;
  
  // Redirect to exercise session
  redirect(`/grade/${grade}/lesson/${lessonId}/exercise`);
}
