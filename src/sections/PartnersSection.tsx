import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Globe, Radio, Smartphone } from 'lucide-react';
import {
  MOBILE_CARD_CAROUSEL_ITEM_CLASS,
  MOBILE_CARD_CAROUSEL_TRACK_CLASS,
  MOBILE_LOGO_CAROUSEL_ITEM_CLASS,
  MobileCarouselCounterControls,
  MobileCarouselDots,
  useMobileCarousel,
} from '../components/MobileCarouselControls';
import {
  CAMPAIGN_CATEGORY_ACCENTS,
  CAMPAIGN_CATEGORY_LABELS,
  CAMPAIGN_FILTER_OPTIONS,
  CAMPAIGNS,
  PRODUCT_BADGE_CLASSES,
  SPOTLIGHT_BY_CATEGORY,
  STRATEGIC_PARTNER_ECOSYSTEM,
  UNIFIED_BRAND_PARTNERS,
} from '../data/partnersData';
import type { CampaignCategory } from '../data/types';

interface PartnersSectionProps {
  onOpenDossier: (campaignId: string) => void;
  onRequestCaseStudy: (caseLabel: string) => void;
}

export function PartnersSection({ onOpenDossier, onRequestCaseStudy }: PartnersSectionProps) {
  const [campFilter, setCampFilter] = useState<CampaignCategory>('all');

  const items = campFilter === 'all' ? CAMPAIGNS : CAMPAIGNS.filter((c) => c.cat === campFilter);
  const spotlight = CAMPAIGNS.find((c) => c.id === SPOTLIGHT_BY_CATEGORY[campFilter]) || items[0] || CAMPAIGNS[0];
  const remaining = items.filter((c) => !spotlight || c.id !== spotlight.id);

  const partnerEcosystemCarousel = useMobileCarousel<HTMLDivElement>(STRATEGIC_PARTNER_ECOSYSTEM.length);
  const brandPartnersCarousel = useMobileCarousel<HTMLDivElement>(UNIFIED_BRAND_PARTNERS.length);
  const campaignsCarousel = useMobileCarousel<HTMLDivElement>(remaining.length, campFilter);

  return (
    <section id="campaigns" className="overflow-x-clip border-b hairline bg-sageMain py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* 1. Strategic Partnerships & 3-Column Ecosystem Grid */}
        <div className="border-b hairline pb-12">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-sm font-semibold text-cobalt">Strategic Partnerships &amp; Tie-Ups</span>
              <span className="rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cobalt">
                2012–2015 Carrier Rollouts
              </span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">
              Scaled via telecom operators, OEMs &amp; global agencies.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-inkMuted sm:text-base">
              Documented carrier billing integrations (Tata DoCoMo, MTS, Idea), handset pre-loads, and regional agency
              alliances across India and the Gulf between 2012 and 2015.
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={() => document.getElementById('caseStudiesSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0E7490] px-5 py-2.5 font-display text-sm font-semibold text-white transition hover:bg-charcoal md:min-h-0"
              >
                <span>Browse 15 Case Studies</span>
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={partnerEcosystemCarousel.trackRef}
            onScroll={partnerEcosystemCarousel.handleScroll}
            className={`mt-7 ${MOBILE_CARD_CAROUSEL_TRACK_CLASS} md:grid md:grid-cols-3 md:gap-4`}
          >
            {STRATEGIC_PARTNER_ECOSYSTEM.map((card) => {
              const Icon = card.icon === 'radio' ? Radio : card.icon === 'smartphone' ? Smartphone : Globe;
              return (
                <div
                  key={card.title}
                  className={`flex min-w-0 flex-col rounded-xl border hairline border-t-[3px] ${card.accent} bg-surfaceWhite p-5 card-soft card-soft-hover ${MOBILE_CARD_CAROUSEL_ITEM_CLASS}`}
                >
                  <div className="space-y-2.5">
                    <span className="inline-block rounded-full border hairline bg-sageMain px-2.5 py-0.5 font-mono text-[9.5px] font-medium text-cobalt">
                      {card.era}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${card.iconBg}`}>
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-base font-bold leading-snug text-ink">{card.title}</h3>
                    </div>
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
            count={STRATEGIC_PARTNER_ECOSYSTEM.length}
            activeIndex={partnerEcosystemCarousel.activeIndex}
            onSelect={partnerEcosystemCarousel.scrollToIndex}
            itemLabel="partner category"
            ariaLabel="Strategic partners carousel pagination"
          />
        </div>

        {/* 2. Unified Brand Partners & Enterprise Clients Wall */}
        <div className="border-b hairline py-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="min-w-0">
              <span className="text-xs font-semibold uppercase tracking-wider text-cobalt">Advertiser Network</span>
              <h3 className="mt-1 font-serif text-2xl font-bold text-ink sm:text-3xl">
                Documented Brand Partners &amp; Enterprise Clients
              </h3>
            </div>
            <span className="text-xs font-medium text-inkMuted">Broadcast · Automotive · FMCG · Tech · Retail · QSR</span>
          </div>

          <div
            ref={brandPartnersCarousel.trackRef}
            onScroll={brandPartnersCarousel.handleScroll}
            className={`mt-6 ${MOBILE_CARD_CAROUSEL_TRACK_CLASS} md:grid md:grid-cols-4 md:gap-3 lg:grid-cols-8`}
          >
            {UNIFIED_BRAND_PARTNERS.map((bp) => {
              const isMicromax = bp.name === 'Micromax';
              const isWhirlpool = bp.name === 'Whirlpool';
              const isMyntra = bp.name === 'Myntra';
              const isFutureGroup = bp.name === 'Future Group';

              return (
                <div
                  key={bp.name}
                  title={`${bp.name} · ${bp.cat}`}
                  className={`group flex min-w-0 flex-col items-center justify-between rounded-xl border hairline bg-surfaceWhite p-3.5 text-center card-soft card-soft-hover ${MOBILE_LOGO_CAROUSEL_ITEM_CLASS}`}
                >
                  <div className="flex h-12 w-full items-center justify-center overflow-hidden px-3">
                    {isMyntra ? (
                      <div className="inline-flex items-center gap-1.5 transition-transform group-hover:scale-105" aria-label="Myntra">
                        <svg width="22" height="18" viewBox="0 0 24 20" fill="none" aria-hidden="true">
                          <path d="M2 17L6.5 3L12 12L17.5 3L22 17" stroke="#E72744" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M9.5 14L12 10L14.5 14" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span className="font-display text-sm font-extrabold tracking-tight text-[#14222B]">myntra</span>
                      </div>
                    ) : bp.logo ? (
                      <img
                        src={bp.logo}
                        alt={bp.name}
                        loading="lazy"
                        className={`object-contain transition-transform group-hover:scale-105 ${
                          isMicromax
                            ? 'h-12 w-auto max-w-[134px] scale-[1.4] mix-blend-multiply'
                            : isWhirlpool
                            ? 'h-auto max-h-9 w-auto max-w-[96px]'
                            : isFutureGroup
                            ? 'h-auto max-h-8 w-full max-w-[92px]'
                            : 'max-h-9 max-w-[100px] w-auto'
                        }`}
                      />
                    ) : (
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E4F4F8] font-display text-xs font-bold text-cobalt">
                        {bp.monogram || bp.name.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="mt-2.5 w-full min-w-0">
                    <p className="truncate font-display text-xs font-semibold text-ink">{bp.name}</p>
                    <span className="mt-1 inline-block rounded-full border hairline bg-sageMain px-2 py-0.5 text-[9.5px] font-medium text-inkMuted">
                      {bp.tag}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <MobileCarouselCounterControls
            count={UNIFIED_BRAND_PARTNERS.length}
            activeIndex={brandPartnersCarousel.activeIndex}
            onSelect={brandPartnersCarousel.scrollToIndex}
            itemLabel="brand partner"
            ariaLabel="Brand partners carousel navigation"
          />
        </div>

        {/* 3. 15 Verified Case Studies Header & Filters */}
        <div id="caseStudiesSection" className="scroll-mt-24 mt-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <span className="text-sm font-semibold text-cobalt">Publicly Documented Ad Campaigns</span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              15 documented campaigns &amp; platforms.
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap pb-1 md:flex-wrap md:overflow-visible md:pb-0">
            {CAMPAIGN_FILTER_OPTIONS.map((f) => {
              const active = campFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setCampFilter(f.key)}
                  className={
                    active
                      ? 'inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg border border-charcoal bg-charcoal px-3.5 py-2 text-xs font-semibold text-paper transition md:min-h-0'
                      : 'inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg border hairline bg-surfaceWhite px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-charcoal md:min-h-0'
                  }
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Spotlight Case Study Card */}
        {spotlight && (
          <div className="mt-8 grid overflow-hidden rounded-2xl border border-charcoalCard bg-charcoal text-paper shadow-md lg:grid-cols-12">
            <div className="relative h-56 min-w-0 bg-charcoalCard sm:h-64 lg:col-span-7 lg:h-auto lg:min-h-[340px]">
              <img
                src={spotlight.photo}
                alt={`${spotlight.brand} — ${spotlight.title}`}
                className="h-full w-full object-cover object-center"
              />
              <span className="absolute left-4 top-4 rounded-md bg-tangerine px-3 py-1 text-xs font-semibold text-ink">
                Spotlight Case Study
              </span>
            </div>
            <div className="flex min-w-0 flex-col justify-between p-5 sm:p-7 lg:col-span-5 lg:p-10">
              <div>
                <p className="text-xs font-semibold text-limePulse">
                  {CAMPAIGN_CATEGORY_LABELS[spotlight.cat] || 'Portfolio'} · {spotlight.product} ·{' '}
                  {spotlight.delivery}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-paper sm:text-3xl">
                  {spotlight.brand} — {spotlight.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/80">{spotlight.summary}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenDossier(spotlight.id)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-tangerine px-4 py-2.5 font-display text-sm font-semibold text-ink transition hover:bg-limePulse sm:w-auto md:min-h-0"
                >
                  <span>Inspect Dossier</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onRequestCaseStudy(`${spotlight.brand} — ${spotlight.title}`)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-white/25 px-4 py-2.5 text-sm font-medium text-paper transition hover:bg-white/10 sm:w-auto md:min-h-0"
                >
                  <span>Request Full Case Study</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 4. Remaining Campaigns Archive Grid */}
        {remaining.length > 0 && (
          <div>
            <div
              ref={campaignsCarousel.trackRef}
              onScroll={campaignsCarousel.handleScroll}
              className={`mt-8 ${MOBILE_CARD_CAROUSEL_TRACK_CLASS} md:grid md:grid-cols-2 md:gap-6 lg:grid-cols-3`}
            >
              {remaining.map((c) => (
                <article
                  key={c.id}
                  onClick={() => onOpenDossier(c.id)}
                  className={`group flex min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-xl border hairline border-t-[3px] ${
                    CAMPAIGN_CATEGORY_ACCENTS[c.cat] || 'border-t-cobalt'
                  } bg-surfaceWhite text-ink card-soft card-soft-hover ${MOBILE_CARD_CAROUSEL_ITEM_CLASS}`}
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b hairline bg-charcoal">
                      <img
                        src={c.photo}
                        alt={`${c.brand} — ${c.title}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 rounded-md bg-charcoal/80 px-2 py-0.5 font-mono text-[10px] font-bold text-limePulse backdrop-blur-xs">
                        {c.num}
                      </span>
                      <span className="absolute top-3 right-3 rounded-full bg-surfaceWhite/95 px-2.5 py-0.5 text-[10px] font-semibold text-ink shadow-xs backdrop-blur-xs">
                        {CAMPAIGN_CATEGORY_LABELS[c.cat] || c.cat}
                      </span>
                      {c.logo && (
                        <div className="absolute bottom-3 left-3 flex h-9 max-w-[110px] items-center justify-center rounded-lg bg-surfaceWhite/95 px-2.5 py-1 shadow-md backdrop-blur-xs">
                          <img
                            src={c.logo}
                            alt={`${c.brand} logo`}
                            loading="lazy"
                            className="max-h-6 max-w-full w-auto object-contain"
                          />
                        </div>
                      )}
                    </div>
                    <div className="p-5 pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-cobalt">{c.brand}</p>
                        <span
                          className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold text-ink ${
                            PRODUCT_BADGE_CLASSES[c.product] || 'border-sageBorder bg-sageAccent'
                          }`}
                        >
                          {c.product}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-bold text-ink">{c.title}</h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-inkMuted">{c.summary}</p>
                    </div>
                  </div>
                  <div className="p-5 pt-4">
                    <div className="flex items-center justify-between border-t hairline pt-3.5 text-xs font-semibold text-ink group-hover:text-cobalt">
                      <span>Inspect Dossier →</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <MobileCarouselCounterControls
              count={remaining.length}
              activeIndex={campaignsCarousel.activeIndex}
              onSelect={campaignsCarousel.scrollToIndex}
              itemLabel="campaign"
              ariaLabel="Documented campaigns carousel navigation"
            />
          </div>
        )}

        {/* 5. Case Study Desk Banner */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border hairline bg-surfaceWhite p-5 card-soft sm:flex-row sm:items-center sm:p-6">
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-ink">Verified Archive &amp; Case Study Desk</p>
            <p className="mt-1 text-xs leading-relaxed text-inkMuted sm:text-sm">
              Requesting full historical decks or licensing details? Call Arpit at{' '}
              <a
                href="tel:+917312706500"
                className="font-semibold text-ink underline decoration-tangerine/60 underline-offset-2 hover:text-cobalt"
              >
                +91 731 2706500
              </a>{' '}
              or email{' '}
              <a href="mailto:arpit@m-adcall.com" className="font-semibold text-cobalt hover:underline">
                arpit@m-adcall.com
              </a>
              .
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRequestCaseStudy('Portfolio Case Study Deck')}
            className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-tangerine px-4 py-2.5 font-display text-xs font-semibold text-ink transition hover:bg-charcoal hover:text-paper sm:w-auto md:min-h-0"
          >
            <span>Request Archived Case Study</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
