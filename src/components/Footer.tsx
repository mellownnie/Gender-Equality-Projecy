import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#6650A4]/15 bg-[#F5EEDC]/60 mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#6650A4]/12">
          <div className="md:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight font-display text-[#1C1926]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="2" y="5" width="20" height="5" rx="2.5" fill="#6650A4" />
                <rect x="2" y="14" width="20" height="5" rx="2.5" fill="#E98B78" />
              </svg>
              <span>EQUALIZE</span>
            </div>
            <p className="text-sm font-medium text-[#6650A4]">
              Challenge the Bias. Change the Future.
            </p>
            <p className="text-sm text-[#575266] leading-relaxed max-w-md">
              An interactive student-built educational platform dedicated to UN Sustainable Development Goal 5: Achieve gender equality and empower all women and girls.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#1C1926]">Explore Platform</h3>
            <ul className="space-y-2 text-sm text-[#575266]">
              <li>
                <button type="button" onClick={() => handleNav('home')} className="hover:text-[#6650A4] transition-colors cursor-pointer">
                  Home Hub
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('knowledge')} className="hover:text-[#6650A4] transition-colors cursor-pointer">
                  Knowledge Corner
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('quiz')} className="hover:text-[#6650A4] transition-colors cursor-pointer">
                  Bias Buster Quiz
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('simulation')} className="hover:text-[#6650A4] transition-colors cursor-pointer">
                  Reality Check Simulator
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-[#1C1926]">Participate & Track</h3>
            <ul className="space-y-2 text-sm text-[#575266]">
              <li>
                <button type="button" onClick={() => handleNav('action')} className="hover:text-[#6650A4] transition-colors cursor-pointer">
                  Take Action Challenges
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('voices')} className="hover:text-[#6650A4] transition-colors cursor-pointer">
                  Student Voices Community
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('impact')} className="hover:text-[#6650A4] transition-colors cursor-pointer">
                  My Impact Dashboard
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#575266]">
          <p>
            Educational sources: UN Women, United Nations SDG Report, UNESCO, UNICEF, WEF, &amp; BPS Indonesia.
          </p>
          <p className="tabular-nums">
            Progress saved locally in your browser · No account required
          </p>
        </div>
      </div>
    </footer>
  );
}
