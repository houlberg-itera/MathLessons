/**
 * Exercise Session Context
 * 
 * Global state management for exercise sessions
 * Tracks progress, answers, score, and session status
 */

'use client';

import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react';
import type { DbExercise, DbLesson } from '@/types/database.types';
import type { AnswerData, QuestionData } from '@/types/exercise.types';
import {
  validateAnswer,
  calculatePointsEarned,
  calculateScore,
  calculateStars,
} from '@/lib/exercise-utils';

// ============================================================================
// TYPES
// ============================================================================

export type SessionStatus =
  | 'initializing'
  | 'presenting_question'
  | 'awaiting_answer'
  | 'validating'
  | 'showing_feedback_correct'
  | 'showing_feedback_incorrect'
  | 'showing_hint'
  | 'transitioning'
  | 'completed'
  | 'exited';

export interface ExerciseAnswer {
  exerciseId: number;
  isCorrect: boolean;
  attempts: number;
  hintsUsed: number;
  timeTaken: number; // seconds
  pointsEarned: number;
  answerGiven: AnswerData | null;
}

export interface ExerciseSessionState {
  // Session info
  lesson: DbLesson;
  exercises: DbExercise[];
  
  // Current state
  status: SessionStatus;
  currentExerciseIndex: number;
  currentAttempt: number;
  currentHintsUsed: number;
  showingHint: boolean;
  
  // Answers and scoring
  answers: ExerciseAnswer[];
  totalPointsEarned: number;
  
  // Timing
  sessionStartTime: number;
  currentExerciseStartTime: number;
  
  // User answer (before validation)
  currentAnswer: AnswerData | null;
}

type ExerciseAction =
  | { type: 'START_EXERCISE' }
  | { type: 'SET_ANSWER'; answer: AnswerData }
  | { type: 'SUBMIT_ANSWER' }
  | { type: 'ANSWER_VALIDATED'; isCorrect: boolean; pointsEarned: number }
  | { type: 'SHOW_HINT' }
  | { type: 'HIDE_HINT' }
  | { type: 'NEXT_EXERCISE' }
  | { type: 'COMPLETE_SESSION' }
  | { type: 'EXIT_SESSION' }
  | { type: 'RETRY_EXERCISE' };

interface ExerciseContextValue {
  state: ExerciseSessionState;
  
  // Actions
  startExercise: () => void;
  setAnswer: (answer: AnswerData) => void;
  submitAnswer: (answer?: AnswerData) => void;
  requestHint: () => void;
  dismissFeedback: () => void;
  nextExercise: () => void;
  exitSession: () => void;
  
  // Computed values
  currentExercise: DbExercise | null;
  isLastExercise: boolean;
  progress: number;
  score: number;
  stars: number;
  correctCount: number;
  totalTime: number;
}

// ============================================================================
// REDUCER
// ============================================================================

function exerciseReducer(
  state: ExerciseSessionState,
  action: ExerciseAction
): ExerciseSessionState {
  switch (action.type) {
    case 'START_EXERCISE':
      return {
        ...state,
        status: 'presenting_question',
        currentExerciseStartTime: Date.now(),
      };

    case 'SET_ANSWER':
      return {
        ...state,
        currentAnswer: action.answer,
        status: 'awaiting_answer',
      };

    case 'SUBMIT_ANSWER':
      return {
        ...state,
        status: 'validating',
      };

    case 'ANSWER_VALIDATED': {
      const { isCorrect, pointsEarned } = action;
      const timeTaken = Math.floor((Date.now() - state.currentExerciseStartTime) / 1000);
      
      // Update answer record
      const currentExercise = state.exercises[state.currentExerciseIndex];
      const answerRecord: ExerciseAnswer = {
        exerciseId: currentExercise.id,
        isCorrect,
        attempts: state.currentAttempt,
        hintsUsed: state.currentHintsUsed,
        timeTaken,
        pointsEarned,
        answerGiven: state.currentAnswer,
      };

      // If incorrect and attempts < 3, allow retry
      if (!isCorrect && state.currentAttempt < 3) {
        return {
          ...state,
          status: 'showing_feedback_incorrect',
          currentAttempt: state.currentAttempt + 1,
        };
      }

      // If correct or max attempts reached, record answer
      const newAnswers = [...state.answers];
      newAnswers[state.currentExerciseIndex] = answerRecord;

      return {
        ...state,
        status: isCorrect ? 'showing_feedback_correct' : 'showing_feedback_incorrect',
        answers: newAnswers,
        totalPointsEarned: state.totalPointsEarned + pointsEarned,
      };
    }

    case 'SHOW_HINT':
      return {
        ...state,
        currentHintsUsed: state.currentHintsUsed + 1,
        showingHint: true,
        status: 'showing_hint',
      };

    case 'HIDE_HINT':
      return {
        ...state,
        showingHint: false,
        status: 'awaiting_answer',
      };

    case 'RETRY_EXERCISE':
      return {
        ...state,
        status: 'awaiting_answer',
        currentAnswer: null,
      };

    case 'NEXT_EXERCISE': {
      const isLast = state.currentExerciseIndex >= state.exercises.length - 1;
      
      if (isLast) {
        return {
          ...state,
          status: 'completed',
        };
      }

      return {
        ...state,
        status: 'transitioning',
        currentExerciseIndex: state.currentExerciseIndex + 1,
        currentAttempt: 1,
        currentHintsUsed: 0,
        currentAnswer: null,
        showingHint: false,
        currentExerciseStartTime: Date.now(),
      };
    }

    case 'COMPLETE_SESSION':
      return {
        ...state,
        status: 'completed',
      };

    case 'EXIT_SESSION':
      return {
        ...state,
        status: 'exited',
      };

    default:
      return state;
  }
}

