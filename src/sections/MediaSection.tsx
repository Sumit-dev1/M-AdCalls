import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, Newspaper, X } from 'lucide-react';
import { ClosingCtaStrip } from '../components/ClosingCtaStrip';
import {
  MOBILE_CARD_CAROUSEL_ITEM_CLASS,
  MOBILE_CARD_CAROUSEL_TRACK_CLASS,
  MobileCarouselCounterControls,
  useMobileCarousel,
} from '../components/MobileCarouselControls';
import { PRESS_FILTERS, PRESS_ITEMS, PRESS_OUTLETS_STRIP } from '../data/pressData';
import type { PageKey, PressItem, PressTag } from '../data/types';

const PRESS_STYLE = {
  awards: { label: 'Award', pill: 'border-[#F3DFA2] bg-[#FEF3C7] text-ink' },
  milestones: { label: 'Milestone', pill: 'border-[#B7DFD1] bg-[#E2F7EE] text-cobalt' },
  industry: { label: 'Industry', pill: 'border-[#B9E2EC] bg-[#E4F4F8] text-cobalt' },
};

interface MediaSectionProps {
  onNavigate?: (page: PageKey, opts?: { scrollToId?: string }) => void;
  onContactPressDesk?: () => void;
}

export function MediaSection({ onNavigate, onContactPressDesk }: MediaSectionProps) {
  const [pressFilter, setPressFilter] = useState<PressTag>('all');
  const [outletFilter, setOutletFilter] = useState<string>('all');
  const [activeClipping, setActiveClipping] = useState<PressItem | null>(null);

  const items = PRESS_ITEMS.filter((p) => {
    const matchesTag = pressFilter === 'all' || p.tag === pressFilter;
    const matchesOutlet = outletFilter === 'all' || p.outlet === outletFilter;
    return matchesTag && matchesOutlet;
  });

  const filterResetKey = `${pressFilter}:${outletFilter}`;
  const pressCarousel = useMobileCarousel<HTMLDivElement>(items.length, filterResetKey);

  useEffect(() => {
    if (!activeClipping) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveClipping(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeClipping]);

  return (
    <section id="press" className="overflow-x-clip border-b hairline bg-sageMain py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* 1. Press Room Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b hairline pb-8 md:flex-row md:items-end">
          <div className="min-w-0 max-w-2xl">
            <span className="text-sm font-semibold text-cobalt">Press Room · 2012–2015 Coverage Archive</span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-5xl">Media Coverage &amp; Milestones</h2>
            <p className="mt-3 text-sm leading-relaxed text-inkMuted sm:text-base">
              Sixteen verified national business features, award announcements, carrier launches, and industry interviews
              chronicling m-AdCall’s 2012–2015 growth.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2 font-mono text-xs text-inkMuted">
            <span className="rounded-full border hairline bg-surfaceWhite px-3 py-1 font-semibold text-ink">
              16 Verified Clippings
            </span>
            <span className="rounded-full border hairline bg-surfaceWhite px-3 py-1">12 Publications</span>
          </div>
        </div>

        {/* 2. Featured In Interactive Publication Filter Strip */}
        <div className="mt-8 rounded-2xl border hairline bg-surfaceWhite p-4 card-soft sm:px-6 sm:py-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center justify-between gap-2 lg:shrink-0">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt">Featured In</span>
              {outletFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => setOutletFilter('all')}
                  className="font-mono text-[10.5px] font-semibold text-[#0E7490] hover:underline lg:hidden"
                >
                  Clear outlet ({items.length})
                </button>
              )}
            </div>
            <div className="flex flex-nowrap items-center gap-2 overflow-x-auto overscroll-x-contain touch-pan-x touch-pan-y pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:gap-2.5 md:overflow-visible md:pb-0">
              <button
                type="button"
                aria-pressed={outletFilter === 'all'}
                onClick={() => setOutletFilter('all')}
                className={
                  outletFilter === 'all'
                    ? 'shrink-0 rounded-lg border border-[#0E7490] bg-[#0E7490] px-3 py-1.5 text-xs font-semibold text-white transition'
                    : 'shrink-0 rounded-lg border hairline bg-sageMain/75 px-3 py-1.5 text-xs font-medium text-inkMuted transition hover:border-[#0E7490] hover:bg-[#E4F4F8] hover:text-[#0E7490]'
                }
              >
                All
              </button>
              {PRESS_OUTLETS_STRIP.map((outlet) => {
                const isSelected = outletFilter === outlet;
                return (
                  <button
                    key={outlet}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setOutletFilter((prev) => (prev === outlet ? 'all' : outlet))}
                    className={
                      isSelected
                        ? 'shrink-0 rounded-lg border border-[#0E7490] bg-[#0E7490] px-3 py-1.5 text-xs font-semibold text-white transition'
                        : 'shrink-0 rounded-lg border hairline bg-sageMain/75 px-3 py-1.5 text-xs font-medium text-inkMuted transition hover:border-[#0E7490] hover:bg-[#E4F4F8] hover:text-[#0E7490]'
                    }
                  >
                    {outlet}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. Category Filter Tabs & Clippings Grid */}
        <div className="mt-8">
          <div className="mb-7 flex items-center justify-between gap-3 border-b hairline pb-3">
            <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {PRESS_FILTERS.map((f) => {
                const active = pressFilter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setPressFilter(f.key)}
                    className={
                      active
                        ? 'inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-charcoal bg-charcoal px-4 py-2 text-xs font-semibold text-paper shadow-xs transition md:min-h-0'
                        : 'inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border hairline bg-surfaceWhite px-4 py-2 text-xs font-semibold text-ink transition hover:border-charcoal md:min-h-0'
                    }
                  >
                    <span>{f.label}</span>
                    <span
                      className={
                        active
                          ? 'rounded-full bg-limePulse px-2 py-0.5 font-mono text-[10px] font-bold text-ink'
                          : 'rounded-full bg-sageMain px-2 py-0.5 font-mono text-[10px] font-bold text-inkMuted'
                      }
                    >
                      {f.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {outletFilter !== 'all' && (
              <button
                type="button"
                onClick={() => {
                  setPressFilter('all');
                  setOutletFilter('all');
                }}
                className="hidden shrink-0 items-center gap-1.5 rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-3 py-1 font-mono text-[11px] font-semibold text-[#0E7490] hover:bg-[#0E7490] hover:text-white md:inline-flex"
              >
                <span>Outlet: {outletFilter}</span>
                <span>×</span>
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <div className="rounded-2xl border hairline bg-surfaceWhite p-8 text-center card-soft">
              <p className="font-display text-base font-bold text-ink">
                No clippings match “{outletFilter}” under this category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setPressFilter('all');
                  setOutletFilter('all');
                }}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0E7490] px-4 py-2 font-display text-xs font-semibold text-white hover:bg-charcoal"
              >
                Reset Press Filters
              </button>
            </div>
          ) : (
            <>
              <div
                ref={pressCarousel.trackRef}
                onScroll={pressCarousel.handleScroll}
                className={`${MOBILE_CARD_CAROUSEL_TRACK_CLASS} md:grid md:grid-cols-2 md:gap-6 lg:grid-cols-3`}
              >
                {items.map((p, idx) => {
                  const st = PRESS_STYLE[p.tag] || PRESS_STYLE.industry;
                  const isFeaturedLead = pressFilter === 'all' && outletFilter === 'all' && idx === 0;
                  const cardBorder = isFeaturedLead
                    ? 'border-cobalt/50 border-t-[3px] border-t-cobalt bg-gradient-to-b from-[#F4FBFD] to-surfaceWhite ring-1 ring-cobalt/15'
                    : 'hairline bg-surfaceWhite';

                  return (
                    <article
                      key={`${p.outlet}-${p.headline}`}
                      onClick={() => setActiveClipping(p)}
                      className={`group flex cursor-pointer min-w-0 flex-col justify-between rounded-2xl border p-5 card-soft card-soft-hover transition md:h-full ${cardBorder} ${MOBILE_CARD_CAROUSEL_ITEM_CLASS}`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="min-w-0 break-words font-display text-xs font-bold text-cobalt">
                            {p.outlet}
                          </span>
                          <div className="flex shrink-0 items-center gap-1.5">
                            {isFeaturedLead && (
                              <span className="rounded-full bg-cobalt px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                Featured Coverage
                              </span>
                            )}
                            <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${st.pill}`}>
                              {st.label}
                            </span>
                          </div>
                        </div>

                        <p className="mt-3 break-words font-mono text-[11px] font-medium text-inkMuted">{p.date}</p>
                        <h3
                          className="mt-1.5 line-clamp-2 break-words font-serif text-base font-bold leading-snug text-ink group-hover:text-[#0E7490] sm:text-lg"
                          title={p.headline}
                        >
                          {p.headline}
                        </h3>
                        <p className="mt-2 line-clamp-3 break-words text-xs leading-relaxed text-inkMuted">{p.summary}</p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3 border-t hairline pt-4">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveClipping(p);
                          }}
                          className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-ink hover:text-[#0E7490] md:min-h-0"
                        >
                          <span>Quick Read</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>

                        {p.url ? (
                          <a
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-cobalt hover:text-ink hover:underline md:min-h-0"
                          >
                            <span>{p.tag === 'awards' || p.tag === 'industry' ? 'Article ↗' : 'Source ↗'}</span>
                          </a>
                        ) : (
                          <span className="font-mono text-[10.5px] text-inkMuted">Print Archive</span>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
              <MobileCarouselCounterControls
                count={items.length}
                activeIndex={pressCarousel.activeIndex}
                onSelect={pressCarousel.scrollToIndex}
                itemLabel="press article"
                ariaLabel="Press coverage carousel navigation"
              />
            </>
          )}
        </div>

        {/* 4. Closing Press & Archive CTA Strip */}
        <ClosingCtaStrip
          className="mt-12"
          eyebrow="Media & Archive Inquiries"
          title="Request high-resolution press clippings or founder commentary."
          description="Connect directly with our archive desk for historical IAMAI / MWC press materials, interviews, or IP licensing background."
          primaryAction={{
            label: 'Contact Press & Archive Desk',
            onClick: () =>
              onContactPressDesk ? onContactPressDesk() : onNavigate?.('contact', { scrollToId: 'contact' }),
          }}
          secondaryAction={{
            label: 'MWC 2015 Barcelona',
            onClick: () => onNavigate?.('mwc'),
          }}
        />
      </div>

      {/* Quick-Read Archival Clipping Modal */}
      {activeClipping && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pressModalTitle"
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/70 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveClipping(null);
          }}
        >
          <div className="prod-screen-enter max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border hairline bg-surfaceWhite p-6 text-ink shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b hairline pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-3 py-0.5 font-display text-xs font-bold text-[#0E7490]">
                  <Newspaper className="h-3.5 w-3.5" />
                  {activeClipping.outlet}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                    (PRESS_STYLE[activeClipping.tag] || PRESS_STYLE.industry).pill
                  }`}
                >
                  {(PRESS_STYLE[activeClipping.tag] || PRESS_STYLE.industry).label}
                </span>
                <span className="font-mono text-xs text-inkMuted">{activeClipping.date}</span>
              </div>

              <button
                type="button"
                aria-label="Close press article modal"
                onClick={() => setActiveClipping(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border hairline text-ink transition hover:bg-charcoal hover:text-paper"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3 id="pressModalTitle" className="mt-5 font-serif text-xl font-bold leading-snug text-ink sm:text-2xl">
              {activeClipping.headline}
            </h3>

            <div className="mt-4 rounded-xl border hairline bg-sageMain/65 p-4 sm:p-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0E7490]">
                Verified Archive Excerpt
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink sm:text-[15px]">{activeClipping.summary}</p>
            </div>

            {!activeClipping.url && (
              <p className="mt-3 font-mono text-xs text-inkMuted">
                Original Print / Offline Editorial Edition — archived directly by m-AdCall Digital Media Pvt. Ltd.
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t hairline pt-4">
              <button
                type="button"
                onClick={() => setActiveClipping(null)}
                className="inline-flex min-h-[40px] items-center rounded-lg border hairline bg-surfaceWhite px-4 py-2 font-display text-xs font-semibold text-ink transition hover:border-charcoal"
              >
                Close Excerpt
              </button>

              {activeClipping.url ? (
                <a
                  href={activeClipping.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#0E7490] px-5 py-2 font-display text-xs font-semibold text-white transition hover:bg-charcoal"
                >
                  <span>Read Original Publication</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setActiveClipping(null);
                    onContactPressDesk?.();
                  }}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-tangerine px-5 py-2 font-display text-xs font-semibold text-ink transition hover:bg-charcoal hover:text-paper"
                >
                  <span>Request Full Scan from Press Desk</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
