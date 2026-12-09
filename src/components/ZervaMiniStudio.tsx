import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Layers, RotateCw, Sparkles, Video, Volume2, Wand2 } from 'lucide-react';
import { NokiaSimulator } from './NokiaSimulator';

export type HeroStageMode = '2026' | '2012';

interface ZervaMiniStudioProps {
  mode: HeroStageMode;
  onModeChange: (mode: HeroStageMode) => void;
  isActivePage: boolean;
  playbackTriggerTick: number;
  onContactZerva: () => void;
  onNotify: (title: string, msg: string) => void;
}

const ZERVA_LIVE_URL = 'https://zerva-ai.pages.dev';

type StudioTabKey = 'canvas' | 'creators' | 'brand';

interface StudioTabData {
  key: StudioTabKey;
  label: string;
  eyebrow: string;
  prompt: string;
  inputChip: string;
  creditsBadge: string;
  creatorSummary: string;
  languages: string[];
  outputs: Array<{
    title: string;
    ratio: string;
    tag: string;
    img: string;
  }>;
}

const STUDIO_VIEWS: StudioTabData[] = [
  {
    key: 'canvas',
    label: 'Studio Canvas',
    eyebrow: 'Zerva Agent · Auto Campaign Plan',
    prompt: '“Turn 1 product link into a 15s Hinglish creator reel + carousel with verified pricing.”',
    inputChip: '1 Product Photo / Store URL',
    creditsBadge: '20 Credits · Verified',
    creatorSummary: 'Priya AI · Native Hinglish + Captions',
    languages: ['Hinglish', 'Hindi', 'English', 'Tamil'],
    outputs: [
      { title: 'Hinglish Creator Hook', ratio: '9:16 Reels', tag: '1080p HD · Sound', img: '/assets/campaigns/fastrack.jpg' },
      { title: 'Lunch Combo Offer Cut', ratio: '4:5 Feed', tag: 'Auto-Captioned', img: '/assets/campaigns/kfc.jpg' },
      { title: 'Hero Flagship Showcase', ratio: '1:1 Square', tag: 'Zero Watermark', img: '/assets/campaigns/rexton.jpg' },
      { title: 'Youth Tech Unboxing', ratio: '16:9 YouTube', tag: 'ASCI Tagged', img: '/assets/campaigns/htc.jpg' },
    ],
  },
  {
    key: 'creators',
    label: '16 AI Creators',
    eyebrow: 'Castable Studio Talent · 20+ Languages',
    prompt: '“Cast relatable Indian creators in Hindi, Tamil & Hinglish for pan-India festival ads.”',
    inputChip: 'D2C Storefront Link',
    creditsBadge: '15 Credits · Built-In QA',
    creatorSummary: 'Aarav & Diya AI · Synced Lip-Sync',
    languages: ['Hindi', 'Tamil', 'Telugu', 'Marathi'],
    outputs: [
      { title: 'Street-Style Reaction', ratio: '9:16 Reels', tag: '20+ Languages', img: '/assets/campaigns/htc.jpg' },
      { title: 'Festive Shopping Ad', ratio: '4:5 Feed', tag: 'Regionally Dubbed', img: '/assets/campaigns/gosf.jpg' },
      { title: 'Founder Face-Swap', ratio: '1:1 Square', tag: 'Consent Verified', img: '/assets/campaigns/fastrack.jpg' },
      { title: 'Product Feature Explainer', ratio: '16:9 YouTube', tag: 'HD Master Export', img: '/assets/campaigns/goibibo.jpg' },
    ],
  },
  {
    key: 'brand',
    label: 'Brand Brain Kit',
    eyebrow: 'Saved Identity · Multi-Channel Kits',
    prompt: '“Apply locked brand fonts, colors, pricing rules & banned words across Meta and marketplaces.”',
    inputChip: 'Saved Brand Brain Profile',
    creditsBadge: 'Pay-Per-Ad · Zero Retainer',
    creatorSummary: 'Brand QA Enforced · Instant Kits',
    languages: ['Meta Ads', 'Instagram', 'Amazon', 'Flipkart'],
    outputs: [
      { title: 'Instagram Reels Pack', ratio: '9:16 Reels', tag: '5 Variations', img: '/assets/campaigns/kfc.jpg' },
      { title: 'Catalog Motion Card', ratio: '1:1 Square', tag: 'Marketplace Spec', img: '/assets/campaigns/trends.jpg' },
      { title: 'Carousel Offer Sequence', ratio: '4:5 Feed', tag: 'Brand Checked', img: '/assets/campaigns/rexton.jpg' },
      { title: 'Premiere Brand Bumper', ratio: '16:9 YouTube', tag: 'Instant Export', img: '/assets/campaigns/ff6.jpg' },
    ],
  },
];

