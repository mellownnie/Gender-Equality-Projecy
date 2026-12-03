import { Moon, Search, Sparkles, Sun, Volume2, VolumeX } from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  darkMode: boolean;
  soundEnabled: boolean;
  onToggleDarkMode: () => void;
  onToggleSound: () => void;
  onOpenSearch: () => void;
  onTriggerEasterEgg: () => void;
}

export function Footer({
  onNavigate,
  darkMode,
  soundEnabled,
  onToggleDarkMode,
  onToggleSound,
  onOpenSearch,
  onTriggerEasterEgg,
}: FooterProps) {
  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t-2 border-[#25212E]/15 dark:border-[#CBB8F5]/15 bg-white dark:bg-[#1B1726] mt-20">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#25212E]/10 dark:border-white/10">
          <div className="md:col-span-4 space-y-3">
            <div className="inline-flex items-center gap-2.5 text-xl font-extrabold font-display text-[#25212E] dark:text-white">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="2" y="4" width="20" height="6" rx="3" fill="#6C4AB6" />
                <rect x="2" y="14" width="20" height="6" rx="3" fill="#FF9F91" />
              </svg>
              <span>EQUALIZE</span>
            </div>
            <p className="text-sm font-bold text-[#6C4AB6] dark:text-[#CBB8F5]">
              Unlearn the Bias. Rewrite the Rules.
            </p>
            <p className="text-sm text-[#575266] dark:text-[#CBB8F5]/80 leading-relaxed">
              Built for Gen Z learners exploring UN Sustainable Development Goal 5 through games, branching stories, verified data, and everyday action.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFF4D6] dark:bg-[#2A243B] text-xs font-semibold text-[#25212E] dark:text-white cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Search</span>
              </button>
              <button
                type="button"
                onClick={onToggleDarkMode}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFF4D6] dark:bg-[#2A243B] text-xs font-semibold text-[#25212E] dark:text-white cursor-pointer"
              >
                {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                <span>{darkMode ? 'Light' : 'Dark'}</span>
              </button>
              <button
                type="button"
                onClick={onToggleSound}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFF4D6] dark:bg-[#2A243B] text-xs font-semibold text-[#25212E] dark:text-white cursor-pointer"
              >
                {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <h3 className="text-sm font-bold font-display text-[#25212E] dark:text-white">
              Play &amp; Learn
            </h3>
            <div className="grid grid-cols-2 gap-2 text-sm text-[#575266] dark:text-[#CBB8F5]/80">
              <button type="button" onClick={() => go('bias-lab')} className="text-left hover:text-[#6C4AB6] dark:hover:text-white cursor-pointer">
                The Bias Lab
              </button>
              <button type="button" onClick={() => go('reality-exe')} className="text-left hover:text-[#6C4AB6] dark:hover:text-white cursor-pointer">
                Reality.exe
              </button>
              <button type="button" onClick={() => go('hot-takes')} className="text-left hover:text-[#6C4AB6] dark:hover:text-white cursor-pointer">
                Hot Take Wall
              </button>
              <button type="button" onClick={() => go('flip-script')} className="text-left hover:text-[#6C4AB6] dark:hover:text-white cursor-pointer">
                Flip the Script
              </button>
              <button type="button" onClick={() => go('herstory')} className="text-left hover:text-[#6C4AB6] dark:hover:text-white cursor-pointer">
                Herstory Archive
              </button>
              <button type="button" onClick={() => go('knowledge')} className="text-left hover:text-[#6C4AB6] dark:hover:text-white cursor-pointer">
                Knowledge Corner
              </button>
            </div>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <h3 className="text-sm font-bold font-display text-[#25212E] dark:text-white">
              Simulate &amp; Act
            </h3>
            <div className="grid grid-cols-2 gap-2 text-sm text-[#575266] dark:text-[#CBB8F5]/80">
              <button type="button" onClick={() => go('quests')} className="text-left hover:text-[#6C4AB6] dark:hover:text-white cursor-pointer">
                Equalize Quests
              </button>
              <button type="button" onClick={() => go('simulator')} className="text-left hover:text-[#6C4AB6] dark:hover:text-white cursor-pointer">
                Equality Simulator
              </button>
              <button type="button" onClick={() => go('movement')} className="text-left hover:text-[#6C4AB6] dark:hover:text-white cursor-pointer">
                Movement Board
              </button>
              <button type="button" onClick={() => go('impact')} className="text-left hover:text-[#6C4AB6] dark:hover:text-white cursor-pointer">
                My Impact
              </button>
            </div>
            <div className="pt-3">
              <button
                type="button"
                onClick={onTriggerEasterEgg}
                title="Hidden sticker"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#6C4AB6] dark:text-[#CBB8F5] hover:underline cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Secret Sticker</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#575266] dark:text-[#CBB8F5]/70">
          <p>
            Verified facts cited from UN Women, UNESCO, UNICEF, ILO, WEF, KPU RI, &amp; BPS Indonesia.
          </p>
          <p className="tabular-nums">
            Local browser persistence · No login required
          </p>
        </div>
      </div>
    </footer>
  );
}
