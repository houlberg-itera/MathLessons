/**
 * SkillsOverview Component (Nordic Design)
 * 
 * Displays all user skills grouped by category
 * Features:
 * - Grouped by category with emoji headers
 * - Filter by mastery level (All, Mastered, Practicing, Learning)
 * - Responsive grid layout
 * - Empty state for new users
 * - Nordic minimalist design
 */

'use client';

import { useState, useEffect, useMemo } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import { useAuth } from '@/hooks/useAuth';
import { useTranslation } from '@/i18n/hooks';
import { getUserSkills, getCategoryMetadata } from '@/services/skillsMastery';
import SkillBadge, { SkillBadgeSkeleton } from './SkillBadge';
import type { UserSkill, SkillFilter, SkillCategory } from '@/types/skills.types';
import { cn } from '@/lib/utils';

export default function SkillsOverview() {
  const { user } = useAuth();
  const t = useTranslation('skills');
  const tCommon = useTranslation('common');

  const [skills, setSkills] = useState<UserSkill[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<SkillFilter>('all');

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  // Fetch skills on mount
  useEffect(() => {
    async function fetchSkills() {
      if (!user) return;

      setLoading(true);
      const fetchedSkills = await getUserSkills(supabase, user.id);
      setSkills(fetchedSkills);
      setLoading(false);
    }

    fetchSkills();
  }, [user]);

  // Filter skills based on selected filter
  const filteredSkills = useMemo(() => {
    if (filter === 'all') return skills;
    return skills.filter((skill) => skill.masteryLevel === filter);
  }, [skills, filter]);

  // Group skills by category
  const groupedSkills = useMemo(() => {
    const groups: Record<SkillCategory, UserSkill[]> = {
      counting: [],
      addition: [],
      subtraction: [],
      multiplication: [],
      division: [],
      fractions: [],
      geometry: [],
      word_problems: [],
    };

    filteredSkills.forEach((skill) => {
      if (groups[skill.category]) {
        groups[skill.category].push(skill);
      }
    });

    // Remove empty categories
    return Object.entries(groups)
      .filter(([_, skills]) => skills.length > 0)
      .map(([category, skills]) => ({
        category: category as SkillCategory,
        skills,
      }));
  }, [filteredSkills]);

  // Filter buttons
  const filters: { key: SkillFilter; label: string }[] = [
    { key: 'all', label: t('filterAll') },
    { key: 'mastered', label: t('skillsMasteredLevel') },
    { key: 'practicing', label: t('skillsPracticing') },
    { key: 'learning', label: t('skillsLearning') },
  ];

  return (
    <section className="mb-12 md:mb-16">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-medium text-grade1Nordic-charcoal mb-2">
            {t('skillsOverviewTitle')}
          </h2>
          <p className="text-grade1Nordic-stone">
            {t('skillsOverviewSubtitle')}
          </p>
        </div>

        {/* Filter Buttons */}
        {!loading && skills.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {filters.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={cn(
                  'px-4 py-2 rounded-xl text-sm font-medium transition-all',
                  filter === key
                    ? 'bg-grade1Nordic-blue text-white shadow-md'
                    : 'bg-grade1Nordic-birch text-grade1Nordic-stone hover:bg-grade1Nordic-mist'
                )}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <SkillBadgeSkeleton key={i} />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && skills.length === 0 && (
        <div className="text-center py-16 px-6 bg-grade1Nordic-birch rounded-3xl border-2 border-grade1Nordic-mist">
          <div className="text-6xl mb-4">🌱</div>
          <h3 className="text-xl font-medium text-grade1Nordic-charcoal mb-2">
            {t('skillsEmptyState')}
          </h3>
          <p className="text-grade1Nordic-stone">
            {t('skillsEmptyStateDescription')}
          </p>
        </div>
      )}

      {/* No Results for Filter */}
      {!loading && skills.length > 0 && filteredSkills.length === 0 && (
        <div className="text-center py-12 px-6 bg-grade1Nordic-birch rounded-3xl border-2 border-grade1Nordic-mist">
          <div className="text-5xl mb-3">🔍</div>
          <h3 className="text-lg font-medium text-grade1Nordic-charcoal mb-1">
            {t('noSkillsForFilter')}
          </h3>
          <p className="text-sm text-grade1Nordic-stone">
            {t('tryDifferentFilter')}
          </p>
        </div>
      )}

      {/* Skills Grouped by Category */}
      {!loading && groupedSkills.length > 0 && (
        <div className="space-y-10">
          {groupedSkills.map(({ category, skills }) => {
            const metadata = getCategoryMetadata(category);
            return (
              <div key={category}>
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl">{metadata.icon}</span>
                  <h3 className="text-xl font-medium text-grade1Nordic-charcoal">
                    {t(`skillCategories.${category}`)}
                  </h3>
                  <span className="text-sm text-grade1Nordic-stone ml-auto">
                    {skills.length} {skills.length === 1 ? t('skill') : t('skills')}
                  </span>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {skills.map((skill) => (
                    <SkillBadge key={skill.skillId} skill={skill} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