// ============================================================================
// CONTEXT
// ============================================================================

const ExerciseContext = createContext<ExerciseContextValue | null>(null);

export function useExerciseSession() {
  const context = useContext(ExerciseContext);
  if (!context) {
    throw new Error('useExerciseSession must be used within ExerciseSessionProvider');
  }
  return context;
}

// ============================================================================
// PROVIDER
// ============================================================================

interface ExerciseSessionProviderProps {
  lesson: DbLesson;
  exercises: DbExercise[];
  children: React.ReactNode;
}

export function ExerciseSessionProvider({
  lesson,
  exercises,
  children,
}: ExerciseSessionProviderProps) {
  const initialState: ExerciseSessionState = {
    lesson,
    exercises,
    status: 'initializing',
    currentExerciseIndex: 0,
    currentAttempt: 1,
    currentHintsUsed: 0,
    showingHint: false,
    answers: [],
    totalPointsEarned: 0,
    sessionStartTime: Date.now(),
    currentExerciseStartTime: Date.now(),
    currentAnswer: null,
  };

  const [state, dispatch] = useReducer(exerciseReducer, initialState);

  // Auto-start on mount
  useEffect(() => {
    dispatch({ type: 'START_EXERCISE' });
  }, []);

  // Auto-transition after presenting
  useEffect(() => {
    if (state.status === 'transitioning') {
      const timer = setTimeout(() => {
        dispatch({ type: 'START_EXERCISE' });
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [state.status]);

  // Actions
  const startExercise = useCallback(() => {
    dispatch({ type: 'START_EXERCISE' });
  }, []);

  const setAnswer = useCallback((answer: AnswerData) => {
    dispatch({ type: 'SET_ANSWER', answer });
  }, []);

  const submitAnswer = useCallback((answerToSubmit?: AnswerData) => {
    const answerData = answerToSubmit || state.currentAnswer;
    if (!answerData) return;

    const currentExercise = state.exercises[state.currentExerciseIndex];
    
    // Update current answer if passed directly
    if (answerToSubmit) {
      dispatch({ type: 'SET_ANSWER', answer: answerToSubmit });
    }
    
    // Set validating status
    dispatch({ type: 'SUBMIT_ANSWER' });
    
    // Validate answer using the correct_answer from database
    const isCorrect = validateAnswer(
      currentExercise.type,
      currentExercise.question_data as QuestionData,
      answerData,
      currentExercise.correct_answer as any
    );

    // Calculate points
    const pointsEarned = calculatePointsEarned(
      currentExercise.points,
      isCorrect,
      state.currentAttempt,
      state.currentHintsUsed
    );

    // Dispatch validation result (with slight delay so validation status shows)
    setTimeout(() => {
      dispatch({ type: 'ANSWER_VALIDATED', isCorrect, pointsEarned });
    }, 300);
  }, [state.currentAnswer, state.exercises, state.currentExerciseIndex, state.currentAttempt, state.currentHintsUsed]);

  const requestHint = useCallback(() => {
    dispatch({ type: 'SHOW_HINT' });
  }, []);

  const dismissFeedback = useCallback(() => {
    // After showing feedback, determine next action
    const currentAnswer = state.answers[state.currentExerciseIndex];
    
    if (currentAnswer && currentAnswer.isCorrect) {
      // Move to next exercise
      dispatch({ type: 'NEXT_EXERCISE' });
    } else if (state.currentAttempt < 3) {
      // Allow retry
      dispatch({ type: 'RETRY_EXERCISE' });
    } else {
      // Max attempts, move on
      dispatch({ type: 'NEXT_EXERCISE' });
    }
  }, [state.answers, state.currentExerciseIndex, state.currentAttempt]);

  const nextExercise = useCallback(() => {
    dispatch({ type: 'NEXT_EXERCISE' });
  }, []);

  const exitSession = useCallback(() => {
    dispatch({ type: 'EXIT_SESSION' });
  }, []);

  // Computed values
  const currentExercise = state.exercises[state.currentExerciseIndex] || null;
  const isLastExercise = state.currentExerciseIndex >= state.exercises.length - 1;
  const progress = Math.round(((state.currentExerciseIndex + 1) / state.exercises.length) * 100);
  
  const maxPossiblePoints = state.exercises.reduce((sum, ex) => sum + ex.points, 0);
  const score = calculateScore(state.totalPointsEarned, maxPossiblePoints);
  const totalHintsUsed = state.answers.reduce((sum, a) => sum + (a?.hintsUsed || 0), 0) + state.currentHintsUsed;
  const stars = calculateStars(score, totalHintsUsed);
  const correctCount = state.answers.filter(a => a?.isCorrect).length;
  const totalTime = Math.floor((Date.now() - state.sessionStartTime) / 1000);

  const value: ExerciseContextValue = {
    state,
    startExercise,
    setAnswer,
    submitAnswer,
    requestHint,
    dismissFeedback,
    nextExercise,
    exitSession,
    currentExercise,
    isLastExercise,
    progress,
    score,
    stars,
    correctCount,
    totalTime,
  };

  return (
    <ExerciseContext.Provider value={value}>
      {children}
    </ExerciseContext.Provider>
  );
}
