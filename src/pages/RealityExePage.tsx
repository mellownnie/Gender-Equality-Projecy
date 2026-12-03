import { ArrowRight, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { VISUAL_NOVEL_SCENARIOS } from '../data/genZFeaturesData';
import { PageId } from '../types';
import { triggerConfetti } from '../utils/confetti';

interface RealityExePageProps {
  unlockedEndings: Record<string, string[]>;
  onUnlockEnding: (scenarioId: string, endingId: string, xpReward: number) => void;
  onPlaySound: (type: 'click' | 'success' | 'badge') => void;
  onNavigate: (page: PageId) => void;
}

export function RealityExePage({
  unlockedEndings,
  onUnlockEnding,
  onPlaySound,
  onNavigate,
}: RealityExePageProps) {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [currentNodeId, setCurrentNodeId] = useState(
    VISUAL_NOVEL_SCENARIOS[0].startNodeId
  );
  const [historyTrail, setHistoryTrail] = useState<string[]>([]);

  const scenario = VISUAL_NOVEL_SCENARIOS[scenarioIndex];
  const node = scenario.nodes[currentNodeId] ?? scenario.nodes[scenario.startNodeId];
  const totalEndingsCount = Object.values(unlockedEndings).reduce(
    (s, arr) => s + arr.length,
    0
  );

  const selectScenario = (idx: number) => {
    onPlaySound('click');
    setScenarioIndex(idx);
    setCurrentNodeId(VISUAL_NOVEL_SCENARIOS[idx].startNodeId);
    setHistoryTrail([]);
  };

  const handleChoose = (choiceLabel: string, nextNodeId: string) => {
    onPlaySound('click');
    setHistoryTrail((prev) => [...prev, choiceLabel]);
    setCurrentNodeId(nextNodeId);
    const nextNode = scenario.nodes[nextNodeId];
    if (nextNode?.ending) {
      onUnlockEnding(scenario.id, nextNode.ending.id, nextNode.ending.xpReward);
      triggerConfetti('small');
      onPlaySound('badge');
    }
  };

  const replayScenario = () => {
    onPlaySound('click');
    setCurrentNodeId(scenario.startNodeId);
    setHistoryTrail([]);
  };

  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-7">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
            REALITY.EXE · INTERACTIVE VISUAL NOVEL
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#25212E] dark:text-white tracking-tight">
            Your Choices Shape the Ending
          </h1>
          <p className="text-sm text-[#575266] dark:text-[#CBB8F5]/85">
            Step into 5 branching high-school episodes. Navigate peer dialogue, unlock multiple endings, and replay anytime.
          </p>
        </div>

        <div className="text-xs font-mono font-bold text-[#25212E] dark:text-[#CBB8F5] bg-white dark:bg-[#211D2D] border border-[#25212E]/15 dark:border-white/15 px-4 py-2.5 rounded-2xl tabular-nums shrink-0">
          {totalEndingsCount} endings unlocked
        </div>
      </div>

      {/* Episode Selector */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Visual novel episodes">
        {VISUAL_NOVEL_SCENARIOS.map((sc, idx) => {
          const active = idx === scenarioIndex;
          const endingsForSc = unlockedEndings[sc.id]?.length ?? 0;
          return (
            <button
              key={sc.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => selectScenario(idx)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold border transition-all cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#6C4AB6] text-white border-[#25212E] dark:border-[#CBB8F5]'
                  : 'bg-white dark:bg-[#211D2D] text-[#25212E] dark:text-white border-[#25212E]/15 dark:border-white/15 hover:bg-[#CBB8F5]/30'
              }`}
            >
              <span className="font-mono tabular-nums">{sc.number}</span>
              <span>{sc.title}</span>
              {endingsForSc > 0 && (
                <CheckCircle2
                  className={`w-3.5 h-3.5 ${active ? 'text-[#FFF4D6]' : 'text-[#6C4AB6] dark:text-[#CBB8F5]'}`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Visual Novel Stage */}
      <section className="rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/30 scrapbook-card overflow-hidden bg-white dark:bg-[#211D2D]">
        {/* Scene Backdrop + Character Portrait */}
        <div className="relative h-56 sm:h-72 w-full overflow-hidden border-b-2 border-[#25212E] dark:border-white/15">
          <img
            src="/src/assets/images/reality_exe_backdrop_1796280340034.jpg"
            alt={`Visual novel scene backdrop for ${scenario.title}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#25212E]/85 via-[#25212E]/30 to-transparent" />

          {/* Episode Info */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 text-xs text-white">
            <span className="px-3 py-1 rounded-xl bg-[#25212E]/75 backdrop-blur-xs font-mono font-semibold">
              EP {scenario.number} · {scenario.setting}
            </span>
            <button
              type="button"
              onClick={replayScenario}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#25212E]/75 hover:bg-[#25212E] text-white font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay</span>
            </button>
          </div>

          {/* Character Sprite Emblem + Speaker Nameplate */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 border-white flex items-center justify-center font-display text-xl font-extrabold text-white shrink-0 shadow-md"
                style={{ backgroundColor: node.avatarColor }}
                aria-hidden="true"
              >
                {node.speaker.slice(0, 2).toUpperCase()}
              </div>
              <div className="text-white">
                <div className="font-display text-lg sm:text-xl font-extrabold leading-tight">
                  {node.speaker}
                </div>
                <div className="text-xs text-[#FFF4D6] font-medium">
                  {node.speakerRole} · Mood: {node.emotion}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dialogue & Choices Area */}
        <motion.div
          key={`${scenario.id}-${node.id}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="p-6 sm:p-8 space-y-6"
        >
          {node.narration && (
            <p className="text-xs font-medium text-[#575266] dark:text-[#CBB8F5]/80 italic">
              {node.narration}
            </p>
          )}

          <blockquote className="font-display text-xl sm:text-2xl font-bold text-[#25212E] dark:text-white leading-snug">
            “{node.dialogue}”
          </blockquote>

          {/* Choices OR Ending Card */}
          {node.choices && node.choices.length > 0 ? (
            <div className="space-y-3 pt-2">
              <div className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
                CHOOSE YOUR RESPONSE:
              </div>
              {node.choices.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleChoose(ch.label, ch.nextNodeId)}
                  className="w-full text-left p-4 rounded-2xl bg-[#FFF4D6]/65 dark:bg-[#2B253B] hover:bg-[#CBB8F5]/40 dark:hover:bg-[#38304E] border-2 border-[#25212E]/15 dark:border-white/15 text-sm sm:text-base font-semibold text-[#25212E] dark:text-white flex items-start justify-between gap-3 transition-colors cursor-pointer"
                >
                  <span className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold text-[#6C4AB6] dark:text-[#CBB8F5] mt-1">
                      0{idx + 1}
                    </span>
                    <span>{ch.label}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0 mt-1 text-[#6C4AB6] dark:text-[#CBB8F5]" />
                </button>
              ))}
            </div>
          ) : node.ending ? (
            <div className="p-6 rounded-2xl bg-[#FFF4D6] dark:bg-[#2B253B] border-2 border-[#25212E]/20 dark:border-[#CBB8F5]/30 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
                  <Sparkles className="w-4 h-4" />
                  <span>ENDING REACHED · +{node.ending.xpReward} XP</span>
                </div>
                <span className="text-xs font-bold text-[#25212E] dark:text-white">
                  {node.ending.badgeLabel}
                </span>
              </div>

              <h3 className="font-display text-2xl font-extrabold text-[#25212E] dark:text-white">
                {node.ending.title}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-xl bg-white/80 dark:bg-[#1E1A2B] space-y-1">
                  <div className="text-xs font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
                    What Happened
                  </div>
                  <p className="text-[#25212E] dark:text-[#F6F2FF]/90 leading-relaxed">
                    {node.ending.consequenceSummary}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/80 dark:bg-[#1E1A2B] space-y-1">
                  <div className="text-xs font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
                    Bias Takeaway
                  </div>
                  <p className="text-[#25212E] dark:text-[#F6F2FF]/90 leading-relaxed">
                    {node.ending.biasTakeaway}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={replayScenario}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25212E] dark:bg-[#CBB8F5] text-white dark:text-[#25212E] text-xs font-bold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Try Different Choice</span>
                </button>
                {scenarioIndex + 1 < VISUAL_NOVEL_SCENARIOS.length ? (
                  <button
                    type="button"
                    onClick={() => selectScenario(scenarioIndex + 1)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6C4AB6] text-white text-xs font-bold cursor-pointer"
                  >
                    <span>Next Episode</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('simulator')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6C4AB6] text-white text-xs font-bold cursor-pointer"
                  >
                    <span>Try Equality Simulator</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ) : null}

          {historyTrail.length > 0 && (
            <div className="pt-2 text-xs text-[#575266] dark:text-[#CBB8F5]/75">
              Choices made this run: {historyTrail.length} step{historyTrail.length === 1 ? '' : 's'}
            </div>
          )}
        </motion.div>
      </section>
    </div>
  );
}
