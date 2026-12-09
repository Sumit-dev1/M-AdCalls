import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2, Layers, Sparkles, Wand2 } from 'lucide-react';
import { ZervaPipelineCard } from '../components/ZervaPipelineCard';
import {
  MOBILE_CARD_CAROUSEL_ITEM_CLASS,
  MOBILE_CARD_CAROUSEL_TRACK_CLASS,
  MOBILE_CAROUSEL_TRACK_CLASS,
  MobileCarouselDots,
  useMobileCarousel,
} from '../components/MobileCarouselControls';
import { ZERVA_CONTENT } from '../data/whatsNewContent';

interface WhatsNewSectionProps {
  onContactFounders: () => void;
}

const STEP_PREVIEW_MOCKUPS: Record<
  string,
  {
    eyebrow: string;
    promptTitle: string;
    promptDetail: string;
    chips: string[];
    cards: Array<{ tag: string; title: string; meta: string }>;
  }
> = {
  features: {
    eyebrow: 'Zerva Agent + Brand Brain Active',
    promptTitle: 'Brief Parsed · Zero Surprise Spend',
    promptDetail: 'Plan previews 3 reels + 4 feed tiles (24 Credits) enforcing logo placement, palette & label QA.',
    chips: ['Logo & Palette Locked', 'Claim QA Passed', 'English & Hinglish'],
    cards: [
      { tag: 'AGENT PLAN', title: 'Tool Sequence Preview', meta: 'Approve steps before execution' },
      { tag: 'QUALITY GATE', title: 'Packaging & Text QA', meta: 'Catches distortion before render' },
      { tag: 'BRAND RULE', title: 'Tone & Price Guardrails', meta: 'Saved once across campaigns' },
    ],
  },
  workflow: {
    eyebrow: '20 Ad Formats · 16 AI Creators',
    promptTitle: 'Cast Creators & Localized Ad Formats',
    promptDetail: 'Pick from 16 synthetic creators speaking 20+ languages with synced voiceovers & burned captions.',
    chips: ['10s & 15s HD Reels', 'ASCI AI Disclosure', 'No Watermark'],
    cards: [
      { tag: 'UGC HOOKS', title: 'Street Interview & Unboxing', meta: 'Hindi, Hinglish & 18+ locales' },
      { tag: 'PRODUCT FILM', title: '3D Macro & ASMR Reveals', meta: 'Built from 1 product photo' },
      { tag: 'FACE SWAP', title: 'Founder Consent Pipeline', meta: 'Explicit permission verified' },
    ],
  },
  access: {
    eyebrow: 'Instant Web Access · Zero Subscriptions',
    promptTitle: 'Paste URL → Launch Full Campaign Kit',
    promptDetail: 'Generate 5 ad variations directly in browser or request 48-hour done-for-you packs at zerva-ai.pages.dev.',
    chips: ['Pay-Per-Ad Studio', '9:16 · 4:5 · 1:1 · 16:9', '48h Ad Packs Available'],
    cards: [
      { tag: 'STARTER CREDITS', title: 'Instant Browser Trial', meta: 'No monthly SaaS lock-in' },
      { tag: 'URL IMPORT', title: 'Auto Product Ingestion', meta: 'Pulls specs, imagery & USP' },
      { tag: 'MULTI-EXPORT', title: 'Meta, Shorts & Amazon', meta: 'All aspect ratios bundled' },
    ],
  },
};

