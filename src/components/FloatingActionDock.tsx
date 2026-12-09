import { useEffect, useState } from 'react';
import type { PageKey } from '../data/types';

interface FloatingActionDockProps {
  onPlayDemo: () => void;
  onNavigate: (page: PageKey) => void;
}

/**
 * Frosted light-glass Floating Bottom Action Dock on `/`.
 * Appears smoothly after scrolling past the Hero (> 180px) and fades out before reaching the Footer.
 */
export function FloatingActionDock({ onPlayDemo, onNavigate }: FloatingActionDockProps) {
  const [pastHero, setPastHero] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setPastHero(window.scrollY > 180);
      const footer = document.querySelector('footer');
      if (footer) {
        const rect = footer.getBoundingClientRect();
        setFooterVisible(rect.top < window.innerHeight - 12);
      }
    };

    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll, { passive: true });

    let observer: IntersectionObserver | null = null;
    const footer = document.querySelector('footer');
    if (footer && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const hit = entries.some((entry) => entry.isIntersecting);
          if (hit) {
            setFooterVisible(true);
          } else {
            const rect = footer.getBoundingClientRect();
            setFooterVisible(rect.top < window.innerHeight - 12);
          }
        },
        { threshold: 0.02 },
      );
      observer.observe(footer);
    }

    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
      observer?.disconnect();
    };
  }, []);

  const isVisible = pastHero && !footerVisible;

  return (
    <nav
      aria-label="Quick Action Dock"
      style={{ bottom: 'max(1.25rem, calc(env(safe-area-inset-bottom) + 0.5rem))' }}
      className={`fixed bottom-5 left-1/2 z-40 max-w-[94vw] -translate-x-1/2 transition-all duration-300 ${
        isVisible ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <div className="flex items-center gap-1 rounded-full border border-stone-200 bg-white/90 px-2 py-1.5 shadow-lg backdrop-blur-xl sm:gap-1.5">
        {/* Primary Deep Editorial Teal Pill: Build with Zerva */}
        <a
          href="https://zerva-ai.pages.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] shrink-0 items-center justify-center rounded-full bg-[#126B72] px-2.5 py-1.5 font-display text-[11px] font-bold text-white transition hover:bg-[#0D555B] sm:px-3.5 sm:text-xs"
        >
          <span className="sm:hidden">⚡ Zerva</span>
          <span className="hidden sm:inline">⚡ Build with Zerva</span>
        </a>

        {/* Play 2G Demo */}
        <button
          type="button"
          onClick={onPlayDemo}
          className="inline-flex min-h-[36px] shrink-0 items-center justify-center rounded-full px-2.5 py-1.5 font-display text-[11px] font-semibold text-[#111A1D] transition hover:bg-[#F7F6F2] hover:text-[#126B72] sm:px-3 sm:text-xs"
        >
          <span className="sm:hidden">📱 Demo</span>
          <span className="hidden sm:inline">📱 Play 2G Demo</span>
        </button>

        {/* 15 Campaigns */}
        <button
          type="button"
          onClick={() => onNavigate('partners')}
          className="inline-flex min-h-[36px] shrink-0 items-center justify-center rounded-full px-2.5 py-1.5 font-display text-[11px] font-semibold text-[#111A1D] transition hover:bg-[#F7F6F2] hover:text-[#126B72] sm:px-3 sm:text-xs"
        >
          <span className="sm:hidden">🏆 Cases</span>
          <span className="hidden sm:inline">🏆 15 Campaigns</span>
        </button>

        {/* Talk to Founders */}
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="inline-flex min-h-[36px] shrink-0 items-center justify-center rounded-full px-2.5 py-1.5 font-display text-[11px] font-semibold text-[#111A1D] transition hover:bg-[#F7F6F2] hover:text-[#126B72] sm:px-3 sm:text-xs"
        >
          <span className="sm:hidden">💬 Founders</span>
          <span className="hidden sm:inline">💬 Talk to Founders</span>
        </button>
      </div>
    </nav>
  );
}
