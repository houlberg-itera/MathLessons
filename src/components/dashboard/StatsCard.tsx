'use client';

import type { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  icon: LucideIcon;
  value: number;
  label: string;
  iconColor: string;  // e.g., 'text-grade1Nordic-blue'
  iconBg: string;     // e.g., 'bg-grade1Nordic-blue/20'
  delay?: number;
}

/**
 * StatsCard Component (Nordic Design)
 * Reusable card for displaying statistics with icon, value, and label
 * Features minimal design with muted Nordic colors
 */
export default function StatsCard({ 
  icon: Icon, 
  value, 
  label, 
  iconColor,
  iconBg, 
  delay = 0 
}: StatsCardProps) {
  return (
    <div
      className="bg-grade1Nordic-birch rounded-2xl p-6 md:p-8 text-center border border-grade1Nordic-mist transition-colors duration-300"
    >
      {/* Icon Container */}
      <div 
        className={`w-14 h-14 md:w-16 md:h-16 mx-auto mb-4 rounded-full ${iconBg} flex items-center justify-center`}
      >
        <Icon className={`w-7 h-7 md:w-8 md:h-8 ${iconColor}`} strokeWidth={1.5} />
      </div>

      {/* Value */}
      <p className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-2">
        {value.toLocaleString('da-DK')}
      </p>

      {/* Label */}
      <p className="text-sm md:text-base text-grade1Nordic-stone leading-relaxed">
        {label}
      </p>
    </div>
  );
}
