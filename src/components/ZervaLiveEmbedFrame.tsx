import { useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers, Sparkles, Volume2, Wand2 } from 'lucide-react';

interface ZervaLiveEmbedFrameProps {
  targetUrl?: string;
}

const DEFAULT_ZERVA_URL = 'https://zerva-ai.pages.dev';

interface StudioWorkspaceTab {
  key: 'studio' | 'creators' | 'kit';
  label: string;
  eyebrow: string;
  prompt: string;
  inputSource: string;
  creatorName: string;
  creatorLang: string;
  credits: string;
  ratio: '9:16' | '4:5' | '1:1' | '16:9';
  deliverables: Array<{ title: string; ratio: string; status: string }>;
}

const STUDIO_TABS: StudioWorkspaceTab[] = [
  {
    key: 'studio',
    label: 'Studio Canvas',
    eyebrow: 'Zerva Agent · Auto Production Plan',
    prompt: '“Turn this sneaker photo into a 15s Hinglish creator reel + carousel with price badge”',
    inputSource: '1 Product Photo / Store URL',
    creatorName: 'Aarav · Sneaker Reviewer AI',
    creatorLang: 'Hinglish · Hindi · English',
    credits: '20 Credits · Verified',
    ratio: '9:16',
    deliverables: [
      { title: 'Hinglish Creator Hook Reel', ratio: '9:16 Reels', status: '1080p HD · Sound' },
      { title: 'Dynamic Offer Feed Ad', ratio: '4:5 Feed', status: 'Auto-Captioned' },
      { title: 'Retargeting Product Cut', ratio: '1:1 Square', status: 'No Watermark' },
      { title: 'Widescreen Brand Cut', ratio: '16:9 YouTube', status: 'ASCI Tagged' },
    ],
  },
  {
    key: 'creators',
    label: '16 AI Creators',
    eyebrow: 'Castable Talents · 20+ Languages',
    prompt: '“Cast an approachable wellness creator speaking Hindi & Tamil from my skincare page”',
    inputSource: 'D2C Product Page URL',
    creatorName: 'Priya · Wellness Host AI',
    creatorLang: '20+ Indian & Global Languages',
    credits: '15 Credits · Built-In QA',
    ratio: '4:5',
    deliverables: [
      { title: 'Natural Lip-Sync UGC', ratio: '9:16 Reels', status: 'Zero Artefacts' },
      { title: 'Regional Dubbed Cut', ratio: '4:5 Feed', status: 'Native Prosody' },
      { title: 'Explicit Face-Swap Slot', ratio: '1:1 Square', status: 'Consent Verified' },
      { title: 'Founder Testimonial', ratio: '16:9 YouTube', status: 'Ready to Export' },
    ],
  },
  {
    key: 'kit',
    label: 'Brand Brain Kit',
    eyebrow: 'Saved Identity · One-Click Kits',
    prompt: '“Apply saved Brand Brain colors, pricing rules & banned words across Meta & Amazon”',
    inputSource: 'Saved Brand Brain Profile',
    creatorName: 'Locked Palette + Typography',
    creatorLang: 'Automated Label & Claim QA',
    credits: 'Pay-Per-Ad · Zero Retainer',
    ratio: '1:1',
    deliverables: [
      { title: 'Instagram Launch Carousel', ratio: '4:5 Feed', status: 'Brand Checked' },
      { title: 'Marketplace Motion Pack', ratio: '1:1 Square', status: 'Amazon / Flipkart' },
      { title: 'Performance Reels Pack', ratio: '9:16 Reels', status: '5 Variations' },
      { title: 'Meta Ad Copy Matrix', ratio: '16:9 YouTube', status: 'Multi-Channel' },
    ],
  },
];

/**
 * High-contrast interactive UI preview window showcasing Zerva AI's workflow and multi-format studio
 * with zero broken iframes or scroll traps.
 */
