import { Menu, Moon, Search, Sparkles, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { NonGenderedAvatarId, PageId } from '../types';
import { AvatarBadge } from './AvatarBadge';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  xp: number;
  level: number;
  streakDays: number;
  avatarId: NonGenderedAvatarId;
  darkMode: boolean;
  soundEnabled: boolean;
  onToggleDarkMode: () => void;
  onToggleSound: () => void;
  onOpenSearch: () => void;
  onOpenTour: () => void;
  onTriggerEasterEgg: () => void;
}

const PRIMARY_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'bias-lab', label: 'Bias Lab' },
  { id: 'reality-exe', label: 'Reality.exe' },
  { id: 'herstory', label: 'Herstory' },
  { id: 'quests', label: 'Quests' },
];

const SECONDARY_EXPLORE_LINKS: { id: PageId; label: string }[] = [
  { id: 'knowledge', label: 'Knowledge Corner' },
  { id: 'hot-takes', label: 'Hot Take Wall' },
  { id: 'flip-script', label: 'Flip the Script' },
  { id: 'simulator', label: 'Equality Simulator' },
  { id: 'movement', label: 'Movement Board' },
];

export function Navbar({
  currentPage,
  onNavigate,
  xp,
  level,
  streakDays,
  avatarId,
  darkMode,
  soundEnabled,
  onToggleDarkMode,
  onToggleSound,
  onOpenSearch,
  onOpenTour,
  onTriggerEasterEgg,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const logoClicks = useRef(0);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogoTap = () => {
    logoClicks.current += 1;
    if (logoClicks.current >= 5) {
      logoClicks.current = 0;
      onTriggerEasterEgg();
    }
    handleNav('home');
  };

  return (
    <div className="sticky top-0 z-40">
      {/* Primary 3-Zone Top Bar */}
      <header className="bg-[#FFF4D6]/95 dark:bg-[#1A1625]/95 backdrop-blur-md border-b border-[#25212E]/15 dark:border-[#CBB8F5]/15">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={handleLogoTap}
            title="EQUALIZE (Tip: tap 5× for a surprise!)"
            className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-[#25212E] dark:text-white font-display whitespace-nowrap shrink-0 cursor-pointer"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="2" y="4" width="20" height="6" rx="3" fill="#6C4AB6" />
              <rect x="2" y="14" width="20" height="6" rx="3" fill="#FF9F91" />
            </svg>
            <span>EQUALIZE</span>
          </button>

          {/* Zone 2: 5 concise single-line links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
            {PRIMARY_LINKS.map((link) => {
              const active = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'text-[#6C4AB6] dark:text-[#CBB8F5]'
                      : 'text-[#575266] dark:text-[#CBB8F5]/75 hover:text-[#25212E] dark:hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-[1px] h-0.5 bg-[#6C4AB6] dark:bg-[#CBB8F5] transition-opacity ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + mobile drawer trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('impact')}
              className={`hidden sm:inline-flex items-center gap-2.5 pl-2 pr-4 py-1.5 rounded-2xl text-sm font-bold whitespace-nowrap shrink-0 border transition-all cursor-pointer ${
                currentPage === 'impact'
                  ? 'bg-[#25212E] dark:bg-[#CBB8F5] text-white dark:text-[#25212E] border-transparent'
                  : 'bg-white dark:bg-[#252033] text-[#25212E] dark:text-white border-[#25212E]/20 dark:border-[#CBB8F5]/25 hover:border-[#6C4AB6]'
              }`}
            >
              <AvatarBadge avatarId={avatarId} size="sm" />
              <span>My Impact</span>
              <span className="font-mono text-xs tabular-nums text-[#6C4AB6] dark:text-[#CBB8F5]">
                Lv.{level}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#25212E]/20 dark:border-[#CBB8F5]/25 bg-white dark:bg-[#252033] text-[#25212E] dark:text-white cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#25212E]/15 dark:border-white/10 bg-[#FFF4D6] dark:bg-[#1A1625] px-4 py-4 space-y-2 max-h-[80vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-2">
              {[...PRIMARY_LINKS, ...SECONDARY_EXPLORE_LINKS].map((link) => {
                const active = currentPage === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNav(link.id)}
                    className={`px-3.5 py-2.5 rounded-xl text-left text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#6C4AB6] text-white'
                        : 'bg-white dark:bg-[#252033] text-[#25212E] dark:text-white border border-[#25212E]/10 dark:border-white/10'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => handleNav('impact')}
              className="w-full px-4 py-3 rounded-xl bg-[#25212E] dark:bg-[#CBB8F5] text-white dark:text-[#25212E] text-sm font-bold flex items-center justify-between cursor-pointer"
            >
              <span>My Impact Dashboard</span>
              <span className="font-mono text-xs tabular-nums">
                Lv.{level} · {xp} XP
              </span>
            </button>
          </div>
        )}
      </header>

      {/* Secondary Workspace Strip: Module Switcher + Search + Dark Mode + Sound + XP */}
      <div className="bg-white/90 dark:bg-[#211D2D]/95 backdrop-blur-md border-b border-[#25212E]/10 dark:border-white/10 hidden sm:block">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-11 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {SECONDARY_EXPLORE_LINKS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#6C4AB6] text-white'
                      : 'text-[#575266] dark:text-[#CBB8F5]/80 hover:bg-[#FFF4D6] dark:hover:bg-white/10 hover:text-[#25212E] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-mono font-semibold text-[#6C4AB6] dark:text-[#CBB8F5] tabular-nums pr-1">
              {xp} XP · {streakDays}d streak
            </span>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search platform"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FFF4D6] dark:bg-[#2C263D] text-xs font-semibold text-[#25212E] dark:text-white hover:bg-[#CBB8F5]/40 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search</span>
            </button>

            <button
              type="button"
              onClick={onOpenTour}
              aria-label="Replay welcome tour"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFF4D6]/70 dark:bg-[#2C263D] text-xs font-semibold text-[#25212E] dark:text-white hover:bg-[#CBB8F5]/40 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#6C4AB6] dark:text-[#CBB8F5]" />
              <span>Intro</span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              aria-pressed={soundEnabled}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#25212E]/15 dark:border-white/15 text-xs font-semibold text-[#25212E] dark:text-white hover:bg-[#FFF4D6] dark:hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#6C4AB6] dark:text-[#CBB8F5]" />
                  <span>Sound On</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span>Sound Off</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-pressed={darkMode}
              className="inline-flex items-center justify-center w-8 h-7 rounded-lg border border-[#25212E]/15 dark:border-white/15 text-[#25212E] dark:text-white hover:bg-[#FFF4D6] dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5 text-[#FFF4D6]" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
