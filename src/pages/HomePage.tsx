import { ArrowRight, BookOpen, Compass, MessageSquarePlus, Scale, ShieldCheck } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  COMPARISON_CHART_DATA,
  FEATURED_TOPICS_PREVIEW,
  VERIFIED_STATS,
} from '../data/sdg5Data';
import { KnowledgeCategory, PageId } from '../types';
import { EditorialImage } from '../components/EditorialImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenKnowledgeCategory: (category: KnowledgeCategory) => void;
}

export function HomePage({ onNavigate, onOpenKnowledgeCategory }: HomePageProps) {
  return (
    <div className="space-y-20 sm:space-y-24 pb-8">
      {/* 1. HERO SECTION */}
      <section className="pt-8 sm:pt-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="text-sm font-medium text-[#6650A4] flex items-center gap-2">
                <span>UN Sustainable Development Goal 5</span>
                <span aria-hidden="true">·</span>
                <span>Challenge the Bias. Change the Future.</span>
              </div>

              <h1 className="font-display text-[clamp(2.4rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#1C1926] text-balance">
                Equality Starts With Awareness.
              </h1>

              <p className="text-base sm:text-lg text-[#575266] leading-relaxed max-w-xl">
                EQUALIZE is an interactive learning space for students to spot hidden gender stereotypes, test real-world choices in everyday school life, and take practical steps toward fairer classrooms and communities.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('knowledge')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#6650A4] text-white text-sm font-semibold hover:bg-[#54408D] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore the Platform</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('quiz')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-[#6650A4]/25 text-[#1C1926] text-sm font-semibold hover:bg-[#F5EEDC] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Challenge Your Bias</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-stretch">
              <EditorialImage
                src="/src/assets/images/hero_equality_abstract_1796250832317.jpg"
                alt="Abstract geometric illustration showing diverse youth standing together in balanced equality"
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                className="shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION TO SDG 5 */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-[#6650A4]/12 p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-semibold text-[#6650A4]">
                Understanding UN SDG 5 · Gender Equality
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1926] tracking-tight text-balance">
                Why Gender Equality Matters in High School and Beyond
              </h2>
              <p className="text-base text-[#575266] leading-relaxed">
                Sustainable Development Goal 5 aims to end discrimination, ensure equal opportunities in education and leadership, value unpaid care work equally, and guarantee safety for all women and girls. Fairness benefits everyone—freeing students of all genders from rigid stereotypes about what they can study, feel, or become.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
              <button
                type="button"
                onClick={() => onNavigate('simulation')}
                className="text-left p-4 rounded-2xl bg-[#FAF7F2] hover:bg-[#F5EEDC] border border-[#6650A4]/12 transition-colors flex items-start gap-3.5 cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-[#6650A4] text-white flex items-center justify-center shrink-0">
                  <Scale className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-[#1C1926] text-base">
                    Reality Check Simulator
                  </h3>
                  <p className="text-xs text-[#575266] mt-0.5 leading-relaxed">
                    Navigate 6 realistic school and family dilemmas with zero judgment.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('action')}
                className="text-left p-4 rounded-2xl bg-[#FAF7F2] hover:bg-[#F5EEDC] border border-[#6650A4]/12 transition-colors flex items-start gap-3.5 cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E98B78] text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-[#1C1926] text-base">
                    Take Action Tracker
                  </h3>
                  <p className="text-xs text-[#575266] mt-0.5 leading-relaxed">
                    Complete everyday equality challenges and unlock achievement badges.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('voices')}
                className="text-left p-4 rounded-2xl bg-[#FAF7F2] hover:bg-[#F5EEDC] border border-[#6650A4]/12 transition-colors flex items-start gap-3.5 cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F2B85B] text-[#1C1926] flex items-center justify-center shrink-0">
                  <MessageSquarePlus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-[#1C1926] text-base">
                    Student Voices
                  </h3>
                  <p className="text-xs text-[#575266] mt-0.5 leading-relaxed">
                    Share practical ideas to make classrooms and clubs more inclusive.
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VERIFIED GENDER EQUALITY STATISTICS + DATA VISUALIZATION */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#6650A4]">
              Verified Evidence · Global &amp; Indonesia Data
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1926] tracking-tight text-balance">
              What Real Data Tells Us About Inequality Today
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('knowledge')}
            className="text-sm font-semibold text-[#6650A4] hover:text-[#54408D] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Read full research notes</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4-column verified KPI row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VERIFIED_STATS.map((stat) => (
            <article
              key={stat.id}
              className="bg-white rounded-2xl border border-[#6650A4]/12 p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="text-xs font-medium text-[#575266] flex items-center gap-1.5">
                  <span>{stat.region}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{stat.year}</span>
                </div>
                <div className="font-display text-4xl font-bold text-[#6650A4] tabular-nums">
                  {stat.value}
                </div>
                <h3 className="text-sm font-semibold text-[#1C1926] leading-snug">
                  {stat.label}
                </h3>
                <p className="text-xs text-[#575266] leading-relaxed">{stat.context}</p>
              </div>
              <div className="pt-3 border-t border-[#6650A4]/10 text-xs text-[#575266]">
                Source: <span className="font-medium text-[#1C1926]">{stat.source}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Recharts Comparison Chart */}
        <div className="bg-white rounded-3xl border border-[#6650A4]/12 p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#1C1926]">
                Representation &amp; Participation Comparison (%)
              </h3>
              <p className="text-xs sm:text-sm text-[#575266]">
                Comparing documented shares of women and men across leadership, science, and labor indicators.
              </p>
            </div>
            <span className="text-xs text-[#575266] tabular-nums">
              Sources: UN Women, IPU, UNESCO, KPU RI, BPS (2023–2024)
            </span>
          </div>

          <div className="w-full h-72 sm:h-80 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={COMPARISON_CHART_DATA}
                margin={{ top: 10, right: 16, left: 0, bottom: 16 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(102,80,164,0.12)" vertical={false} />
                <XAxis
                  dataKey="metric"
                  tick={{ fill: '#1C1926', fontSize: 12 }}
                  axisLine={{ stroke: 'rgba(102,80,164,0.2)' }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  unit="%"
                  tick={{ fill: '#575266', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value) => [`${value ?? ''}%`, '']}
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '12px',
                    border: '1px solid rgba(102,80,164,0.2)',
                    fontSize: '13px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '13px', paddingTop: '8px' }} />
                <Bar dataKey="women" name="Women (%)" fill="#6650A4" radius={[6, 6, 0, 0]} />
                <Bar dataKey="men" name="Men (%)" fill="#E98B78" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* 4. FEATURED TOPICS */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-sm font-semibold text-[#6650A4]">
              Core Curriculum · 5 Key Themes
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1926] tracking-tight text-balance">
              Explore the Issues Shaping Everyday Equality
            </h2>
            <p className="text-sm sm:text-base text-[#575266] leading-relaxed">
              Select any featured theme to open detailed explanations, verified figures, and real-world student examples in Knowledge Corner.
            </p>
            <EditorialImage
              src="/src/assets/images/topic_education_stem_1796250833864.jpg"
              alt="Abstract geometric illustration symbolizing equal opportunity in education and STEM"
              aspectClass="aspect-[4/3]"
            />
          </div>

          <div className="lg:col-span-7 divide-y divide-[#6650A4]/12 bg-white rounded-3xl border border-[#6650A4]/12 px-6 sm:px-8">
            {FEATURED_TOPICS_PREVIEW.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenKnowledgeCategory(item.category)}
                className="w-full py-5 text-left group flex items-start justify-between gap-4 cursor-pointer"
              >
                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-[#575266] flex items-center gap-2">
                    <span className="font-mono text-[#6650A4] font-semibold tabular-nums">
                      {item.number}.
                    </span>
                    <span>{item.category}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1C1926] group-hover:text-[#6650A4] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#575266] leading-relaxed">{item.summary}</p>
                </div>
                <span className="w-9 h-9 rounded-xl bg-[#FAF7F2] group-hover:bg-[#6650A4] group-hover:text-white text-[#6650A4] flex items-center justify-center shrink-0 mt-1 transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. STUDENT PARTICIPATION CALL-TO-ACTION */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="bg-[#1C1926] text-white rounded-3xl p-6 sm:p-10 lg:p-12 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-semibold text-[#F2B85B]">
                Youth Action · Start Today
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold leading-tight tracking-tight text-balance">
                Ready to Put Awareness Into Practice?
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
                Test your bias radar in the Bias Buster quiz, make real choices in Reality Check, complete action challenges, and contribute your ideas in Student Voices.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('simulation')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F2B85B] text-[#1C1926] text-sm font-semibold hover:bg-[#f6c473] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Compass className="w-4 h-4" />
                  <span>Try Reality Check</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('voices')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Share an Idea</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <EditorialImage
                src="/src/assets/images/impact_community_action_1796250834559.jpg"
                alt="Editorial geometric illustration of students collaborating across bridges toward balanced scales"
                aspectClass="aspect-[16/9]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
