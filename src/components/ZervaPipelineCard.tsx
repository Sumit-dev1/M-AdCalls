import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Layers, Sparkles, Volume2 } from 'lucide-react';

type PipelinePresetKey = 'ugc' | 'film' | 'brand';

interface PipelinePreset {
  key: PipelinePresetKey;
  tabLabel: string;
  sourceChip: string;
  prompt: string;
  engineChain: [string, string, string];
  outputs: Array<{
    ratio: string;
    title: string;
    detail: string;
    tag: string;
    ratioBoxClass: string;
  }>;
}

const PIPELINE_PRESETS: PipelinePreset[] = [
  {
    key: 'ugc',
    tabLabel: 'UGC Reel',
    sourceChip: '1 Product Photo / URL',
    prompt: '“Turn this sneaker photo into a 15s Hinglish creator reel with voiceover”',
    engineChain: ['Zerva Agent', '16 AI Creators', '20+ Languages'],
    outputs: [
      {
        ratio: '9:16 Reels',
        title: 'Hinglish Creator Hook',
        detail: 'Burned-in captions & lip-sync',
        tag: '1080p HD · Sound · No Watermark',
        ratioBoxClass: 'h-7 w-4',
      },
      {
        ratio: '4:5 Feed',
        title: 'Street Try-On Cut',
        detail: 'Creator reaction + CTA card',
        tag: '1080p HD · Sound · No Watermark',
        ratioBoxClass: 'h-6 w-5',
      },
      {
        ratio: '1:1 Square',
        title: 'Meta Ad Variation',
        detail: 'Dynamic price & offer overlay',
        tag: '1080p HD · Sound · No Watermark',
        ratioBoxClass: 'h-5 w-5',
      },
      {
        ratio: '16:9 YouTube',
        title: 'Pre-Roll Showcase',
        detail: 'Widescreen AI narration mix',
        tag: '1080p HD · Sound · No Watermark',
        ratioBoxClass: 'h-4 w-7',
      },
    ],
  },
  {
    key: 'film',
    tabLabel: 'Product Film',
    sourceChip: 'Studio Packshot PNG',
    prompt: '“Animate this watch macro shot into a luxury 3D reveal film with ASMR sound”',
    engineChain: ['Zerva Agent', '20 Ad Formats', 'Scene Synthesis'],
    outputs: [
      {
        ratio: '16:9 YouTube',
        title: 'Hero 3D Launch Film',
        detail: 'Macro orbit lighting pass',
        tag: '1080p HD · Sound · No Watermark',
        ratioBoxClass: 'h-4 w-7',
      },
      {
        ratio: '9:16 Reels',
        title: 'Vertical ASMR Cut',
        detail: 'Beat-synced transitions & SFX',
        tag: '1080p HD · Sound · No Watermark',
        ratioBoxClass: 'h-7 w-4',
      },
      {
        ratio: '4:5 Feed',
        title: 'Luxury Carousel Loop',
        detail: 'Zero artefact label QA check',
        tag: '1080p HD · Sound · No Watermark',
        ratioBoxClass: 'h-6 w-5',
      },
      {
        ratio: '1:1 Square',
        title: 'Marketplace Motion Tile',
        detail: 'Amazon & D2C PDP video',
        tag: '1080p HD · Sound · No Watermark',
        ratioBoxClass: 'h-5 w-5',
      },
    ],
  },
  {
    key: 'brand',
    tabLabel: 'Brand Kit',
    sourceChip: 'Website / Store URL',
    prompt: '“Paste my skincare URL and generate Instagram carousels, ads & localized packs”',
    engineChain: ['Brand Brain', '16 AI Creators', 'Label QA Check'],
    outputs: [
      {
        ratio: '4:5 Feed',
        title: 'On-Brand Ad Carousel',
        detail: 'Locked logo, font & palette',
        tag: '1080p HD · Sound · No Watermark',
        ratioBoxClass: 'h-6 w-5',
      },
      {
        ratio: '9:16 Reels',
        title: 'Regional Language Reel',
        detail: 'Hindi, Tamil & English cuts',
        tag: '1080p HD · Sound · No Watermark',
        ratioBoxClass: 'h-7 w-4',
      },
      {
        ratio: '1:1 Square',
        title: 'Retargeting Packshot',
        detail: 'Compliant pricing callout',
        tag: '1080p HD · Sound · No Watermark',
        ratioBoxClass: 'h-5 w-5',
      },
      {
        ratio: '16:9 YouTube',
        title: 'Explainer Master Cut',
        detail: 'ASCI-transparent creator tag',
        tag: '1080p HD · Sound · No Watermark',
        ratioBoxClass: 'h-4 w-7',
      },
    ],
  },
];

interface ZervaPipelineCardProps {
  liveUrl: string;
}

/**
 * Interactive dark-obsidian Zerva AI Studio pipeline showcase card for the /whats-new Hero.
 */
