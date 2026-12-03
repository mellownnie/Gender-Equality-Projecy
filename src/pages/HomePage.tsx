import {
  ArrowRight,
  BookOpen,
  Compass,
  Flame,
  MessageSquare,
  PenTool,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { EditorialImage } from '../components/EditorialImage';
import { OnboardingFlow } from '../components/OnboardingFlow';
import { BIAS_OF_THE_DAY_LIST, HERSTORY_FIGURES } from '../data/genZFeaturesData';
import { COMPARISON_CHART_DATA, VERIFIED_STATS } from '../data/sdg5Data';
import { NonGenderedAvatarId, PageId, UserProgressState } from '../types';

interface HomePageProps {
  state: UserProgressState;
  showTour: boolean;
  onDismissTour: () => void;
  onCompleteOnboarding: (payload: {
    displayName: string;
    avatarId: NonGenderedAvatarId;
    interests: string[];
  }) => void;
  onNavigate: (page: PageId) => void;
  onOpenHerstoryDetail: (figureId: string) => void;
  onPlayClickSound: () => void;
}

export function HomePage({
  state,
  showTour,
  onDismissTour,
  onCompleteOnboarding,
  onNavigate,
  onOpenHerstoryDetail,
  onPlayClickSound,
}: HomePageProps) {
  const [biasIdx, setBiasIdx] = useState(() =>
    new Date().getDate() % BIAS_OF_THE_DAY_LIST.length
  );
  const [herstoryIdx, setHerstoryIdx] = useState(() =>
    new Date().getDate() % HERSTORY_FIGURES.length
  );

  const currentBias = BIAS_OF_THE_DAY_LIST[biasIdx];
  const currentHerstory = HERSTORY_FIGURES[herstoryIdx];

  const shuffleBias = () => {
    onPlayClickSound();
    setBiasIdx((prev) => (prev + 1) % BIAS_OF_THE_DAY_LIST.length);
  };

  const shuffleHerstory = () => {
    onPlayClickSound();
    setHerstoryIdx((prev) => (prev + 1) % HERSTORY_FIGURES.length);
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-10">
      {/* Optional Inline 5-Step Welcome Onboarding */}
      {(!state.onboardingCompleted || showTour) && (
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
          <OnboardingFlow
            initialName={state.displayName}
            initialAvatar={state.avatarId}
            initialInterests={state.interests}
            onComplete={(payload) => {
              onCompleteOnboarding(payload);
              onDismissTour();
            }}
            onLaunchPage={(page) => {
              onNavigate(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onDismiss={onDismissTour}
          />
        </div>
      )}

      {/* 1. GEN Z EDITORIAL SCRAPBOOK HERO */}
      <section className="pt-8 sm:pt-12">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-[#6C4AB6] dark:text-[#CBB8F5]">
                <span>UN SDG 5 · Gender Equality</span>
                <span aria-hidden="true">·</span>
                <span>Gen Z Interactive Hub</span>
              </div>

              <h1 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-extrabold leading-[1.03] tracking-tight text-[#25212E] dark:text-white text-balance">
                Unlearn the Bias. Rewrite the Rules.
              </h1>

              <p className="text-base sm:text-lg text-[#575266] dark:text-[#CBB8F5]/85 leading-relaxed max-w-xl">
                EQUALIZE empowers students to decode everyday gender stereotypes through swipe quizzes, branching visual novels, live polls, and real campus action.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    onPlayClickSound();
                    onNavigate('bias-lab');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#6C4AB6] text-white text-sm font-bold border-2 border-[#25212E] dark:border-[#CBB8F5]/40 scrapbook-card hover:translate-y-[-1px] transition-transform cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Enter The Bias Lab</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onPlayClickSound();
                    onNavigate('reality-exe');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white dark:bg-[#252033] text-[#25212E] dark:text-white text-sm font-bold border-2 border-[#25212E] dark:border-[#CBB8F5]/30 scrapbook-card hover:bg-[#CBB8F5]/30 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Play Reality.exe</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 relative flex items-stretch">
              <EditorialImage
                src="/src/assets/images/scrapbook_hero_collage_1796280336416.jpg"
                alt="Editorial scrapbook collage celebrating gender equality and youth empowerment"
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
                className="border-2 border-[#25212E] dark:border-[#CBB8F5]/30 scrapbook-card"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. RANDOM BIAS OF THE DAY + RANDOM HERSTORY INSPIRATION */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Random Bias of the Day */}
          <article className="lg:col-span-6 bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/25 scrapbook-card p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
                  BIAS OF THE DAY
                </span>
                <button
                  type="button"
                  onClick={shuffleBias}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFF4D6] dark:bg-[#2E2840] text-xs font-bold text-[#25212E] dark:text-white hover:bg-[#CBB8F5]/40 transition-colors cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Shuffle Bias</span>
                </button>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#25212E] dark:text-white leading-snug">
                {currentBias.myth}
              </h2>
              <p className="text-sm sm:text-base text-[#575266] dark:text-[#CBB8F5]/85 leading-relaxed">
                <strong className="text-[#25212E] dark:text-white">Reality check:</strong>{' '}
                {currentBias.reality}
              </p>
            </div>
            <div className="pt-3 border-t border-[#25212E]/10 dark:border-white/10 flex items-center justify-between text-xs text-[#575266] dark:text-[#CBB8F5]/75">
              <span>Source: {currentBias.source}</span>
              <button
                type="button"
                onClick={() => onNavigate('flip-script')}
                className="font-bold text-[#6C4AB6] dark:text-[#CBB8F5] hover:underline cursor-pointer"
              >
                Rewrite biases →
              </button>
            </div>
          </article>

          {/* Random Herstory Inspiration */}
          <article className="lg:col-span-6 bg-[#CBB8F5]/35 dark:bg-[#252036] rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/25 scrapbook-card p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-[#25212E] dark:text-[#CBB8F5]">
                  HERSTORY SPOTLIGHT · {currentHerstory.category.toUpperCase()}
                </span>
                <button
                  type="button"
                  onClick={shuffleHerstory}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#191526] text-xs font-bold text-[#25212E] dark:text-white hover:bg-[#FFF4D6] transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#6C4AB6] dark:text-[#CBB8F5]" />
                  <span>Random Inspiration</span>
                </button>
              </div>
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-extrabold text-[#25212E] dark:text-white">
                  {currentHerstory.name}
                </h2>
                <p className="text-xs font-medium text-[#575266] dark:text-[#CBB8F5]/80">
                  {currentHerstory.country} · {currentHerstory.era}
                </p>
              </div>
              <p className="text-sm sm:text-base text-[#25212E]/90 dark:text-[#F6F2FF]/90 leading-relaxed">
                {currentHerstory.headline}
              </p>
              <p className="text-xs italic text-[#575266] dark:text-[#CBB8F5]/80">
                {currentHerstory.quote}
              </p>
            </div>
            <div className="pt-3 border-t border-[#25212E]/10 dark:border-white/10 flex items-center justify-between text-xs">
              <span className="text-[#575266] dark:text-[#CBB8F5]/75">
                {currentHerstory.source}
              </span>
              <button
                type="button"
                onClick={() => onOpenHerstoryDetail(currentHerstory.id)}
                className="font-bold text-[#6C4AB6] dark:text-[#CBB8F5] hover:underline cursor-pointer"
              >
                Open Archive →
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* 3. INTERACTIVE PLAYGROUND DIRECTORY (Asymmetric Bento) */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <p className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
              EXPLORE THE PLATFORM
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#25212E] dark:text-white tracking-tight">
              Pick Your Mode
            </h2>
          </div>
          <p className="text-sm text-[#575266] dark:text-[#CBB8F5]/80 max-w-md">
            Every activity earns XP, unlocks badges, and saves automatically to your My Impact dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Marquee Card 1: The Bias Lab */}
          <button
            type="button"
            onClick={() => onNavigate('bias-lab')}
            className="md:col-span-7 text-left bg-[#6C4AB6] text-white rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/30 scrapbook-card p-7 flex flex-col justify-between gap-6 hover:translate-y-[-2px] transition-transform cursor-pointer"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="text-xs font-mono text-[#FFF4D6]">01 · SWIPE QUIZ</div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                  The Bias Lab
                </h3>
                <p className="text-sm sm:text-base text-white/85 max-w-md leading-relaxed">
                  Swipe left or right across 16 myth-busting cards, build combo streaks, or test today’s 5-question Daily Challenge.
                </p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                <Flame className="w-6 h-6 text-[#FFF4D6]" />
              </div>
            </div>
            <div className="inline-flex items-center gap-2 text-sm font-bold text-[#FFF4D6]">
              <span>Start swiping</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          {/* Marquee Card 2: Reality.exe */}
          <button
            type="button"
            onClick={() => onNavigate('reality-exe')}
            className="md:col-span-5 text-left bg-[#FF9F91] text-[#25212E] rounded-3xl border-2 border-[#25212E] scrapbook-card p-7 flex flex-col justify-between gap-6 hover:translate-y-[-2px] transition-transform cursor-pointer"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="text-xs font-mono font-bold">02 · VISUAL NOVEL</div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                  Reality.exe
                </h3>
                <p className="text-sm text-[#25212E]/85 leading-relaxed">
                  5 branching school stories with character dialogue and unlockable endings.
                </p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[#25212E]/10 flex items-center justify-center shrink-0">
                <Compass className="w-6 h-6" />
              </div>
            </div>
            <div className="inline-flex items-center gap-2 text-sm font-bold">
              <span>Play story mode</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          {/* Row 2: 3 Secondary Cards */}
          <button
            type="button"
            onClick={() => onNavigate('hot-takes')}
            className="md:col-span-4 text-left bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/25 scrapbook-card p-6 space-y-4 hover:translate-y-[-2px] transition-transform cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#FFF4D6] dark:bg-[#2F2842] text-[#6C4AB6] dark:text-[#CBB8F5] flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-xl font-bold text-[#25212E] dark:text-white">
                Hot Take Wall
              </h3>
              <p className="text-xs sm:text-sm text-[#575266] dark:text-[#CBB8F5]/80">
                Vote Agree / Disagree / Unsure on spicy prompts &amp; reveal verified research.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('flip-script')}
            className="md:col-span-4 text-left bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/25 scrapbook-card p-6 space-y-4 hover:translate-y-[-2px] transition-transform cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#CBB8F5]/45 dark:bg-[#2F2842] text-[#25212E] dark:text-[#CBB8F5] flex items-center justify-center">
              <PenTool className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-xl font-bold text-[#25212E] dark:text-white">
                Flip the Script
              </h3>
              <p className="text-xs sm:text-sm text-[#575266] dark:text-[#CBB8F5]/80">
                Rewrite biased everyday statements into inclusive ones with live feedback.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('simulator')}
            className="md:col-span-4 text-left bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/25 scrapbook-card p-6 space-y-4 hover:translate-y-[-2px] transition-transform cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#FF9F91]/35 dark:bg-[#2F2842] text-[#25212E] dark:text-[#FF9F91] flex items-center justify-center">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-xl font-bold text-[#25212E] dark:text-white">
                Equality Simulator
              </h3>
              <p className="text-xs sm:text-sm text-[#575266] dark:text-[#CBB8F5]/80">
                Make 6 campus policy choices and watch inclusion &amp; parity indicators shift.
              </p>
            </div>
          </button>

          {/* Row 3: Knowledge Corner + Movement Board */}
          <button
            type="button"
            onClick={() => onNavigate('knowledge')}
            className="md:col-span-6 text-left bg-[#FFF4D6] dark:bg-[#252036] rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/25 scrapbook-card p-6 flex items-center justify-between gap-4 hover:translate-y-[-2px] transition-transform cursor-pointer"
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#6C4AB6] text-white flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#25212E] dark:text-white">
                  Knowledge Corner
                </h3>
                <p className="text-xs sm:text-sm text-[#575266] dark:text-[#CBB8F5]/80">
                  10 sourced deep-dives on STEM, Indonesia policy, unpaid care, and leadership.
                </p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-[#6C4AB6] dark:text-[#CBB8F5] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('movement')}
            className="md:col-span-6 text-left bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/25 scrapbook-card p-6 flex items-center justify-between gap-4 hover:translate-y-[-2px] transition-transform cursor-pointer"
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#FF9F91] text-[#25212E] flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#25212E] dark:text-white">
                  The Movement Board
                </h3>
                <p className="text-xs sm:text-sm text-[#575266] dark:text-[#CBB8F5]/80">
                  Post school campaign ideas, use starter templates, and vote locally.
                </p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-[#6C4AB6] dark:text-[#CBB8F5] shrink-0" />
          </button>
        </div>
      </section>

      {/* 4. VERIFIED SDG 5 DATA & CHART */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <p className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
              VERIFIED GLOBAL &amp; INDONESIA FACTS
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[#25212E] dark:text-white">
              Why SDG 5 Still Matters
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('knowledge')}
            className="text-sm font-bold text-[#6C4AB6] dark:text-[#CBB8F5] hover:underline cursor-pointer"
          >
            Browse all 10 research notes →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {VERIFIED_STATS.map((stat) => (
            <article
              key={stat.id}
              className="bg-white dark:bg-[#211D2D] rounded-2xl border-2 border-[#25212E]/15 dark:border-[#CBB8F5]/20 p-5 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <div className="text-xs font-mono text-[#575266] dark:text-[#CBB8F5]/75 tabular-nums">
                  {stat.region} · {stat.year}
                </div>
                <div className="font-display text-4xl font-extrabold text-[#6C4AB6] dark:text-[#CBB8F5] tabular-nums">
                  {stat.value}
                </div>
                <h3 className="text-sm font-bold text-[#25212E] dark:text-white leading-snug">
                  {stat.label}
                </h3>
                <p className="text-xs text-[#575266] dark:text-[#CBB8F5]/80 leading-relaxed">
                  {stat.context}
                </p>
              </div>
              <div className="pt-2 border-t border-[#25212E]/10 dark:border-white/10 text-xs text-[#575266] dark:text-[#CBB8F5]/70">
                Source: {stat.source}
              </div>
            </article>
          ))}
        </div>

        <div className="bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E]/15 dark:border-[#CBB8F5]/20 p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-xl font-bold text-[#25212E] dark:text-white">
                Verified Representation &amp; Participation Snapshot (%)
              </h3>
              <p className="text-xs text-[#575266] dark:text-[#CBB8F5]/80">
                Documented comparison across parliamentary seats, scientific research, and Indonesian labor participation.
              </p>
            </div>
            <span className="text-xs font-mono text-[#575266] dark:text-[#CBB8F5]/70">
              UN Women, IPU, UNESCO, KPU RI, BPS (2023–2024)
            </span>
          </div>

          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={COMPARISON_CHART_DATA} margin={{ top: 10, right: 16, left: 0, bottom: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(108,74,182,0.16)" vertical={false} />
                <XAxis
                  dataKey="metric"
                  tick={{ fill: state.darkMode ? '#F6F2FF' : '#25212E', fontSize: 12 }}
                  axisLine={{ stroke: 'rgba(108,74,182,0.25)' }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  unit="%"
                  tick={{ fill: state.darkMode ? '#CBB8F5' : '#575266', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value) => [`${value ?? ''}%`, '']}
                  contentStyle={{
                    backgroundColor: state.darkMode ? '#211D2D' : '#FFFFFF',
                    color: state.darkMode ? '#F6F2FF' : '#25212E',
                    borderRadius: '12px',
                    border: '1px solid rgba(108,74,182,0.35)',
                    fontSize: '13px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '13px', paddingTop: '8px' }} />
                <Bar dataKey="women" name="Women (%)" fill="#6C4AB6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="men" name="Men (%)" fill="#FF9F91" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
}
