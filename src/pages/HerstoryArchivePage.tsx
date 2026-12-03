import { Bookmark, Calendar, Grid, Search, Sparkles, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { HERSTORY_FIGURES } from '../data/genZFeaturesData';
import { HerstoryCategory, HerstoryFigure } from '../types';

interface HerstoryArchivePageProps {
  savedIds: string[];
  initialSelectedFigureId?: string | null;
  onToggleSave: (figureId: string) => void;
  onPlaySound: (type: 'click' | 'success') => void;
}

const CATEGORIES: ('All' | HerstoryCategory)[] = [
  'All',
  'STEM',
  'Business',
  'Politics',
  'Arts',
  'Sports',
  'Education',
];

export function HerstoryArchivePage({
  savedIds,
  initialSelectedFigureId = null,
  onToggleSave,
  onPlaySound,
}: HerstoryArchivePageProps) {
  const [category, setCategory] = useState<'All' | HerstoryCategory>('All');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'timeline'>('grid');
  const [onlySaved, setOnlySaved] = useState(false);
  const [selectedFigure, setSelectedFigure] = useState<HerstoryFigure | null>(() =>
    initialSelectedFigureId
      ? HERSTORY_FIGURES.find((f) => f.id === initialSelectedFigureId) ?? null
      : null
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return HERSTORY_FIGURES.filter((fig) => {
      if (onlySaved && !savedIds.includes(fig.id)) return false;
      if (category !== 'All' && fig.category !== category) return false;
      if (!q) return true;
      return (
        fig.name.toLowerCase().includes(q) ||
        fig.country.toLowerCase().includes(q) ||
        fig.headline.toLowerCase().includes(q) ||
        fig.biography.toLowerCase().includes(q)
      );
    }).sort((a, b) => (viewMode === 'timeline' ? a.yearSort - b.yearSort : 0));
  }, [category, search, viewMode, onlySaved, savedIds]);

  const openRandomFigure = () => {
    onPlaySound('success');
    const pool = filtered.length > 0 ? filtered : HERSTORY_FIGURES;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    setSelectedFigure(picked);
  };

  const cardBg = (tone: HerstoryFigure['cardColor']) => {
    if (tone === 'violet') return 'bg-[#6C4AB6] text-white';
    if (tone === 'coral') return 'bg-[#FF9F91] text-[#25212E]';
    if (tone === 'lilac') return 'bg-[#CBB8F5] text-[#25212E]';
    return 'bg-white dark:bg-[#211D2D] text-[#25212E] dark:text-white';
  };

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
            HERSTORY ARCHIVE · VISUAL GALLERY &amp; TIMELINE
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#25212E] dark:text-white tracking-tight">
            Trailblazers Who Rewrote History
          </h1>
          <p className="text-sm sm:text-base text-[#575266] dark:text-[#CBB8F5]/85">
            Explore verified stories of innovators across Indonesia and the world—save favorites to your Impact Dashboard (+10 XP each).
          </p>
        </div>

        <button
          type="button"
          onClick={openRandomFigure}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#6C4AB6] text-white text-sm font-bold border-2 border-[#25212E] dark:border-[#CBB8F5]/30 scrapbook-card hover:translate-y-[-1px] transition-transform cursor-pointer shrink-0 whitespace-nowrap"
        >
          <Sparkles className="w-4 h-4" />
          <span>Random Herstory Inspiration</span>
        </button>
      </div>

      {/* Controls Bar */}
      <div className="bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E]/15 dark:border-[#CBB8F5]/20 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#575266] dark:text-[#CBB8F5]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search names, Indonesia, STEM, sports..."
              aria-label="Search Herstory Archive"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FFF4D6]/50 dark:bg-[#171421] border border-[#25212E]/15 dark:border-white/15 text-sm text-[#25212E] dark:text-white outline-none focus:border-[#6C4AB6]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlySaved((s) => !s)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                onlySaved
                  ? 'bg-[#FF9F91] text-[#25212E] border-[#25212E]'
                  : 'bg-[#FFF4D6]/60 dark:bg-[#2A243B] text-[#25212E] dark:text-white border-[#25212E]/15 dark:border-white/15'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Saved ({savedIds.length})</span>
            </button>

            <div className="flex items-center p-1 rounded-xl bg-[#FFF4D6] dark:bg-[#171421] border border-[#25212E]/15 dark:border-white/15">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#25212E] dark:bg-[#CBB8F5] text-white dark:text-[#25212E]'
                    : 'text-[#575266] dark:text-[#CBB8F5]/75'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('timeline')}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  viewMode === 'timeline'
                    ? 'bg-[#25212E] dark:bg-[#CBB8F5] text-white dark:text-[#25212E]'
                    : 'text-[#575266] dark:text-[#CBB8F5]/75'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Timeline</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#6C4AB6] text-white border-[#6C4AB6]'
                  : 'bg-[#FFF4D6]/45 dark:bg-[#2A243B] text-[#575266] dark:text-[#CBB8F5] border-[#25212E]/12 dark:border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Content View: Pinterest Masonry Grid OR Timeline */}
      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E]/15 dark:border-white/15 p-10 text-center space-y-3">
          <h2 className="font-display text-xl font-bold text-[#25212E] dark:text-white">
            No matching biographies found
          </h2>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setSearch('');
              setOnlySaved(false);
            }}
            className="px-4 py-2 rounded-xl bg-[#6C4AB6] text-white text-xs font-bold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {filtered.map((fig) => {
            const saved = savedIds.includes(fig.id);
            return (
              <article
                key={fig.id}
                className={`break-inside-avoid rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/25 scrapbook-card p-6 space-y-4 ${cardBg(
                  fig.cardColor
                )}`}
              >
                {fig.portraitUrl && (
                  <img
                    src={fig.portraitUrl}
                    alt={`${fig.name} editorial portrait illustration`}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[3/4] object-cover rounded-2xl border border-[#25212E]/20"
                  />
                )}

                <div className="flex items-center justify-between gap-2 text-xs font-mono opacity-85">
                  <span>
                    {fig.category} · {fig.country}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onPlaySound('click');
                      onToggleSave(fig.id);
                    }}
                    aria-label={saved ? `Remove ${fig.name} from favorites` : `Save ${fig.name}`}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/10 hover:bg-black/20 font-bold cursor-pointer"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                    <span>{saved ? 'Saved' : 'Save'}</span>
                  </button>
                </div>

                <div className="space-y-1.5">
                  <h2 className="font-display text-2xl font-extrabold leading-tight">
                    {fig.name}
                  </h2>
                  <p className="text-xs font-mono opacity-80">{fig.era}</p>
                  <p className="text-sm leading-relaxed opacity-95">{fig.headline}</p>
                </div>

                <p className="text-xs italic opacity-85">{fig.quote}</p>

                <button
                  type="button"
                  onClick={() => {
                    onPlaySound('click');
                    setSelectedFigure(fig);
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#25212E] text-white text-xs font-bold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Read Full Story
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((fig) => {
            const saved = savedIds.includes(fig.id);
            return (
              <article
                key={fig.id}
                className="bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/25 p-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5] tabular-nums">
                    {fig.era} · {fig.category} · {fig.country}
                  </div>
                  <h2 className="font-display text-xl font-extrabold text-[#25212E] dark:text-white">
                    {fig.name}
                  </h2>
                  <p className="text-sm text-[#575266] dark:text-[#CBB8F5]/85">
                    {fig.impactHighlight}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleSave(fig.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                      saved
                        ? 'bg-[#FF9F91] text-[#25212E] border-[#25212E]'
                        : 'bg-[#FFF4D6] dark:bg-[#2A243B] text-[#25212E] dark:text-white border-[#25212E]/15'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
                    <span>{saved ? 'Saved' : 'Save'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedFigure(fig)}
                    className="px-4 py-2 rounded-xl bg-[#6C4AB6] text-white text-xs font-bold cursor-pointer"
                  >
                    Read Bio
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Biography Modal */}
      {selectedFigure && (
        <div
          className="fixed inset-0 z-50 bg-[#25212E]/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedFigure.name}
          onClick={() => setSelectedFigure(null)}
        >
          <div
            className="w-full max-w-xl bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/30 p-6 sm:p-8 space-y-5 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
                  {selectedFigure.category} · {selectedFigure.country} · {selectedFigure.era}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#25212E] dark:text-white mt-1">
                  {selectedFigure.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFigure(null)}
                aria-label="Close biography"
                className="w-9 h-9 rounded-xl bg-[#FFF4D6] dark:bg-[#2A243B] text-[#25212E] dark:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <blockquote className="p-4 rounded-2xl bg-[#FFF4D6] dark:bg-[#2A243B] text-sm italic font-medium text-[#25212E] dark:text-white">
              {selectedFigure.quote}
            </blockquote>

            <p className="text-sm sm:text-base text-[#25212E]/90 dark:text-[#F6F2FF]/90 leading-relaxed">
              {selectedFigure.biography}
            </p>

            <div className="p-4 rounded-2xl bg-[#CBB8F5]/30 dark:bg-[#2D2642] space-y-1">
              <div className="text-xs font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
                Key Milestone
              </div>
              <p className="text-sm text-[#25212E] dark:text-white">
                {selectedFigure.impactHighlight}
              </p>
            </div>

            <div className="pt-2 border-t border-[#25212E]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#575266] dark:text-[#CBB8F5]/75">
                Source: {selectedFigure.source}
              </span>
              <button
                type="button"
                onClick={() => onToggleSave(selectedFigure.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#6C4AB6] text-white text-xs font-bold cursor-pointer"
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${
                    savedIds.includes(selectedFigure.id) ? 'fill-current' : ''
                  }`}
                />
                <span>
                  {savedIds.includes(selectedFigure.id) ? 'Saved to Favorites' : 'Save to Favorites'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