export function ZervaPipelineCard({ liveUrl }: ZervaPipelineCardProps) {
  const [activeKey, setActiveKey] = useState<PipelinePresetKey>('ugc');
  const activePreset = PIPELINE_PRESETS.find((p) => p.key === activeKey) || PIPELINE_PRESETS[0];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#0E7490]/45 bg-[#0D1518] text-paper shadow-[0_24px_48px_-14px_rgba(14,116,144,0.22)]">
      {/* Card Header: Eyebrow + 3 Interactive Preset Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/10 bg-[#091013] px-4 py-3 sm:px-5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-limePulse">
          <Sparkles className="h-3 w-3 shrink-0 text-[#5EDBB1]" />
          <span>ZERVA STUDIO · WORKFLOW</span>
        </span>

        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Zerva Studio Workflow Presets">
          {PIPELINE_PRESETS.map((preset) => {
            const isSelected = preset.key === activeKey;
            return (
              <button
                key={preset.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveKey(preset.key)}
                className={
                  isSelected
                    ? 'rounded-lg border border-[#0E7490] bg-[#0E7490] px-2.5 py-1 font-display text-[11px] font-semibold text-white shadow-xs transition'
                    : 'rounded-lg border border-white/12 bg-white/5 px-2.5 py-1 font-display text-[11px] font-medium text-paper/75 transition hover:border-[#0E7490]/60 hover:text-white'
                }
              >
                {preset.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Visual 3-Stage Flow Body */}
      <div key={activePreset.key} className="prod-screen-enter space-y-3.5 p-4 sm:p-5">
        {/* Stage 1: Input Prompt Bar */}
        <div className="rounded-xl border border-white/10 bg-[#121E22] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-300">
              01 · Input Prompt
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#0E7490]/50 bg-[#0E7490]/20 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#7DD3FC]">
              <Layers className="h-2.5 w-2.5" />
              <span>{activePreset.sourceChip}</span>
            </span>
          </div>
          <p className="mt-2 font-sans text-xs font-medium leading-relaxed text-white sm:text-[13px]">
            {activePreset.prompt}
          </p>
        </div>

        {/* Stage 2: Zerva Engine Strip */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#0E7490]/35 bg-[#0F2026] px-3 py-2">
          <span className="mr-1 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-paper/60">
            02 · Engine
          </span>
          {activePreset.engineChain.map((pill, idx) => (
            <div key={pill} className="flex items-center gap-1.5">
              <span className="rounded-md border border-[#0E7490]/50 bg-[#0E7490]/25 px-2 py-0.5 font-mono text-[10px] font-semibold text-limePulse">
                {pill}
              </span>
              {idx < activePreset.engineChain.length - 1 && (
                <ArrowRight className="h-3 w-3 shrink-0 text-[#5EDBB1]/70" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>

        {/* Stage 3: Multi-Format Output Preview Grid */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-300">
              03 · Ready Deliverables
            </span>
            <span className="font-mono text-[9.5px] text-paper/60">All Aspect Ratios Exported</span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2">
            {activePreset.outputs.map((out) => (
              <div
                key={out.ratio}
                className="flex min-w-0 flex-col justify-between rounded-xl border border-white/10 bg-[#132025] p-3 transition hover:border-[#0E7490]/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`inline-block shrink-0 rounded-[3px] border border-[#5EDBB1]/60 bg-[#0E7490]/30 ${out.ratioBoxClass}`}
                      />
                      <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                        {out.ratio}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[9.5px] font-semibold text-limePulse">
                      <span className="h-1.5 w-1.5 rounded-full bg-limePulse" />
                      Ready
                    </span>
                  </div>

                  <p className="mt-2 truncate font-display text-xs font-bold text-white">{out.title}</p>
                  <p className="mt-0.5 truncate text-[11px] text-paper/65">{out.detail}</p>
                </div>

                <div className="mt-2.5 flex items-center gap-1 border-t border-white/10 pt-2 font-mono text-[9px] text-[#8CE6CE]">
                  <Volume2 className="h-2.5 w-2.5 shrink-0" />
                  <span className="truncate">{out.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Card Footer Metrics Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#091013] px-4 py-3 sm:px-5">
        <div className="grid flex-1 grid-cols-3 divide-x divide-white/10 text-center sm:text-left">
          <div className="pr-2">
            <p className="font-display text-xs font-bold text-white sm:text-sm">20</p>
            <p className="font-mono text-[9.5px] text-paper/60">Ad Formats</p>
          </div>
          <div className="px-2">
            <p className="font-display text-xs font-bold text-white sm:text-sm">16</p>
            <p className="font-mono text-[9.5px] text-paper/60">AI Creators</p>
          </div>
          <div className="pl-2">
            <p className="font-display text-xs font-bold text-white sm:text-sm">20+</p>
            <p className="font-mono text-[9.5px] text-paper/60">Languages</p>
          </div>
        </div>

        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#0E7490]/60 bg-[#0E7490]/20 px-3 py-1.5 font-display text-[11px] font-semibold text-limePulse transition hover:bg-[#0E7490] hover:text-white"
        >
          <span>Open Zerva AI</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