/**
 * Hero Showcase Stage (`#hero-stage`) with consistent `min-h-[640px]` and toggle between:
 * 1. "2026 AI Studio": Interactive Zerva AI Studio UI showcase + prominent "Open Live Studio ↗" CTA (zero black iframes).
 * 2. "2012 2G Mode": Full interactive 7-Step PreCall Nokia Phone Simulator.
 */
export function ZervaMiniStudio({
  mode,
  onModeChange,
  isActivePage,
  playbackTriggerTick,
  onContactZerva,
  onNotify,
}: ZervaMiniStudioProps) {
  const [activeTabKey, setActiveTabKey] = useState<StudioTabKey>('canvas');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const activeStudio = STUDIO_VIEWS.find((t) => t.key === activeTabKey) || STUDIO_VIEWS[0];

  const handleRefreshMockup = () => {
    setIsRefreshing(true);
    const currentIndex = STUDIO_VIEWS.findIndex((t) => t.key === activeTabKey);
    const nextTab = STUDIO_VIEWS[(currentIndex + 1) % STUDIO_VIEWS.length];
    window.setTimeout(() => {
      setActiveTabKey(nextTab.key);
      setIsRefreshing(false);
    }, 260);
  };

  return (
    <div
      id="hero-stage"
      className="scroll-mt-24 relative flex min-h-[640px] flex-col overflow-hidden rounded-2xl border border-[#E6E3DC] bg-white shadow-sm"
    >
      {/* Top Studio Header Bar & Segmented Toggle */}
      <div className="flex flex-col items-start justify-between gap-3 border-b border-[#E6E3DC] bg-[#F7F6F2] px-4 py-3 text-[#111A1D] sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#126B72]" />
          <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#126B72]">
            {mode === '2026'
              ? 'Live Product Showcase · Zerva AI Studio'
              : 'Time-Travel Mode · 2012 7-Step PreCall Flow'}
          </span>
        </div>

        {/* Toggle Switch: [ 2026 AI Studio | 2012 2G Mode ] */}
        <div
          className="inline-flex shrink-0 rounded-xl border border-[#E6E3DC] bg-white p-1 shadow-xs"
          role="tablist"
          aria-label="Hero Showcase Stage Mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === '2026'}
            onClick={() => onModeChange('2026')}
            className={
              mode === '2026'
                ? 'rounded-lg bg-[#126B72] px-3.5 py-1.5 font-display text-xs font-bold text-white transition hover:bg-[#0D555B]'
                : 'rounded-lg px-3.5 py-1.5 font-display text-xs font-semibold text-[#526066] transition hover:text-[#111A1D]'
            }
          >
            2026 AI Studio
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === '2012'}
            onClick={() => onModeChange('2012')}
            className={
              mode === '2012'
                ? 'rounded-lg bg-[#126B72] px-3.5 py-1.5 font-mono text-xs font-bold text-white transition hover:bg-[#0D555B]'
                : 'rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold text-[#526066] transition hover:text-[#111A1D]'
            }
          >
            2012 2G Mode
          </button>
        </div>
      </div>

      {/* ============================================================
          TAB 1: "2026 AI Studio" (Crisp Interactive Zerva Studio UI + Open Live Studio CTA)
          ============================================================ */}
      {mode === '2026' ? (
        <div className="flex flex-1 flex-col">
          {/* Sleek Browser Chrome Header */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#1A3B42] bg-[#0F282D] px-4 py-2.5 text-white sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              </div>

              <a
                href={ZERVA_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-0 items-center gap-2 rounded-lg border border-white/15 bg-black/25 px-3 py-1 transition hover:border-white/35"
              >
                <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-400" />
                <span className="truncate font-mono text-[11px] font-medium text-white/95">zerva-ai.pages.dev</span>
              </a>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRefreshMockup}
                aria-label="Cycle Studio Preview Tab"
                title="Cycle Studio View"
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-2.5 py-1 font-display text-xs font-semibold text-white/90 transition hover:border-white/40 hover:bg-white/15 hover:text-white"
              >
                <RotateCw className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Cycle View</span>
              </button>

              <a
                href={ZERVA_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-[#126B72] px-3 py-1 font-display text-xs font-bold text-white transition hover:bg-[#0D555B]"
              >
                <span>Open Fullscreen ↗</span>
              </a>
            </div>
          </div>

          {/* Interactive Zerva AI Studio Workspace UI (Crisp on Desktop & Mobile, Zero Black Iframes) */}
          <div className="relative flex flex-1 flex-col justify-between bg-[#0F282D] p-4 text-white sm:p-6">
            {/* Workspace Top Bar & Mode Tabs */}
            <div className="flex flex-col justify-between gap-3 border-b border-white/15 pb-4 lg:flex-row lg:items-center">
              <div className="flex items-center gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {STUDIO_VIEWS.map((tab) => {
                  const isActive = tab.key === activeTabKey;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveTabKey(tab.key)}
                      className={
                        isActive
                          ? 'shrink-0 rounded-xl bg-[#126B72] px-3.5 py-2 font-display text-xs font-bold text-white shadow-xs transition hover:bg-[#0D555B]'
                          : 'shrink-0 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 font-display text-xs font-semibold text-white/80 transition hover:border-white/35 hover:text-white'
                      }
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <a
                href={ZERVA_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 font-display text-xs font-bold text-[#111A1D] shadow-md transition hover:bg-[#F7F6F2] sm:text-sm"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#126B72]" />
                <span>Open Live Studio</span>
                <ArrowUpRight className="h-4 w-4 text-[#126B72]" />
              </a>
            </div>

            {/* Studio Main Grid */}
            <div className="my-auto grid gap-5 py-5 lg:grid-cols-12 lg:items-stretch">
              {/* Left Column: Prompt & Studio Spec Panel */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xs sm:p-5 lg:col-span-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#B8E1E4]">
                      <Wand2 className="h-3.5 w-3.5" />
                      <span>{activeStudio.eyebrow}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#126B72] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                      <CheckCircle2 className="h-3 w-3" />
                      <span>{activeStudio.creditsBadge}</span>
                    </span>
                  </div>

                  {/* Prompt Box */}
                  <div className="mt-3.5 rounded-xl border border-white/15 bg-[#091C20] p-3.5">
                    <span className="inline-block rounded bg-white/10 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-white/85">
                      Input: {activeStudio.inputChip}
                    </span>
                    <p className="mt-2 font-display text-sm font-bold leading-snug text-white sm:text-base">
                      {activeStudio.prompt}
                    </p>
                  </div>

                  {/* Creator & Language Chips */}
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 font-mono text-[10.5px] text-white/80">
                      <Volume2 className="h-3.5 w-3.5 text-[#B8E1E4]" />
                      <span>{activeStudio.creatorSummary}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeStudio.languages.map((lang) => (
                        <span
                          key={lang}
                          className="rounded-lg border border-white/15 bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] font-semibold text-white/90"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Prominent Launch CTA Banner */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#0A2025] p-3.5">
                  <div className="min-w-0">
                    <p className="font-display text-xs font-bold text-white">Ready in your browser</p>
                    <p className="font-mono text-[10px] text-white/70">Free planning · Pay-per-ad studio</p>
                  </div>
                  <a
                    href={ZERVA_LIVE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#126B72] px-3.5 py-1.5 font-display text-xs font-bold text-white transition hover:bg-[#0D555B]"
                  >
                    <span>Try Zerva AI ↗</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Multi-Format Generated Reel & Ad Output Grid */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7">
                {activeStudio.outputs.map((item) => (
                  <a
                    key={item.title}
                    href={ZERVA_LIVE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex min-h-[155px] flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-[#091B1F] p-3 text-left transition hover:-translate-y-0.5 hover:border-white/40 sm:min-h-[180px] sm:p-4"
                  >
                    <img
                      src={item.img}
                      alt={item.title}
                      className="absolute inset-0 h-full w-full object-cover object-center opacity-50 transition duration-300 group-hover:scale-105 group-hover:opacity-65"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091B1F] via-[#091B1F]/65 to-[#091B1F]/30" />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="rounded-md bg-[#126B72] px-2 py-0.5 font-mono text-[9.5px] font-bold text-white">
                        {item.ratio}
                      </span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white transition group-hover:bg-[#126B72]">
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </div>

                    <div className="relative z-10 mt-auto pt-4">
                      <p className="font-mono text-[9.5px] font-semibold text-[#B8E1E4]">{item.tag}</p>
                      <h4 className="mt-0.5 font-display text-xs font-bold leading-snug text-white sm:text-sm">
                        {item.title}
                      </h4>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Bottom Spec Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 font-mono text-[10px] text-white/75">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <Video className="h-3 w-3 text-[#B8E1E4]" />
                  20 Ad Formats
                </span>
                <span className="inline-flex items-center gap-1">
                  <Layers className="h-3 w-3 text-[#B8E1E4]" />
                  16 AI Creators · 20+ Languages
                </span>
              </div>
              <a
                href={ZERVA_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white underline-offset-2 hover:underline"
              >
                Launch full web studio at zerva-ai.pages.dev →
              </a>
            </div>
          </div>
        </div>
      ) : (
        /* ============================================================
           TAB 2: "2012 2G Mode" (Full Interactive 7-Step Nokia Simulator)
           ============================================================ */
        <div className="flex-1 bg-[#F7F6F2]">
          <NokiaSimulator
            isActivePage={isActivePage && mode === '2012'}
            consentTriggerTick={0}
            playbackTriggerTick={playbackTriggerTick}
            onContactZerva={onContactZerva}
            onNotify={onNotify}
            embedded
          />
        </div>
      )}
    </div>
  );
}
