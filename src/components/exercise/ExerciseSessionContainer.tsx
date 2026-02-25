/**
 * Exercise Session Container Component
 * 
 * Main orchestrator for exercise sessions
 * Renders different screens based on session status
 */

'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import { useExerciseSession } from '@/contexts/ExerciseContext';
import { useExerciseProgress } from '@/hooks/useExerciseProgress';
import { ExerciseProgressBar } from './ExerciseProgressBar';
import { ExerciseQuestionCard } from './ExerciseQuestionCard';
import { FeedbackOverlay } from './FeedbackOverlay';
import { HintCard } from './HintCard';
import { CompletionScreen } from './CompletionScreen';
import { ExitConfirmationModal } from './ExitConfirmationModal';
import { MultipleChoiceExercise } from './types/MultipleChoiceExercise';
import { FillInBlankExercise } from './types/FillInBlankExercise';
import { NumberInputExercise } from './types/NumberInputExercise';
import { DragAndDropExercise } from './types/DragAndDropExercise';
import { VisualExercise } from './types/VisualExercise';
// New visual components
import { VisualMathQuestion } from './types/visual/VisualMathQuestion';
import { EmojiMathQuestion } from './types/visual/EmojiMathQuestion';
import { VisualArrayQuestion } from './types/visual/VisualArrayQuestion';
import { FractionVisualQuestion } from './types/visual/FractionVisualQuestion';
import { ClockQuestion } from './types/visual/ClockQuestion';
import { NumberLineQuestion } from './types/visual/NumberLineQuestion';
import { GeometryShapeQuestion } from './types/visual/GeometryShapeQuestion';
import { ColumnArithmetic } from './types/visual/ColumnArithmetic';
import MeasurementComparison from './types/visual/MeasurementComparison';
import SimpleDataGraph from './types/visual/SimpleDataGraph';
import DecimalNumberLine from './types/visual/DecimalNumberLine';
import PercentageVisual from './types/visual/PercentageVisual';
import DataAnalysis from './types/visual/DataAnalysis';
import type {
  MultipleChoiceQuestion,
  FillBlankQuestion,
  NumberInputQuestion,
  DragDropQuestion,
  VisualQuestion,
  MultipleChoiceAnswer,
  FillBlankAnswer,
  NumberInputAnswer,
  DragDropAnswer,
  VisualAnswer,
} from '@/types/exercise.types';
import {
  parseMultipleChoiceAnswer,
  parseFillBlankAnswer,
  parseNumberInputAnswer,
  parseDragDropAnswer,
  getCorrectFeedback,
  getIncorrectFeedback,
  getCompletionEncouragement,
} from '@/lib/exercise-utils';
import { cn } from '@/lib/utils';

