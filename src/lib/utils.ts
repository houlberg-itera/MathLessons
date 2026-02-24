import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind CSS classes with conflict resolution
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a number with locale-specific formatting (Danish)
 */
export function formatNumber(num: number): string {
  return num.toLocaleString('da-DK');
}

/**
 * Calculate percentage
 */
export function calculatePercentage(value: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
}

/**
 * Format time in seconds to MM:SS
 */
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Shuffle an array (Fisher-Yates algorithm)
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Generate a random integer between min and max (inclusive)
 */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };
    
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Get grade color configuration
 */
export function getGradeColor(grade: number) {
  const colors = {
    1: { primary: '#FF6B9D', secondary: '#FFE66D', accent: '#95E1D3', bg: '#FFF8F3' },
    2: { primary: '#A8E6CF', secondary: '#FFD93D', accent: '#6BCF7F', bg: '#F8FCF9' },
    3: { primary: '#6C5CE7', secondary: '#FFA502', accent: '#FF6348', bg: '#F9F7FF' },
    4: { primary: '#4ECDC4', secondary: '#45B7D1', accent: '#F7B731', bg: '#F0FBFF' },
    5: { primary: '#5F27CD', secondary: '#00D2D3', accent: '#1DD1A1', bg: '#F5F3FF' },
  };
  
  return colors[grade as keyof typeof colors] || colors[1];
}

/**
 * Calculate streak days
 */
export function calculateStreak(lastActiveDate: Date): number {
  const today = new Date();
  const lastActive = new Date(lastActiveDate);
  
  // Reset time to midnight for accurate day comparison
  today.setHours(0, 0, 0, 0);
  lastActive.setHours(0, 0, 0, 0);
  
  const diffTime = Math.abs(today.getTime() - lastActive.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  // If more than 1 day, streak is broken
  return diffDays <= 1 ? diffDays : 0;
}

/**
 * Get achievement badge based on points
 */
export function getAchievementBadge(points: number): string {
  if (points >= 1000) return '🏆 Gold Champion';
  if (points >= 500) return '🥈 Silver Star';
  if (points >= 100) return '🥉 Bronze Beginner';
  return '⭐ Getting Started';
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Sleep/delay function for async operations
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
