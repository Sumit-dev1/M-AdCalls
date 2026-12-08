import { useEffect } from 'react';
import { X } from 'lucide-react';
import { EXPLAINER_VIDEO } from '../data/productsData';

interface ExplainerModalProps {
  open: boolean;
  onClose: () => void;
}

export function ExplainerModal({ open, onClose }: ExplainerModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="videoModalBackdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="explainerModalHeading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 p-3 backdrop-blur-xs sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-[94vw] max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-charcoal text-paper shadow-2xl sm:w-full">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="min-w-0">
            <span className="font-mono text-[10px] text-limePulse">ORIGINAL PLATFORM FILM · 2014–2015</span>
            <h3 id="explainerModalHeading" className="font-serif text-lg font-bold text-white sm:text-xl">
              {EXPLAINER_VIDEO.title}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close video modal"
            onClick={onClose}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/20 hover:bg-white/10 sm:h-8 sm:w-8"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="aspect-video w-full bg-black">
          <iframe
            className="h-full w-full"
            src={EXPLAINER_VIDEO.embedUrl}
            title="m-AdCall Explainer Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 text-xs text-paper/75">
          <span>Documented across 2012–2015 carrier rollouts: Tata DoCoMo, Idea, MTS &amp; Micromax.</span>
          <a
            href={EXPLAINER_VIDEO.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-tangerine hover:underline"
          >
            Open directly on YouTube ↗
          </a>
        </div>
      </div>
    </div>
  );
}
