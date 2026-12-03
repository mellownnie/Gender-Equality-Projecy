import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Flame,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import { PanInfo, motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { BIAS_LAB_QUESTIONS } from '../data/genZFeaturesData';
import { PageId } from '../types';
import { triggerConfetti } from '../utils/confetti';

interface BiasLabPageProps {
  bestScore: number | null;
  bestCombo: number;
  dailyCompletedDate: string | null;
  onCompleteRun: (payload: {
    score: number;
    totalQuestions: number;
    earnedXp: number;
    maxCombo: number;
    isDaily: boolean;
  }) => void;
  onPlaySound: (type: 'click' | 'success' | 'badge' | 'gentle-miss') => void;
  onNavigate: (page: PageId) => void;
}

export function BiasLabPage({
  bestScore,
  bestCombo,
  dailyCompletedDate,
  onCompleteRun,
  onPlaySound,
  onNavigate,
}: BiasLabPageProps) {
  const todayKey = new Date().toISOString().slice(0, 10);
  const dailyDoneToday = dailyCompletedDate === todayKey;

  const [mode, setMode] = useState<'full' | 'daily'>('full');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);
  const [finished, setFinished] = useState(false);

  // Deterministic 5-question Daily Challenge based on date
  const questions = useMemo(() => {
    if (mode === 'full') return BIAS_LAB_QUESTIONS;
    const daySeed = new Date().getDate() + new Date().getMonth() * 31;
    const picked: typeof BIAS_LAB_QUESTIONS = [];
    for (let i = 0; i < 5; i++) {
      picked.push(BIAS_LAB_QUESTIONS[(daySeed + i * 3) % BIAS_LAB_QUESTIONS.length]);
    }
    return picked;
  }, [mode]);

  const currentQuestion = questions[currentIdx];
  const hasAnswered = selectedIdx !== null;
  const isCorrect = selectedIdx === currentQuestion.correctIndex;
  const isTwoOptionSwipe = currentQuestion.options.length === 2;

  const resetRun = (targetMode: 'full' | 'daily') => {
    setMode(targetMode);
    setCurrentIdx(0);
    setSelectedIdx(null);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setEarnedXp(0);
    setFinished(false);
  };

  const submitAnswer = (optionIdx: number) => {
    if (hasAnswered || finished) return;
    setSelectedIdx(optionIdx);

    if (optionIdx === currentQuestion.correctIndex) {
      const nextCombo = combo + 1;
      const streakBonus = nextCombo >= 3 ? 5 : 0;
      const gain = 15 + streakBonus;
      setScore((s) => s + 1);
      setCombo(nextCombo);
      setMaxCombo((m) => Math.max(m, nextCombo));
      setEarnedXp((xp) => xp + gain);
      onPlaySound('success');
      if (nextCombo >= 3) {
        triggerConfetti('small');
      }
    } else {
      // Learning XP so users are never shamed or punished
      setCombo(0);
      setEarnedXp((xp) => xp + 5);
      onPlaySound('gentle-miss');
    }
  };

  const handleNext = () => {
    onPlaySound('click');
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedIdx(null);
    } else {
      setFinished(true);
      onCompleteRun({
        score,
        totalQuestions: questions.length,
        earnedXp,
        maxCombo,
        isDaily: mode === 'daily',
      });
      triggerConfetti('celebration');
      onPlaySound('badge');
    }
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (!isTwoOptionSwipe || hasAnswered) return;
    if (info.offset.x < -75) {
      submitAnswer(0);
    } else if (info.offset.x > 75) {
      submitAnswer(1);
    }
  };

  // Keyboard shortcuts (ArrowLeft / ArrowRight for 2-option cards, 1/2/3 for all)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (finished) return;
      if (!hasAnswered) {
        if (isTwoOptionSwipe && e.key === 'ArrowLeft') submitAnswer(0);
        if (isTwoOptionSwipe && e.key === 'ArrowRight') submitAnswer(1);
        if (e.key === '1' && currentQuestion.options[0]) submitAnswer(0);
        if (e.key === '2' && currentQuestion.options[1]) submitAnswer(1);
        if (e.key === '3' && currentQuestion.options[2]) submitAnswer(2);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const progressPct = finished
    ? 100
    : Math.round(((currentIdx + (hasAnswered ? 1 : 0)) / questions.length) * 100);

  return (
    <div className="max-w-[920px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-7">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
            THE BIAS LAB · SWIPE QUIZ
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#25212E] dark:text-white tracking-tight">
            Spot the Stereotype. Earn XP.
          </h1>
          <p className="text-sm text-[#575266] dark:text-[#CBB8F5]/80">
            Drag cards left/right, tap options, or use keyboard arrows. Every answer earns XP—even misses teach something new.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => resetRun('full')}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'full'
                ? 'bg-[#6C4AB6] text-white border-[#6C4AB6]'
                : 'bg-white dark:bg-[#211D2D] text-[#25212E] dark:text-white border-[#25212E]/15 dark:border-white/15'
            }`}
          >
            Full Lab ({BIAS_LAB_QUESTIONS.length})
          </button>
          <button
            type="button"
            onClick={() => resetRun('daily')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'daily'
                ? 'bg-[#FF9F91] text-[#25212E] border-[#25212E]'
                : 'bg-white dark:bg-[#211D2D] text-[#25212E] dark:text-white border-[#25212E]/15 dark:border-white/15'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Daily Sprint (5) {dailyDoneToday ? '· Done' : ''}</span>
          </button>
        </div>
      </div>

      {/* Live Gamified Stats Bar */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white dark:bg-[#211D2D] rounded-2xl border border-[#25212E]/15 dark:border-white/15 p-3.5 flex items-center justify-between">
          <span className="text-xs font-semibold text-[#575266] dark:text-[#CBB8F5]/80">
            Run XP
          </span>
          <span className="font-mono text-base font-bold text-[#6C4AB6] dark:text-[#CBB8F5] tabular-nums">
            +{earnedXp} XP
          </span>
        </div>

        <div className="bg-white dark:bg-[#211D2D] rounded-2xl border border-[#25212E]/15 dark:border-white/15 p-3.5 flex items-center justify-between">
          <span className="text-xs font-semibold text-[#575266] dark:text-[#CBB8F5]/80 flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-[#FF9F91]" />
            <span>Combo</span>
          </span>
          <span className="font-mono text-base font-bold text-[#25212E] dark:text-white tabular-nums">
            {combo}×
          </span>
        </div>

        <div className="bg-white dark:bg-[#211D2D] rounded-2xl border border-[#25212E]/15 dark:border-white/15 p-3.5 flex items-center justify-between">
          <span className="text-xs font-semibold text-[#575266] dark:text-[#CBB8F5]/80">
            Best Run
          </span>
          <span className="font-mono text-base font-bold text-[#25212E] dark:text-white tabular-nums">
            {bestScore !== null ? `${bestScore}/${BIAS_LAB_QUESTIONS.length}` : '—'}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs font-mono font-semibold text-[#575266] dark:text-[#CBB8F5]/80 tabular-nums">
          <span>
            {finished
              ? `Completed ${questions.length} cards`
              : `Card ${currentIdx + 1} of ${questions.length}`}
          </span>
          <span>{progressPct}%</span>
        </div>
        <div className="h-3 rounded-full bg-white dark:bg-[#252036] border border-[#25212E]/15 dark:border-white/10 overflow-hidden">
          <div
            className="h-full bg-[#6C4AB6] dark:bg-[#CBB8F5] transition-all duration-300 rounded-full"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {!finished ? (
        <motion.section
          key={`${mode}-${currentQuestion.id}`}
          drag={isTwoOptionSwipe && !hasAnswered ? 'x' : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.28}
          onDragEnd={handleDragEnd}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/30 scrapbook-card p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#6C4AB6] dark:text-[#CBB8F5]">
            <span>
              {currentQuestion.type === 'stereotype-check'
                ? 'SWIPE: FACT VS. STEREOTYPE'
                : currentQuestion.type === 'true-false'
                ? 'SWIPE: TRUE OR FALSE'
                : 'SCENARIO CHECK'}
            </span>
            {combo >= 2 && (
              <span className="inline-flex items-center gap-1 font-bold text-[#25212E] dark:text-[#FFF4D6]">
                <Flame className="w-3.5 h-3.5 text-[#FF9F91]" />
                {combo}× Combo Streak (+5 bonus XP active)
              </span>
            )}
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#25212E] dark:text-white leading-snug">
            {currentQuestion.prompt}
          </h2>

          {currentQuestion.context && (
            <p className="text-sm text-[#575266] dark:text-[#CBB8F5]/80">
              {currentQuestion.context}
            </p>
          )}

          {isTwoOptionSwipe && !hasAnswered && (
            <div className="flex items-center justify-between text-xs text-[#575266] dark:text-[#CBB8F5]/75 pt-1">
              <span className="inline-flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" />
                Drag left for “{currentQuestion.options[0]}”
              </span>
              <span className="inline-flex items-center gap-1">
                Drag right for “{currentQuestion.options[1]}”
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          )}

          <div
            className={`grid gap-3 ${
              isTwoOptionSwipe ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedIdx === idx;
              const isOptionRight = idx === currentQuestion.correctIndex;
              let style =
                'bg-[#FFF4D6]/60 dark:bg-[#2A243B] border-[#25212E]/20 dark:border-white/15 text-[#25212E] dark:text-white hover:bg-[#CBB8F5]/35';

              if (hasAnswered) {
                if (isOptionRight) {
                  style =
                    'bg-emerald-100 dark:bg-emerald-950/60 border-emerald-600 text-emerald-950 dark:text-emerald-200 font-bold';
                } else if (isSelected && !isOptionRight) {
                  style =
                    'bg-rose-100 dark:bg-rose-950/60 border-rose-500 text-rose-950 dark:text-rose-200 font-bold';
                } else {
                  style =
                    'bg-[#FFF4D6]/30 dark:bg-[#191525] border-[#25212E]/10 dark:border-white/10 opacity-60 text-[#575266] dark:text-[#CBB8F5]/60';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={hasAnswered}
                  onClick={() => submitAnswer(idx)}
                  className={`px-5 py-4 rounded-2xl border-2 text-left text-sm sm:text-base font-semibold transition-all flex items-center justify-between gap-3 ${
                    hasAnswered ? 'cursor-default' : 'cursor-pointer'
                  } ${style}`}
                >
                  <span>{opt}</span>
                  {hasAnswered && isOptionRight && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                  )}
                  {hasAnswered && isSelected && !isOptionRight && (
                    <XCircle className="w-5 h-5 text-rose-700 dark:text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {hasAnswered && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-5 rounded-2xl bg-[#FFF4D6]/85 dark:bg-[#2A243B] border border-[#25212E]/15 dark:border-white/15 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-bold text-base text-[#25212E] dark:text-white flex items-center gap-2">
                  {isCorrect ? (
                    <>
                      <Sparkles className="w-4 h-4 text-[#6C4AB6] dark:text-[#CBB8F5]" />
                      <span>Nailed it! +{combo >= 3 ? 20 : 15} XP</span>
                    </>
                  ) : (
                    <span>Myth decoded · +5 Learning XP</span>
                  )}
                </span>
              </div>
              <p className="text-sm text-[#25212E]/90 dark:text-[#F6F2FF]/90 leading-relaxed">
                {currentQuestion.explanation}
              </p>
              <p className="text-xs font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
                Takeaway: {currentQuestion.takeaway}
              </p>
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6C4AB6] text-white text-sm font-bold hover:bg-[#593a9e] transition-colors cursor-pointer"
                >
                  <span>
                    {currentIdx + 1 < questions.length ? 'Next Card' : 'Reveal Results'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </motion.section>
      ) : (
        /* Animated Results Screen */
        <motion.section
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/30 scrapbook-card p-6 sm:p-10 space-y-6"
        >
          <div className="flex items-center gap-3 text-[#6C4AB6] dark:text-[#CBB8F5]">
            <Trophy className="w-7 h-7" />
            <span className="font-mono text-xs font-bold">
              {mode === 'daily' ? 'DAILY SPRINT COMPLETE' : 'BIAS LAB RUN COMPLETE'}
            </span>
          </div>

          <div className="flex flex-wrap items-baseline gap-6">
            <div className="font-display text-5xl font-extrabold text-[#25212E] dark:text-white tabular-nums">
              {score} / {questions.length}
            </div>
            <div className="font-mono text-lg font-bold text-[#6C4AB6] dark:text-[#CBB8F5] tabular-nums">
              +{earnedXp} XP earned · Max {maxCombo}× combo
            </div>
          </div>

          <p className="text-base text-[#575266] dark:text-[#CBB8F5]/85 leading-relaxed">
            {score / questions.length >= 0.8
              ? 'Sharp stereotype radar! You spotted hidden double standards and backed your answers with real data.'
              : 'Awesome run! Every myth you just decoded sharpens how you notice everyday bias at school and online.'}
          </p>

          {(score / questions.length >= 0.8 || Math.max(bestCombo, maxCombo) >= 5) && (
            <div className="p-4 rounded-2xl bg-[#FFF4D6] dark:bg-[#2B253B] border border-[#25212E]/15 dark:border-white/15 text-sm font-semibold text-[#25212E] dark:text-white">
              Badge milestone progress updated! Check your unlocked badges on My Impact.
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => resetRun(mode)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#6C4AB6] text-white text-sm font-bold hover:bg-[#593a9e] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Play Again</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('reality-exe')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#FF9F91] text-[#25212E] text-sm font-bold hover:bg-[#ff8b7a] transition-colors cursor-pointer"
            >
              <span>Play Reality.exe</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('impact')}
              className="px-5 py-3 rounded-2xl border border-[#25212E]/20 dark:border-white/20 text-sm font-bold text-[#25212E] dark:text-white hover:bg-[#FFF4D6] dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              My Impact
            </button>
          </div>
        </motion.section>
      )}
    </div>
  );
}
