import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { ActionBentoGrid } from '../components/ActionBentoGrid';
import { AwardsHighlightModal } from '../components/AwardsHighlightModal';
import { FloatingActionDock } from '../components/FloatingActionDock';
import { HomeLowerShowcase } from '../components/HomeLowerShowcase';
import { ZervaMiniStudio, type HeroStageMode } from '../components/ZervaMiniStudio';
import type { PageKey } from '../data/types';

interface HomeSectionProps {
  isActivePage: boolean;
  onNavigate: (page: PageKey, opts?: { scrollToId?: string }) => void;
  onOpenExplainer: () => void;
  onOpenDossier: (campaignId: string) => void;
  onContactZerva: () => void;
  onNotify: (title: string, msg: string) => void;
}

export function HomeSection({
  isActivePage,
  onNavigate,
  onOpenExplainer,
  onOpenDossier,
  onContactZerva,
  onNotify,
}: HomeSectionProps) {
  const [heroStageMode, setHeroStageMode] = useState<HeroStageMode>('2026');
  const [playbackTriggerTick, setPlaybackTriggerTick] = useState(0);
  const [awardsModalOpen, setAwardsModalOpen] = useState(false);

  const scrollToHeroStage = () => {
    window.requestAnimationFrame(() => {
      const el = document.getElementById('hero-stage');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleOpen2GStage = (autoStartPlayback = false) => {
    setHeroStageMode('2012');
    scrollToHeroStage();
    if (autoStartPlayback) {
      window.setTimeout(() => {
        setPlaybackTriggerTick((prev) => prev + 1);
      }, 360);
    }
  };

  return (
    <section id="stage" className="border-b border-[#E6E3DC] bg-[#F7F6F2] text-[#111A1D]">
      {/* Hero + Showcase Stage Container (#hero-stage) */}
      <div className="mx-auto max-w-[1400px] px-4 pt-5 pb-6 sm:px-6 sm:pt-7 sm:pb-7 lg:px-8 lg:pt-8 lg:pb-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="min-w-0 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E6E3DC] bg-white px-3 py-1 shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#126B72]" />
              <span className="font-mono text-[10.5px] font-semibold tracking-wider text-[#126B72]">
                2012 PRE-4G PIONEERS → 2026 AI VIDEO STUDIO
              </span>
            </div>

            <h1 className="mt-2.5 font-serif text-3xl font-bold leading-[1.08] tracking-tight text-[#111A1D] sm:text-4xl lg:text-[2.85rem]">
              From pre-4G mobile video to <span className="text-[#126B72]">Zerva AI studio.</span>
            </h1>

            <p className="mt-2 font-sans text-sm leading-snug text-[#526066] sm:text-base">
              From 100M+ pre-call 2G video ads to 1-photo AI video campaigns today.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
            <a
              href="https://zerva-ai.pages.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#126B72] px-5 py-2.5 font-display text-sm font-bold text-white transition hover:bg-[#0D555B] sm:w-auto"
            >
              <span>Build with Zerva AI</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => handleOpen2GStage(false)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#E6E3DC] bg-white px-5 py-2.5 font-display text-sm font-semibold text-[#111A1D] shadow-xs transition hover:border-[#126B72] hover:text-[#126B72] sm:w-auto"
            >
              <Play className="h-3.5 w-3.5 fill-current text-[#126B72]" />
              <span>Test 2G Call Demo</span>
            </button>
          </div>
        </div>

        {/* Hero Showcase Stage (#hero-stage): 2026 Live Zerva AI Embed <-> 2012 7-Step Simulator */}
        <div className="mt-5 sm:mt-6">
          <ZervaMiniStudio
            mode={heroStageMode}
            onModeChange={setHeroStageMode}
            isActivePage={isActivePage}
            playbackTriggerTick={playbackTriggerTick}
            onContactZerva={onContactZerva}
            onNotify={onNotify}
          />
        </div>
      </div>

      {/* Asymmetrical 7-Card Interactive Action Bento Grid */}
      <ActionBentoGrid
        onTriggerCallAd={() => handleOpen2GStage(true)}
        onOpenAwards={() => setAwardsModalOpen(true)}
        onOpenExplainer={onOpenExplainer}
      />

      {/* Flagship Case Posters, 2-Tab Flipper, Interactive Timeline Rail & Light Closing Banner */}
      <HomeLowerShowcase onNavigate={onNavigate} onOpenDossier={onOpenDossier} />

      {/* Awards & Global Stage Highlight Gallery Modal */}
      <AwardsHighlightModal
        isOpen={awardsModalOpen}
        onClose={() => setAwardsModalOpen(false)}
        onNavigate={onNavigate}
      />

      {/* Frosted Light Floating Bottom Action Dock */}
      <FloatingActionDock onPlayDemo={() => handleOpen2GStage(false)} onNavigate={onNavigate} />
    </section>
  );
}
