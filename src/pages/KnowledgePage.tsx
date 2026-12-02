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
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      {/* Header Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-sm font-semibold text-[#6650A4]">
            Knowledge Corner · Educational Library
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1926] tracking-tight text-balance">
            Learn the Facts Behind SDG 5
          </h1>
          <p className="text-base text-[#575266] leading-relaxed max-w-2xl">
            Explore concise, research-backed guides on education, STEM, leadership, everyday discrimination, and gender equality progress in Indonesia. Opening any topic logs it toward your learning progress.
          </p>
          <div className="text-sm text-[#575266] flex items-center gap-2 tabular-nums">
            <span className="font-semibold text-[#6650A4]">
              {readTopics.length} of {KNOWLEDGE_TOPICS.length}
            </span>
            <span>topics explored</span>
          </div>
        </div>
        <div className="lg:col-span-5">
          <EditorialImage
            src="/src/assets/images/topic_leadership_voice_1796250834014.jpg"
            alt="Editorial geometric illustration representing inclusive leadership and learning"
            aspectClass="aspect-[4/3]"
          />
        </div>
      </section>

      {/* Search & Category Filter Bar */}
      <section className="bg-white rounded-2xl border border-[#6650A4]/12 p-4 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#575266] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics, statistics, or keywords..."
              aria-label="Search knowledge corner topics"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#6650A4]/18 text-sm text-[#1C1926] placeholder:text-[#575266] focus:bg-white focus:border-[#6650A4] outline-none transition-colors"
            />
          </div>
          <div className="text-xs text-[#575266] tabular-nums">
            Showing {filteredTopics.length} topic{filteredTopics.length === 1 ? '' : 's'}
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => setSelectedCategory('All')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#6650A4] text-white'
                : 'bg-[#FAF7F2] text-[#575266] hover:text-[#1C1926] hover:bg-[#F5EEDC]'
            }`}
          >
            All Categories
          </button>
          {KNOWLEDGE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#6650A4] text-white'
                    : 'bg-[#FAF7F2] text-[#575266] hover:text-[#1C1926] hover:bg-[#F5EEDC]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Topic Cards */}
      {filteredTopics.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#6650A4]/12 p-10 text-center space-y-3">
          <h2 className="font-display text-xl font-bold text-[#1C1926]">
            No matching topics found
          </h2>
          <p className="text-sm text-[#575266]">
            Try clearing your search keyword or switching back to All Categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-xl bg-[#6650A4] text-white text-sm font-semibold hover:bg-[#54408D] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTopics.map((topic) => {
            const isExpanded = expandedId === topic.id;
            const isRead = readTopics.includes(topic.id);

            return (
              <article
                key={topic.id}
                className="bg-white rounded-3xl border border-[#6650A4]/12 overflow-hidden transition-shadow hover:shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => handleToggleTopic(topic)}
                  aria-expanded={isExpanded}
                  className="w-full text-left p-6 sm:p-7 flex items-start justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#575266]">
                      <span className="font-semibold text-[#6650A4]">{topic.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{topic.readTime}</span>
                      {isRead && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-[#1C1926] font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#6650A4]" />
                            Explored
                          </span>
                        </>
                      )}
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1C1926]">
                      {topic.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#575266] leading-relaxed max-w-3xl">
                      {topic.shortIntro}
                    </p>
                  </div>

                  <span className="w-10 h-10 rounded-xl bg-[#FAF7F2] text-[#1C1926] flex items-center justify-center shrink-0">
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </span>
                </button>

                {isExpanded && (
                  <div className="px-6 sm:px-7 pb-7 pt-2 border-t border-[#6650A4]/10 space-y-6">
                    {/* Key Explanations */}
                    <div className="space-y-3 pt-4">
                      <h3 className="font-display text-base font-bold text-[#1C1926]">
                        Key Explanations
                      </h3>
                      <ul className="space-y-2.5 text-sm sm:text-base text-[#1C1926]/90 leading-relaxed">
                        {topic.keyExplanations.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="font-mono text-xs font-semibold text-[#6650A4] mt-1 tabular-nums">
                              0{idx + 1}.
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Verified Facts & Statistics */}
                    <div className="space-y-3">
                      <h3 className="font-display text-base font-bold text-[#1C1926]">
                        Relevant Facts &amp; Statistics
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {topic.factsAndStats.map((fact, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#6650A4]/12 space-y-1.5"
                          >
                            <div className="font-display text-2xl font-bold text-[#6650A4] tabular-nums">
                              {fact.stat}
                            </div>
                            <p className="text-sm text-[#1C1926] leading-relaxed">
                              {fact.detail}
                            </p>
                            <p className="text-xs text-[#575266] pt-1">
                              Source: {fact.source} ({fact.year})
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Real-world Example */}
                    <div className="p-5 rounded-2xl bg-[#F5EEDC]/70 border border-[#F2B85B]/40 space-y-1.5">
                      <div className="text-xs font-semibold text-[#1C1926] flex items-center gap-2">
                        <span>Real-World Context</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {topic.realWorldExample.isIllustrative
                            ? 'Illustrative Classroom Example'
                            : 'Documented Practice'}
                        </span>
                      </div>
                      <h4 className="font-display text-base font-bold text-[#1C1926]">
                        {topic.realWorldExample.title}
                      </h4>
                      <p className="text-sm text-[#1C1926]/85 leading-relaxed">
                        {topic.realWorldExample.description}
                      </p>
                    </div>

                    {/* Sources & References */}
                    <div className="pt-2 space-y-1.5">
                      <h3 className="text-xs font-semibold text-[#575266] flex items-center gap-1.5">
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Sources &amp; References</span>
                      </h3>
                      <ul className="text-xs text-[#575266] space-y-1">
                        {topic.sources.map((src, idx) => (
                          <li key={idx}>• {src}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
