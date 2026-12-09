import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Coins,
  Eye,
  Radio,
  ShieldCheck,
  Sparkles,
  Wifi,
} from 'lucide-react';
import { CampaignPosterReel } from './CampaignPosterReel';
import type { PageKey } from '../data/types';

interface HomeLowerShowcaseProps {
  onNavigate: (page: PageKey) => void;
  onOpenDossier: (campaignId: string) => void;
}

type FlipTabKey = 'brands' | 'users';

const FLIP_KPIS: Record<
  FlipTabKey,
  Array<{ stat: string; label: string; caption: string; icon: typeof Eye }>
> = {
  brands: [
    {
      stat: '100%',
      label: 'Full-Screen Opt-In',
      caption: 'Sound-on HD video before outgoing calls connect.',
      icon: Eye,
    },
    {
      stat: '3–5 / Day',
      label: 'Strict Daily Cap',
      caption: 'Frequency control preventing viewer fatigue every day.',
      icon: ShieldCheck,
    },
    {
      stat: '4 Models',
      label: 'CPV · CPVV · CPC',
      caption: 'Pay strictly for verified views, clicks, or visits.',
      icon: CheckCircle2,
    },
  ],
  users: [
    {
      stat: '1 Min',
      label: 'Instant Talktime',
      caption: 'Free minutes and rewards credited right after viewing.',
      icon: Coins,
    },
    {
      stat: '0 KB',
      label: 'Zero Data Waste',
      caption: '2G EDGE adaptive payloads across legacy handsets.',
      icon: Wifi,
    },
    {
      stat: '8+ Telcos',
      label: 'Carrier Reach',
      caption: 'Integrated with Tata DoCoMo, Idea, MTS, Micromax.',
      icon: Radio,
    },
  ],
};

interface TimelineNode {
  id: '2005' | '2012' | '2015' | 'today';
  label: string;
  fillPct: number;
  badge: string;
  title: string;
  impact: string;
  ctaLabel: string;
  targetPage: PageKey;
}

const EDITORIAL_TIMELINE_NODES: TimelineNode[] = [
  {
    id: '2005',
    label: '2005',
    fillPct: 0,
    badge: '2005 · Roots',
    title: 'Astute Systems Technology Founded',
    impact: 'Built on-device portals reaching 16M mobile VAS subscribers.',
    ctaLabel: 'Origin & Founders →',
    targetPage: 'about',
  },
  {
    id: '2012',
    label: '2012',
    fillPct: 33.33,
    badge: '2012 · Launch',
    title: 'm-AdCall Incorporated in Indore',
    impact: 'Launched India’s first opt-in pre-call HD video network.',
    ctaLabel: 'Explore System IP →',
    targetPage: 'about',
  },
  {
    id: '2015',
    label: '2015',
    fillPct: 66.66,
    badge: '2015 · Scale & Awards',
    title: '100M+ Ads · IAMAI Startup of the Year',
    impact: 'Scaled to 7.6M users and exhibited at MWC Barcelona.',
    ctaLabel: 'MWC & Awards Desk →',
    targetPage: 'mwc',
  },
  {
    id: 'today',
    label: 'TODAY',
    fillPct: 100,
    badge: 'TODAY · Chapter II',
    title: 'Zerva AI Video Production Studio',
    impact: 'Bringing 2G speed discipline to 1-photo AI video ads.',
    ctaLabel: 'Explore Zerva AI Studio →',
    targetPage: 'whats-new',
  },
];

/**
 * Lower editorial cream showcase on Home (`/`):
 * Full-bleed Flagship Case Posters, 2-Tab KPI Flipper, Interactive Timeline Rail, and Light Closing Banner.
 */
