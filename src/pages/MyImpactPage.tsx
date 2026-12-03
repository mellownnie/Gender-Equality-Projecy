import {
  ArrowRight,
  Award,
  Bookmark,
  Brain,
  Compass,
  Flame,
  Megaphone,
  RotateCcw,
  Scale,
  Sparkles,
  Star,
} from 'lucide-react';
import { useState } from 'react';
import { AvatarBadge } from '../components/AvatarBadge';
import {
  AVATAR_OPTIONS,
  BIAS_LAB_QUESTIONS,
  EQUALIZE_QUESTS,
  FLIP_SCRIPT_PROMPTS,
  HERSTORY_FIGURES,
  SIMULATOR_DECISIONS,
  UPGRADED_BADGES,
  VISUAL_NOVEL_SCENARIOS,
} from '../data/genZFeaturesData';
import { NonGenderedAvatarId, PageId, UserProgressState } from '../types';

interface MyImpactPageProps {
  state: UserProgressState;
  levelInfo: {
    level: number;
    title: string;
    nextTitle: string;
    progressToNext: number;
  };
  unlockedBadges: string[];
  totalVnEndings: number;
  onUpdateProfile: (name: string, avatarId: NonGenderedAvatarId) => void;
  onResetAll: () => void;
  onNavigate: (page: PageId) => void;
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

export function MyImpactPage({
  state,
  levelInfo,
  unlockedBadges,
  totalVnEndings,
  onUpdateProfile,
  onResetAll,
  onNavigate,
}: MyImpactPageProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [nameInput, setNameInput] = useState(state.displayName);

  const savedFigures = HERSTORY_FIGURES.filter((f) =>
    state.savedHerstoryIds.includes(f.id)
  );
  const flippedCount = Object.keys(state.flippedScripts).length;
  const simCount = Object.keys(state.simulatorChoices).length;
  const quizPct =
    state.quizBestScore !== null
      ? Math.round((state.quizBestScore / BIAS_LAB_QUESTIONS.length) * 100)
      : 0;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-10">
      {/* Header + Inline Reset */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
            MY IMPACT DASHBOARD
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#25212E] dark:text-white tracking-tight">
            Hey {state.displayName}, Here Is Your Progress
          </h1>
          <p className="text-sm text-[#575266] dark:text-[#CBB8F5]/85">
            Track your XP, user level, quiz results, quests, unlocked badges, and saved Herstory cards.
          </p>
        </div>

        <div className="shrink-0">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#211D2D] border border-[#25212E]/20 dark:border-white/20 text-xs font-bold text-[#25212E] dark:text-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Progress</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-white dark:bg-[#211D2D] border-2 border-rose-500 rounded-xl p-2">
              <span className="text-xs font-bold px-2 text-[#25212E] dark:text-white">
                Reset all XP &amp; data?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold cursor-pointer"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-lg bg-[#FFF4D6] dark:bg-[#2A243B] text-xs font-bold text-[#25212E] dark:text-white cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Level Card + Avatar Customizer */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 bg-[#25212E] dark:bg-[#231E33] text-white rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/30 scrapbook-card p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="flex items-center gap-4">
            <AvatarBadge avatarId={state.avatarId} size="lg" />
            <div>
              <div className="text-xs font-mono text-[#FFF4D6]">
                LEVEL {levelInfo.level} · {levelInfo.title.toUpperCase()}
              </div>
              <div className="font-display text-4xl font-extrabold tabular-nums">
                {state.xp} XP
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="h-3 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#FF9F91] rounded-full transition-all duration-300"
                style={{ width: `${levelInfo.progressToNext}%` }}
              />
            </div>
            <div className="flex justify-between text-xs font-mono text-white/75 tabular-nums">
              <span>Next level: {levelInfo.nextTitle}</span>
              <span>{levelInfo.progressToNext}%</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/15 text-xs tabular-nums">
            <div>
              <div className="text-white/65">Streak</div>
              <div className="font-mono font-bold text-base">{state.streakDays} days</div>
            </div>
            <div>
              <div className="text-white/65">Best Combo</div>
              <div className="font-mono font-bold text-base">{state.bestComboStreak}×</div>
            </div>
            <div>
              <div className="text-white/65">Badges</div>
              <div className="font-mono font-bold text-base">
                {unlockedBadges.length}/{UPGRADED_BADGES.length}
              </div>
            </div>
          </div>
        </div>

        {/* Non-Gendered Avatar & Nickname Customizer */}
        <div className="lg:col-span-6 bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E]/15 dark:border-[#CBB8F5]/25 p-6 sm:p-7 space-y-4">
          <h2 className="font-display text-lg font-extrabold text-[#25212E] dark:text-white">
            Customize Profile (Non-Gendered Avatars)
          </h2>

          <div className="flex flex-wrap gap-2 items-end">
            <div className="flex-1 min-w-[180px] space-y-1">
              <label htmlFor="dash-name" className="text-xs font-bold text-[#575266] dark:text-[#CBB8F5]/80">
                Display Nickname
              </label>
              <input
                id="dash-name"
                type="text"
                maxLength={24}
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                onBlur={() => onUpdateProfile(nameInput, state.avatarId)}
                className="w-full px-3.5 py-2 rounded-xl bg-[#FFF4D6]/55 dark:bg-[#171421] border border-[#25212E]/15 dark:border-white/15 text-sm text-[#25212E] dark:text-white outline-none focus:border-[#6C4AB6]"
              />
            </div>
            <button
              type="button"
              onClick={() => onUpdateProfile(nameInput, state.avatarId)}
              className="px-4 py-2 rounded-xl bg-[#6C4AB6] text-white text-xs font-bold cursor-pointer"
            >
              Save Name
            </button>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {AVATAR_OPTIONS.map((av) => {
              const selected = state.avatarId === av.id;
              return (
                <button
                  key={av.id}
                  type="button"
                  onClick={() => onUpdateProfile(nameInput, av.id)}
                  className={`p-2.5 rounded-2xl border flex flex-col items-center gap-1 cursor-pointer ${
                    selected
                      ? 'border-[#6C4AB6] bg-[#CBB8F5]/30 dark:bg-[#6C4AB6]/30'
                      : 'border-[#25212E]/12 dark:border-white/10'
                  }`}
                >
                  <AvatarBadge avatarId={av.id} size="sm" />
                  <span className="text-[11px] font-bold text-[#25212E] dark:text-white">
                    {av.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning Progress Breakdown */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          {
            title: 'The Bias Lab',
            stat:
              state.quizBestScore !== null
                ? `${state.quizBestScore}/${BIAS_LAB_QUESTIONS.length} (${quizPct}%)`
                : 'Not started',
            pct: quizPct,
            page: 'bias-lab' as PageId,
          },
          {
            title: 'Reality.exe Endings',
            stat: `${totalVnEndings} endings across ${VISUAL_NOVEL_SCENARIOS.length} stories`,
            pct: Math.min(100, Math.round((totalVnEndings / VISUAL_NOVEL_SCENARIOS.length) * 100)),
            page: 'reality-exe' as PageId,
          },
          {
            title: 'Equalize Quests',
            stat: `${state.completedQuests.length}/${EQUALIZE_QUESTS.length} completed`,
            pct: Math.round((state.completedQuests.length / EQUALIZE_QUESTS.length) * 100),
            page: 'quests' as PageId,
          },
          {
            title: 'Flip the Script',
            stat: `${flippedCount}/${FLIP_SCRIPT_PROMPTS.length} statements flipped`,
            pct: Math.round((flippedCount / FLIP_SCRIPT_PROMPTS.length) * 100),
            page: 'flip-script' as PageId,
          },
          {
            title: 'Equality Simulator',
            stat: `${simCount}/${SIMULATOR_DECISIONS.length} policies selected`,
            pct: Math.round((simCount / SIMULATOR_DECISIONS.length) * 100),
            page: 'simulator' as PageId,
          },
          {
            title: 'Herstory Archive',
            stat: `${savedFigures.length} trailblazers bookmarked`,
            pct: Math.min(100, Math.round((savedFigures.length / 5) * 100)),
            page: 'herstory' as PageId,
          },
        ].map((card) => (
          <div
            key={card.title}
            className="bg-white dark:bg-[#211D2D] rounded-2xl border-2 border-[#25212E]/15 dark:border-[#CBB8F5]/20 p-5 space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <h3 className="font-display font-bold text-base text-[#25212E] dark:text-white">
                  {card.title}
                </h3>
                <span className="font-mono text-xs font-bold text-[#6C4AB6] dark:text-[#CBB8F5] tabular-nums">
                  {card.pct}%
                </span>
              </div>
              <p className="text-xs text-[#575266] dark:text-[#CBB8F5]/80 tabular-nums">
                {card.stat}
              </p>
              <div className="h-2 rounded-full bg-[#FFF4D6] dark:bg-[#171421] overflow-hidden">
                <div
                  className="h-full bg-[#6C4AB6] dark:bg-[#CBB8F5] rounded-full"
                  style={{ width: `${card.pct}%` }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(card.page)}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#6C4AB6] dark:text-[#CBB8F5] hover:underline w-fit cursor-pointer"
            >
              <span>Open</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </section>

      {/* Unlocked Badges + Saved Herstory Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 space-y-4">
          <h2 className="font-display text-2xl font-extrabold text-[#25212E] dark:text-white">
            Badges ({unlockedBadges.length}/{UPGRADED_BADGES.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {UPGRADED_BADGES.map((badge) => {
              const unlocked = unlockedBadges.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`rounded-2xl border-2 p-4 flex items-start gap-3 ${
                    unlocked
                      ? 'bg-white dark:bg-[#211D2D] border-[#6C4AB6]'
                      : 'bg-white/60 dark:bg-[#191525] border-[#25212E]/10 dark:border-white/10 opacity-65'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      unlocked ? 'bg-[#6C4AB6]' : 'bg-[#CBB8F5]/40 dark:bg-[#2A243B]'
                    }`}
                  >
                    <BadgeGlyph name={badge.iconName} unlocked={unlocked} />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
                      {unlocked ? 'EARNED' : badge.criteriaText}
                    </div>
                    <div className="font-display text-sm font-bold text-[#25212E] dark:text-white">
                      {badge.title}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-extrabold text-[#25212E] dark:text-white">
              Saved Herstory Cards
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('herstory')}
              className="text-xs font-bold text-[#6C4AB6] dark:text-[#CBB8F5] hover:underline cursor-pointer"
            >
              Browse Archive →
            </button>
          </div>

          {savedFigures.length === 0 ? (
            <div className="bg-white dark:bg-[#211D2D] rounded-2xl border-2 border-[#25212E]/12 dark:border-white/15 p-6 text-center space-y-3">
              <Bookmark className="w-6 h-6 text-[#6C4AB6] dark:text-[#CBB8F5] mx-auto" />
              <p className="text-sm text-[#575266] dark:text-[#CBB8F5]/80">
                No saved biographies yet. Bookmark inspiring figures in the Herstory Archive!
              </p>
              <button
                type="button"
                onClick={() => onNavigate('herstory')}
                className="px-4 py-2 rounded-xl bg-[#6C4AB6] text-white text-xs font-bold cursor-pointer"
              >
                Explore Herstory
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {savedFigures.map((fig) => (
                <div
                  key={fig.id}
                  className="bg-white dark:bg-[#211D2D] rounded-2xl border border-[#25212E]/15 dark:border-white/15 p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-xs font-mono text-[#6C4AB6] dark:text-[#CBB8F5]">
                      {fig.category} · {fig.country}
                    </div>
                    <div className="font-display font-bold text-sm text-[#25212E] dark:text-white">
                      {fig.name}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('herstory')}
                    className="text-xs font-bold text-[#6C4AB6] dark:text-[#CBB8F5] cursor-pointer"
                  >
                    View
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
