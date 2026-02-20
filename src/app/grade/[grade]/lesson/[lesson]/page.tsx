'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';

export default function LessonPage({
  params,
}: {
  params: { grade: string; lesson: string };
}) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);

  // Sample questions - would come from database
  const questions = [
    {
      id: 1,
      question: '5 + 3 = ?',
      options: [6, 7, 8, 9],
      correctAnswer: 8,
    },
    {
      id: 2,
      question: '10 - 4 = ?',
      options: [5, 6, 7, 8],
      correctAnswer: 6,
    },
    {
      id: 3,
      question: '2 + 2 = ?',
      options: [3, 4, 5, 6],
      correctAnswer: 4,
    },
  ];

  const currentQ = questions[currentQuestion];
  const totalQuestions = questions.length;
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  const handleAnswerSelect = (answer: number) => {
    if (isCorrect !== null) return; // Already answered
    
    setSelectedAnswer(answer);
    const correct = answer === currentQ.correctAnswer;
    setIsCorrect(correct);
    
    if (correct) {
      setScore(score + 10);
    }
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
    }
  };

  const handleFinish = () => {
    alert(`Lesson Complete! Your score: ${score} points!`);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href={`/grade/${params.grade}`}
            className="inline-flex items-center gap-2 text-brand-blue hover:text-blue-600 mb-4 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Lessons
          </Link>

          <div className="flex items-center justify-between mb-4">
            <h1 className="font-display text-3xl font-bold text-gray-900">
              Lesson {params.lesson}
            </h1>
            <div className="text-right">
              <div className="text-2xl font-bold text-brand-blue">{score}</div>
              <div className="text-sm text-gray-600">Points</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Question {currentQuestion + 1} of {totalQuestions}
          </p>
        </div>

        {/* Question Card */}
        <div className="exercise-container">
          {/* Question */}
          <div className="text-center mb-8">
            <div className="font-math text-5xl font-bold text-gray-900 mb-6">
              {currentQ.question}
            </div>
          </div>

          {/* Answer Options */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {currentQ.options.map((option) => {
              const isSelected = selectedAnswer === option;
              const isAnswered = isCorrect !== null;
              const isThisCorrect = option === currentQ.correctAnswer;
              
              let buttonClass = 'btn text-2xl py-6 font-math font-bold ';
              
              if (!isAnswered) {
                buttonClass += isSelected 
                  ? 'bg-brand-blue text-white ring-4 ring-blue-300' 
                  : 'bg-white text-gray-900 border-2 border-gray-300 hover:border-brand-blue';
              } else {
                if (isThisCorrect) {
                  buttonClass += 'bg-success text-white ring-4 ring-green-300';
                } else if (isSelected && !isThisCorrect) {
                  buttonClass += 'bg-error text-white ring-4 ring-red-300';
                } else {
                  buttonClass += 'bg-gray-100 text-gray-400 cursor-not-allowed';
                }
              }

              return (
                <button
                  key={option}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={isAnswered}
                  className={buttonClass}
                >
                  {option}
                  {isAnswered && isThisCorrect && (
                    <Check className="w-6 h-6 ml-2" />
                  )}
                  {isAnswered && isSelected && !isThisCorrect && (
                    <X className="w-6 h-6 ml-2" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback */}
          {isCorrect !== null && (
            <div className={`text-center mb-6 p-4 rounded-xl ${
              isCorrect ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
            }`}>
              <div className="text-2xl font-bold mb-2">
                {isCorrect ? '🎉 Correct!' : '❌ Not quite right'}
              </div>
              <p className="text-lg">
                {isCorrect 
                  ? 'Great job! You earned 10 points!' 
                  : `The correct answer is ${currentQ.correctAnswer}`}
              </p>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-center">
            {currentQuestion < totalQuestions - 1 ? (
              <button
                onClick={handleNext}
                disabled={isCorrect === null}
                className={isCorrect === null ? 'btn-disabled' : 'btn-primary text-xl py-4'}
              >
                Next Question
                <ArrowRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleFinish}
                disabled={isCorrect === null}
                className={isCorrect === null ? 'btn-disabled' : 'btn-success text-xl py-4'}
              >
                Finish Lesson
                <Check className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Hint Section (placeholder) */}
        <div className="mt-8 text-center">
          <button className="text-warning hover:text-orange-600 font-semibold">
            💡 Need a hint?
          </button>
        </div>
      </div>
    </main>
  );
}