export function HomeLowerShowcase({ onNavigate, onOpenDossier }: HomeLowerShowcaseProps) {
  const [flipTab, setFlipTab] = useState<FlipTabKey>('brands');
  const [activeNodeId, setActiveNodeId] = useState<TimelineNode['id']>('today');

  const activeNode = EDITORIAL_TIMELINE_NODES.find((n) => n.id === activeNodeId) || EDITORIAL_TIMELINE_NODES[3];

  return (
    <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
      {/* Flagship Campaign Posters — Seamless Right-to-Left Auto-Scroll + Full Manual Control */}
      <div className="border-b border-[#E6E3DC] py-8 sm:py-10">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#126B72]">
              Flagship Case Posters · 2012–2015
            </span>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#111A1D] sm:text-3xl">
              Proven pre-call results at national scale
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('partners')}
            className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-xl border border-[#E6E3DC] bg-white px-4 py-2 font-display text-xs font-semibold text-[#111A1D] shadow-xs transition hover:border-[#126B72] hover:text-[#126B72] sm:self-auto"
          >
            <span>Browse All 15 Campaigns →</span>
          </button>
        </div>

        <CampaignPosterReel onOpenDossier={onOpenDossier} />
      </div>

      {/* Interactive 2-Tab Flipper (For Brands <-> For Users / Telcos) */}
      <div className="border-b border-[#E6E3DC] py-8 sm:py-9">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#126B72]">
              Permission-First Mechanics
            </span>
            <h2 className="mt-1 font-serif text-xl font-bold text-[#111A1D] sm:text-2xl">
              Flip value across the network
            </h2>
          </div>

          <div
            className="inline-flex rounded-xl border border-[#E6E3DC] bg-white p-1 shadow-xs"
            role="tablist"
            aria-label="Network value perspective"
          >
            <button
              type="button"
              role="tab"
              aria-selected={flipTab === 'brands'}
              onClick={() => setFlipTab('brands')}
              className={
                flipTab === 'brands'
                  ? 'rounded-lg bg-[#126B72] px-4 py-2 font-display text-xs font-bold text-white transition hover:bg-[#0D555B]'
                  : 'rounded-lg px-4 py-2 font-display text-xs font-semibold text-[#111A1D]/70 transition hover:text-[#126B72]'
              }
            >
              For Brands
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={flipTab === 'users'}
              onClick={() => setFlipTab('users')}
              className={
                flipTab === 'users'
                  ? 'rounded-lg bg-[#126B72] px-4 py-2 font-display text-xs font-bold text-white transition hover:bg-[#0D555B]'
                  : 'rounded-lg px-4 py-2 font-display text-xs font-semibold text-[#111A1D]/70 transition hover:text-[#126B72]'
              }
            >
              For Users / Telcos
            </button>
          </div>
        </div>

        <div key={flipTab} className="prod-screen-enter mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {FLIP_KPIS[flipTab].map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                className="flex items-center gap-4 rounded-2xl border border-[#E6E3DC] bg-white p-4 shadow-xs"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E6E3DC] bg-[#F7F6F2]">
                  <Icon className="h-5 w-5 text-[#126B72]" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-xl font-black text-[#126B72]">{kpi.stat}</span>
                    <span className="font-display text-xs font-bold text-[#111A1D]">{kpi.label}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#526066]">{kpi.caption}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Timeline Rail (2005 -> TODAY) */}
      <div className="border-b border-[#E6E3DC] py-8 sm:py-10">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#126B72]">
              Interactive Timeline · 2005 → Today
            </span>
            <h2 className="mt-1 font-serif text-xl font-bold text-[#111A1D] sm:text-2xl">
              Tap any milestone node
            </h2>
          </div>
        </div>

        <div className="relative mt-6 px-2 sm:px-6">
          <div className="relative mx-auto flex max-w-3xl items-center justify-between">
            <div className="absolute left-4 right-4 top-1/2 h-1 -translate-y-1/2 rounded-full bg-[#E6E3DC]">
              <div
                className="h-full rounded-full bg-[#126B72] transition-all duration-500 ease-out"
                style={{ width: `${activeNode.fillPct}%` }}
              />
            </div>

            {EDITORIAL_TIMELINE_NODES.map((node, index) => {
              const activeIndex = EDITORIAL_TIMELINE_NODES.findIndex((n) => n.id === activeNodeId);
              const isPassed = index <= activeIndex;
              const isCurrent = node.id === activeNodeId;

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNodeId(node.id)}
                  aria-pressed={isCurrent}
                  className="relative z-10 flex flex-col items-center gap-2 focus:outline-none"
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border-2 font-mono text-[10px] font-bold transition-all duration-300 sm:h-11 sm:w-11 sm:text-xs ${
                      isCurrent
                        ? 'scale-110 border-[#126B72] bg-[#126B72] text-white shadow-sm'
                        : isPassed
                        ? 'border-[#126B72] bg-white text-[#126B72]'
                        : 'border-[#E6E3DC] bg-white text-[#526066] hover:border-[#126B72] hover:text-[#126B72]'
                    }`}
                  >
                    {node.id === 'today' ? 'NOW' : node.label}
                  </span>
                  <span
                    className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                      isCurrent ? 'text-[#126B72]' : 'text-[#526066]'
                    }`}
                  >
                    {node.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            key={activeNode.id}
            className="prod-screen-enter mx-auto mt-5 flex max-w-3xl flex-col justify-between gap-4 rounded-2xl border border-[#E6E3DC] bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:p-6"
          >
            <div className="min-w-0">
              <span className="inline-flex items-center rounded-full border border-[#E6E3DC] bg-[#F7F6F2] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#126B72]">
                {activeNode.badge}
              </span>
              <h3 className="mt-2 font-serif text-lg font-bold text-[#111A1D] sm:text-xl">{activeNode.title}</h3>
              <p className="mt-1 text-xs text-[#526066] sm:text-sm">{activeNode.impact}</p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate(activeNode.targetPage)}
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-xl bg-[#126B72] px-4 py-2 font-display text-xs font-bold text-white transition hover:bg-[#0D555B]"
            >
              {activeNode.ctaLabel}
            </button>
          </div>
        </div>
      </div>

      {/* Warm Editorial Light Dual-Path Closing Banner */}
      <div className="py-8 sm:py-10">
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
          {/* Track 1: Explore Zerva AI */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E6E3DC] bg-white p-6 shadow-xs sm:p-7">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E3DC] bg-[#F7F6F2] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#126B72]">
                <Sparkles className="h-3 w-3" />
                <span>Chapter II · Live Studio</span>
              </span>
              <h3 className="mt-3 font-serif text-xl font-bold text-[#111A1D] sm:text-2xl">
                Build AI Video Ads in Minutes
              </h3>
              <p className="mt-1.5 text-xs text-[#526066] sm:text-sm">
                Turn one product link into multi-language AI reels today.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href="https://zerva-ai.pages.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#126B72] px-5 py-2.5 font-display text-xs font-bold text-white transition hover:bg-[#0D555B] sm:text-sm"
              >
                <span>Explore Zerva AI</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('whats-new')}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E6E3DC] bg-[#F7F6F2] px-4 py-2.5 font-display text-xs font-semibold text-[#111A1D] transition hover:border-[#126B72] hover:text-[#126B72] sm:text-sm"
              >
                <span>Overview</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Track 2: IP Licensing & Contact */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E6E3DC] bg-white p-6 shadow-xs sm:p-7">
            <div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#126B72]">
                Founders · IP Licensing &amp; Press
              </span>
              <h3 className="mt-3 font-serif text-xl font-bold text-[#111A1D] sm:text-2xl">
                IP Licensing, Press &amp; Founders
              </h3>
              <p className="mt-1.5 text-xs text-[#526066] sm:text-sm">
                Connect directly with co-founders Jay and Vijay Jain.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#126B72] px-5 py-2.5 font-display text-xs font-bold text-white transition hover:bg-[#0D555B] sm:text-sm"
              >
                <span>IP Licensing &amp; Contact →</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('media')}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E6E3DC] bg-[#F7F6F2] px-4 py-2.5 font-display text-xs font-semibold text-[#111A1D] transition hover:border-[#126B72] hover:text-[#126B72] sm:text-sm"
              >
                <span>Press Archive</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
