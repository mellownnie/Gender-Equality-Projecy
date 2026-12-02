import { CheckCircle2, Info, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { StudentVoiceSubmission, VoiceCategory } from '../types';

interface StudentVoicesPageProps {
  ideas: StudentVoiceSubmission[];
  onSubmitIdea: (displayName: string, category: VoiceCategory, idea: string) => void;
}

const VOICE_CATEGORIES: VoiceCategory[] = [
  'Classroom & Learning',
  'School Clubs & Leadership',
  'Awareness Campaigns',
  'Respect & Anti-Bullying',
];

export function StudentVoicesPage({ ideas, onSubmitIdea }: StudentVoicesPageProps) {
  const [displayName, setDisplayName] = useState('');
  const [category, setCategory] = useState<VoiceCategory>('Classroom & Learning');
  const [ideaText, setIdeaText] = useState('');
  const [filterCategory, setFilterCategory] = useState<'All' | VoiceCategory>('All');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = ideaText.trim();
    if (trimmed.length < 10) {
      setErrorMsg('Please write at least 10 characters so your idea is clear and actionable.');
      return;
    }
    setErrorMsg('');
    onSubmitIdea(displayName, category, trimmed);
    setIdeaText('');
    setDisplayName('');
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 4000);
  };

  const visibleIdeas = ideas.filter(
    (item) => filterCategory === 'All' || item.category === filterCategory
  );

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      <div className="space-y-3 max-w-2xl">
        <p className="text-sm font-semibold text-[#6650A4]">
          Student Voices · Community Participation
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1926] tracking-tight text-balance">
          Share Your Ideas for a Fairer School
        </h1>
        <p className="text-sm sm:text-base text-[#575266] leading-relaxed">
          Suggest practical ways to promote gender equality, build inclusive student clubs, or launch awareness campaigns in your school community.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Submission Form */}
        <section className="lg:col-span-5 bg-white rounded-3xl border border-[#6650A4]/15 p-6 sm:p-7 space-y-5">
          <h2 className="font-display text-xl font-bold text-[#1C1926]">
            Submit an Idea or Suggestion
          </h2>

          {/* Moderation Notice */}
          <div className="p-4 rounded-2xl bg-[#F5EEDC]/75 border border-[#F2B85B]/45 flex items-start gap-3 text-xs text-[#1C1926]/90 leading-relaxed">
            <Info className="w-4 h-4 text-[#b57a1c] shrink-0 mt-0.5" />
            <div>
              <strong className="font-semibold">Moderation &amp; Privacy Notice:</strong>{' '}
              Submissions are saved locally in your browser for interactive demonstration. Please do not include personal information, phone numbers, real full names of peers, or identifying details.
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="voice-name" className="block text-xs font-semibold text-[#1C1926]">
                Display Name (optional)
              </label>
              <input
                id="voice-name"
                type="text"
                maxLength={40}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="e.g. Grade 11 Ally or leave blank for Anonymous"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#6650A4]/18 text-sm text-[#1C1926] placeholder:text-[#575266] focus:bg-white focus:border-[#6650A4] outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="voice-category" className="block text-xs font-semibold text-[#1C1926]">
                Category
              </label>
              <select
                id="voice-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as VoiceCategory)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#6650A4]/18 text-sm text-[#1C1926] focus:bg-white focus:border-[#6650A4] outline-none"
              >
                {VOICE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="voice-idea" className="block text-xs font-semibold text-[#1C1926]">
                Your Idea or Campaign Suggestion
              </label>
              <textarea
                id="voice-idea"
                rows={4}
                maxLength={360}
                value={ideaText}
                onChange={(e) => {
                  setIdeaText(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Describe one concrete way to make classrooms, clubs, or student campaigns more inclusive..."
                className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#6650A4]/18 text-sm text-[#1C1926] placeholder:text-[#575266] focus:bg-white focus:border-[#6650A4] outline-none resize-none"
              />
              <div className="flex items-center justify-between text-xs text-[#575266] tabular-nums">
                <span>{errorMsg ? <span className="text-rose-700 font-medium">{errorMsg}</span> : 'Keep suggestions constructive and respectful.'}</span>
                <span>{ideaText.length}/360</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6650A4] text-white text-sm font-semibold hover:bg-[#54408D] transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Share Idea</span>
            </button>

            {submittedNotice && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Your idea has been added to the Student Voices board!</span>
              </div>
            )}
          </form>
        </section>

        {/* Right: Community Ideas Board */}
        <section className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-[#1C1926]">
              Ideas Board ({visibleIdeas.length})
            </h2>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setFilterCategory('All')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  filterCategory === 'All'
                    ? 'bg-[#6650A4] text-white'
                    : 'bg-white border border-[#6650A4]/15 text-[#575266] hover:text-[#1C1926]'
                }`}
              >
                All
              </button>
              {VOICE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilterCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    filterCategory === cat
                      ? 'bg-[#6650A4] text-white'
                      : 'bg-white border border-[#6650A4]/15 text-[#575266] hover:text-[#1C1926]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {visibleIdeas.map((entry) => (
              <article
                key={entry.id}
                className="bg-white rounded-2xl border border-[#6650A4]/12 p-6 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#575266]">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#6650A4]">{entry.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {entry.isSample ? 'Illustrative Sample Idea' : 'Your Submission'}
                    </span>
                  </div>
                  <span className="tabular-nums">
                    {new Date(entry.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <p className="text-base text-[#1C1926] leading-relaxed">{entry.idea}</p>
                <div className="text-xs font-medium text-[#575266]">
                  Submitted by <span className="text-[#1C1926]">{entry.displayName}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