export function ExerciseSessionContainer() {
  const router = useRouter();
  const {
    state,
    currentExercise,
    isLastExercise,
    progress,
    score,
    stars,
    correctCount,
    totalTime,
    setAnswer,
    submitAnswer,
    requestHint,
    dismissFeedback,
    nextExercise,
    exitSession,
  } = useExerciseSession();

  const { saveProgress, saveAttempts } = useExerciseProgress();
  const [showExitModal, setShowExitModal] = useState(false);
  const [localAnswer, setLocalAnswer] = useState<any>(null);
  const [progressSaved, setProgressSaved] = useState(false);
  const savingInProgress = useRef(false);

  // Reset localAnswer when exercise changes
  useEffect(() => {
    setLocalAnswer(null);
  }, [state.currentExerciseIndex]);

  // Reset localAnswer when retrying (status becomes awaiting_answer)
  useEffect(() => {
    if (state.status === 'awaiting_answer') {
      setLocalAnswer(null);
    }
  }, [state.status]);

  // Save progress when session is completed
  useEffect(() => {
    if (state.status === 'completed' && !progressSaved && !savingInProgress.current) {
      const saveData = async () => {
        // Prevent duplicate saves with ref
        if (savingInProgress.current) {
          console.log('[ExerciseSession] Save already in progress, skipping');
          return;
        }
        
        savingInProgress.current = true;
        console.log('[ExerciseSession] Starting progress save...');
        
        try {
          // Save user progress
          await saveProgress({
            lessonId: state.lesson.id,
            score,
            stars,
            status: 'completed',
          });

          // Save exercise attempts for analytics
          await saveAttempts({
            attempts: state.answers,
          });

          console.log('[ExerciseSession] Progress saved successfully');
          setProgressSaved(true);
        } catch (error) {
          console.error('[ExerciseSession] Failed to save progress:', error);
          // Still allow user to continue even if save fails
          savingInProgress.current = false; // Allow retry
        }
      };

      saveData();
    }
  }, [state.status, progressSaved]);

  // Handle exit
  const handleExitClick = () => {
    setShowExitModal(true);
  };

  const handleConfirmExit = () => {
    exitSession();
    router.push(`/grade/${state.lesson.grade_level}`);
  };

  const handleCancelExit = () => {
    setShowExitModal(false);
  };

  // Handle completion actions
  const handleBackToDashboard = () => {
    router.push(`/grade/${state.lesson.grade_level}`);
  };

  const handleRetryLesson = () => {
    router.push(`/lesson/${state.lesson.id}`);
  };

  // Render completion screen
  if (state.status === 'completed') {
    return (
      <CompletionScreen
        lessonTitle={state.lesson.title}
        stats={{
          score,
          stars,
          pointsEarned: state.totalPointsEarned,
          timeSpent: totalTime,
          correctCount,
          totalCount: state.exercises.length,
        }}
        onBackToDashboard={handleBackToDashboard}
        onRetryLesson={handleRetryLesson}
        encouragementMessage={getCompletionEncouragement(state.lesson.topic)}
      />
    );
  }

  if (!currentExercise) {
    return (
      <div className="min-h-screen bg-grade1Nordic-snow flex items-center justify-center">
        <p className="text-grade1Nordic-stone">Indlæser øvelse...</p>
      </div>
    );
  }

  // Handle answer submission
  const handleSubmit = () => {
    if (!localAnswer && localAnswer !== 0) return;

    // Parse answer based on type
    let answerData;
    const questionData = currentExercise.question_data;

    switch (currentExercise.type) {
      case 'multiple_choice':
        answerData = parseMultipleChoiceAnswer(
          localAnswer,
          (questionData as MultipleChoiceQuestion).options
        );
        break;
      case 'fill_blank':
        answerData = parseFillBlankAnswer(localAnswer);
        break;
      case 'number_input':
        answerData = parseNumberInputAnswer(localAnswer);
        break;
      case 'drag_drop':
        answerData = parseDragDropAnswer(localAnswer);
        break;
      case 'visual':
        answerData = { data: localAnswer, interactionType: (questionData as VisualQuestion).interactionType };
        break;
      default:
        return;
    }

    // Submit answer directly without state timing issues
    submitAnswer(answerData);
  };

  // Render exercise based on type
  const renderExercise = () => {
    const questionData = currentExercise.question_data;
    const disabled = state.status === 'validating' || state.status.includes('feedback');

    switch (currentExercise.type) {
      case 'multiple_choice': {
        const mcQuestion = questionData as MultipleChoiceQuestion;
        return (
          <MultipleChoiceExercise
            options={mcQuestion.options.map((opt, idx) => ({
              id: `opt-${idx}`,
              label: opt,
              value: opt,
            }))}
            selectedOption={localAnswer}
            onOptionSelect={setLocalAnswer}
            disabled={disabled}
          />
        );
      }

      case 'fill_blank': {
        const fbQuestion = questionData as FillBlankQuestion;
        return (
          <FillInBlankExercise
            value={localAnswer || ''}
            onChange={setLocalAnswer}
            placeholder={fbQuestion.placeholder}
            inputType="text"
            disabled={disabled}
          />
        );
      }

      case 'number_input': {
        const niQuestion = questionData as NumberInputQuestion;
        return (
          <NumberInputExercise
            value={localAnswer}
            onChange={setLocalAnswer}
            min={niQuestion.min}
            max={niQuestion.max}
            step={1}
            placeholder="Indtast tal"
            disabled={disabled}
          />
        );
      }

      case 'drag_drop': {
        const ddQuestion = questionData as DragDropQuestion;
        return (
          <DragAndDropExercise
            items={ddQuestion.items.map(item => ({
              id: item.id,
              content: item.content,
              type: 'text' as const,
            }))}
            dropZones={ddQuestion.dropZones || []}
            mappings={localAnswer || {}}
            onMappingsChange={setLocalAnswer}
            disabled={disabled}
          />
        );
      }

      case 'visual': {
        const vQuestion = questionData as VisualQuestion;
        const metadata = vQuestion.metadata as any || {}; // Type assertion for flexible metadata access
        const interactionType = vQuestion.interactionType;

        // Route to specific visual component based on interaction type
        switch (interactionType) {
          case 'visual_math_notation':
          case 'visual-math': {
            return (
              <VisualMathQuestion
                operand1={metadata.operand1 || 0}
                operand2={metadata.operand2 || 0}
                operation={metadata.operation || '+'}
                options={metadata.options || []}
                selectedValue={localAnswer}
                onSelect={setLocalAnswer}
                disabled={disabled}
              />
            );
          }

          case 'emoji_math':
          case 'emoji-math': {
            const groups = metadata.groups || [];
            return (
              <EmojiMathQuestion
                emoji={metadata.emoji || '🍎'}
                operation={metadata.operation || '+'}
                leftCount={metadata.leftCount || groups[0] || 0}
                rightCount={metadata.rightCount || groups[1] || 0}
                options={metadata.options || []}
                selectedValue={localAnswer}
                onSelect={setLocalAnswer}
                disabled={disabled}
              />
            );
          }

          case 'visual_array':
          case 'visual-array': {
            return (
              <VisualArrayQuestion
                rows={metadata.rows || 1}
                cols={metadata.cols || metadata.columns || 1}
                emoji={metadata.emoji || (metadata.itemType === 'emoji' ? '🟦' : '🟦')}
                showMultiplication={metadata.showMultiplication !== false}
                options={metadata.options || []}
                value={localAnswer}
                onChange={setLocalAnswer}
                disabled={disabled}
              />
            );
          }

          case 'fraction_visual':
          case 'fraction-visual': {
            return (
              <FractionVisualQuestion
                fractionType={metadata.fractionType || metadata.visualType || 'pizza'}
                numerator={metadata.numerator || 1}
                denominator={metadata.denominator || metadata.totalParts || 2}
                shaded={metadata.shaded || metadata.shadedParts || 1}
                options={metadata.options || []}
                value={localAnswer}
                onChange={setLocalAnswer}
                disabled={disabled}
              />
            );
          }

          case 'clock_time':
          case 'clock': {
            return (
              <ClockQuestion
                hour={metadata.hour || 12}
                minute={metadata.minute || 0}
                options={metadata.options || []}
                value={localAnswer}
                onChange={setLocalAnswer}
                disabled={disabled}
                clockSize={metadata.clockSize}
                showMinuteMarks={metadata.showMinuteMarks}
              />
            );
          }

          case 'number_line': {
            // Enhanced number line with jumps
            const showOp = metadata.showOperation || {};
            return (
              <NumberLineQuestion
                start={metadata.start || showOp.start || 0}
                jump={metadata.jump || showOp.jump || 1}
                operation={metadata.operation || showOp.type || '+'}
                range={[metadata.min || 0, metadata.max || 10]}
                options={metadata.options || []}
                value={localAnswer}
                onChange={setLocalAnswer}
                disabled={disabled}
              />
            );
          }

          case 'geometry_shape': {
            return (
              <GeometryShapeQuestion
                shape={metadata.shape || 'rectangle'}
                width={metadata.width || metadata.operand1 || 5}
                height={metadata.height || metadata.operand2 || 5}
                calculationType={metadata.calculationType || 'area'}
                options={metadata.options || []}
                selectedValue={localAnswer}
                onSelect={setLocalAnswer}
                disabled={disabled}
              />
            );
          }

          case 'column_arithmetic': {
            return (
              <ColumnArithmetic
                number1={metadata.number1 || metadata.operand1 || 0}
                number2={metadata.number2 || metadata.operand2 || 0}
                operation={metadata.operation || '+'}
                options={metadata.options || []}
                selectedValue={localAnswer}
                onSelect={setLocalAnswer}
                disabled={disabled}
                interactive={true}
              />
            );
          }

          case 'measurement_comparison': {
            const qData = currentExercise.question_data as any;
            return (
              <MeasurementComparison
                visualData={{
                  measurementType: metadata.measurementType || 'weight',
                  items: metadata.items || [],
                  question: metadata.question || qData.question || '',
                }}
                interactive={true}
                selectedValue={localAnswer}
                onValueChange={setLocalAnswer}
              />
            );
          }

          case 'simple_data_graph': {
            const qData = currentExercise.question_data as any;
            return (
              <SimpleDataGraph
                visualData={{
                  graphType: metadata.graphType || 'bar',
                  title: metadata.title || '',
                  question: metadata.question || qData.question || '',
                  categories: metadata.categories || [],
                  yAxisLabel: metadata.yAxisLabel,
                }}
                interactive={true}
                selectedValue={localAnswer}
                onValueChange={setLocalAnswer}
              />
            );
          }

          case 'decimal_number_line': {
            const qData = currentExercise.question_data as any;
            return (
              <DecimalNumberLine
                visualData={{
                  operation: metadata.operation || 'identify',
                  startValue: metadata.startValue || 0,
                  endValue: metadata.endValue || 1,
                  targetValue: metadata.targetValue,
                  operand: metadata.operand,
                  question: metadata.question || qData.question || '',
                  decimalPlaces: metadata.decimalPlaces || 1,
                  showTenths: metadata.showTenths,
                  showHundredths: metadata.showHundredths,
                }}
                interactive={true}
                selectedValue={localAnswer}
                onValueChange={setLocalAnswer}
              />
            );
          }

          case 'percentage_visual': {
            const qData = currentExercise.question_data as any;
            return (
              <PercentageVisual
                visualData={{
                  visualizationType: metadata.visualizationType || 'circle',
                  percentage: metadata.percentage || 0,
                  fraction: metadata.fraction,
                  question: metadata.question || qData.question || '',
                  showBoth: metadata.showBoth,
                }}
                interactive={true}
                selectedValue={localAnswer}
                onValueChange={setLocalAnswer}
              />
            );
          }

          case 'data_analysis': {
            const qData = currentExercise.question_data as any;
            return (
              <DataAnalysis
                visualData={{
                  analysisType: metadata.analysisType || 'mean',
                  graphType: metadata.graphType || 'bar',
                  title: metadata.title || '',
                  question: metadata.question || qData.question || '',
                  data: metadata.data || [],
                  highlightValue: metadata.highlightValue,
                }}
                interactive={true}
                selectedValue={localAnswer}
                onValueChange={setLocalAnswer}
              />
            );
          }

          // Legacy fallback for old visual exercises
          default:
            return (
              <VisualExercise
                interactionType={vQuestion.interactionType}
                metadata={vQuestion.metadata}
                value={localAnswer}
                onChange={setLocalAnswer}
                disabled={disabled}
              />
            );
        }
      }

      default:
        return <p>Ukendt øvelsestype</p>;
    }
  };

  const questionData = currentExercise.question_data as any;
  const currentHintIndex = state.currentHintsUsed;
  const hasHints = currentExercise.hints && currentExercise.hints.length > 0;
  const canShowHint = hasHints && currentHintIndex < currentExercise.hints.length;

  return (
    <div className="min-h-screen bg-grade1Nordic-snow">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 md:py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={handleExitClick}
            className="p-2 text-grade1Nordic-stone hover:text-grade1Nordic-charcoal transition-colors"
            aria-label="Afslut lektion"
          >
            <X className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-medium text-grade1Nordic-charcoal">
            {state.lesson.title}
          </h1>
          <div className="w-10" /> {/* Spacer for centering */}
        </div>

        {/* Progress Bar */}
        <ExerciseProgressBar
          current={state.currentExerciseIndex + 1}
          total={state.exercises.length}
          className="mb-8"
        />

        {/* Question Card */}
        <ExerciseQuestionCard
          questionText={questionData.question}
          visualElements={questionData.visualElements}
        />

        {/* Hint Card (if showing) */}
        {state.showingHint && currentHintIndex > 0 && (
          <HintCard
            hintText={currentExercise.hints[currentHintIndex - 1]}
            hintNumber={currentHintIndex}
          />
        )}

        {/* Exercise Component */}
        <div className="mb-8">{renderExercise()}</div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={handleSubmit}
            disabled={
              !localAnswer && localAnswer !== 0 || state.status === 'validating'
            }
            className={cn(
              'w-full py-4 px-6 rounded-2xl font-medium text-lg transition-colors',
              'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-grade1Nordic-blue',
              (!localAnswer && localAnswer !== 0) || state.status === 'validating'
                ? 'bg-grade1Nordic-mist text-grade1Nordic-stone cursor-not-allowed'
                : 'bg-grade1Nordic-blue text-white hover:bg-grade1Nordic-blue/90'
            )}
          >
            {state.status === 'validating' ? 'Tjekker...' : 'Tjek svar'}
          </button>

          {canShowHint && !state.showingHint && (
            <button
              onClick={requestHint}
              className="w-full py-4 px-6 rounded-2xl bg-grade1Nordic-sand/20 border-2 border-grade1Nordic-sand text-grade1Nordic-charcoal font-medium text-lg transition-colors hover:bg-grade1Nordic-sand/30"
            >
              💡 Vis hint
            </button>
          )}
        </div>
      </div>

      {/* Feedback Overlay */}
      {(state.status === 'showing_feedback_correct' ||
        state.status === 'showing_feedback_incorrect') && (
        <FeedbackOverlay
          type={state.status === 'showing_feedback_correct' ? 'correct' : 'incorrect'}
          message={
            state.status === 'showing_feedback_correct'
              ? getCorrectFeedback()
              : getIncorrectFeedback(state.currentAttempt - 1)
          }
          pointsEarned={
            state.status === 'showing_feedback_correct'
              ? state.answers[state.currentExerciseIndex]?.pointsEarned
              : undefined
          }
          onDismiss={dismissFeedback}
        />
      )}

      {/* Exit Confirmation Modal */}
      <ExitConfirmationModal
        isOpen={showExitModal}
        onConfirm={handleConfirmExit}
        onCancel={handleCancelExit}
      />
    </div>
  );
}
