import { CheckCircle2, ChevronDown, ChevronUp, ExternalLink, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { EditorialImage } from '../components/EditorialImage';
import { KNOWLEDGE_CATEGORIES, KNOWLEDGE_TOPICS } from '../data/sdg5Data';
import { KnowledgeCategory, KnowledgeTopic } from '../types';

interface KnowledgePageProps {
  initialCategory?: KnowledgeCategory | 'All';
  readTopics: string[];
  onMarkRead: (topicId: string) => void;
}

export function KnowledgePage({
  initialCategory = 'All',
  readTopics,
  onMarkRead,
}: KnowledgePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<KnowledgeCategory | 'All'>(
    initialCategory
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(KNOWLEDGE_TOPICS[0].id);

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return KNOWLEDGE_TOPICS.filter((topic) => {
      const matchesCategory =
        selectedCategory === 'All' || topic.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.shortIntro.toLowerCase().includes(q) ||
        topic.category.toLowerCase().includes(q) ||
        topic.keyExplanations.some((line) => line.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const handleToggleTopic = (topic: KnowledgeTopic) => {
    if (expandedId === topic.id) {
      setExpandedId(null);
    } else {
      setExpandedId(topic.id);
      onMarkRead(topic.id);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-3">
          <div className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
            KNOWLEDGE CORNER · VERIFIED SDG 5 LIBRARY
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#25212E] dark:text-white tracking-tight">
            Learn the Real Facts Behind Equality
          </h1>
          <p className="text-sm sm:text-base text-[#575266] dark:text-[#CBB8F5]/85 leading-relaxed max-w-2xl">
            Concise, student-friendly research guides across education, STEM, leadership, discrimination, and Indonesia’s progress. Opening any guide earns +15 XP.
          </p>
          <div className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5] tabular-nums">
            {readTopics.length} of {KNOWLEDGE_TOPICS.length} guides explored
          </div>
        </div>
        <div className="lg:col-span-5">
          <EditorialImage
            src="/src/assets/images/topic_education_stem_1796250833864.jpg"
            alt="Editorial geometric illustration of equal access to education and STEM"
            aspectClass="aspect-[4/3]"
          />
        </div>
      </section>

      <section className="bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E]/15 dark:border-[#CBB8F5]/20 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#575266] dark:text-[#CBB8F5]/75 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics, BPS data, STEM, laws..."
              aria-label="Search knowledge topics"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FFF4D6]/50 dark:bg-[#171421] border border-[#25212E]/15 dark:border-white/15 text-sm text-[#25212E] dark:text-white outline-none focus:border-[#6C4AB6]"
            />
          </div>
          <span className="text-xs font-mono text-[#575266] dark:text-[#CBB8F5]/75 tabular-nums">
            {filteredTopics.length} topic{filteredTopics.length === 1 ? '' : 's'}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#6C4AB6] text-white border-[#6C4AB6]'
                : 'bg-[#FFF4D6]/50 dark:bg-[#2A243B] text-[#575266] dark:text-[#CBB8F5] border-[#25212E]/12 dark:border-white/10'
            }`}
          >
            All Categories
          </button>
          {KNOWLEDGE_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#6C4AB6] text-white border-[#6C4AB6]'
                  : 'bg-[#FFF4D6]/50 dark:bg-[#2A243B] text-[#575266] dark:text-[#CBB8F5] border-[#25212E]/12 dark:border-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <div className="space-y-4">
        {filteredTopics.map((topic) => {
          const isExpanded = expandedId === topic.id;
          const isRead = readTopics.includes(topic.id);

          return (
            <article
              key={topic.id}
              className="bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E]/15 dark:border-[#CBB8F5]/20 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => handleToggleTopic(topic)}
                aria-expanded={isExpanded}
                className="w-full text-left p-6 flex items-start justify-between gap-4 cursor-pointer"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#575266] dark:text-[#CBB8F5]/80">
                    <span className="font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
                      {topic.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{topic.readTime}</span>
                    {isRead && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#25212E] dark:text-white font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#6C4AB6] dark:text-[#CBB8F5]" />
                          Explored
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#25212E] dark:text-white">
                    {topic.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#575266] dark:text-[#CBB8F5]/85 max-w-3xl">
                    {topic.shortIntro}
                  </p>
                </div>

                <span className="w-10 h-10 rounded-xl bg-[#FFF4D6] dark:bg-[#2A243B] text-[#25212E] dark:text-white flex items-center justify-center shrink-0">
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </span>
              </button>

              {isExpanded && (
                <div className="px-6 pb-6 pt-3 border-t border-[#25212E]/10 dark:border-white/10 space-y-5">
                  <ul className="space-y-2 text-sm sm:text-base text-[#25212E]/90 dark:text-[#F6F2FF]/90">
                    {topic.keyExplanations.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-bold text-[#6C4AB6] dark:text-[#CBB8F5] mt-1">
                          0{idx + 1}.
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {topic.factsAndStats.map((fact, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-[#FFF4D6]/60 dark:bg-[#2A243B] border border-[#25212E]/12 dark:border-white/10 space-y-1"
                      >
                        <div className="font-display text-2xl font-extrabold text-[#6C4AB6] dark:text-[#CBB8F5] tabular-nums">
                          {fact.stat}
                        </div>
                        <p className="text-sm text-[#25212E] dark:text-white">{fact.detail}</p>
                        <p className="text-xs text-[#575266] dark:text-[#CBB8F5]/75">
                          Source: {fact.source} ({fact.year})
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-2xl bg-[#CBB8F5]/30 dark:bg-[#2B243D] space-y-1">
                    <div className="text-xs font-mono font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
                      {topic.realWorldExample.isIllustrative
                        ? 'ILLUSTRATIVE CLASSROOM EXAMPLE'
                        : 'DOCUMENTED PRACTICE'}
                    </div>
                    <h4 className="font-display font-bold text-sm text-[#25212E] dark:text-white">
                      {topic.realWorldExample.title}
                    </h4>
                    <p className="text-sm text-[#25212E]/90 dark:text-[#F6F2FF]/85">
                      {topic.realWorldExample.description}
                    </p>
                  </div>

                  <div className="text-xs text-[#575266] dark:text-[#CBB8F5]/75 space-y-1">
                    <div className="font-bold flex items-center gap-1.5">
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Verified Sources:</span>
                    </div>
                    {topic.sources.map((s, idx) => (
                      <div key={idx}>• {s}</div>
                    ))}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
