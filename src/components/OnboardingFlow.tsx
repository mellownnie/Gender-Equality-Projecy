import { ArrowLeft, ArrowRight, Check, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { AVATAR_OPTIONS, ONBOARDING_INTERESTS } from '../data/genZFeaturesData';
import { NonGenderedAvatarId, PageId } from '../types';
import { AvatarBadge } from './AvatarBadge';

interface OnboardingFlowProps {
  initialName: string;
  initialAvatar: NonGenderedAvatarId;
  initialInterests: string[];
  onComplete: (payload: {
    displayName: string;
    avatarId: NonGenderedAvatarId;
    interests: string[];
  }) => void;
  onLaunchPage: (page: PageId) => void;
  onDismiss: () => void;
}

export function OnboardingFlow({
  initialName,
  initialAvatar,
  initialInterests,
  onComplete,
  onLaunchPage,
  onDismiss,
}: OnboardingFlowProps) {
  const [step, setStep] = useState(1);
  const [displayName, setDisplayName] = useState(initialName || 'Changemaker');
  const [avatarId, setAvatarId] = useState<NonGenderedAvatarId>(initialAvatar);
  const [interests, setInterests] = useState<string[]>(initialInterests);

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const finishAndGo = (targetPage?: PageId) => {
    onComplete({ displayName, avatarId, interests });
    if (targetPage) {
      onLaunchPage(targetPage);
    }
  };

  return (
    <section
      aria-label="Welcome onboarding guide"
      className="bg-white dark:bg-[#211D2D] rounded-3xl border-2 border-[#25212E] dark:border-[#CBB8F5]/40 scrapbook-card p-6 sm:p-8 space-y-6"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#6C4AB6] dark:text-[#CBB8F5] tabular-nums">
          <Sparkles className="w-4 h-4" />
          <span>WELCOME GUIDE · STEP {step} OF 5</span>
        </div>

        <button
          type="button"
          onClick={() => {
            onComplete({ displayName, avatarId, interests });
            onDismiss();
          }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#575266] dark:text-[#CBB8F5]/80 hover:text-[#25212E] dark:hover:text-white cursor-pointer"
        >
          <span>Skip intro</span>
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Step progress track */}
      <div className="grid grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5].map((num) => (
          <div
            key={num}
            className={`h-2 rounded-full transition-colors ${
              num <= step
                ? 'bg-[#6C4AB6] dark:bg-[#CBB8F5]'
                : 'bg-[#FFF4D6] dark:bg-[#2F2940]'
            }`}
          />
        ))}
      </div>

      {/* Step 1: Welcome & Avatar */}
      {step === 1 && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#25212E] dark:text-white">
              Welcome to EQUALIZE
            </h2>
            <p className="text-sm sm:text-base text-[#575266] dark:text-[#CBB8F5]/85 leading-relaxed">
              Ready to decode everyday stereotypes and level up your impact? Pick a non-gendered geometric avatar and nickname (stored only in your browser).
            </p>
            <div className="pt-2 max-w-sm space-y-1.5">
              <label htmlFor="onboard-name" className="text-xs font-semibold text-[#25212E] dark:text-[#F6F2FF]">
                Your Nickname
              </label>
              <input
                id="onboard-name"
                type="text"
                maxLength={24}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FFF4D6]/60 dark:bg-[#171421] border border-[#25212E]/20 dark:border-white/20 text-sm text-[#25212E] dark:text-white outline-none focus:border-[#6C4AB6]"
              />
            </div>
          </div>

          <div className="md:col-span-5 space-y-2.5">
            <div className="text-xs font-semibold text-[#575266] dark:text-[#CBB8F5]/80">
              Choose your avatar emblem:
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {AVATAR_OPTIONS.map((av) => {
                const selected = avatarId === av.id;
                return (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => setAvatarId(av.id)}
                    className={`p-3 rounded-2xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      selected
                        ? 'border-[#6C4AB6] bg-[#CBB8F5]/25 dark:bg-[#6C4AB6]/30'
                        : 'border-[#25212E]/12 dark:border-white/10 hover:bg-[#FFF4D6]/50 dark:hover:bg-white/5'
                    }`}
                  >
                    <AvatarBadge avatarId={av.id} size="md" />
                    <span className="text-xs font-semibold text-[#25212E] dark:text-white">
                      {av.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Mission */}
      {step === 2 && (
        <div className="space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#25212E] dark:text-white">
            Our Mission: Unlearn the Bias. Rewrite the Rules.
          </h2>
          <p className="text-sm sm:text-base text-[#575266] dark:text-[#CBB8F5]/85 leading-relaxed max-w-3xl">
            EQUALIZE turns UN Sustainable Development Goal 5 (Gender Equality) from a dry textbook bullet into something you actually play, debate, and practice. Whether it’s spotting who gets talked over in a group chat or challenging unfair chores at home, your everyday choices shift school culture.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-[#FFF4D6] dark:bg-[#2B253B] border border-[#25212E]/15 dark:border-white/10">
              <div className="font-display font-bold text-[#25212E] dark:text-white">01. Spot Bias</div>
              <p className="text-xs text-[#575266] dark:text-[#CBB8F5]/80 mt-1">
                Separate myths from verified UNESCO, UN Women, &amp; BPS Indonesia facts.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#CBB8F5]/35 dark:bg-[#2B253B] border border-[#25212E]/15 dark:border-white/10">
              <div className="font-display font-bold text-[#25212E] dark:text-white">02. Practice Choices</div>
              <p className="text-xs text-[#575266] dark:text-[#CBB8F5]/80 mt-1">
                Test real-life teen dilemmas inside branching stories with zero judgment.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#FF9F91]/30 dark:bg-[#2B253B] border border-[#25212E]/15 dark:border-white/10">
              <div className="font-display font-bold text-[#25212E] dark:text-white">03. Act &amp; Earn XP</div>
              <p className="text-xs text-[#575266] dark:text-[#CBB8F5]/80 mt-1">
                Complete quests, flip biased scripts, and launch school campaign ideas.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Interests */}
      {step === 3 && (
        <div className="space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#25212E] dark:text-white">
            What Topics Matter Most to You?
          </h2>
          <p className="text-sm text-[#575266] dark:text-[#CBB8F5]/85">
            Pick one or more themes to personalize your dashboard focus.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            {ONBOARDING_INTERESTS.map((item) => {
              const selected = interests.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleInterest(item)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold border transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#6C4AB6] border-[#6C4AB6] text-white'
                      : 'bg-[#FFF4D6]/60 dark:bg-[#2B253B] border-[#25212E]/15 dark:border-white/15 text-[#25212E] dark:text-white hover:bg-[#CBB8F5]/30'
                  }`}
                >
                  {selected && <Check className="w-4 h-4" />}
                  <span>{item}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 4: Introduce Features */}
      {step === 4 && (
        <div className="space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#25212E] dark:text-white">
            Inside Your Interactive Playground
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { name: 'The Bias Lab', desc: 'Swipe 16 stereotype myths, build combos & earn XP.' },
              { name: 'Reality.exe', desc: 'Branching high-school visual novel with multiple endings.' },
              { name: 'Hot Take Wall', desc: 'Vote on spicy polls & reveal verified research.' },
              { name: 'Flip the Script', desc: 'Rewrite biased quotes and get instant feedback.' },
              { name: 'Herstory Archive', desc: 'Pinterest-style gallery + timeline of women icons.' },
              { name: 'Equality Simulator', desc: 'Make campus policy choices and watch metrics shift.' },
            ].map((feat) => (
              <div
                key={feat.name}
                className="p-4 rounded-2xl bg-[#FFF4D6]/50 dark:bg-[#2B253B] border border-[#25212E]/12 dark:border-white/10"
              >
                <div className="font-display font-bold text-sm text-[#6C4AB6] dark:text-[#CBB8F5]">
                  {feat.name}
                </div>
                <p className="text-xs text-[#575266] dark:text-[#CBB8F5]/80 mt-1">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step 5: Start First Challenge */}
      {step === 5 && (
        <div className="space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#25212E] dark:text-white">
            Ready to Launch Your First Challenge, {displayName || 'Changemaker'}?
          </h2>
          <p className="text-sm sm:text-base text-[#575266] dark:text-[#CBB8F5]/85">
            Completing onboarding already awards you <strong className="text-[#6C4AB6] dark:text-[#CBB8F5]">+25 XP</strong>. Pick where to jump in first:
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => finishAndGo('bias-lab')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#6C4AB6] text-white text-sm font-bold hover:bg-[#593a9e] transition-colors cursor-pointer"
            >
              <span>Start Bias Lab Swipe Quiz</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => finishAndGo('reality-exe')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#FF9F91] text-[#25212E] text-sm font-bold hover:bg-[#ff8a7a] transition-colors cursor-pointer"
            >
              <span>Play Reality.exe Story</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => finishAndGo()}
              className="px-5 py-3 rounded-2xl border border-[#25212E]/20 dark:border-white/20 text-sm font-semibold text-[#25212E] dark:text-white hover:bg-[#FFF4D6] dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              Stay on Home Hub
            </button>
          </div>
        </div>
      )}

      {/* Footer Navigation */}
      <div className="flex items-center justify-between pt-2 border-t border-[#25212E]/10 dark:border-white/10">
        <button
          type="button"
          disabled={step === 1}
          onClick={() => setStep((s) => Math.max(1, s - 1))}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[#575266] dark:text-[#CBB8F5]/80 hover:bg-[#FFF4D6] dark:hover:bg-white/5 disabled:opacity-40 cursor-pointer disabled:cursor-default"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        {step < 5 && (
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(5, s + 1))}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#25212E] dark:bg-[#CBB8F5] text-white dark:text-[#25212E] text-xs font-bold hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span>Continue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </section>
  );
}