export function WhatsNewSection({ onContactFounders }: WhatsNewSectionProps) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const steps = ZERVA_CONTENT.workflowSteps;
  const activeStep = steps[activeStepIdx] || steps[0];
  const workflowStepCarousel = useMobileCarousel<HTMLDivElement>(steps.length);
  const capabilitiesCarousel = useMobileCarousel<HTMLDivElement>(ZERVA_CONTENT.capabilities.length);
  const overviewHighlightCarousel = useMobileCarousel<HTMLDivElement>((activeStep.highlights || []).length, activeStep.id);

  const handleSelectWorkflowStep = (idx: number) => {
    setActiveStepIdx(idx);
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      workflowStepCarousel.scrollToIndex(idx);
    }
  };
  const stepUrl = activeStep.targetUrl || activeStep.ctaUrl || ZERVA_CONTENT.liveUrl;
  const imgUrl = activeStep.screenshotUrl || '';
  const isEditorialOverview = activeStep.id === 'overview';
  const stepMockup = STEP_PREVIEW_MOCKUPS[activeStep.id] || STEP_PREVIEW_MOCKUPS.features;

  return (
    <section id="whats-new" className="scroll-mt-24 overflow-x-clip border-b hairline bg-sageMain py-6 sm:py-8 lg:py-10">
      <div className="mx-auto max-w-[1400px] space-y-10 px-4 sm:space-y-14 sm:px-6 lg:px-8">
        {/* 1. Editorial 2-Column Product Showcase Hero */}
        <div className="border-b hairline pb-8 sm:pb-10">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-6">
              <div className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-3 py-1 font-mono text-[11px] font-semibold text-[#0E7490]">
                  {ZERVA_CONTENT.eyebrow}
                </span>
                <a
                  href={ZERVA_CONTENT.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border hairline bg-surfaceWhite px-3 py-1 font-mono text-[11px] font-medium text-[#0E7490] transition hover:border-[#0E7490] hover:bg-[#E4F4F8]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0E7490]" />
                  <span>{ZERVA_CONTENT.statusBadge}</span>
                </a>
              </div>

              <h1 className="mt-3.5 font-serif text-[1.9rem] font-bold leading-[1.12] tracking-tight text-ink sm:text-[2.65rem] sm:leading-[1.08] lg:text-[3rem]">
                {ZERVA_CONTENT.headlinePrefix}
                <span className="whitespace-nowrap">
                  <span className="text-[#0E7490]">{ZERVA_CONTENT.headlineHighlight}</span>
                  {ZERVA_CONTENT.headlineSuffix}
                </span>
              </h1>

              <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-inkMuted sm:text-[15.5px]">
                {ZERVA_CONTENT.subcopy}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={ZERVA_CONTENT.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0E7490] px-5 py-2.5 font-display text-sm font-semibold text-white transition hover:bg-charcoal sm:w-auto md:min-h-0"
                >
                  <span>{ZERVA_CONTENT.primaryCtaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => document.getElementById('wnWorkflow')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-sageBorder bg-surfaceWhite px-5 py-2.5 font-display text-sm font-semibold text-ink transition hover:border-charcoal hover:bg-charcoal hover:text-paper sm:w-auto md:min-h-0"
                >
                  <span>{ZERVA_CONTENT.secondaryCtaLabel}</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Right Column: Interactive Zerva AI Studio Pipeline Card */}
            <div className="min-w-0 lg:col-span-6">
              <ZervaPipelineCard liveUrl={ZERVA_CONTENT.liveUrl} />
            </div>
          </div>
        </div>

        {/* 2. Core Capabilities Grid (2x2) */}
        <div id="wnCapabilities" className="scroll-mt-24">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0E7490]">
              {ZERVA_CONTENT.capabilitiesEyebrow}
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {ZERVA_CONTENT.capabilitiesTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-inkMuted sm:text-base">{ZERVA_CONTENT.capabilitiesIntro}</p>
          </div>

          <div
            ref={capabilitiesCarousel.trackRef}
            onScroll={capabilitiesCarousel.handleScroll}
            className={`mt-8 ${MOBILE_CARD_CAROUSEL_TRACK_CLASS} md:grid md:grid-cols-2 md:gap-5`}
          >
            {ZERVA_CONTENT.capabilities.map((cap) => (
              <article
                key={cap.index}
                className={`flex min-w-0 flex-col justify-between rounded-2xl border hairline border-t-[3px] border-t-[#0E7490] bg-surfaceWhite p-6 card-soft card-soft-hover ${MOBILE_CARD_CAROUSEL_ITEM_CLASS}`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0E7490]">
                      {cap.index}
                    </span>
                    <span className="rounded-full border hairline bg-sageMain px-2.5 py-0.5 font-mono text-[10px] font-medium text-inkMuted">
                      {cap.tag}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-bold text-ink sm:text-2xl">{cap.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-inkMuted">{cap.description}</p>
                </div>
                <div className="mt-5 border-t hairline pt-3.5 font-mono text-xs font-semibold text-[#0E7490]">
                  {cap.highlightMetric}
                </div>
              </article>
            ))}
          </div>
          <MobileCarouselDots
            count={ZERVA_CONTENT.capabilities.length}
            activeIndex={capabilitiesCarousel.activeIndex}
            onSelect={capabilitiesCarousel.scrollToIndex}
            itemLabel="capability"
            ariaLabel="Zerva AI capabilities pagination"
          />
        </div>

        {/* 3. Interactive Section-by-Section Showcase */}
        <div id="wnWorkflow" className="scroll-mt-24 rounded-2xl border hairline bg-sageAlt/65 p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-4 border-b hairline pb-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0E7490]">
                {ZERVA_CONTENT.workflowEyebrow}
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-4xl">{ZERVA_CONTENT.workflowTitle}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-inkMuted">{ZERVA_CONTENT.workflowSubtitle}</p>
            </div>
            <span className="shrink-0 self-start rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-3 py-1 font-mono text-[11px] font-semibold text-[#0E7490] lg:self-end">
              {ZERVA_CONTENT.workflowBadge}
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            {/* Left Selector Column */}
            <div className="min-w-0 lg:col-span-5">
              <div
                ref={workflowStepCarousel.trackRef}
                onScroll={workflowStepCarousel.handleScroll}
                className={`${MOBILE_CAROUSEL_TRACK_CLASS} md:block md:space-y-3`}
                role="tablist"
                aria-label="Zerva AI Workflow Steps"
              >
                {steps.map((s, i) => {
                  const isSel = i === activeStepIdx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={isSel}
                      onClick={() => handleSelectWorkflowStep(i)}
                      className={
                        isSel
                          ? 'flex min-h-[44px] w-[82vw] max-w-[320px] shrink-0 snap-center items-start gap-3.5 rounded-xl border border-[#0E7490] border-l-4 bg-surfaceWhite p-4 text-left shadow-md transition md:w-full md:max-w-none md:shrink'
                          : 'flex min-h-[44px] w-[82vw] max-w-[320px] shrink-0 snap-center items-start gap-3.5 rounded-xl border hairline bg-surfaceWhite/75 p-4 text-left transition hover:border-[#0E7490]/50 hover:bg-surfaceWhite md:w-full md:max-w-none md:shrink'
                      }
                    >
                      <span
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                          isSel ? 'bg-[#0E7490] text-white' : 'bg-sageMain text-[#0E7490]'
                        }`}
                      >
                        {s.index}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-sm font-bold text-ink">{s.title}</span>
                        <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-inkMuted">{s.summary}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <MobileCarouselDots
                count={steps.length}
                activeIndex={workflowStepCarousel.activeIndex}
                onSelect={handleSelectWorkflowStep}
                ariaLabel="Zerva AI workflow step dots"
              />
            </div>

            {/* Right Dynamic Preview Card */}
            <div className="min-w-0 lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#14222B]/15 bg-surfaceWhite card-soft">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b hairline bg-[#F4F0E6] px-4 py-3 sm:px-5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="shrink-0 rounded-md bg-[#0E7490] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                      {activeStep.index}
                    </span>
                    <h3 className="truncate font-display text-sm font-bold text-ink sm:text-base">
                      {activeStep.title}
                    </h3>
                  </div>

                  {!isEditorialOverview && (
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={stepUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md bg-[#0E7490] px-3 py-1 font-display text-[11px] font-semibold text-white transition hover:bg-charcoal"
                      >
                        <span>Open Live Studio</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </div>

                <div key={activeStep.id} className="prod-screen-enter">
                  {!isEditorialOverview && (
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b hairline bg-[#FCFBF8] px-4 py-3 sm:px-5">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-block rounded-full border hairline bg-sageMain px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0E7490]">
                            {activeStep.badge}
                          </span>
                          <span className="truncate font-mono text-[10.5px] text-inkMuted">
                            {imgUrl ? 'Local Screenshot Capture' : stepUrl.replace(/^https?:\/\//, '')}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-inkMuted sm:text-sm">{activeStep.summary}</p>
                      </div>
                    </div>
                  )}

                  {isEditorialOverview ? (
                    <div className="bg-surfaceWhite p-5 sm:p-7">
                      <span className="inline-block rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-3 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#0E7490]">
                        {activeStep.badge}
                      </span>
                      <h4 className="mt-3 font-serif text-2xl font-bold text-ink sm:text-[1.65rem]">
                        {activeStep.title}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-inkMuted">{activeStep.summary}</p>

                      <div
                        ref={overviewHighlightCarousel.trackRef}
                        onScroll={overviewHighlightCarousel.handleScroll}
                        className={`mt-5 ${MOBILE_CAROUSEL_TRACK_CLASS} md:grid md:grid-cols-2 md:gap-3`}
                      >
                        {(activeStep.highlights || []).map((item, idx) => (
                          <div
                            key={item.title}
                            className="flex w-[82vw] max-w-[320px] shrink-0 snap-center min-w-0 flex-col justify-between rounded-xl border hairline bg-sageMain/75 p-4 md:w-auto md:max-w-none md:shrink"
                          >
                            <div>
                              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0E7490]">
                                {String(idx + 1).padStart(2, '0')} · {item.label}
                              </span>
                              <p className="mt-1 font-display text-sm font-bold text-ink">{item.title}</p>
                              <p className="mt-1 text-xs leading-relaxed text-inkMuted">{item.detail}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <MobileCarouselDots
                        count={(activeStep.highlights || []).length}
                        activeIndex={overviewHighlightCarousel.activeIndex}
                        onSelect={overviewHighlightCarousel.scrollToIndex}
                        ariaLabel="Overview highlight pagination"
                      />

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t hairline pt-5">
                        <span className="font-mono text-[11px] text-inkMuted">
                          Live interactive workspace preview available on Home or open directly
                        </span>
                        <a
                          href={stepUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0E7490] px-5 py-2.5 font-display text-sm font-semibold text-white transition hover:bg-charcoal sm:w-auto md:min-h-0"
                        >
                          <span>{activeStep.ctaLabel || 'Open Zerva AI'}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </div>
                  ) : imgUrl ? (
                    <div className="relative w-full overflow-hidden bg-[#F7F4EC]" style={{ aspectRatio: '16 / 10' }}>
                      <img
                        src={imgUrl}
                        alt={`${ZERVA_CONTENT.projectName} — ${activeStep.title}`}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className="bg-surfaceWhite p-5 text-ink sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-3 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#0E7490]">
                          <Sparkles className="h-3 w-3" />
                          <span>{stepMockup.eyebrow}</span>
                        </span>
                        <span className="font-mono text-[10.5px] font-medium text-inkMuted">
                          Structured UI Preview · Studio Module
                        </span>
                      </div>

                      <div className="mt-4 rounded-xl border hairline bg-[#FCFBF8] p-4 sm:p-5">
                        <p className="inline-flex items-center gap-1.5 font-serif text-lg font-bold text-ink sm:text-xl">
                          <Wand2 className="h-4 w-4 text-[#0E7490]" />
                          <span>{stepMockup.promptTitle}</span>
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-inkMuted sm:text-sm">
                          {stepMockup.promptDetail}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {stepMockup.chips.map((chip) => (
                            <span
                              key={chip}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-3 py-1 font-mono text-[10.5px] font-semibold text-[#0E7490]"
                            >
                              <CheckCircle2 className="h-3 w-3" />
                              <span>{chip}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {stepMockup.cards.map((card) => (
                          <div
                            key={card.title}
                            className="flex min-w-0 flex-col justify-between rounded-xl border hairline bg-sageMain/75 p-4"
                          >
                            <div>
                              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0E7490]">
                                {card.tag}
                              </span>
                              <p className="mt-1 font-display text-sm font-bold text-ink">{card.title}</p>
                            </div>
                            <p className="mt-2.5 border-t hairline pt-2 font-mono text-[10.5px] font-medium text-inkMuted">
                              {card.meta}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t hairline pt-4">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-inkMuted">
                          <Layers className="h-3.5 w-3.5 text-[#0E7490]" />
                          <span>Interactive workspace live at zerva-ai.pages.dev</span>
                        </span>
                        <a
                          href={stepUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-[#0E7490] px-4 py-2 font-display text-xs font-semibold text-white transition hover:bg-charcoal"
                        >
                          <span>Open Live Studio</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Engineering Continuity (2012 -> Today) */}
        <div id="wnContinuity" className="scroll-mt-24">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0E7490]">
              {ZERVA_CONTENT.continuityEyebrow}
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">{ZERVA_CONTENT.continuityTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-inkMuted sm:text-base">{ZERVA_CONTENT.continuityIntro}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="flex min-w-0 flex-col justify-between rounded-2xl border hairline border-t-[3px] border-t-charcoal bg-sageAlt/60 p-6 card-soft">
              <div>
                <span className="rounded-full border hairline bg-surfaceWhite px-3 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-inkMuted">
                  2012–2015 Archive
                </span>
                <h3 className="mt-3 font-serif text-2xl font-bold text-ink">
                  {ZERVA_CONTENT.continuityComparison.legacyTitle}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#0E7490]">
                  {ZERVA_CONTENT.continuityComparison.legacySubtitle}
                </p>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-inkMuted">
                  {ZERVA_CONTENT.continuityComparison.legacyPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-charcoal" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#B9E2EC] border-t-[3px] border-t-[#0E7490] bg-surfaceWhite p-6 card-soft">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-3 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#0E7490]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0E7490]" />
                  Today
                </span>
                <h3 className="mt-3 font-serif text-2xl font-bold text-ink">
                  {ZERVA_CONTENT.continuityComparison.currentTitle}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#0E7490]">
                  {ZERVA_CONTENT.continuityComparison.currentSubtitle}
                </p>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink">
                  {ZERVA_CONTENT.continuityComparison.currentPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0E7490]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 5. Partner, Investor & Early-Access Closing Strip */}
        <div
          id="wnClosing"
          className="scroll-mt-24 flex flex-col items-start justify-between gap-6 rounded-2xl border hairline border-t-4 border-t-[#0E7490] bg-surfaceWhite p-6 card-soft sm:p-8 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl min-w-0">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0E7490]">
              {ZERVA_CONTENT.closingEyebrow}
            </span>
            <h3 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl">{ZERVA_CONTENT.closingTitle}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-inkMuted">{ZERVA_CONTENT.closingCopy}</p>
          </div>

          <div className="flex w-full shrink-0 flex-wrap gap-3 lg:w-auto">
            <a
              href={ZERVA_CONTENT.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0E7490] px-5 py-2.5 font-display text-sm font-semibold text-white transition hover:bg-charcoal sm:w-auto md:min-h-0"
            >
              <span>{ZERVA_CONTENT.closingPrimaryCta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onContactFounders}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-charcoal bg-sageMain px-5 py-2.5 font-display text-sm font-semibold text-ink transition hover:bg-charcoal hover:text-paper sm:w-auto md:min-h-0"
            >
              <span>{ZERVA_CONTENT.closingSecondaryCta}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
