import {
  ArrowRight,
  Award,
  Brain,
  Check,
  Compass,
  Flame,
  Megaphone,
  Scale,
  Sparkles,
  Star,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { EQUALIZE_QUESTS, UPGRADED_BADGES } from '../data/genZFeaturesData';
import { PageId } from '../types';
import { triggerConfetti } from '../utils/confetti';

interface QuestsPageProps {
  xp: number;
  levelInfo: {
    level: number;
    title: string;
    currentMinXp: number;
    nextMinXp: number;
    nextTitle: string;
    progressToNext: number;
  };
  streakDays: number;
  completedQuests: string[];
  unlockedBadges: string[];
  onToggleQuest: (questId: string) => void;
  onNavigate: (page: PageId) => void;
  onPlaySound: (type: 'click' | 'success' | 'badge') => void;
}

function BadgeGlyph({ name, unlocked }: { name: string; unlocked: boolean }) {
  const cls = `w-5 h-5 ${unlocked ? 'text-white' : 'text-[#575266] dark:text-[#CBB8F5]/60'}`;
  switch (name) {
    case 'brain':
      return <Brain className={cls} />;
    case 'flame':
      return <Flame className={cls} />;
    case 'scale':
      return <Scale className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
    case 'compass':
      return <Compass className={cls} />;
    case 'megaphone':
      return <Megaphone className={cls} />;
    case 'star':
      return <Star className={cls} />;
    default:
      return <Award className={cls} />;
  }
}

export function QuestsPage({
  xp,
  levelInfo,
  streakDays,
  completedQuests,
  unlockedBadges,
  onToggleQuest,
  onNavigate,
  onPlaySound,
}: QuestsPageProps) {
  const [cadenceFilter, setCadenceFilter] = useState<'All' | 'Daily' | 'Weekly'>('All');

  const visibleQuests = EQUALIZE_QUESTS.filter(
    (q) => cadenceFilter === 'All' || q.cadence === cadenceFilter
  );

  const handleToggle = (questId: string) => {
    const already = completedQuests.includes(questId);
    onToggleQuest(questId);
    if (!already) {
      onPlaySound('badge');
      triggerConfetti('small');
    } else {
      onPlaySound('click');
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-10">
      {/* Level & Streak Hero Strip */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 space-y-2 flex flex-col justify-center">
          <div className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
            EQUALIZE QUESTS · DAILY &amp; WEEKLY MISSIONS
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#25212E] dark:text-white tracking-tight">
            Level Up Your Everyday Impact
          </h1>
          <p className="text-sm sm:text-base text-[#575266] dark:text-[#CBB8F5]/85 max-w-xl">
            Complete missions across the platform or in real school life to earn XP, grow your streak, and unlock achievement badges.
          </p>
        </div>

        <div className="lg:col-span-5 bg-[#25212E] dark:bg-[#231E33] text-white rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/30 scrapbook-card p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-xs font-mono text-[#FFF4D6]">
                LEVEL {levelInfo.level} · {levelInfo.title.toUpperCase()}
              </div>
              <div className="font-display text-3xl font-extrabold tabular-nums mt-0.5">
                {xp} XP
              </div>
            </div>
            <div className="text-right">
              <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF9F91] tabular-nums">
                <Flame className="w-4 h-4" />
                <span>{streakDays}d Streak</span>
              </div>
              <div className="text-xs text-white/70 tabular-nums mt-0.5">
                {completedQuests.length}/{EQUALIZE_QUESTS.length} quests
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="h-2.5 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#FF9F91] rounded-full transition-all duration-300"
                style={{ width: `${levelInfo.progressToNext}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-white/70 font-mono tabular-nums">
              <span>Next: {levelInfo.nextTitle}</span>
              <span>{levelInfo.progressToNext}%</span>
            </div>
          </div>
        </div>
      </section>

      {/* Cadence Filter */}
      <div className="flex flex-wrap gap-2">
        {(['All', 'Daily', 'Weekly'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setCadenceFilter(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              cadenceFilter === tab
                ? 'bg-[#6C4AB6] text-white border-[#6C4AB6]'
                : 'bg-white dark:bg-[#211D2D] text-[#25212E] dark:text-white border-[#25212E]/15 dark:border-white/15'
            }`}
          >
            {tab} Missions
          </button>
        ))}
      </div>

      {/* Missions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleQuests.map((quest) => {
          const done = completedQuests.includes(quest.id);
          return (
            <motion.article
              key={quest.id}
              layout
              className={`rounded-3xl border-2 p-6 flex flex-col justify-between gap-4 transition-colors ${
                done
                  ? 'bg-[#FFF4D6] dark:bg-[#29223B] border-[#6C4AB6]'
                  : 'bg-white dark:bg-[#211D2D] border-[#25212E]/15 dark:border-[#CBB8F5]/20'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
                    {quest.cadence.toUpperCase()} · +{quest.xpReward} XP
                  </span>
                  <button
                    type="button"
                    onClick={() => handleToggle(quest.id)}
                    aria-pressed={done}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      done
                        ? 'bg-[#6C4AB6] text-white'
                        : 'bg-[#FFF4D6] dark:bg-[#171421] text-[#25212E] dark:text-white border border-[#25212E]/15 dark:border-white/15'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{done ? 'Completed' : 'Complete'}</span>
                  </button>
                </div>

                <h2 className="font-display text-lg font-extrabold text-[#25212E] dark:text-white">
                  {quest.title}
                </h2>
                <p className="text-sm text-[#575266] dark:text-[#CBB8F5]/80">
                  {quest.description}
                </p>
              </div>

              {quest.targetPage && (
                <button
                  type="button"
                  onClick={() => onNavigate(quest.targetPage!)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6C4AB6] dark:text-[#CBB8F5] hover:underline w-fit cursor-pointer"
                >
                  <span>Go to activity</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </motion.article>
          );
        })}
      </div>

      {/* Achievement Badges */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-extrabold text-[#25212E] dark:text-white">
            Achievement Badges
          </h2>
          <span className="text-xs font-mono text-[#575266] dark:text-[#CBB8F5]/80 tabular-nums">
            {unlockedBadges.length}/{UPGRADED_BADGES.length} unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {UPGRADED_BADGES.map((badge) => {
            const unlocked = unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-2xl border-2 p-4 flex items-start gap-3.5 ${
                  unlocked
                    ? 'bg-white dark:bg-[#211D2D] border-[#6C4AB6]'
                    : 'bg-white/60 dark:bg-[#191525] border-[#25212E]/10 dark:border-white/10 opacity-70'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    unlocked ? 'bg-[#6C4AB6]' : 'bg-[#CBB8F5]/40 dark:bg-[#2A243B]'
                  }`}
                >
                  <BadgeGlyph name={badge.iconName} unlocked={unlocked} />
                </div>
                <div className="space-y-0.5">
                  <div className="text-[11px] font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
                    {unlocked ? 'UNLOCKED' : badge.criteriaText}
                  </div>
                  <h3 className="font-display text-sm font-extrabold text-[#25212E] dark:text-white">
                    {badge.title}
                  </h3>
                  <p className="text-xs text-[#575266] dark:text-[#CBB8F5]/75">
                    {badge.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
