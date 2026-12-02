import { ArrowLeft, ArrowRight, CheckCircle2, Compass, Lightbulb, RotateCcw, Scale } from 'lucide-react';
import { useMemo, useState } from 'react';
import { REALITY_SCENARIOS } from '../data/sdg5Data';
import { DecisionPattern, PageId } from '../types';

interface RealityCheckPageProps {
  scenarioChoices: Record<string, string>;
  onSelectChoice: (scenarioId: string, choiceId: string) => void;
  onResetScenarios: () => void;
  onNavigate: (page: PageId) => void;
}

const PATTERN_DESCRIPTIONS: Record<
  DecisionPattern,
  { title: string; summary: string; colorClass: string }
> = {
  'active-ally': {
    title: 'Active Ally',
    summary:
      'You tend to step in directly with constructive, practical proposals that shift the group toward fairness.',
    colorClass: 'text-[#6650A4]',
  },
  'empathetic-mediator': {
    title: 'Empathetic Mediator',
    summary:
      'You use thoughtful questions and supportive one-on-one dialogue to help peers reflect without defensiveness.',
    colorClass: 'text-[#6650A4]',
  },
  'cautious-observer': {
    title: 'Cautious Observer',
    summary:
      'You recognize unfairness privately and stay fair in your own actions, even when speaking up in a group feels difficult.',
    colorClass: 'text-[#b57a1c]',
  },
  'unexamined-habit': {
    title: 'Comfort-First / Habitual',
    summary:
      'You leaned toward familiar routines or keeping the peace in the short term—a very common reaction worth reflecting on.',
    colorClass: 'text-[#c2543f]',
  },
};