export function ZervaLiveEmbedFrame({ targetUrl = DEFAULT_ZERVA_URL }: ZervaLiveEmbedFrameProps) {
  const [activeTabKey, setActiveTabKey] = useState<StudioWorkspaceTab['key']>('studio');
  const [selectedRatio, setSelectedRatio] = useState<string>('9:16');

  const activeTab = STUDIO_TABS.find((t) => t.key === activeTabKey) || STUDIO_TABS[0];
  const urlHost = targetUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <div className="overflow-hidden rounded-2xl border border-[#0E7490]/45 bg-[#0D1518] shadow-[0_24px_48px_-14px_rgba(14,116,144,0.28)]">
      {/* Dark Studio Window Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/10 bg-[#091013] px-3.5 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="hidden shrink-0 items-center gap-1.5 sm:flex" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-400/15 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-limePulse">
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex h-2 w-2 rounded-full bg-limePulse" />
            </span>
            <span>STUDIO PREVIEW</span>
          </span>

          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-0 truncate rounded-md border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] font-medium text-paper/85 transition hover:border-limePulse/60 hover:text-limePulse"
          >
            {urlHost}
          </a>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <div className="hidden items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] p-0.5 md:flex" role="tablist">
            {STUDIO_TABS.map((tab) => {
              const sel = tab.key === activeTabKey;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={sel}
                  onClick={() => {
                    setActiveTabKey(tab.key);
                    setSelectedRatio(tab.ratio);
                  }}
                  className={
                    sel
                      ? 'rounded-md bg-[#0E7490] px-2.5 py-1 font-mono text-[10.5px] font-semibold text-white transition'
                      : 'rounded-md px-2.5 py-1 font-mono text-[10.5px] font-medium text-paper/70 transition hover:text-white'
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-limePulse px-3.5 py-1.5 font-display text-xs font-semibold text-ink transition hover:bg-teal-300"
          >
            <span>Open Live Studio</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Mobile Tab Switcher Row (< md) */}
      <div className="flex items-center gap-1.5 overflow-x-auto border-b border-white/10 bg-[#0b1316] px-3.5 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden">
        {STUDIO_TABS.map((tab) => {
          const sel = tab.key === activeTabKey;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setActiveTabKey(tab.key);
                setSelectedRatio(tab.ratio);
              }}
              className={
                sel
                  ? 'shrink-0 rounded-md bg-[#0E7490] px-2.5 py-1 font-mono text-[10.5px] font-semibold text-white'
                  : 'shrink-0 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10.5px] font-medium text-paper/75'
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Interactive Dark Studio Canvas */}
      <div key={activeTab.key} className="prod-screen-enter grid grid-cols-1 gap-5 p-4 sm:p-6 lg:grid-cols-12">
        {/* Left Studio Control Panel */}
        <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-5">
          <div className="rounded-xl border border-white/10 bg-[#121D21] p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-limePulse">
                <Sparkles className="h-3 w-3" />
                <span>{activeTab.eyebrow}</span>
              </span>
              <span className="rounded bg-[#0E7490]/30 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#7DD3FC]">
                Free Planning
              </span>
            </div>

            <div className="mt-3 rounded-lg border border-white/10 bg-[#0A1114] p-3">
              <span className="inline-flex items-center gap-1 font-mono text-[9.5px] text-paper/60">
                <Layers className="h-3 w-3 text-[#5EDBB1]" />
                Input: {activeTab.inputSource}
              </span>
              <p className="mt-1.5 font-sans text-xs font-medium leading-relaxed text-white sm:text-[13px]">
                {activeTab.prompt}
              </p>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
                <p className="font-mono text-[9.5px] uppercase text-paper/55">AI Talent / Rule</p>
                <p className="mt-0.5 font-display text-xs font-semibold leading-snug text-white">
                  {activeTab.creatorName}
                </p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
                <p className="font-mono text-[9.5px] uppercase text-paper/55">Cost Preview</p>
                <p className="mt-0.5 font-mono text-[11px] font-semibold leading-snug text-limePulse">
                  {activeTab.credits}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#0E7490]/35 bg-[#0F1F25] px-4 py-3">
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-300">
                Ready in Browser
              </p>
              <p className="truncate text-xs text-paper/80">{activeTab.creatorLang}</p>
            </div>
            <a
              href={targetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#0E7490] px-3.5 py-2 font-display text-xs font-semibold text-white transition hover:bg-limePulse hover:text-ink"
            >
              <span>Try With Your URL</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Right Deliverables & Format Preview Grid */}
        <div className="flex min-w-0 flex-col justify-between rounded-xl border border-white/10 bg-[#111B1F] p-4 sm:p-5 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-white">
                <Wand2 className="h-3.5 w-3.5 text-limePulse" />
                <span>Generated Multi-Ratio Outputs</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(['9:16', '4:5', '1:1', '16:9'] as const).map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => setSelectedRatio(ratio)}
                    className={
                      selectedRatio === ratio
                        ? 'rounded border border-limePulse bg-limePulse/20 px-2 py-0.5 font-mono text-[10px] font-bold text-limePulse'
                        : 'rounded border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-paper/70 hover:text-white'
                    }
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {activeTab.deliverables.map((item) => {
                const highlighted = item.ratio.startsWith(selectedRatio);
                return (
                  <div
                    key={item.title}
                    className={`flex min-w-0 flex-col justify-between rounded-xl border p-3.5 transition ${
                      highlighted
                        ? 'border-limePulse/65 bg-[#152A30] shadow-md'
                        : 'border-white/10 bg-[#162126]/80 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                        {item.ratio}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-limePulse">
                        <CheckCircle2 className="h-3 w-3" />
                        Ready
                      </span>
                    </div>
                    <p className="mt-2 font-display text-sm font-bold text-white">{item.title}</p>
                    <div className="mt-2 flex items-center gap-1.5 font-mono text-[10px] text-[#8CE6CE]">
                      <Volume2 className="h-3 w-3 shrink-0" />
                      <span>{item.status}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-3 text-[11px]">
            <span className="font-mono text-paper/65">20 Ad Formats · 16 AI Creators · 20+ Languages</span>
            <span className="hidden font-mono text-[10px] text-limePulse sm:inline">Interactive Studio Overview</span>
          </div>
        </div>
      </div>
    </div>
  );
}
