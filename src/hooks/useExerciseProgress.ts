/**
 * Exercise Progress Hook
 * 
 * Handles saving exercise progress to the database
 */

'use client';

import { useState } from 'react';
import { getSelectedChildId } from '@/lib/auth/child-profile';
import type { ExerciseAnswer } from '@/contexts/ExerciseContext';

interface SaveProgressParams {
  lessonId: number;
  score: number;
  stars: number;
  status: 'in_progress' | 'completed';
}

interface SaveAttemptsParams {
  attempts: ExerciseAnswer[];
}

export function useExerciseProgress() {
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Save user progress for a lesson
   */
  const saveProgress = async ({
    lessonId,
    score,
    stars,
    status,
  }: SaveProgressParams) => {
    setIsSaving(true);
    setError(null);

    try {
      const childProfileId = getSelectedChildId();
      if (!childProfileId) {
        console.error('[saveProgress] No child profile selected');
        throw new Error('No child profile selected');
      }

      console.log('[saveProgress] Saving progress:', {
        child_profile_id: childProfileId,
        lesson_id: lessonId,
        score,
        stars,
        status,
      });

      const response = await fetch('/api/user-progress', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          child_profile_id: childProfileId,
          lesson_id: lessonId,
          score,
          stars,
          status,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('[saveProgress] API error:', errorData);
        throw new Error(errorData.error || 'Failed to save progress');
      }

      const data = await response.json();
      console.log('[saveProgress] Success:', data);
      return data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setError(errorMessage);
      console.error('Error saving progress:', err);
      throw err;
    } finally {
      setIsSaving(false);
    }
  };

  /**
   * Save exercise attempts for analytics
   */
  const saveAttempts = async ({ attempts }: SaveAttemptsParams) => {
    setIsSaving(true);
    setError(null);

    try {
      const childProfileId = getSelectedChildId();
      if (!childProfileId) {
        throw new Error('No child profile selected');
      }

      const response = await fetch('/api/exercise-attempts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          child_profile_id: childProfileId,
          attempts: attempts.map((a) => ({
            exerciseId: a.exerciseId,
            answerGiven: a.answerGiven,
            isCorrect: a.isCorrect,
            timeTaken: a.timeTaken,
            hintsUsed: a.hintsUsed,
            pointsEarned: a.pointsEarned,
          })),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to save attempts');
      }

      const data = await response.json();
      return data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setError(errorMessage);
      console.error('Error saving attempts:', err);
      throw err;
    } finally {
      setIsSaving(false);
    }
  };

  return {
    saveProgress,
    saveAttempts,
    isSaving,
    error,
  };
}
