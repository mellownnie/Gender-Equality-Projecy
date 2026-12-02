import {
  ArrowRight,
  Award,
  Brain,
  Compass,
  Megaphone,
  RotateCcw,
  Scale,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { ACHIEVEMENT_BADGES, QUIZ_QUESTIONS } from '../data/sdg5Data';
import { PageId, UserProgressState } from '../types';

interface MyImpactPageProps {
  progress: UserProgressState;
  metrics: {
    readCount: number;
    totalTopics: number;
    completedScenarioCount: number;
    totalScenarios: number;
    completedChallengeCount: number;
    totalChallenges: number;
    userSubmittedIdeasCount: number;
    quizPercentage: number;
    earnedBadges: string[];
    overallProgressPercent: number;
  };
  onResetAll: () => void;
  onNavigate: (page: PageId) => void;
}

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

export function MyImpactPage({
  progress,
  metrics,
  onResetAll,
  onNavigate,
}: MyImpactPageProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);

  const modules = [
    {
      title: 'Knowledge Corner',
      detail: `${metrics.readCount} of ${metrics.totalTopics} topics explored`,
      percent: Math.round((metrics.readCount / metrics.totalTopics) * 100),
      page: 'knowledge' as PageId,
      cta: 'Explore Topics',
      color: '#6650A4',
    },
    {
      title: 'Bias Buster Quiz',
      detail:
        progress.quizBestScore !== null
          ? `Best score: ${progress.quizBestScore}/${QUIZ_QUESTIONS.length} (${metrics.quizPercentage}%)`
          : 'Not attempted yet',
      percent: metrics.quizPercentage,
      page: 'quiz' as PageId,
      cta: progress.quizAttempts > 0 ? 'Retake Quiz' : 'Start Quiz',
      color: '#E98B78',
    },
    {
      title: 'Reality Check Simulation',
      detail: `${metrics.completedScenarioCount} of ${metrics.totalScenarios} scenarios completed`,
      percent: Math.round(
        (metrics.completedScenarioCount / metrics.totalScenarios) * 100
      ),
      page: 'simulation' as PageId,
      cta: 'Open Simulator',
      color: '#F2B85B',
    },
    {
      title: 'Take Action Challenges',
      detail: `${metrics.completedChallengeCount} of ${metrics.totalChallenges} actions completed`,
      percent: Math.round(
        (metrics.completedChallengeCount / metrics.totalChallenges) * 100
      ),
      page: 'action' as PageId,
      cta: 'Track Actions',
      color: '#6650A4',
    },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      {/* Header + Inline Reset */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-3 max-w-2xl">
          <p className="text-sm font-semibold text-[#6650A4]">
            My Impact · Personal Learning Dashboard
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1926] tracking-tight">
            Your SDG 5 Learning Journey
          </h1>
          <p className="text-sm sm:text-base text-[#575266] leading-relaxed">
            Track your quiz accuracy, simulation decisions, completed action challenges, and unlocked badges—stored locally in your browser without needing an account.
          </p>
        </div>

        <div className="shrink-0">
          {!confirmingReset ? (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#6650A4]/20 text-xs font-semibold text-[#1C1926] hover:bg-[#F5EEDC] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Progress</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-white border border-rose-300 rounded-xl p-2">
              <span className="text-xs font-medium text-[#1C1926] px-2">
                Clear all saved progress?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmingReset(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="px-3 py-1.5 rounded-lg bg-[#FAF7F2] text-xs font-semibold text-[#575266] hover:text-[#1C1926] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Overall Progress & 4 Summary KPI Cards */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bg-[#1C1926] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#F2B85B]">Overall Progress</p>
            <div className="font-display text-5xl font-bold tabular-nums">
              {metrics.overallProgressPercent}%
            </div>
            <p className="text-sm text-white/75 leading-relaxed">
              Combines reading Knowledge Corner topics, completing Bias Buster, finishing Reality Check scenarios, and taking real-world actions.
            </p>
          </div>
          <div className="space-y-2">
            <div className="h-3 w-full rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#F2B85B] rounded-full transition-all duration-300"
                style={{ width: `${metrics.overallProgressPercent}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-white/70 tabular-nums">
              <span>{metrics.earnedBadges.length} badges earned</span>
              <span>{metrics.userSubmittedIdeasCount} ideas shared</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {modules.map((mod) => (
            <div
              key={mod.title}
              className="bg-white rounded-2xl border border-[#6650A4]/12 p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-base font-bold text-[#1C1926]">
                    {mod.title}
                  </h2>
                  <span className="font-mono text-sm font-semibold text-[#6650A4] tabular-nums">
                    {mod.percent}%
                  </span>
                </div>
                <p className="text-xs text-[#575266] tabular-nums">{mod.detail}</p>
                <div className="h-2 w-full rounded-full bg-[#B9A5E8]/25 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${mod.percent}%`, backgroundColor: mod.color }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate(mod.page)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6650A4] hover:text-[#54408D] cursor-pointer w-fit"
              >
                <span>{mod.cta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Achievement Badges Grid */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-[#1C1926]">
            Your Achievement Badges
          </h2>
          <span className="text-xs font-medium text-[#575266] tabular-nums">
            {metrics.earnedBadges.length} / {ACHIEVEMENT_BADGES.length} unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACHIEVEMENT_BADGES.map((badge) => {
            const unlocked = metrics.earnedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-2xl border p-5 flex items-start gap-4 ${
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
                    {unlocked ? 'Earned' : 'Locked'} · {badge.criteriaText}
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

      {/* Student Voices Shortcut */}
      <section className="bg-white rounded-3xl border border-[#6650A4]/12 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-bold text-[#1C1926]">
            Student Voices Contributions
          </h2>
          <p className="text-sm text-[#575266] tabular-nums">
            You have submitted {metrics.userSubmittedIdeasCount} community idea
            {metrics.userSubmittedIdeasCount === 1 ? '' : 's'} so far.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('voices')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6650A4] text-white text-sm font-semibold hover:bg-[#54408D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Visit Student Voices</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
}
