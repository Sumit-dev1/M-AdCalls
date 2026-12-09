import { useEffect, useState } from 'react';
import { ArrowDown, ChevronLeft, ChevronRight, Gift, Pause, PhoneCall, Play, Radio, Smartphone } from 'lucide-react';
import { ClosingCtaStrip } from '../components/ClosingCtaStrip';
import { ProductPhoneMockup } from '../components/ProductPhoneMockup';
import {
  MOBILE_CARD_CAROUSEL_ITEM_CLASS,
  MOBILE_CARD_CAROUSEL_TRACK_CLASS,
  MOBILE_CAROUSEL_TRACK_CLASS,
  MobileCarouselDots,
  useMobileCarousel,
} from '../components/MobileCarouselControls';
import { LANE_ORDER, LANES, TOUCHPOINT_CARDS } from '../data/productsData';
import type { LaneKey, PageKey } from '../data/types';

interface ProductsSectionProps {
  isActivePage: boolean;
  activeLaneKey: LaneKey;
  onSelectLane: (lane: LaneKey) => void;
  onNavigate: (page: PageKey, opts?: { scrollToId?: string }) => void;
  onOpenDossier: (campaignId: string) => void;
}

export function ProductsSection({
  isActivePage,
  activeLaneKey,
  onSelectLane,
  onNavigate,
  onOpenDossier,
}: ProductsSectionProps) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [autoPlaying, setAutoPlaying] = useState(false);

  const lane = LANES[activeLaneKey];
  const totalSteps = lane.stepItems.length;
  const normalizedStepIdx = ((activeStepIdx % totalSteps) + totalSteps) % totalSteps;
  const stepCarousel = useMobileCarousel<HTMLOListElement>(totalSteps, activeLaneKey);
  const touchpointCarousel = useMobileCarousel<HTMLDivElement>(TOUCHPOINT_CARDS.length);

  useEffect(() => {
    setActiveStepIdx(0);
    setAutoPlaying(false);
  }, [activeLaneKey]);

  useEffect(() => {
    if (!isActivePage) setAutoPlaying(false);
  }, [isActivePage]);

  useEffect(() => {
    if (!autoPlaying) return;
    const id = window.setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % totalSteps);
    }, 2600);
    return () => window.clearInterval(id);
  }, [autoPlaying, totalSteps]);

  const stopAutoPlayAndSetStep = (nextIdx: number) => {
    const resolved = ((nextIdx % totalSteps) + totalSteps) % totalSteps;
    setAutoPlaying(false);
    setActiveStepIdx(resolved);
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      stepCarousel.scrollToIndex(resolved);
    }
  };

  return (
    <section id="touchpoints" className="overflow-x-clip border-b hairline bg-sageAlt py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] space-y-10 px-4 sm:space-y-12 sm:px-6 lg:px-8">
        {/* 1. Editorial Intro */}
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-sm font-semibold text-cobalt">System Architecture, Touchpoints &amp; Engineering</span>
            <span className="rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cobalt">
              Engineered for Pre-4G India
            </span>
          </div>
          <h2 className="mt-2 font-serif text-[1.75rem] font-bold leading-[1.15] tracking-tight text-ink sm:text-5xl">
            Opt-in mobile video engineered for pre-4G handsets &amp; smartphones.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-inkMuted sm:text-base">
            m-AdCall pioneered a permission-based mobile video architecture subsidizing telecom services across legacy{' '}
            <strong>Android, Symbian, BlackBerry, and Java</strong> devices—engineered to stream full-screen commercials
            smoothly even on congested <strong>2G EDGE networks</strong>, with precision segmentation by{' '}
            <strong>age, gender, geography, handset model, and user interests</strong>.
          </p>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => document.getElementById('interactiveProductFlows')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0E7490] px-5 py-2.5 font-display text-sm font-semibold text-white transition hover:bg-charcoal md:min-h-0"
            >
              <span>Explore Interactive Flows</span>
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 2. 3-Column Touchpoints Bento Grid */}
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-cobalt">
              Monetized Telecom &amp; Mobile Touchpoints
            </span>
            <span className="hidden text-xs text-inkMuted sm:inline">11 Native Opt-In Placements</span>
          </div>
          <div
            ref={touchpointCarousel.trackRef}
            onScroll={touchpointCarousel.handleScroll}
            className={`${MOBILE_CARD_CAROUSEL_TRACK_CLASS} md:grid md:grid-cols-3 md:gap-4`}
          >
            {TOUCHPOINT_CARDS.map((card) => {
              const Icon =
                card.icon === 'phone-call' ? PhoneCall : card.icon === 'radio' ? Radio : Smartphone;
              return (
                <div
                  key={card.title}
                  className={`flex min-w-0 flex-col rounded-xl border hairline border-t-[3px] ${card.accentClass} bg-surfaceWhite p-5 sm:p-6 card-soft card-soft-hover ${MOBILE_CARD_CAROUSEL_ITEM_CLASS}`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${card.iconBgClass} text-cobalt`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-base font-bold text-ink">{card.title}</h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {card.pills.map((pill) => (
                      <span
                        key={pill}
                        className="max-w-full break-words rounded-lg border hairline bg-sageMain px-3 py-1 text-xs font-medium text-ink"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <MobileCarouselDots
            count={TOUCHPOINT_CARDS.length}
            activeIndex={touchpointCarousel.activeIndex}
            onSelect={touchpointCarousel.scrollToIndex}
            itemLabel="touchpoint category"
            ariaLabel="Telecom touchpoint cards pagination"
          />
        </div>

        {/* 3. Segmented Tab Switcher Connected to Product Detail Container */}
        <div
          id="interactiveProductFlows"
          className="scroll-mt-24 overflow-hidden rounded-2xl border hairline bg-surfaceWhite card-soft"
        >
          <div
            role="tablist"
            aria-label="Product Suite Tabs"
            className="grid grid-cols-1 divide-y divide-sageBorder border-b hairline bg-[#F4F0E6] md:grid-cols-3 md:divide-x md:divide-y-0"
          >
            {LANE_ORDER.map((key) => {
              const item = LANES[key];
              const isSelected = key === activeLaneKey;
              const Icon = key === 'precall' ? PhoneCall : key === 'preapp' ? Smartphone : Gift;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectLane(key)}
                  className={
                    isSelected
                      ? 'flex min-h-[44px] items-center justify-between gap-3 border-t-[3px] border-t-cobalt bg-surfaceWhite px-4 py-3.5 text-left transition md:min-h-0 md:px-6 md:py-4'
                      : 'flex min-h-[44px] items-center justify-between gap-3 border-t-[3px] border-t-transparent bg-transparent px-4 py-3.5 text-left transition hover:bg-surfaceWhite/60 md:min-h-0 md:px-6 md:py-4'
                  }
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      {isSelected && <span className="h-2 w-2 shrink-0 rounded-full bg-limePulse" />}
                      <span
                        className={`font-display text-base font-bold ${isSelected ? 'text-ink' : 'text-ink/80'}`}
                      >
                        {item.tabTitle}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-inkMuted">{item.tabSub}</p>
                  </div>
                  <Icon className={`h-4 w-4 shrink-0 ${isSelected ? 'text-cobalt' : 'text-inkMuted'}`} />
                </button>
              );
            })}
          </div>

          <div className="p-4 sm:p-8 lg:p-10">
            {/* Header + Test Live CTA */}
            <div className="flex flex-col justify-between gap-6 border-b hairline pb-7 lg:flex-row lg:items-end">
              <div className="min-w-0 max-w-2xl">
                <span className="inline-block rounded-full border border-[#B9E2EC] bg-[#E0F3F8] px-3 py-1 text-xs font-semibold text-cobalt">
                  {lane.tag}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-bold text-ink sm:text-3xl">{lane.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-inkMuted sm:text-base">{lane.desc}</p>
                {lane.appBadges && lane.appBadges.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-3">
                    {lane.appBadges.map((ab) => (
                      <div
                        key={ab.name}
                        className="flex items-center gap-2 rounded-lg border hairline bg-sageMain px-3 py-2 shadow-xs"
                      >
                        <img
                          src={ab.icon}
                          alt={ab.name}
                          className="h-8 w-8 rounded-md object-contain"
                          loading="lazy"
                        />
                        <span className="text-xs font-semibold text-ink">{ab.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {activeLaneKey === 'precall' && (
                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('home', { scrollToId: 'stage' })}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-charcoal/25 bg-sageMain px-4 py-2.5 font-display text-xs font-semibold text-ink transition hover:border-charcoal hover:bg-charcoal hover:text-paper sm:w-auto md:min-h-0"
                  >
                    <span>Test this 7-step flow live ↑</span>
                  </button>
                </div>
              )}
            </div>

            {/* Step-Synced Walkthrough & Smartphone Frame */}
            <div className="mt-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display text-lg font-bold text-ink">{lane.flowTitle}</h4>
                <span className="rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-3 py-0.5 font-mono text-[11px] font-bold text-cobalt">
                  STEP {String(normalizedStepIdx + 1).padStart(2, '0')} OF {String(totalSteps).padStart(2, '0')}
                </span>
              </div>

              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                <div className="min-w-0 lg:col-span-6">
                  <ol
                    ref={stepCarousel.trackRef}
                    onScroll={stepCarousel.handleScroll}
                    className={`${MOBILE_CAROUSEL_TRACK_CLASS} md:block md:space-y-2.5`}
                    role="tablist"
                    aria-label="Interactive Product Flow Steps"
                  >
                    {lane.stepItems.map((s, i) => {
                      const isSelected = i === normalizedStepIdx;
                      const num = String(i + 1).padStart(2, '0');
                      return (
                        <li
                          key={s.title}
                          className="flex w-[82vw] max-w-[320px] shrink-0 snap-center md:block md:w-auto md:max-w-none md:shrink"
                        >
                          <button
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => stopAutoPlayAndSetStep(i)}
                            className={
                              isSelected
                                ? 'flex h-full w-full items-start gap-3.5 rounded-xl border border-cobalt border-l-4 border-l-cobalt bg-[#EAF6F9] p-3.5 text-left shadow-xs transition md:h-auto'
                                : 'flex h-full w-full items-start gap-3.5 rounded-xl border hairline bg-sageMain/60 p-3.5 text-left transition hover:border-charcoal/40 hover:bg-surfaceWhite md:h-auto'
                            }
                          >
                            <span
                              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                                isSelected ? 'bg-cobalt text-white' : 'border hairline bg-surfaceWhite text-inkMuted'
                              }`}
                            >
                              {num}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className={`font-display text-sm font-bold ${isSelected ? 'text-ink' : 'text-ink/85'}`}>
                                {s.title}
                              </p>
                              <p
                                className={`mt-0.5 text-xs leading-relaxed ${
                                  isSelected ? 'text-inkMuted' : 'text-inkMuted/85'
                                }`}
                              >
                                {s.detail}
                              </p>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                  <MobileCarouselDots
                    count={totalSteps}
                    activeIndex={stepCarousel.activeIndex}
                    onSelect={stopAutoPlayAndSetStep}
                    ariaLabel="Product flow step pagination"
                  />
                </div>

                <div className="flex min-w-0 flex-col items-center lg:col-span-6">
                  <ProductPhoneMockup laneKey={activeLaneKey} stepIdx={normalizedStepIdx} />

                  <div className="mt-4 flex w-full max-w-[340px] flex-col items-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center sm:gap-2.5">
                    <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-center sm:gap-2.5">
                      <button
                        type="button"
                        aria-label="Previous step"
                        onClick={() => stopAutoPlayAndSetStep(normalizedStepIdx - 1)}
                        className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-lg border hairline bg-sageMain px-3 font-display text-xs font-semibold text-ink transition hover:border-charcoal hover:bg-charcoal hover:text-paper md:min-h-0 md:h-8 md:px-2.5"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                        <span>Prev</span>
                      </button>

                      <div className="flex items-center gap-0.5 px-1 md:gap-1.5">
                        {lane.stepItems.map((s, i) => (
                          <button
                            key={s.title}
                            type="button"
                            aria-label={`Show Step ${i + 1}: ${s.title}`}
                            onClick={() => stopAutoPlayAndSetStep(i)}
                            className="inline-flex min-h-[44px] min-w-[20px] items-center justify-center md:min-h-0 md:min-w-0"
                          >
                            <span
                              className={`block h-2 rounded-full transition-all ${
                                i === normalizedStepIdx ? 'w-5 bg-cobalt' : 'w-2 bg-sageBorder hover:bg-inkMuted'
                              }`}
                            />
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        aria-label="Next step"
                        onClick={() => stopAutoPlayAndSetStep(normalizedStepIdx + 1)}
                        className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-lg border hairline bg-sageMain px-3 font-display text-xs font-semibold text-ink transition hover:border-charcoal hover:bg-charcoal hover:text-paper md:min-h-0 md:h-8 md:px-2.5"
                      >
                        <span>Next</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      aria-pressed={autoPlaying}
                      onClick={() => setAutoPlaying((prev) => !prev)}
                      className={
                        autoPlaying
                          ? 'inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-cobalt bg-cobalt px-3.5 font-mono text-[11px] font-semibold text-white transition md:min-h-0 md:h-8 md:px-3'
                          : 'inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border hairline bg-surfaceWhite px-3.5 font-mono text-[11px] font-semibold text-cobalt transition hover:border-cobalt md:min-h-0 md:h-8 md:px-3'
                      }
                    >
                      {autoPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                      <span>{autoPlaying ? 'Pause Demo' : 'Auto-Play'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Advantages & Case Studies */}
            <div className="mt-10 grid gap-8 border-t hairline pt-8 md:grid-cols-2">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-cobalt">Key Advantages</p>
                <ul className="mt-3.5 space-y-2.5 text-sm text-ink">
                  {lane.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-tangerine" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-cobalt">
                  Related Portfolio Case Studies (Click to Inspect)
                </p>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {lane.brands.map((b) => (
                    <button
                      key={b.cid}
                      type="button"
                      onClick={() => onOpenDossier(b.cid)}
                      className="inline-flex min-h-[44px] items-center rounded-full border border-sageBorder bg-sageMain px-3.5 py-2 text-xs font-medium text-ink shadow-xs transition hover:border-cobalt hover:bg-surfaceWhite hover:text-cobalt md:min-h-0 md:py-1.5"
                    >
                      {b.label} ↗
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Contextual Closing Action CTA */}
        <ClosingCtaStrip
          eyebrow="Next Step · Monetization & Licensing"
          title="Inspect Ad & Reward Settlement Models or Connect With Founders."
          description="Explore CPV, CPVV, CPC, and Rewards billing mechanics alongside our 15 documented campaigns, or reach out directly regarding technology licensing."
          primaryAction={{
            label: 'Ad & Reward Architecture',
            onClick: () => onNavigate('adcart'),
          }}
          secondaryAction={{
            label: 'Contact Founders',
            onClick: () => onNavigate('contact'),
          }}
        />
      </div>
    </section>
  );
}
