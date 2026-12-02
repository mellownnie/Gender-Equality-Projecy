import {
  ArrowRight,
  Award,
  Brain,
  Check,
  Compass,
  Megaphone,
  MessageSquarePlus,
  Scale,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { ACHIEVEMENT_BADGES, ACTION_CHALLENGES } from '../data/sdg5Data';
import { ActionChallenge, PageId } from '../types';

interface TakeActionPageProps {
  completedChallenges: string[];
  earnedBadges: string[];
  onToggleChallenge: (challengeId: string) => void;
  onNavigate: (page: PageId) => void;
}

const CHALLENGE_CATEGORIES: ('All' | ActionChallenge['category'])[] = [
  'All',
  'Awareness',
  'Classroom',
  'Community',
  'Reflection',
];

function BadgeIcon({ name, unlocked }: { name: string; unlocked: boolean }) {
  const cls = `w-5 h-5 ${unlocked ? 'text-white' : 'text-[#575266]'}`;
  switch (name) {
    case 'compass':
      return <Compass className={cls} />;
    case 'brain':
      return <Brain className={cls} />;
    case 'scale':
      return <Scale className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
    case 'megaphone':
      return <Megaphone className={cls} />;
    default:
      return <Award className={cls} />;
  }
}

export function TakeActionPage({
  completedChallenges,
  earnedBadges,
  onToggleChallenge,
  onNavigate,
}: TakeActionPageProps) {
  const [filter, setFilter] = useState<'All' | ActionChallenge['category']>('All');

  const totalCount = ACTION_CHALLENGES.length;
  const completedCount = completedChallenges.length;
  const completionPct = Math.round((completedCount / totalCount) * 100);

  const visibleChallenges = ACTION_CHALLENGES.filter(
    (ch) => filter === 'All' || ch.category === filter
  );

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      {/* Header & Completion Bar */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7 space-y-3">
          <p className="text-sm font-semibold text-[#6650A4]">
            Take Action · Challenge Tracker
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1926] tracking-tight text-balance">
            Small Everyday Actions Create Real Change
          </h1>
          <p className="text-sm sm:text-base text-[#575266] leading-relaxed max-w-2xl">
            Check off actions as you complete them at school, online, or at home. Your progress and badges are automatically saved in this browser.
          </p>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#6650A4]/15 p-5 space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-semibold text-[#1C1926]">Action Progress</span>
            <span className="font-display text-2xl font-bold text-[#6650A4] tabular-nums">
              {completionPct}%
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-[#B9A5E8]/30 overflow-hidden">
            <div
              className="h-full bg-[#6650A4] rounded-full transition-all duration-300"
              style={{ width: `${completionPct}%` }}
            />
          </div>
          <p className="text-xs text-[#575266] tabular-nums">
            {completedCount} of {totalCount} challenges completed
          </p>
        </div>
      </section>

      {/* Filter Controls */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter challenges">
            {CHALLENGE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === cat
                    ? 'bg-[#6650A4] text-white'
                    : 'bg-white border border-[#6650A4]/15 text-[#575266] hover:text-[#1C1926]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('voices')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#6650A4] hover:text-[#54408D] cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Open Student Voices</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Challenge Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleChallenges.map((challenge) => {
            const isDone = completedChallenges.includes(challenge.id);
            return (
              <article
                key={challenge.id}
                className={`rounded-2xl border p-6 transition-all duration-150 flex flex-col justify-between gap-4 ${
                  isDone
                    ? 'bg-[#F5EEDC]/70 border-[#6650A4]/30'
                    : 'bg-white border-[#6650A4]/12 hover:border-[#6650A4]/30'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs text-[#575266] flex items-center gap-2">
                      <span className="font-semibold text-[#6650A4]">
                        {challenge.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{challenge.estimatedTime}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleChallenge(challenge.id)}
                      aria-pressed={isDone}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isDone
                          ? 'bg-[#6650A4] text-white'
                          : 'bg-[#FAF7F2] border border-[#6650A4]/20 text-[#1C1926] hover:bg-[#F2EFFA]'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{isDone ? 'Completed' : 'Mark Done'}</span>
                    </button>
                  </div>

                  <h2 className="font-display text-lg font-bold text-[#1C1926]">
                    {challenge.title}
                  </h2>
                  <p className="text-sm text-[#575266] leading-relaxed">
                    {challenge.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#6650A4]/10 text-xs text-[#1C1926]/80">
                  Why it matters: <span className="text-[#575266]">{challenge.impactTip}</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Achievement Badges */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-[#1C1926]">
            Achievement Badges
          </h2>
          <p className="text-sm text-[#575266] tabular-nums">
            Unlocked {earnedBadges.length} of {ACHIEVEMENT_BADGES.length} platform milestones
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACHIEVEMENT_BADGES.map((badge) => {
            const unlocked = earnedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-2xl border p-5 flex items-start gap-4 transition-colors ${
                  unlocked
                    ? 'bg-white border-[#6650A4]/30'
                    : 'bg-[#FAF7F2] border-[#6650A4]/10 opacity-75'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    unlocked ? 'bg-[#6650A4]' : 'bg-[#E6E0F2]'
                  }`}
                >
                  <BadgeIcon name={badge.iconName} unlocked={unlocked} />
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#6650A4]">
                    {unlocked ? 'Unlocked' : 'Locked'} · {badge.criteriaText}
                  </div>
                  <h3 className="font-display text-base font-bold text-[#1C1926]">
                    {badge.title}
                  </h3>
                  <p className="text-xs text-[#575266] leading-relaxed">
                    {badge.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Student Voices Bridge Banner */}
      <section className="bg-[#F5EEDC] rounded-3xl border border-[#F2B85B]/40 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1C1926]">
            Have an Idea to Make Your School Fairer?
          </h2>
          <p className="text-sm text-[#575266]">
            Share campaign suggestions or classroom inclusion ideas on the Student Voices board—and unlock the Campus Voice badge.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('voices')}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1C1926] text-white text-sm font-semibold hover:bg-[#322d44] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Go to Student Voices</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
}
