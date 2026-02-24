/**
 * Achievement Notification Component
 */

'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, X } from 'lucide-react';

interface Achievement {
  id: number;
  name: string;
  description: string;
  icon: string;
}

interface AchievementNotificationProps {
  achievements: Achievement[];
  onDismiss: () => void;
}

export function AchievementNotification({ achievements, onDismiss }: AchievementNotificationProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (achievements.length > 0) {
      // Auto-dismiss after 5 seconds
      const timer = setTimeout(() => {
        setVisible(false);
        setTimeout(onDismiss, 300);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [achievements, onDismiss]);

  if (achievements.length === 0 || !visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -50 }}
        className="fixed top-4 right-4 z-50 max-w-sm"
      >
        {achievements.map((achievement) => (
          <div
            key={achievement.id}
            className="bg-white rounded-2xl shadow-lg p-6 mb-4 border-2 border-yellow-400"
          >
            <button
              onClick={() => {
                setVisible(false);
                setTimeout(onDismiss, 300);
              }}
              className="absolute top-2 right-2 p-1 hover:bg-stone-100 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                {achievement.icon}
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Trophy className="w-4 h-4 text-yellow-600" />
                  <span className="text-xs font-semibold text-yellow-700 uppercase tracking-wide">
                    Ny præstation!
                  </span>
                </div>
                
                <h3 className="font-bold text-lg text-charcoal mb-1">
                  {achievement.name}
                </h3>
                
                <p className="text-sm text-stone-600">
                  {achievement.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
