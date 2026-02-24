import { redirect } from 'next/navigation';

/**
 * Grade Select Page
 * 
 * This page has been replaced by the new auth flow.
 * Redirecting to profile selection instead.
 */
export default function GradeSelectPage() {
  redirect('/auth/select-profile');
}
