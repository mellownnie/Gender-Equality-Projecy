import { ArrowRight, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  EQUALIZE_QUESTS,
  FLIP_SCRIPT_PROMPTS,
  HERSTORY_FIGURES,
  HOT_TAKE_POLLS,
  VISUAL_NOVEL_SCENARIOS,
} from '../data/genZFeaturesData';
import { KNOWLEDGE_TOPICS } from '../data/sdg5Data';
import { PageId } from '../types';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  section: string;
  page: PageId;
}

export function SearchModal({ open, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');

  const allItems: SearchResult[] = useMemo(() => {
    const items: SearchResult[] = [
      {
        id: 'nav-bias-lab',
        title: 'The Bias Lab',
        subtitle: '16-question swipe quiz with XP, combos, and Daily Challenge',
        section: 'Feature',
        page: 'bias-lab',
      },
      {
        id: 'nav-reality',
        title: 'Reality.exe Visual Novel',
        subtitle: '5 branching high-school stories with multiple endings',
        section: 'Feature',
        page: 'reality-exe',
      },
      {
        id: 'nav-hottake',
        title: 'Hot Take Wall',
        subtitle: 'Interactive polls, verified facts, and class discussion prompts',
        section: 'Feature',
        page: 'hot-takes',
      },
      {
        id: 'nav-flip',
        title: 'Flip the Script',
        subtitle: 'Rewrite biased statements with inclusivity feedback',
        section: 'Feature',
        page: 'flip-script',
      },
      {
        id: 'nav-herstory',
        title: 'Herstory Archive',
        subtitle: 'Visual archive & timeline of women pioneers',
        section: 'Feature',
        page: 'herstory',
      },
      {
        id: 'nav-sim',
        title: 'Equality Simulator',
        subtitle: 'Build a fair campus across 6 policy decisions',
        section: 'Feature',
        page: 'simulator',
      },
      {
        id: 'nav-quests',
        title: 'Equalize Quests',
        subtitle: 'Daily and weekly missions for XP and badges',
        section: 'Feature',
        page: 'quests',
      },
      {
        id: 'nav-movement',
        title: 'The Movement Board',
        subtitle: 'Submit and vote on student campaign ideas',
        section: 'Feature',
        page: 'movement',
      },
    ];

    KNOWLEDGE_TOPICS.forEach((t) =>
      items.push({
        id: t.id,
        title: t.title,
        subtitle: `${t.category} · ${t.shortIntro.slice(0, 75)}...`,
        section: 'Knowledge Corner',
        page: 'knowledge',
      })
    );

    HERSTORY_FIGURES.forEach((f) =>
      items.push({
        id: f.id,
        title: f.name,
        subtitle: `${f.category} (${f.country}) · ${f.headline}`,
        section: 'Herstory Archive',
        page: 'herstory',
      })
    );

    VISUAL_NOVEL_SCENARIOS.forEach((v) =>
      items.push({
        id: v.id,
        title: v.title,
        subtitle: `${v.setting} · ${v.teaser}`,
        section: 'Reality.exe',
        page: 'reality-exe',
      })
    );

    HOT_TAKE_POLLS.forEach((p) =>
      items.push({
        id: p.id,
        title: p.statement,
        subtitle: p.topicTag,
        section: 'Hot Take Wall',
        page: 'hot-takes',
      })
    );

    FLIP_SCRIPT_PROMPTS.forEach((f) =>
      items.push({
        id: f.id,
        title: f.biasedStatement,
        subtitle: `Flip the Script · ${f.category}`,
        section: 'Flip the Script',
        page: 'flip-script',
      })
    );

    EQUALIZE_QUESTS.forEach((q) =>
      items.push({
        id: q.id,
        title: q.title,
        subtitle: `${q.cadence} Quest · +${q.xpReward} XP`,
        section: 'Quests',
        page: q.targetPage ?? 'quests',
      })
    );

    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 8);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.section.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [allItems, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#25212E]/60 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search EQUALIZE platform"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FFF4D6] dark:bg-[#1E1A2B] border border-[#25212E]/20 dark:border-[#CBB8F5]/20 rounded-3xl shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 bg-white dark:bg-[#262136] border-b border-[#25212E]/10 dark:border-white/10">
          <Search className="w-5 h-5 text-[#6C4AB6] dark:text-[#CBB8F5] shrink-0" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search quizzes, Herstory icons, Indonesia data, quests..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#25212E] dark:text-[#F6F2FF] placeholder:text-[#575266] dark:placeholder:text-[#CBB8F5]/60 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 rounded-xl bg-[#FFF4D6] dark:bg-[#1E1A2B] text-[#25212E] dark:text-[#F6F2FF] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1.5">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#575266] dark:text-[#CBB8F5]/80">
              No results for “{query}”. Try searching “STEM”, “Kartini”, “Indonesia”, or “OSIS”.
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.page);
                  onClose();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full text-left px-4 py-3 rounded-2xl bg-white/80 dark:bg-[#262136]/90 hover:bg-white dark:hover:bg-[#312A45] border border-[#25212E]/8 dark:border-white/10 flex items-center justify-between gap-4 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#6C4AB6] dark:text-[#CBB8F5]">
                    {item.section}
                  </div>
                  <div className="font-display font-bold text-sm sm:text-base text-[#25212E] dark:text-[#F6F2FF] truncate">
                    {item.title}
                  </div>
                  <div className="text-xs text-[#575266] dark:text-[#CBB8F5]/75 truncate">
                    {item.subtitle}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6C4AB6] dark:text-[#CBB8F5] shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
