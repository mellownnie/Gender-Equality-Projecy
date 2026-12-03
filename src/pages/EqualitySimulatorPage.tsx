import { RotateCcw, Sparkles } from 'lucide-react';
import { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { SIMULATOR_DECISIONS } from '../data/genZFeaturesData';
import { SimIndicators } from '../types';

interface EqualitySimulatorPageProps {
  choices: Record<string, string>;
  darkMode: boolean;
  onSelectOption: (decisionId: string, optionId: string) => void;
  onReset: () => void;
  onPlaySound: (type: 'click' | 'success') => void;
}

const BASE_INDICATORS: SimIndicators = {
  inclusion: 40,
  leadershipParity: 32,
  stemOpportunity: 36,
  wellbeing: 45,
};

function clampScore(val: number): number {
  return Math.max(0, Math.min(100, val));
}

export function EqualitySimulatorPage({
  choices,
  darkMode,
  onSelectOption,
  onReset,
  onPlaySound,
}: EqualitySimulatorPageProps) {
  const indicators = useMemo(() => {
    const totals = { ...BASE_INDICATORS };
    for (const dec of SIMULATOR_DECISIONS) {
      const selectedOptId = choices[dec.id];
      const opt = dec.options.find((o) => o.id === selectedOptId);
      if (opt) {
        totals.inclusion += opt.delta.inclusion;
        totals.leadershipParity += opt.delta.leadershipParity;
        totals.stemOpportunity += opt.delta.stemOpportunity;
        totals.wellbeing += opt.delta.wellbeing;
      }
    }
    return {
      inclusion: clampScore(totals.inclusion),
      leadershipParity: clampScore(totals.leadershipParity),
      stemOpportunity: clampScore(totals.stemOpportunity),
      wellbeing: clampScore(totals.wellbeing),
    };
  }, [choices]);

  const completedCount = Object.keys(choices).length;
  const allCompleted = completedCount === SIMULATOR_DECISIONS.length;
  const avgScore = Math.round(
    (indicators.inclusion +
      indicators.leadershipParity +
      indicators.stemOpportunity +
      indicators.wellbeing) /
      4
  );

  const chartData = [
    { name: 'Inclusion', score: indicators.inclusion },
    { name: 'Leadership', score: indicators.leadershipParity },
    { name: 'STEM Access', score: indicators.stemOpportunity },
    { name: 'Wellbeing', score: indicators.wellbeing },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
            EQUALITY SIMULATOR · INTERACTIVE CAMPUS POLICY LAB
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#25212E] dark:text-white tracking-tight">
            Design a Fairer School Culture
          </h1>
          <p className="text-sm sm:text-base text-[#575266] dark:text-[#CBB8F5]/85">
            Make 6 leadership, STEM, budget, and inclusion decisions. Watch how your campus simulation indicators respond in real time.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onPlaySound('click');
            onReset();
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-[#211D2D] border border-[#25212E]/20 dark:border-white/20 text-xs font-bold text-[#25212E] dark:text-white cursor-pointer shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Simulation</span>
        </button>
      </div>

      {/* Explicit Simulation Data Notice + Live Indicator Cards */}
      <div className="space-y-3">
        <div className="text-xs font-mono text-[#575266] dark:text-[#CBB8F5]/80">
          Simulation Disclosure: All scores below are illustrative educational simulation metrics (0–100 model scale), not real-world statistics.
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Inclusion Index', value: indicators.inclusion, color: '#6C4AB6' },
            { label: 'Leadership Parity', value: indicators.leadershipParity, color: '#FF9F91' },
            { label: 'STEM Opportunity', value: indicators.stemOpportunity, color: '#CBB8F5' },
            { label: 'Campus Wellbeing', value: indicators.wellbeing, color: '#F2B85B' },
          ].map((metric) => (
            <div
              key={metric.label}
              className="bg-white dark:bg-[#211D2D] rounded-2xl border-2 border-[#25212E]/15 dark:border-[#CBB8F5]/20 p-5 space-y-2.5"
            >
              <div className="text-xs font-semibold text-[#575266] dark:text-[#CBB8F5]/80">
                {metric.label}
              </div>
              <div className="font-display text-3xl font-extrabold text-[#25212E] dark:text-white tabular-nums">
                {metric.value}/100
              </div>
              <div className="h-2 rounded-full bg-[#FFF4D6] dark:bg-[#171421] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${metric.value}%`, backgroundColor: metric.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Decisions + Live Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          {SIMULATOR_DECISIONS.map((dec) => {
            const chosenId = choices[dec.id];
            const chosenObj = dec.options.find((o) => o.id === chosenId);

            return (
              <article
                key={dec.id}
                className="bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E]/15 dark:border-[#CBB8F5]/25 p-6 space-y-4"
              >
                <div className="space-y-1">
                  <div className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
                    {dec.domain.toUpperCase()}
                  </div>
                  <h2 className="font-display text-lg font-extrabold text-[#25212E] dark:text-white">
                    {dec.title}
                  </h2>
                  <p className="text-sm text-[#575266] dark:text-[#CBB8F5]/85">
                    {dec.scenario}
                  </p>
                </div>

                <div className="space-y-2">
                  {dec.options.map((opt) => {
                    const selected = chosenId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          onPlaySound('success');
                          onSelectOption(dec.id, opt.id);
                        }}
                        className={`w-full text-left p-4 rounded-2xl border-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#6C4AB6] border-[#25212E] dark:border-[#CBB8F5] text-white'
                            : 'bg-[#FFF4D6]/55 dark:bg-[#2A243B] border-[#25212E]/12 dark:border-white/10 text-[#25212E] dark:text-white hover:bg-[#CBB8F5]/30'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {chosenObj && (
                  <div className="p-4 rounded-2xl bg-[#FFF4D6]/85 dark:bg-[#2A243B] text-xs space-y-1">
                    <div className="font-bold text-[#25212E] dark:text-white">
                      {chosenObj.outcomeNote}
                    </div>
                    <div className="text-[#6C4AB6] dark:text-[#CBB8F5] font-medium">
                      {chosenObj.sdgConnection}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Right Sticky Evaluation & Live Chart */}
        <aside className="lg:col-span-5 lg:sticky lg:top-32 space-y-5">
          <div className="bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/30 scrapbook-card p-6 space-y-5">
            <div className="space-y-1">
              <div className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
                LIVE MODEL VISUALIZATION (SIMULATED)
              </div>
              <h2 className="font-display text-xl font-extrabold text-[#25212E] dark:text-white">
                Campus Equality Profile
              </h2>
            </div>

            <div className="w-full h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 8, right: 12, left: -16, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(108,74,182,0.16)" vertical={false} />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: darkMode ? '#F6F2FF' : '#25212E', fontSize: 11 }}
                    tickLine={false}
                  />
                  <YAxis domain={[0, 100]} tick={{ fill: darkMode ? '#CBB8F5' : '#575266', fontSize: 11 }} />
                  <Tooltip
                    formatter={(value) => [`${value ?? 0}/100 (Simulated)`, 'Score']}
                    contentStyle={{
                      backgroundColor: darkMode ? '#211D2D' : '#FFFFFF',
                      color: darkMode ? '#F6F2FF' : '#25212E',
                      borderRadius: '12px',
                      border: '1px solid rgba(108,74,182,0.35)',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="score" fill="#6C4AB6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFF4D6] dark:bg-[#2A243B] border border-[#25212E]/15 dark:border-white/15 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#6C4AB6] dark:text-[#CBB8F5] inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{allCompleted ? 'Final Simulation Evaluation' : `Progress: ${completedCount}/6`}</span>
                </span>
                <span className="font-mono text-sm font-extrabold text-[#25212E] dark:text-white tabular-nums">
                  Avg {avgScore}/100
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#25212E]/90 dark:text-[#F6F2FF]/85 leading-relaxed">
                {!allCompleted
                  ? 'Select options for all 6 campus policies to generate your complete simulation evaluation.'
                  : avgScore >= 85
                  ? 'Thriving Inclusive Campus! Your policies opened beginner STEM access, democratized leadership, and strengthened student safety.'
                  : avgScore >= 60
                  ? 'Mixed Progress Campus: Several inclusive steps took hold, while a few traditional habits still left gaps in parity.'
                  : 'Status Quo Campus: Leaving informal traditions unchanged kept existing barriers intact—try re-running with bolder equity policies!'}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
