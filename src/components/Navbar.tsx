import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  overallProgress: number;
}

const PRIMARY_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'knowledge', label: 'Knowledge' },
  { id: 'quiz', label: 'Bias Buster' },
  { id: 'simulation', label: 'Reality Check' },
  { id: 'action', label: 'Take Action' },
];

export function Navbar({ currentPage, onNavigate, overallProgress }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#6650A4]/15">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-[#1C1926] font-display whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="EQUALIZE Home"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect x="2" y="5" width="20" height="5" rx="2.5" fill="#6650A4" />
            <rect x="2" y="14" width="20" height="5" rx="2.5" fill="#E98B78" />
          </svg>
          <span>EQUALIZE</span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7"
        >
          {PRIMARY_LINKS.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'text-[#6650A4] font-semibold'
                    : 'text-[#575266] hover:text-[#1C1926]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-[1px] h-0.5 bg-[#6650A4] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('impact')}
            className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
              currentPage === 'impact'
                ? 'bg-[#1C1926] text-white'
                : 'bg-[#6650A4] text-white hover:bg-[#54408D]'
            }`}
          >
            <span>My Impact</span>
            <span className="font-mono text-xs tabular-nums opacity-90">
              {overallProgress}%
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#6650A4]/20 text-[#1C1926] hover:bg-[#F5EEDC] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#6650A4]/15 bg-[#FAF7F2] px-4 py-4 space-y-1">
          {PRIMARY_LINKS.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#6650A4] text-white font-semibold'
                    : 'text-[#1C1926] hover:bg-[#F5EEDC]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNav('voices')}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
              currentPage === 'voices'
                ? 'bg-[#6650A4] text-white font-semibold'
                : 'text-[#1C1926] hover:bg-[#F5EEDC]'
            }`}
          >
            Student Voices
          </button>
          <button
            type="button"
            onClick={() => handleNav('impact')}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              currentPage === 'impact'
                ? 'bg-[#1C1926] text-white'
                : 'bg-[#F5EEDC] text-[#1C1926]'
            }`}
          >
            <span>My Impact Dashboard</span>
            <span className="font-mono text-xs tabular-nums">{overallProgress}%</span>
          </button>
        </div>
      )}
    </header>
  );
}
