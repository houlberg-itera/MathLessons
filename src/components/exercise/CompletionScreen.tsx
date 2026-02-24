/**
 * Completion Screen Component
 * 
 * Celebrate completion, show stats, provide next actions
 */

'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { formatTimeSpent } from '@/lib/exercise-utils';

interface CompletionStats {
  score: number; // 0-100
  stars: number; // 0-3
  pointsEarned: number;
  timeSpent: number; // seconds
  correctCount: number;
  totalCount: number;
}

interface CompletionScreenProps {
  lessonTitle: string;
  stats: CompletionStats;
  onBackToDashboard: () => void;
  onRetryLesson: () => void;
  encouragementMessage?: string; // Optional custom message
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const starVariants = {
  hidden: { scale: 0, rotate: -45 },
  visible: {
    scale: 1,
    rotate: 0,
    transition: { type: 'spring', stiffness: 500, damping: 15 },
  },
};

export function CompletionScreen({
  lessonTitle,
  stats,
  onBackToDashboard,
  onRetryLesson,
  encouragementMessage,
}: CompletionScreenProps) {
  const defaultEncouragement = `Du er ved at blive rigtig god til ${lessonTitle.toLowerCase()}!`;

  return (
    <div className="min-h-screen bg-grade1Nordic-snow flex items-center justify-center p-6">
      <motion.div
        className="max-w-lg w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Celebration */}
        <motion.div className="text-6xl text-center mb-6" variants={itemVariants}>
          🎉
        </motion.div>

        {/* Heading */}
        <motion.h1
          className="text-4xl font-medium text-center text-grade1Nordic-charcoal mb-8"
          variants={itemVariants}
        >
          GODT KLARET!
        </motion.h1>

        {/* Stars */}
        <motion.div
          className="flex items-center justify-center gap-4 mb-10"
          variants={itemVariants}
        >
          {[1, 2, 3].map((star) => (
            <motion.div
              key={star}
              variants={starVariants}
              className="text-5xl"
              style={{
                filter: star <= stats.stars ? 'none' : 'grayscale(1) opacity(0.3)',
              }}
            >
              ⭐
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Card */}
        <motion.div
          className="bg-grade1Nordic-birch border border-grade1Nordic-mist rounded-3xl p-8 mb-8"
          variants={itemVariants}
        >
          <div className="space-y-4">
            <StatRow label="Din score:" value={`${stats.score}/100`} />
            <StatRow label="Point optjent:" value={`+${stats.pointsEarned}`} />
            <StatRow label="Tid brugt:" value={formatTimeSpent(stats.timeSpent)} />
            <StatRow
              label="Korrekte:"
              value={`${stats.correctCount} af ${stats.totalCount}`}
            />
          </div>
        </motion.div>

        {/* Encouragement */}
        <motion.p
          className="text-center text-lg text-grade1Nordic-charcoal mb-10"
          variants={itemVariants}
        >
          {encouragementMessage || defaultEncouragement} 🌟
        </motion.p>

        {/* Actions */}
        <motion.div className="space-y-3" variants={itemVariants}>
          <button
            onClick={onBackToDashboard}
            className="w-full py-4 px-6 rounded-2xl bg-grade1Nordic-blue text-white font-medium text-lg transition-colors hover:bg-grade1Nordic-blue/90"
          >
            Tilbage til oversigt
          </button>

          <button
            onClick={onRetryLesson}
            className="w-full py-4 px-6 rounded-2xl bg-grade1Nordic-sand text-grade1Nordic-charcoal font-medium text-lg transition-colors hover:bg-grade1Nordic-sand/80"
          >
            Gentag lektion
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-grade1Nordic-stone">{label}</span>
      <span className="text-grade1Nordic-charcoal font-medium text-lg">{value}</span>
    </div>
  );
}
