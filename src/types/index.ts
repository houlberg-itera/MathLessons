export type Grade = 1 | 2 | 3 | 4 | 5;

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export type LessonStatus = 'not_started' | 'in_progress' | 'completed';

export type ExerciseType = 
  | 'multiple_choice'
  | 'fill_blank'
  | 'true_false'
  | 'drag_drop'
  | 'number_line'
  | 'word_problem';

export interface User {
  id: string;
  email: string;
  role: 'parent' | 'student';
  createdAt: Date;
  updatedAt: Date;
}

export interface Profile {
  id: string;
  userId: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  gradeLevel: Grade;
  points: number;
  streakDays: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Lesson {
  id: number;
  gradeLevel: Grade;
  topic: string;
  title: string;
  description: string;
  order: number;
  difficulty: DifficultyLevel;
  isActive: boolean;
  exercises?: Exercise[];
}

export interface Exercise {
  id: number;
  lessonId: number;
  type: ExerciseType;
  questionData: QuestionData;
  correctAnswer: any;
  points: number;
  timeLimit?: number;
  hints?: string[];
}

export interface QuestionData {
  question: string;
  options?: any[];
  imageUrl?: string;
  audioUrl?: string;
}

export interface UserProgress {
  id: number;
  userId: string;
  lessonId: number;
  status: LessonStatus;
  score: number;
  attempts: number;
  completedAt?: Date;
}

export interface ExerciseAttempt {
  id: number;
  userId: string;
  exerciseId: number;
  answerGiven: any;
  isCorrect: boolean;
  timeTaken: number;
  hintsUsed: number;
  createdAt: Date;
}

export interface Achievement {
  id: number;
  name: string;
  description: string;
  icon: string;
  pointsRequired: number;
}

export interface UserAchievement {
  id: number;
  userId: string;
  achievementId: number;
  unlockedAt: Date;
}

export interface GradeConfig {
  grade: Grade;
  age: string;
  title: string;
  subtitle: string;
  color: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  bgColor: string;
}
