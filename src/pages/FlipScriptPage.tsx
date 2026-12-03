import { Check, CheckCircle2, Copy, Lightbulb, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { FLIP_SCRIPT_PROMPTS } from '../data/genZFeaturesData';
import { triggerConfetti } from '../utils/confetti';

interface FlipScriptPageProps {
  flippedScripts: Record<string, string>;
  onSaveRewrite: (promptId: string, rewrite: string) => void;
  onPlaySound: (type: 'click' | 'success') => void;
}

interface RuleFeedback {
  scoreLabel: string;
  messages: string[];
  strong: boolean;
}

function evaluateRewrite(
  input: string,
  avoidTerms: string[],
  recommendedConcepts: string[]
): RuleFeedback {
  const lower = input.trim().toLowerCase();
  const messages: string[] = [];

  if (lower.length < 15) {
    return {
      scoreLabel: 'Needs a bit more detail',
      messages: ['Write a complete sentence (15+ characters) that reframes the statement inclusively.'],
      strong: false,
    };
  }

  const hitsAvoid = avoidTerms.filter((term) => lower.includes(term));
  if (hitsAvoid.length > 0) {
    messages.push(
      `Watch out for leftover phrasing like “${hitsAvoid[0]}”—try replacing it with neutral, skills-based words.`
    );
  } else {
    messages.push('Great job removing exclusionary stereotype wording.');
  }

  const hitsInclusive = recommendedConcepts.filter((word) => lower.includes(word));
  if (hitsInclusive.length >= 2) {
    messages.push(
      `Strong inclusive framing detected (${hitsInclusive.slice(0, 3).join(', ')}).`
    );
  } else {
    messages.push(
      'Tip: Using universal terms like “anyone”, “everyone”, “skills”, or “fair” makes your rewrite even clearer.'
    );
  }

  const strong = hitsAvoid.length === 0 && hitsInclusive.length >= 1;
  return {
    scoreLabel: strong ? 'Inclusive Rewrite Unlocked!' : 'Good Draft — Refine & Test',
    messages,
    strong,
  };
}

export function FlipScriptPage({
  flippedScripts,
  onSaveRewrite,
  onPlaySound,
}: FlipScriptPageProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = FLIP_SCRIPT_PROMPTS[activeIdx];
  const [draft, setDraft] = useState(flippedScripts[current.id] ?? '');
  const [feedback, setFeedback] = useState<RuleFeedback | null>(null);
  const [copied, setCopied] = useState(false);

  const selectPrompt = (idx: number) => {
    onPlaySound('click');
    const nextPrompt = FLIP_SCRIPT_PROMPTS[idx];
    setActiveIdx(idx);
    setDraft(flippedScripts[nextPrompt.id] ?? '');
    setFeedback(null);
    setCopied(false);
  };

  const handleCheckAndSave = () => {
    const result = evaluateRewrite(
      draft,
      current.avoidTerms,
      current.recommendedConcepts
    );
    setFeedback(result);
    if (result.strong) {
      onSaveRewrite(current.id, draft.trim());
      onPlaySound('success');
      triggerConfetti('small');
    } else {
      onPlaySound('click');
    }
  };

  const handleCopy = async () => {
    const textToCopy = draft.trim() || current.sampleRewrite;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      onPlaySound('click');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const completedCount = Object.keys(flippedScripts).length;

  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-7">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
            FLIP THE SCRIPT · STEREOTYPE REWRITING GAME
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#25212E] dark:text-white tracking-tight">
            Rewrite Biased Words Into Fair Rules
          </h1>
          <p className="text-sm text-[#575266] dark:text-[#CBB8F5]/85">
            Transform everyday limiting remarks into inclusive statements. Get instant rule-based feedback and earn +25 XP per script flipped.
          </p>
        </div>

        <div className="text-xs font-mono font-bold text-[#25212E] dark:text-[#CBB8F5] bg-white dark:bg-[#211D2D] border border-[#25212E]/15 dark:border-white/15 px-4 py-2.5 rounded-2xl tabular-nums shrink-0">
          {completedCount} / {FLIP_SCRIPT_PROMPTS.length} flipped
        </div>
      </div>

      {/* Prompt Selector */}
      <div className="flex flex-wrap gap-2">
        {FLIP_SCRIPT_PROMPTS.map((item, idx) => {
          const active = idx === activeIdx;
          const done = Boolean(flippedScripts[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => selectPrompt(idx)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#6C4AB6] text-white border-[#25212E] dark:border-[#CBB8F5]'
                  : 'bg-white dark:bg-[#211D2D] text-[#25212E] dark:text-white border-[#25212E]/15 dark:border-white/15'
              }`}
            >
              <span>{item.category}</span>
              {done && (
                <CheckCircle2
                  className={`w-3.5 h-3.5 ${active ? 'text-[#FFF4D6]' : 'text-[#6C4AB6] dark:text-[#CBB8F5]'}`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Before / After Workspace */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Before Card */}
        <div className="lg:col-span-5 bg-[#FF9F91]/25 dark:bg-[#2B202A] rounded-3xl border-2 border-[#25212E] dark:border-[#FF9F91]/30 p-6 sm:p-7 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-[#25212E] dark:text-[#FF9F91]">
              BEFORE · BIASED STATEMENT
            </span>
            <h2 className="font-display text-2xl font-extrabold text-[#25212E] dark:text-white leading-snug">
              {current.biasedStatement}
            </h2>
          </div>

          <div className="p-4 rounded-2xl bg-white/80 dark:bg-[#1E1926] border border-[#25212E]/10 dark:border-white/10 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
              <Lightbulb className="w-4 h-4" />
              <span>Rewrite Hint</span>
            </div>
            <p className="text-xs sm:text-sm text-[#25212E]/90 dark:text-[#F6F2FF]/85">
              {current.hint}
            </p>
          </div>
        </div>

        {/* After Card */}
        <div className="lg:col-span-7 bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/30 scrapbook-card p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
              AFTER · YOUR INCLUSIVE VERSION
            </span>
            <button
              type="button"
              onClick={() => {
                setDraft(current.sampleRewrite);
                setFeedback(null);
              }}
              className="text-xs font-bold text-[#575266] dark:text-[#CBB8F5]/80 hover:underline cursor-pointer"
            >
              Load example
            </button>
          </div>

          <textarea
            rows={4}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Write a fair, empowering alternative that removes gender stereotypes..."
            aria-label="Your rewritten inclusive statement"
            className="w-full p-4 rounded-2xl bg-[#FFF4D6]/50 dark:bg-[#171421] border-2 border-[#25212E]/15 dark:border-white/15 text-sm sm:text-base text-[#25212E] dark:text-white placeholder:text-[#575266] dark:placeholder:text-[#CBB8F5]/50 outline-none focus:border-[#6C4AB6] resize-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleCheckAndSave}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6C4AB6] text-white text-sm font-bold hover:bg-[#593a9e] transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Check &amp; Save Rewrite</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFF4D6] dark:bg-[#2B253B] text-xs font-bold text-[#25212E] dark:text-white hover:bg-[#CBB8F5]/40 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Statement'}</span>
            </button>
          </div>

          {feedback && (
            <div
              className={`p-4 rounded-2xl border space-y-1.5 ${
                feedback.strong
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700'
                  : 'bg-[#FFF4D6]/75 dark:bg-[#2A243B] border-[#25212E]/15 dark:border-white/15'
              }`}
            >
              <div className="font-display font-bold text-sm text-[#25212E] dark:text-white">
                {feedback.scoreLabel}
              </div>
              <ul className="text-xs sm:text-sm text-[#25212E]/90 dark:text-[#F6F2FF]/85 space-y-1">
                {feedback.messages.map((m, idx) => (
                  <li key={idx}>• {m}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
