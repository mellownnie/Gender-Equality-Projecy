import { BarChart2, BookOpenCheck, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { HOT_TAKE_POLLS } from '../data/genZFeaturesData';
import { PollVoteOption } from '../types';

interface HotTakeWallPageProps {
  userVotes: Record<string, PollVoteOption>;
  onCastVote: (pollId: string, vote: PollVoteOption) => void;
  onPlaySound: (type: 'click' | 'success') => void;
}

export function HotTakeWallPage({
  userVotes,
  onCastVote,
  onPlaySound,
}: HotTakeWallPageProps) {
  const [revealedFacts, setRevealedFacts] = useState<Record<string, boolean>>({});

  const toggleFact = (pollId: string) => {
    onPlaySound('click');
    setRevealedFacts((prev) => ({ ...prev, [pollId]: !prev[pollId] }));
  };

  const handleVote = (pollId: string, option: PollVoteOption) => {
    onPlaySound('success');
    onCastVote(pollId, option);
  };

  return (
    <div className="max-w-[1050px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <div className="space-y-3 max-w-2xl">
        <div className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
          HOT TAKE WALL · ANONYMOUS POLLS &amp; EVIDENCE
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#25212E] dark:text-white tracking-tight">
          Where Do You Stand?
        </h1>
        <p className="text-sm sm:text-base text-[#575266] dark:text-[#CBB8F5]/85 leading-relaxed">
          Vote anonymously on everyday statements, compare your stance against the simulated demo baseline, and unlock verified research behind each debate.
        </p>
        <p className="text-xs font-mono text-[#575266] dark:text-[#CBB8F5]/75">
          Note: Baseline counts represent simulated demo classroom votes; your vote is saved locally in your browser.
        </p>
      </div>

      <div className="space-y-6">
        {HOT_TAKE_POLLS.map((poll) => {
          const userChoice = userVotes[poll.id];
          const agreeCount = poll.demoBaselineVotes.agree + (userChoice === 'agree' ? 1 : 0);
          const disagreeCount =
            poll.demoBaselineVotes.disagree + (userChoice === 'disagree' ? 1 : 0);
          const unsureCount = poll.demoBaselineVotes.unsure + (userChoice === 'unsure' ? 1 : 0);
          const totalVotes = agreeCount + disagreeCount + unsureCount;

          const agreePct = Math.round((agreeCount / totalVotes) * 100);
          const disagreePct = Math.round((disagreeCount / totalVotes) * 100);
          const unsurePct = Math.max(0, 100 - agreePct - disagreePct);

          const factOpen = Boolean(revealedFacts[poll.id]);

          const bars: { key: PollVoteOption; label: string; pct: number; count: number; color: string }[] = [
            { key: 'agree', label: 'Agree', pct: agreePct, count: agreeCount, color: '#6C4AB6' },
            { key: 'disagree', label: 'Disagree', pct: disagreePct, count: disagreeCount, color: '#FF9F91' },
            { key: 'unsure', label: 'Unsure', pct: unsurePct, count: unsureCount, color: '#CBB8F5' },
          ];

          return (
            <article
              key={poll.id}
              className="bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/25 scrapbook-card p-6 sm:p-8 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
                  {poll.topicTag}
                </span>
                <span className="text-[#575266] dark:text-[#CBB8F5]/75 tabular-nums">
                  {userChoice ? 'Your local vote added · +15 XP' : 'Tap an option to vote'}
                </span>
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#25212E] dark:text-white leading-snug">
                {poll.statement}
              </h2>

              {/* Voting Buttons */}
              <div className="grid grid-cols-3 gap-2.5">
                {(['agree', 'disagree', 'unsure'] as PollVoteOption[]).map((opt) => {
                  const selected = userChoice === opt;
                  const label =
                    opt === 'agree' ? 'Agree' : opt === 'disagree' ? 'Disagree' : 'Unsure';
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleVote(poll.id, opt)}
                      aria-pressed={selected}
                      className={`py-3 px-3 rounded-2xl border-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#6C4AB6] text-white border-[#25212E] dark:border-[#CBB8F5]'
                          : 'bg-[#FFF4D6]/60 dark:bg-[#2A243B] text-[#25212E] dark:text-white border-[#25212E]/15 dark:border-white/15 hover:bg-[#CBB8F5]/35'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Interactive Percentage Results */}
              {userChoice && (
                <div className="pt-2 space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#575266] dark:text-[#CBB8F5]/80">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <BarChart2 className="w-3.5 h-3.5" />
                      <span>Simulated Demo Baseline + Your Local Vote</span>
                    </span>
                    <span className="font-mono tabular-nums">{totalVotes} total votes</span>
                  </div>

                  <div className="space-y-2.5">
                    {bars.map((bar) => (
                      <div key={bar.key} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold text-[#25212E] dark:text-white tabular-nums">
                          <span>
                            {bar.label} {userChoice === bar.key ? '(Your vote)' : ''}
                          </span>
                          <span>
                            {bar.pct}% · {bar.count}
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-[#FFF4D6] dark:bg-[#171421] overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{ width: `${bar.pct}%`, backgroundColor: bar.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Reveal Facts & Discussion Prompt */}
              <div className="pt-2 border-t border-[#25212E]/10 dark:border-white/10 space-y-3">
                <button
                  type="button"
                  onClick={() => toggleFact(poll.id)}
                  aria-expanded={factOpen}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#6C4AB6] dark:text-[#CBB8F5] hover:underline cursor-pointer"
                >
                  <BookOpenCheck className="w-4 h-4" />
                  <span>{factOpen ? 'Hide Verified Evidence' : 'Reveal the Facts'}</span>
                  {factOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>

                {factOpen && (
                  <div className="p-4 rounded-2xl bg-[#FFF4D6]/80 dark:bg-[#2A243B] border border-[#25212E]/15 dark:border-white/10 space-y-3">
                    <p className="text-sm text-[#25212E] dark:text-[#F6F2FF] leading-relaxed">
                      {poll.verifiedFact}
                    </p>
                    <p className="text-xs font-mono text-[#575266] dark:text-[#CBB8F5]/75">
                      Source: {poll.factSource}
                    </p>
                    <div className="pt-2 border-t border-[#25212E]/10 dark:border-white/10 flex items-start gap-2 text-xs text-[#25212E]/90 dark:text-[#CBB8F5]">
                      <MessageCircle className="w-4 h-4 text-[#6C4AB6] dark:text-[#CBB8F5] shrink-0 mt-0.5" />
                      <span>
                        <strong>Class Discussion Prompt:</strong> {poll.discussionPrompt}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
