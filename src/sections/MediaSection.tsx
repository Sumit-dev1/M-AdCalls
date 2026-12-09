import { useState } from 'react';
import {
  MOBILE_CARD_CAROUSEL_ITEM_CLASS,
  MOBILE_CARD_CAROUSEL_TRACK_CLASS,
  MobileCarouselCounterControls,
  useMobileCarousel,
} from '../components/MobileCarouselControls';
import { PRESS_FILTERS, PRESS_ITEMS, PRESS_OUTLETS_STRIP } from '../data/pressData';
import type { PressTag } from '../data/types';

const PRESS_STYLE = {
  awards: { label: 'Award', pill: 'border-[#F3DFA2] bg-[#FEF3C7] text-ink' },
  milestones: { label: 'Milestone', pill: 'border-[#B7DFD1] bg-[#E2F7EE] text-cobalt' },
  industry: { label: 'Industry', pill: 'border-[#B9E2EC] bg-[#E4F4F8] text-cobalt' },
};

export function MediaSection() {
  const [pressFilter, setPressFilter] = useState<PressTag>('all');
  const items = pressFilter === 'all' ? PRESS_ITEMS : PRESS_ITEMS.filter((p) => p.tag === pressFilter);
  const pressCarousel = useMobileCarousel<HTMLDivElement>(items.length, pressFilter);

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

        {/* 2. Featured In Outlet Strip */}
        <div className="mt-8 rounded-2xl border hairline bg-surfaceWhite p-4 card-soft sm:px-6 sm:py-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <span className="shrink-0 font-mono text-xs font-bold uppercase tracking-wider text-cobalt">Featured In</span>
            <div className="flex flex-nowrap items-center gap-2.5 overflow-x-auto overscroll-x-contain touch-pan-x touch-pan-y pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:gap-3 md:overflow-visible md:pb-0">
              {PRESS_OUTLETS_STRIP.map((outlet) => (
                <span
                  key={outlet}
                  className="shrink-0 rounded-lg border hairline bg-sageMain/75 px-3 py-1.5 text-xs font-medium text-inkMuted transition hover:border-cobalt hover:bg-[#E4F4F8] hover:text-cobalt"
                >
                  {outlet}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Filter Tabs & Clippings Grid */}
        <div className="mt-8">
          <div className="mb-7 flex items-center gap-2 overflow-x-auto border-b hairline pb-3 whitespace-nowrap">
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

          <div
            ref={pressCarousel.trackRef}
            onScroll={pressCarousel.handleScroll}
            className={`${MOBILE_CARD_CAROUSEL_TRACK_CLASS} md:grid md:grid-cols-2 md:gap-6 lg:grid-cols-3`}
          >
            {items.map((p, idx) => {
              const st = PRESS_STYLE[p.tag] || PRESS_STYLE.industry;
              const isFeaturedLead = pressFilter === 'all' && idx === 0;
              const cardBorder = isFeaturedLead
                ? 'border-cobalt/50 border-t-[3px] border-t-cobalt bg-gradient-to-b from-[#F4FBFD] to-surfaceWhite ring-1 ring-cobalt/15'
                : 'hairline bg-surfaceWhite';

              return (
                <article
                  key={`${p.outlet}-${p.headline}`}
                  className={`flex min-w-0 flex-col justify-between rounded-2xl border p-5 card-soft card-soft-hover transition md:h-full ${cardBorder} ${MOBILE_CARD_CAROUSEL_ITEM_CLASS}`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="min-w-0 break-words font-display text-xs font-bold text-cobalt">{p.outlet}</span>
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
                      className="mt-1.5 line-clamp-2 break-words font-serif text-base font-bold leading-snug text-ink sm:text-lg"
                      title={p.headline}
                    >
                      {p.headline}
                    </h3>
                    <p className="mt-2 line-clamp-3 break-words text-xs leading-relaxed text-inkMuted">{p.summary}</p>
                  </div>

                  <div className="mt-4 border-t hairline pt-4">
                    {p.url ? (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-cobalt hover:text-ink hover:underline md:min-h-0"
                      >
                        <span>{p.tag === 'awards' || p.tag === 'industry' ? 'Read Article ↗' : 'View Source ↗'}</span>
                      </a>
                    ) : (
                      <span className="inline-flex min-h-[44px] items-center text-xs font-medium text-inkMuted md:min-h-0">
                        Print / Editorial Archive
                      </span>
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
        </div>
      </div>
    </section>
  );
}
