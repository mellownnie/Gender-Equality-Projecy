import { ArrowBigUp, CheckCircle2, Info, Send, Sparkles } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { MOVEMENT_CAMPAIGN_TEMPLATES } from '../data/genZFeaturesData';
import { MovementCategory, MovementIdea } from '../types';
import { triggerConfetti } from '../utils/confetti';

interface MovementBoardPageProps {
  ideas: MovementIdea[];
  upvotedIds: string[];
  onAddIdea: (payload: {
    title: string;
    displayName: string;
    category: MovementCategory;
    idea: string;
  }) => void;
  onToggleUpvote: (ideaId: string) => void;
  onPlaySound: (type: 'click' | 'success') => void;
}

const CATEGORIES: MovementCategory[] = [
  'Classroom & Learning',
  'School Clubs & Leadership',
  'Awareness Campaigns',
  'Respect & Anti-Bullying',
];

export function MovementBoardPage({
  ideas,
  upvotedIds,
  onAddIdea,
  onToggleUpvote,
  onPlaySound,
}: MovementBoardPageProps) {
  const [title, setTitle] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [category, setCategory] = useState<MovementCategory>('Classroom & Learning');
  const [ideaText, setIdeaText] = useState('');
  const [filter, setFilter] = useState<'All' | MovementCategory>('All');
  const [errorMsg, setErrorMsg] = useState('');
  const [postedNotice, setPostedNotice] = useState(false);

  const applyTemplate = (tpl: (typeof MOVEMENT_CAMPAIGN_TEMPLATES)[number]) => {
    onPlaySound('click');
    setTitle(tpl.title);
    setCategory(tpl.category);
    setIdeaText(tpl.idea);
    setErrorMsg('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 4 || ideaText.trim().length < 12) {
      setErrorMsg('Please include a campaign title (4+ chars) and clear description (12+ chars).');
      return;
    }
    setErrorMsg('');
    onAddIdea({ title, displayName, category, idea: ideaText });
    setTitle('');
    setDisplayName('');
    setIdeaText('');
    setPostedNotice(true);
    onPlaySound('success');
    triggerConfetti('small');
    setTimeout(() => setPostedNotice(false), 4000);
  };

  const visibleIdeas = ideas.filter((i) => filter === 'All' || i.category === filter);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <div className="space-y-2 max-w-2xl">
        <div className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
          THE MOVEMENT BOARD · STUDENT CAMPAIGN IDEAS
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#25212E] dark:text-white tracking-tight">
          Pitch Ideas. Spark Campus Action.
        </h1>
        <p className="text-sm sm:text-base text-[#575266] dark:text-[#CBB8F5]/85">
          Share school campaign proposals, adapt starter templates, and vote on local ideas (+40 XP when you post!).
        </p>
      </div>

      {/* Campaign Inspiration Templates */}
      <section className="space-y-3">
        <div className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5] flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>CAMPAIGN INSPIRATION TEMPLATES (CLICK TO CUSTOMIZE)</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MOVEMENT_CAMPAIGN_TEMPLATES.map((tpl) => (
            <button
              key={tpl.title}
              type="button"
              onClick={() => applyTemplate(tpl)}
              className="text-left p-4 rounded-2xl bg-[#FFF4D6] dark:bg-[#252036] border-2 border-[#25212E]/15 dark:border-[#CBB8F5]/20 hover:border-[#6C4AB6] transition-colors space-y-1.5 cursor-pointer"
            >
              <div className="text-[11px] font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
                {tpl.category}
              </div>
              <div className="font-display font-bold text-sm text-[#25212E] dark:text-white">
                {tpl.title}
              </div>
              <p className="text-xs text-[#575266] dark:text-[#CBB8F5]/80 line-clamp-2">
                {tpl.idea}
              </p>
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <section className="lg:col-span-5 bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/30 scrapbook-card p-6 space-y-5">
          <h2 className="font-display text-xl font-extrabold text-[#25212E] dark:text-white">
            Post a Campaign Idea
          </h2>

          <div className="p-3.5 rounded-2xl bg-[#FFF4D6] dark:bg-[#2B253B] border border-[#25212E]/15 dark:border-white/15 flex items-start gap-2.5 text-xs text-[#25212E] dark:text-[#F6F2FF]">
            <Info className="w-4 h-4 text-[#6C4AB6] dark:text-[#CBB8F5] shrink-0 mt-0.5" />
            <div>
              <strong>Moderation &amp; Local Prototype Notice:</strong> Submissions &amp; votes are stored locally in your browser. Never share personal info, phone numbers, or real student names.
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label htmlFor="mov-title" className="text-xs font-bold text-[#25212E] dark:text-white">
                Campaign Title
              </label>
              <input
                id="mov-title"
                type="text"
                maxLength={60}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Blind OSIS Policy Showcase"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FFF4D6]/50 dark:bg-[#171421] border border-[#25212E]/15 dark:border-white/15 text-sm text-[#25212E] dark:text-white outline-none focus:border-[#6C4AB6]"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="mov-name" className="text-xs font-bold text-[#25212E] dark:text-white">
                Nickname (optional)
              </label>
              <input
                id="mov-name"
                type="text"
                maxLength={35}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Leave blank for Anonymous Student"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FFF4D6]/50 dark:bg-[#171421] border border-[#25212E]/15 dark:border-white/15 text-sm text-[#25212E] dark:text-white outline-none focus:border-[#6C4AB6]"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="mov-cat" className="text-xs font-bold text-[#25212E] dark:text-white">
                Category
              </label>
              <select
                id="mov-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as MovementCategory)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FFF4D6]/50 dark:bg-[#171421] border border-[#25212E]/15 dark:border-white/15 text-sm text-[#25212E] dark:text-white outline-none focus:border-[#6C4AB6]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="mov-idea" className="text-xs font-bold text-[#25212E] dark:text-white">
                Campaign Plan
              </label>
              <textarea
                id="mov-idea"
                rows={4}
                maxLength={320}
                value={ideaText}
                onChange={(e) => setIdeaText(e.target.value)}
                placeholder="Describe how students can run this campaign..."
                className="w-full px-4 py-3 rounded-xl bg-[#FFF4D6]/50 dark:bg-[#171421] border border-[#25212E]/15 dark:border-white/15 text-sm text-[#25212E] dark:text-white outline-none focus:border-[#6C4AB6] resize-none"
              />
              {errorMsg && <p className="text-xs font-semibold text-rose-600">{errorMsg}</p>}
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6C4AB6] text-white text-sm font-bold hover:bg-[#593a9e] transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Submit Idea (+40 XP)</span>
            </button>

            {postedNotice && (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 text-xs font-bold text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Added to The Movement Board! +40 XP earned.</span>
              </div>
            )}
          </form>
        </section>

        {/* Idea Board */}
        <section className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-extrabold text-[#25212E] dark:text-white">
              Community Ideas ({visibleIdeas.length})
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {(['All', ...CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                    filter === cat
                      ? 'bg-[#6C4AB6] text-white border-[#6C4AB6]'
                      : 'bg-white dark:bg-[#211D2D] text-[#575266] dark:text-[#CBB8F5] border-[#25212E]/15 dark:border-white/15'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {visibleIdeas.map((item) => {
              const upvoted = upvotedIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="bg-white dark:bg-[#211D2D] rounded-2xl border-2 border-[#25212E]/15 dark:border-[#CBB8F5]/20 p-5 flex items-start justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="text-xs font-mono text-[#6C4AB6] dark:text-[#CBB8F5]">
                      {item.category} · {item.isSample ? 'Demo Prototype Sample' : 'Your Submission'}
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-[#25212E] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#575266] dark:text-[#CBB8F5]/85 leading-relaxed">
                      {item.idea}
                    </p>
                    <div className="text-xs text-[#575266] dark:text-[#CBB8F5]/70">
                      Posted by {item.displayName}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onPlaySound('click');
                      onToggleUpvote(item.id);
                    }}
                    aria-pressed={upvoted}
                    className={`flex flex-col items-center justify-center px-3 py-2 rounded-xl border-2 min-w-[56px] shrink-0 transition-colors cursor-pointer ${
                      upvoted
                        ? 'bg-[#6C4AB6] border-[#25212E] text-white'
                        : 'bg-[#FFF4D6]/60 dark:bg-[#2A243B] border-[#25212E]/15 dark:border-white/15 text-[#25212E] dark:text-white'
                    }`}
                  >
                    <ArrowBigUp className={`w-5 h-5 ${upvoted ? 'fill-current' : ''}`} />
                    <span className="font-mono text-xs font-bold tabular-nums">
                      {item.demoUpvotes}
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
