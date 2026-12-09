import { useEffect } from 'react';
import { ArrowRight, Award, Globe2, Trophy, X } from 'lucide-react';
import type { PageKey } from '../data/types';

interface AwardsHighlightModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageKey) => void;
}

/**
 * Editorial light modal showcasing IAMAI 2015 Digital Startup of the Year
 * and MWC Barcelona 2015 Hall 8 D25 milestones with quick archive links.
 */
export function AwardsHighlightModal({ isOpen, onClose, onNavigate }: AwardsHighlightModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const go = (page: PageKey) => {
    onClose();
    onNavigate(page);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111A1D]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="awardsModalTitle"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E6E3DC] bg-white text-[#111A1D] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E6E3DC] bg-[#F7F6F2] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E3DC] bg-white text-[#126B72]">
              <Trophy className="h-4 w-4" />
            </span>
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#126B72]">
                Verified Recognition · 2015
              </p>
              <h3 id="awardsModalTitle" className="font-serif text-lg font-bold text-[#111A1D]">
                Awards &amp; Global Stage Highlights
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Awards Highlight Gallery"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6E3DC] bg-white text-[#111A1D]/75 transition hover:border-[#126B72] hover:text-[#126B72]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-4 p-5 sm:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-[#E6E3DC] bg-[#F7F6F2]">
            <div className="relative h-36 overflow-hidden bg-stone-200">
              <img
                src="/assets/banners/iamai-award.jpg"
                alt="m-AdCall winning Digital Startup of the Year at IAMAI 5th India Digital Awards 2015"
                className="h-full w-full object-cover object-center"
              />
              <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-[#126B72] px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
                <Award className="h-3 w-3" />
                Jan 2015 · New Delhi
              </span>
            </div>
            <div className="p-3.5">
              <p className="font-display text-sm font-bold text-[#111A1D]">
                IAMAI Digital Startup of the Year
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#526066]">
                Won top national startup honors at the 5th India Digital Awards across 1M+ regular users and 25M+ monthly ads.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#E6E3DC] bg-[#F7F6F2]">
            <div className="relative h-36 overflow-hidden bg-stone-200">
              <img
                src="/assets/banners/mwc-banner.png"
                alt="m-AdCall exhibiting at Mobile World Congress 2015 Barcelona Hall 8 D25"
                className="h-full w-full object-cover object-center"
              />
              <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-[#0F282D] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                <Globe2 className="h-3 w-3" />
                Mar 2015 · Barcelona
              </span>
            </div>
            <div className="p-3.5">
              <p className="font-display text-sm font-bold text-[#111A1D]">
                MWC Barcelona · Hall 8 D25
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#526066]">
                Showcased pre-call HD video at App Planet and inked Alquiyadia GCC expansion across 3M users &amp; 45M monthly views.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E3DC] bg-[#F7F6F2] px-5 py-3.5">
          <span className="font-mono text-[10.5px] text-[#526066]">
            Featured in Economic Times · Mint · Business Wire · Eye of Riyadh
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => go('media')}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E6E3DC] bg-white px-3.5 py-1.5 font-display text-xs font-semibold text-[#111A1D] transition hover:border-[#126B72] hover:text-[#126B72]"
            >
              <span>Open Press Room</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => go('mwc')}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#126B72] px-3.5 py-1.5 font-display text-xs font-bold text-white transition hover:bg-[#0D555B]"
            >
              <span>MWC 2015 Desk</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
