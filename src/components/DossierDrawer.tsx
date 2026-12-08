import { useEffect } from 'react';
import { ArrowRight, PlayCircle, X } from 'lucide-react';
import type { CampaignItem } from '../data/types';

interface DossierDrawerProps {
  campaign: CampaignItem | null;
  onClose: () => void;
  onRequestCaseStudy: (caseLabel: string) => void;
  onPlayExplainer: () => void;
}

export function DossierDrawer({
  campaign,
  onClose,
  onRequestCaseStudy,
  onPlayExplainer,
}: DossierDrawerProps) {
  useEffect(() => {
    if (!campaign) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [campaign, onClose]);

  if (!campaign) return null;

  const specs = [
    { k: 'Objective', v: campaign.objective },
    { k: 'Segmentation', v: campaign.segmentation },
    { k: 'Creative Innovation', v: campaign.innovation },
    { k: 'Result / Outcome', v: campaign.result },
    { k: 'Documented Source', v: campaign.source || 'm-AdCall Portfolio' },
  ];

  const artworkSrc = campaign.poster || campaign.photo;

  return (
    <div
      id="dossierBackdrop"
      className="fixed inset-0 z-50 overflow-y-auto bg-charcoal/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dosTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        id="dossierDrawer"
        className="drawer-panel flex flex-col justify-between overflow-y-auto border-l border-sageBorder bg-surfaceWhite p-5 text-ink shadow-2xl max-sm:mx-auto max-sm:my-[5vh] max-sm:h-auto max-sm:max-h-[90vh] max-sm:w-[94vw] max-sm:rounded-2xl max-sm:border sm:ml-auto sm:h-full sm:w-full sm:max-w-lg sm:p-8"
      >
        <div>
          <div className="flex items-center justify-between gap-2 border-b hairline pb-4">
            <span className="text-xs font-semibold text-cobalt">Campaign Case Study Dossier</span>
            <button
              type="button"
              aria-label="Close dossier"
              onClick={onClose}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border hairline hover:bg-charcoal hover:text-paper sm:h-8 sm:w-8"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 overflow-hidden rounded-xl border hairline bg-charcoal">
            <img
              src={artworkSrc}
              alt={`${campaign.brand} — ${campaign.title} Original Campaign Artwork`}
              className={
                campaign.poster
                  ? 'aspect-[16/9] w-full bg-charcoal object-contain p-1'
                  : 'aspect-[16/9] w-full object-cover object-center'
              }
            />
          </div>

          <p className="mt-4 text-xs font-semibold text-cobalt">
            {campaign.brand} · {campaign.product} · {campaign.delivery}
          </p>
          <h3 id="dosTitle" className="mt-1.5 font-serif text-2xl font-bold text-ink sm:text-3xl">
            {campaign.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-inkMuted">{campaign.summary}</p>

          <dl className="mt-5 grid grid-cols-1 gap-3 rounded-xl border hairline bg-sageMain p-4 text-xs">
            {specs.map((s) => (
              <div key={s.k} className="border-b hairline pb-2 last:border-b-0 last:pb-0">
                <dt className="font-semibold text-ink">{s.k}</dt>
                <dd className="mt-0.5 text-inkMuted">{s.v}</dd>
              </div>
            ))}
            {campaign.videoUrl && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onPlayExplainer();
                  }}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-tangerine px-3.5 py-2 font-display text-xs font-semibold text-ink hover:bg-charcoal hover:text-paper sm:w-auto sm:min-h-0"
                >
                  <PlayCircle className="h-4 w-4" />
                  <span>Play Official Explainer Film</span>
                </button>
              </div>
            )}
          </dl>

          {campaign.quote && (
            <blockquote className="mt-5 rounded-xl border-l-4 border-l-tangerine bg-[#EFF8FA] p-4 text-xs leading-relaxed text-ink">
              <p className="italic">“{campaign.quote.text}”</p>
              <footer className="mt-2 font-semibold text-cobalt">— {campaign.quote.author}</footer>
            </blockquote>
          )}
        </div>

        <div className="mt-6 space-y-2.5 border-t hairline pt-5">
          <button
            type="button"
            onClick={() => {
              const label = `${campaign.brand} — ${campaign.title}`;
              onClose();
              onRequestCaseStudy(label);
            }}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-tangerine py-3 font-display text-sm font-semibold text-ink transition hover:bg-charcoal hover:text-paper"
          >
            <span>Request Full Case Study from Arpit</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] w-full rounded-lg border hairline bg-sageMain py-2.5 text-xs font-semibold text-ink hover:border-charcoal sm:min-h-0"
          >
            Close Dossier
          </button>
        </div>
      </aside>
    </div>
  );
}