export function RealityCheckPage({
  scenarioChoices,
  onSelectChoice,
  onResetScenarios,
  onNavigate,
}: RealityCheckPageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showSummary, setShowSummary] = useState(false);

  const currentScenario = REALITY_SCENARIOS[activeIndex];
  const selectedChoiceId = scenarioChoices[currentScenario.id] ?? null;
  const selectedChoice = currentScenario.choices.find((c) => c.id === selectedChoiceId) ?? null;

  const completedCount = Object.keys(scenarioChoices).length;
  const totalScenarios = REALITY_SCENARIOS.length;
  const allCompleted = completedCount === totalScenarios;

  const patternStats = useMemo(() => {
    const counts: Record<DecisionPattern, number> = {
      'active-ally': 0,
      'empathetic-mediator': 0,
      'cautious-observer': 0,
      'unexamined-habit': 0,
    };

    for (const scenario of REALITY_SCENARIOS) {
      const cid = scenarioChoices[scenario.id];
      if (!cid) continue;
      const choice = scenario.choices.find((c) => c.id === cid);
      if (choice) {
        counts[choice.pattern] += 1;
      }
    }

    const sorted = (Object.entries(counts) as [DecisionPattern, number][]).sort(
      (a, b) => b[1] - a[1]
    );
    return {
      counts,
      dominant: sorted[0]?.[0] ?? 'active-ally',
    };
  }, [scenarioChoices]);

  const handleNextScenario = () => {
    if (activeIndex + 1 < totalScenarios) {
      setActiveIndex((prev) => prev + 1);
    } else if (allCompleted) {
      setShowSummary(true);
    }
  };

  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-3 max-w-2xl">
          <p className="text-sm font-semibold text-[#6650A4]">
            Reality Check · Decision-Making Simulation
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1926] tracking-tight text-balance">
            What Would You Do in Everyday Situations?
          </h1>
          <p className="text-sm sm:text-base text-[#575266] leading-relaxed">
            Explore {totalScenarios} realistic school and family scenarios involving gender stereotypes. Every choice reveals real consequences, bias reflections, and a fairer path forward—with zero judgment.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-sm font-medium text-[#575266] tabular-nums">
            {completedCount}/{totalScenarios} completed
          </span>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={() => {
                onResetScenarios();
                setShowSummary(false);
                setActiveIndex(0);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#6650A4]/20 bg-white text-xs font-semibold text-[#1C1926] hover:bg-[#F5EEDC] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Scenario Selector Strip */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Scenarios">
        {REALITY_SCENARIOS.map((sc, idx) => {
          const isDone = Boolean(scenarioChoices[sc.id]);
          const isCurrent = !showSummary && activeIndex === idx;
          return (
            <button
              key={sc.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => {
                setShowSummary(false);
                setActiveIndex(idx);
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isCurrent
                  ? 'bg-[#6650A4] text-white'
                  : isDone
                  ? 'bg-[#F5EEDC] text-[#1C1926] border border-[#6650A4]/20 hover:bg-[#B9A5E8]/25'
                  : 'bg-white text-[#575266] border border-[#6650A4]/15 hover:text-[#1C1926]'
              }`}
            >
              <span className="font-mono tabular-nums">{sc.number}</span>
              <span>{sc.title}</span>
              {isDone && (
                <CheckCircle2
                  className={`w-3.5 h-3.5 ${isCurrent ? 'text-white' : 'text-[#6650A4]'}`}
                />
              )}
            </button>
          );
        })}

        {allCompleted && (
          <button
            type="button"
            onClick={() => setShowSummary(true)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showSummary
                ? 'bg-[#1C1926] text-white'
                : 'bg-[#F2B85B] text-[#1C1926] hover:bg-[#f6c473]'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Final Reflection</span>
          </button>
        )}
      </div>

      {!showSummary ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Stage: Scenario Prompt & Choices */}
          <section className="lg:col-span-6 bg-white rounded-3xl border border-[#6650A4]/15 p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-medium text-[#575266] flex items-center gap-2">
                <span className="font-mono font-semibold text-[#6650A4] tabular-nums">
                  Scenario {currentScenario.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentScenario.setting}</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#1C1926]">
                {currentScenario.title}
              </h2>
              <p className="text-base text-[#1C1926]/90 leading-relaxed pt-1">
                {currentScenario.situation}
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-semibold text-[#575266]">
                Choose how you would respond:
              </h3>
              {currentScenario.choices.map((choice, idx) => {
                const isSelected = selectedChoiceId === choice.id;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => onSelectChoice(currentScenario.id, choice.id)}
                    className={`w-full text-left p-4 rounded-2xl border text-sm leading-relaxed transition-all duration-150 flex items-start gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-[#6650A4] border-[#6650A4] text-white font-medium shadow-sm'
                        : 'bg-[#FAF7F2] border-[#6650A4]/15 text-[#1C1926] hover:bg-[#F5EEDC]'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-semibold mt-0.5 shrink-0 tabular-nums ${
                        isSelected ? 'text-[#F2B85B]' : 'text-[#6650A4]'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span>{choice.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Right Deck: Educational Outcome & Reflection */}
          <section className="lg:col-span-6 bg-white rounded-3xl border border-[#6650A4]/15 p-6 sm:p-8 space-y-6">
            {!selectedChoice ? (
              <div className="py-14 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF7F2] border border-[#6650A4]/15 text-[#6650A4] flex items-center justify-center mx-auto">
                  <Scale className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#1C1926]">
                  Select a Response to See Its Impact
                </h3>
                <p className="text-sm text-[#575266] max-w-sm mx-auto leading-relaxed">
                  You can explore different choices freely to compare how each response affects peers, group culture, and fairness.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#6650A4]/12">
                  <div>
                    <div className="text-xs text-[#575266]">Response Perspective</div>
                    <div className="font-display text-lg font-bold text-[#6650A4]">
                      {selectedChoice.patternLabel}
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[#575266] tabular-nums">
                    Scenario {activeIndex + 1} of {totalScenarios}
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-xs font-semibold text-[#6650A4]">Explanation</h4>
                    <p className="text-sm text-[#1C1926] leading-relaxed">
                      {selectedChoice.explanation}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-xs font-semibold text-[#6650A4]">
                      Potential Consequences
                    </h4>
                    <p className="text-sm text-[#575266] leading-relaxed">
                      {selectedChoice.consequences}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-xs font-semibold text-[#6650A4]">
                      Reflection on Gender Bias
                    </h4>
                    <p className="text-sm text-[#575266] leading-relaxed">
                      {selectedChoice.biasReflection}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F5EEDC]/75 border border-[#F2B85B]/45 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#1C1926]">
                      <Lightbulb className="w-4 h-4 text-[#b57a1c]" />
                      <span>Suggested Fairer Approach</span>
                    </div>
                    <p className="text-sm text-[#1C1926]/90 leading-relaxed">
                      {selectedChoice.fairerApproach}
                    </p>
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-between gap-3 border-t border-[#6650A4]/10">
                  <button
                    type="button"
                    disabled={activeIndex === 0}
                    onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[#575266] hover:bg-[#FAF7F2] disabled:opacity-40 cursor-pointer disabled:cursor-default"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>

                  {activeIndex + 1 < totalScenarios ? (
                    <button
                      type="button"
                      onClick={handleNextScenario}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6650A4] text-white text-sm font-semibold hover:bg-[#54408D] transition-colors cursor-pointer"
                    >
                      <span>Next Scenario</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowSummary(true)}
                      disabled={!allCompleted}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1C1926] text-white text-sm font-semibold hover:bg-[#312c42] disabled:opacity-50 transition-colors cursor-pointer disabled:cursor-not-allowed"
                    >
                      <span>
                        {allCompleted
                          ? 'View Final Reflection'
                          : `Complete All ${totalScenarios} Scenarios`}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </section>
        </div>
      ) : (
        /* Final Reflection Summary */
        <section className="bg-white rounded-3xl border border-[#6650A4]/15 p-6 sm:p-10 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#6650A4]">
              Simulation Complete · Final Reflection
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1926]">
              Your Decision-Making Pattern:{' '}
              <span className={PATTERN_DESCRIPTIONS[patternStats.dominant].colorClass}>
                {PATTERN_DESCRIPTIONS[patternStats.dominant].title}
              </span>
            </h2>
            <p className="text-base text-[#575266] leading-relaxed">
              {PATTERN_DESCRIPTIONS[patternStats.dominant].summary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(Object.keys(PATTERN_DESCRIPTIONS) as DecisionPattern[]).map((key) => (
              <div
                key={key}
                className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#6650A4]/12 space-y-1.5"
              >
                <div className="font-display text-3xl font-bold text-[#6650A4] tabular-nums">
                  {patternStats.counts[key]}
                </div>
                <div className="text-sm font-semibold text-[#1C1926]">
                  {PATTERN_DESCRIPTIONS[key].title}
                </div>
                <p className="text-xs text-[#575266] leading-relaxed">
                  {PATTERN_DESCRIPTIONS[key].summary}
                </p>
              </div>
            ))}
          </div>

          <div className="p-6 rounded-2xl bg-[#F5EEDC]/70 border border-[#F2B85B]/45 space-y-2">
            <h3 className="font-display text-lg font-bold text-[#1C1926]">
              Key Takeaway From Reality Check
            </h3>
            <p className="text-sm text-[#1C1926]/90 leading-relaxed">
              Practicing fair responses in safe simulations makes it much easier to speak up respectfully when real situations happen in class, group chats, or at home. Even one calm question—like asking to rotate roles or compare real qualifications—can shift an entire group’s culture.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('action')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#6650A4] text-white text-sm font-semibold hover:bg-[#54408D] transition-colors cursor-pointer"
            >
              <span>Continue to Take Action</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setShowSummary(false)}
              className="px-5 py-3 rounded-xl bg-[#FAF7F2] border border-[#6650A4]/20 text-sm font-semibold text-[#1C1926] hover:bg-[#F5EEDC] transition-colors cursor-pointer"
            >
              Review Scenarios
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
