import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Calendar,
  ExternalLink,
  Play,
  PlayCircle,
  Users,
} from 'lucide-react';
import { NokiaSimulator } from '../components/NokiaSimulator';
import {
  MOBILE_CARD_CAROUSEL_ITEM_CLASS,
  MOBILE_CARD_CAROUSEL_TRACK_CLASS,
  MOBILE_CAROUSEL_TRACK_CLASS,
  MobileCarouselDots,
  useMobileCarousel,
} from '../components/MobileCarouselControls';
import { EXPLAINER_VIDEO } from '../data/productsData';
import type { PageKey } from '../data/types';

interface HomeSectionProps {
  isActivePage: boolean;
  onNavigate: (page: PageKey, opts?: { scrollToId?: string }) => void;
  onOpenExplainer: () => void;
  onNotify: (title: string, msg: string) => void;
}

export function HomeSection({
  isActivePage,
  onNavigate,
  onOpenExplainer,
  onNotify,
}: HomeSectionProps) {
  const [consentTriggerTick, setConsentTriggerTick] = useState(0);
  const timelineCarousel = useMobileCarousel<HTMLOListElement>(6);
  const directoryCarousel = useMobileCarousel<HTMLDivElement>(4);

  const handleTryDemo = () => {
    const exhibitEl = document.getElementById('s40Exhibit');
    if (exhibitEl) exhibitEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setConsentTriggerTick((n) => n + 1);
  };

  return (
    <section id="stage" className="hero-sky-wash border-b hairline">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Headline Band */}
        <div className="border-b hairline py-8 sm:py-12 lg:py-16">
          <div className="grid items-end gap-6 sm:gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              <p className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-[#B9E2EC] bg-[#E4F4F8] px-3.5 py-1.5 text-xs font-semibold text-cobalt sm:rounded-full sm:py-1">
                <span className="h-2 w-2 shrink-0 rounded-full bg-cobalt" />
                <span>India’s Opt-In Mobile Video AdTech Pioneer · Est. 2012</span>
              </p>
              <h1 className="mt-3 font-serif text-[1.95rem] font-bold leading-[1.12] tracking-tight text-ink sm:text-5xl sm:leading-[1.06] lg:text-[3.9rem]">
                Before the call connects, your brand <span className="text-cobalt">earns</span> the screen.
              </h1>
            </div>
            <div className="min-w-0 lg:col-span-4 lg:pb-1">
              <p className="text-[15px] leading-relaxed text-inkMuted">
                Bootstrapped in Indore in 2012, m-AdCall engineered permission-based pre-call mobile video across pre-4G
                networks—rewarding callers with free talktime, VAS, and redeemable points.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleTryDemo}
                  className="cyan-glow-btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-tangerine px-5 py-2.5 font-display text-sm font-semibold text-ink transition hover:bg-charcoal hover:text-paper sm:w-auto md:min-h-0"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Try the 2G Demo</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('partners', { scrollToId: 'campaigns' })}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-sageBorder bg-surfaceWhite px-5 py-2.5 font-display text-sm font-semibold text-ink transition hover:border-charcoal hover:bg-charcoal hover:text-paper sm:w-auto md:min-h-0"
                >
                  <span>Browse 15 Campaigns</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column Interactive Nokia S40 Exhibit */}
        <NokiaSimulator
          isActivePage={isActivePage}
          consentTriggerTick={consentTriggerTick}
          onNotify={onNotify}
        />

        {/* Two-Sided Value Ledger & Key Archive Metrics */}
        <div className="border-b hairline py-10">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold text-cobalt">The Value Exchange · Architectural Thesis</span>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink">Why Both Sides Win</h2>
            </div>
            <span className="font-mono text-[11px] text-inkMuted">
              Permission-First · Capped Frequency · Low-Bandwidth Video
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border hairline border-t-[3px] border-t-cobalt bg-surfaceWhite p-5 card-soft">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-base font-bold text-cobalt">For Customers</span>
                <span className="rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-2.5 py-0.5 text-xs font-semibold text-ink">
                  3–5 ads / day max
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-inkMuted">
                100% opt-in consent before calls or chosen apps. Every viewed commercial credits instant free talktime,
                VAS, or reward points redeemable for coupons, gifts, and discounts.
              </p>
            </div>

            <div className="rounded-xl border hairline border-t-[3px] border-t-limePulse bg-surfaceWhite p-5 card-soft">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-base font-bold text-cobalt">For Brands</span>
                <span className="rounded-full border border-[#B7DFD1] bg-[#E2F6EE] px-2.5 py-0.5 text-xs font-semibold text-ink">
                  HD even on 2G
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-inkMuted">
                Uninterrupted full-screen HD video storytelling engineered to pre-cache and play cleanly on 2G EDGE
                networks, paired with post-call interactive landing pages and verified attribution.
              </p>
            </div>
          </div>

          {/* 4-Card Key Historical Figures Row */}
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="min-w-0 rounded-xl border border-[#C6E5EE] border-t-[3px] border-t-tangerine bg-surfaceWhite p-3.5 sm:p-4 card-soft card-soft-hover">
              <div className="flex items-start justify-between gap-1.5">
                <p className="font-display text-base leading-tight font-bold text-ink tabular-nums sm:text-xl">
                  Mar 26, 2012
                </p>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#E4F4F8] text-cobalt">
                  <Calendar className="h-3.5 w-3.5" />
                </span>
              </div>
              <p className="mt-1.5 text-xs text-inkMuted">Date of Incorporation (Indore, MP)</p>
            </div>

            <div className="min-w-0 rounded-xl border border-[#BFE6D7] border-t-[3px] border-t-limePulse bg-surfaceWhite p-3.5 sm:p-4 card-soft card-soft-hover">
              <div className="flex items-start justify-between gap-1.5">
                <p className="font-display text-lg leading-tight font-bold text-ink tabular-nums sm:text-xl">7.6M+</p>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#E2F7EE] text-cobalt">
                  <Users className="h-3.5 w-3.5" />
                </span>
              </div>
              <p className="mt-1.5 text-xs text-inkMuted">Engaged Users at Peak (1M+ active)</p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('mwc', { scrollToId: 'mwc' })}
              className="min-h-[44px] min-w-0 rounded-xl border border-[#F3DFA2] border-t-[3px] border-t-[#EAB308] bg-surfaceWhite p-3.5 text-left sm:p-4 card-soft card-soft-hover"
            >
              <div className="flex items-start justify-between gap-1.5">
                <p className="font-display text-lg leading-tight font-bold text-cobalt tabular-nums sm:text-xl">
                  100M+
                </p>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FEF3C7] text-ink">
                  <PlayCircle className="h-3.5 w-3.5" />
                </span>
              </div>
              <p className="mt-1.5 text-xs text-inkMuted">HD Ads Served (45M/mo cited at MWC ’15 ↗)</p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('media', { scrollToId: 'press' })}
              className="min-h-[44px] min-w-0 rounded-xl border border-[#F5C6AA] border-t-[3px] border-t-[#EA580C] bg-surfaceWhite p-3.5 text-left sm:p-4 card-soft card-soft-hover"
            >
              <div className="flex items-start justify-between gap-1.5">
                <p className="font-display text-base leading-tight font-bold text-cobalt sm:text-xl">IAMAI 2015</p>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FFEDD5] text-ink">
                  <Award className="h-3.5 w-3.5" />
                </span>
              </div>
              <p className="mt-1.5 text-xs text-inkMuted">Digital Startup of the Year (5th Digital Awards) ↗</p>
            </button>
          </div>
        </div>

        {/* Compact Origin-to-Scale Timeline & Official Platform Film Band */}
        <div className="grid gap-8 py-10 lg:grid-cols-12 lg:py-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-xl border hairline bg-surfaceWhite p-5 card-soft sm:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b hairline pb-3.5">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-cobalt">
                      Legacy Archive · 2012–2015 Trajectory
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-bold text-ink sm:text-2xl">
                      Origin-to-Scale Pioneer Timeline
                    </h3>
                  </div>
                  <span className="rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-3 py-0.5 font-mono text-[10.5px] font-semibold text-cobalt">
                    Indore → Barcelona
                  </span>
                </div>

                <ol
                  ref={timelineCarousel.trackRef}
                  onScroll={timelineCarousel.handleScroll}
                  className={`mt-4 ${MOBILE_CAROUSEL_TRACK_CLASS} md:block md:space-y-0 md:divide-y md:divide-sageBorder`}
                >
                  <li className="flex w-[82vw] max-w-[320px] shrink-0 snap-center flex-col gap-2.5 rounded-xl border hairline bg-sageMain/55 p-4 md:w-auto md:max-w-none md:shrink md:flex-row md:items-start md:gap-3.5 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:py-2.5">
                    <span className="mt-0.5 w-fit shrink-0 rounded bg-sageMain px-2 py-0.5 font-mono text-[10.5px] font-bold text-cobalt">
                      2005–2011
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-ink">Astute Systems Parent VAS Roots</p>
                      <p className="text-xs text-inkMuted">
                        Built On-Device Portals across 8+ carriers serving 16M+ registered mobile subscribers before
                        spinning out m-AdCall.
                      </p>
                    </div>
                  </li>
                  <li className="flex w-[82vw] max-w-[320px] shrink-0 snap-center flex-col gap-2.5 rounded-xl border hairline bg-sageMain/55 p-4 md:w-auto md:max-w-none md:shrink md:flex-row md:items-start md:gap-3.5 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:py-2.5">
                    <span className="mt-0.5 w-fit shrink-0 rounded bg-[#E4F4F8] px-2 py-0.5 font-mono text-[10.5px] font-bold text-cobalt">
                      MAR 2012
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-ink">Formal Incorporation at ROC Gwalior</p>
                      <p className="text-xs text-inkMuted">
                        Jay Kumar Jain &amp; Vijay Kumar Jain founded M-AdCall Digital Media Pvt. Ltd. in Indore,
                        bootstrapped with self-funded capital.
                      </p>
                    </div>
                  </li>
                  <li className="flex w-[82vw] max-w-[320px] shrink-0 snap-center flex-col gap-2.5 rounded-xl border hairline bg-sageMain/55 p-4 md:w-auto md:max-w-none md:shrink md:flex-row md:items-start md:gap-3.5 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:py-2.5">
                    <span className="mt-0.5 w-fit shrink-0 rounded bg-[#E2F7EE] px-2 py-0.5 font-mono text-[10.5px] font-bold text-cobalt">
                      2012–2014
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-ink">Carrier GET &amp; OEM Pre-Load Rollouts</p>
                      <p className="text-xs text-inkMuted">
                        Launched across Tata DoCoMo GET, MTS India, Idea Cellular, and pre-loaded Micromax / Intex / Lava
                        handsets (30+ advertisers).
                      </p>
                    </div>
                  </li>
                  <li className="flex w-[82vw] max-w-[320px] shrink-0 snap-center flex-col gap-2.5 rounded-xl border hairline bg-sageMain/55 p-4 md:w-auto md:max-w-none md:shrink md:flex-row md:items-start md:gap-3.5 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:py-2.5">
                    <span className="mt-0.5 w-fit shrink-0 rounded bg-[#FEF3C7] px-2 py-0.5 font-mono text-[10.5px] font-bold text-ink">
                      JAN 2015
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-ink">
                        100M+ HD Video Ads &amp; IAMAI Startup of the Year
                      </p>
                      <p className="text-xs text-inkMuted">
                        Surpassed 7.6M engaged users (1M+ active), 25M+/mo completions, and won IAMAI 5th India Digital
                        Awards.
                      </p>
                    </div>
                  </li>
                  <li className="flex w-[82vw] max-w-[320px] shrink-0 snap-center flex-col gap-2.5 rounded-xl border hairline bg-sageMain/55 p-4 md:w-auto md:max-w-none md:shrink md:flex-row md:items-start md:gap-3.5 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:py-2.5">
                    <span className="mt-0.5 w-fit shrink-0 rounded bg-charcoal px-2 py-0.5 font-mono text-[10.5px] font-bold text-limePulse">
                      MAR 2015
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-ink">
                        MWC Barcelona Exhibition &amp; GCC Alliance
                      </p>
                      <p className="text-xs text-inkMuted">
                        Showcased at Hall 8 Booth D25 citing 3M+ active users and 45M/mo views alongside Alquiyadia Gulf
                        expansion.
                      </p>
                    </div>
                  </li>
                  <li className="flex w-[82vw] max-w-[320px] shrink-0 snap-center flex-col justify-between gap-3 rounded-xl border border-[#B9E2EC] bg-[#F2FAFC] p-4 md:w-auto md:max-w-none md:shrink md:flex-row md:items-start md:justify-between md:rounded-none md:border-0 md:bg-transparent md:p-0 md:pt-2.5">
                    <div className="flex min-w-0 flex-col items-start gap-2.5 md:flex-row md:gap-3.5">
                      <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded border border-[#B9E2EC] bg-[#E4F4F8] px-2 py-0.5 font-mono text-[10.5px] font-bold text-[#0E7490]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0E7490]" />
                        CURRENT
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-ink">Current · Next Chapter — Zerva AI</p>
                        <p className="text-xs text-inkMuted">
                          Applying our constrained-bandwidth systems engineering roots to our current venture, Zerva AI.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('whats-new')}
                      className="mt-0.5 inline-flex w-fit shrink-0 items-center gap-1 rounded-lg border border-[#0E7490]/30 bg-[#E4F4F8] px-2.5 py-1.5 font-display text-xs font-semibold text-[#0E7490] transition hover:bg-[#0E7490] hover:text-white"
                    >
                      <span>What’s New</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </li>
                </ol>
                <MobileCarouselDots
                  count={6}
                  activeIndex={timelineCarousel.activeIndex}
                  onSelect={timelineCarousel.scrollToIndex}
                  ariaLabel="Origin timeline milestone dots"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t hairline pt-4">
                <span className="text-xs text-inkMuted">
                  Verified via MCA filings, operator press releases &amp; national business press.
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-charcoal bg-charcoal px-4 py-2 font-display text-xs font-semibold text-paper transition hover:bg-cobalt hover:border-cobalt sm:min-h-0"
                >
                  <span>Read Full Story &amp; Governance</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Official Platform Film Card */}
          <div className="min-w-0 lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-xl border border-charcoalCard bg-charcoal p-5 text-paper card-soft sm:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-tangerine/20 px-3 py-1 font-mono text-[11px] font-semibold text-tangerine">
                    ORIGINAL PLATFORM FILM · 2014–2015
                  </span>
                  <span className="font-mono text-[10.5px] text-limePulse">2012–2015 Carrier Rollouts</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-bold text-white">{EXPLAINER_VIDEO.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-paper/75">{EXPLAINER_VIDEO.subtitle}</p>

                <div className="mt-5 grid grid-cols-1 gap-2.5 text-xs min-[400px]:grid-cols-2">
                  {EXPLAINER_VIDEO.pillars.map((pillar, i) => (
                    <div key={pillar.label} className="rounded-lg border border-white/10 bg-white/5 p-3">
                      <p className={`font-semibold ${i < 2 ? 'text-limePulse' : 'text-tangerine'}`}>{pillar.label}</p>
                      <p className="mt-1 text-[11px] text-paper/70">{pillar.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={onOpenExplainer}
                  className="cyan-glow-btn flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-tangerine px-4 py-2.5 font-display text-xs font-semibold text-ink transition hover:bg-limePulse md:min-h-0"
                >
                  <PlayCircle className="h-4 w-4" />
                  <span>Watch Archival Film</span>
                </button>
                <a
                  href={EXPLAINER_VIDEO.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-white/20 px-3.5 py-2.5 text-xs font-medium text-paper hover:bg-white/10 md:min-h-0"
                >
                  <span>YouTube</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Card Platform Directory Strip */}
        <div className="border-t hairline py-10">
          <div
            ref={directoryCarousel.trackRef}
            onScroll={directoryCarousel.handleScroll}
            className={`${MOBILE_CARD_CAROUSEL_TRACK_CLASS} md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-4`}
          >
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className={`group flex min-h-[44px] min-w-0 flex-col justify-between rounded-xl border hairline bg-surfaceWhite p-5 text-left card-soft card-soft-hover ${MOBILE_CARD_CAROUSEL_ITEM_CLASS}`}
            >
              <div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cobalt">
                  01 · Technology &amp; Flows
                </span>
                <h4 className="mt-1.5 font-display text-base font-bold text-ink group-hover:text-cobalt">
                  MAd-PreCall, PreApp &amp; App
                </h4>
                <p className="mt-1 text-xs text-inkMuted">
                  Pre-4G HD video flows across Android, Symbian, BlackBerry &amp; Java.
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cobalt">
                Explore Technology <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('adcart')}
              className={`group flex min-h-[44px] min-w-0 flex-col justify-between rounded-xl border hairline bg-surfaceWhite p-5 text-left card-soft card-soft-hover ${MOBILE_CARD_CAROUSEL_ITEM_CLASS}`}
            >
              <div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cobalt">
                  02 · System Design
                </span>
                <h4 className="mt-1.5 font-display text-base font-bold text-ink group-hover:text-cobalt">
                  Ad &amp; Reward Architecture
                </h4>
                <p className="mt-1 text-xs text-inkMuted">
                  Inspect CPV, CPVV, CPC &amp; Reward Points billing and capping logic.
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cobalt">
                Inspect System Logic <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('partners')}
              className={`group flex min-h-[44px] min-w-0 flex-col justify-between rounded-xl border hairline bg-surfaceWhite p-5 text-left card-soft card-soft-hover ${MOBILE_CARD_CAROUSEL_ITEM_CLASS}`}
            >
              <div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cobalt">
                  03 · Verified Archive
                </span>
                <h4 className="mt-1.5 font-display text-base font-bold text-ink group-hover:text-cobalt">
                  Partners &amp; 15 Campaigns
                </h4>
                <p className="mt-1 text-xs text-inkMuted">
                  2012–2015 telco rollouts, OEMs, 30+ advertisers &amp; dossiers.
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cobalt">
                Explore Archive <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className={`group flex min-h-[44px] min-w-0 flex-col justify-between rounded-xl border hairline bg-surfaceWhite p-5 text-left card-soft card-soft-hover ${MOBILE_CARD_CAROUSEL_ITEM_CLASS}`}
            >
              <div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cobalt">
                  04 · Origin &amp; Governance
                </span>
                <h4 className="mt-1.5 font-display text-base font-bold text-ink group-hover:text-cobalt">
                  Founders, History &amp; Board
                </h4>
                <p className="mt-1 text-xs text-inkMuted">
                  2012 incorporation, Astute Systems roots &amp; full MCA registry.
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cobalt">
                Company &amp; IP <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
          <MobileCarouselDots
            count={4}
            activeIndex={directoryCarousel.activeIndex}
            onSelect={directoryCarousel.scrollToIndex}
            itemLabel="card"
            ariaLabel="Overview directory pagination"
          />
        </div>
      </div>
    </section>
  );
}
