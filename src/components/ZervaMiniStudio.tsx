import { useEffect, useRef, useState } from 'react';
import { Lock, Play, RotateCw, Unlock } from 'lucide-react';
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

/**
 * Hero Showcase Stage (`#hero-stage`) with consistent `min-h-[640px]` and toggle between:
 * 1. "2026 AI Studio": Real eager live <iframe> preview of https://zerva-ai.pages.dev with transparent scroll shield.
 * 2. "2012 2G Mode": Complete interactive 7-Step PreCall Nokia Phone Simulator.
 */
export function ZervaMiniStudio({
  mode,
  onModeChange,
  isActivePage,
  playbackTriggerTick,
  onContactZerva,
  onNotify,
}: ZervaMiniStudioProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [iframeKey, setIframeKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isLiveInteractive, setIsLiveInteractive] = useState(false);

  // Re-engage scroll shield cleanly on Escape key or click outside #hero-stage
  useEffect(() => {
    if (!isLiveInteractive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLiveInteractive(false);
      }
    };

    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (stageRef.current && !stageRef.current.contains(e.target as Node)) {
        setIsLiveInteractive(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, [isLiveInteractive]);

  useEffect(() => {
    if (mode !== '2026') {
      setIsLiveInteractive(false);
    }
  }, [mode]);

  const handleReload = () => {
    setIsLoading(true);
    setIframeKey((k) => k + 1);
  };

  return (
    <div
      id="hero-stage"
      ref={stageRef}
      className={`scroll-mt-24 relative flex min-h-[640px] flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-shadow ${
        isLiveInteractive ? 'border-[#126B72] ring-2 ring-[#126B72]' : 'border-[#E6E3DC]'
      }`}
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
          TAB 1: "2026 AI Studio" (Real Eager Live Website Iframe)
          ============================================================ */}
      {mode === '2026' ? (
        <div className="flex flex-1 flex-col">
          {/* Sleek Browser Window Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#1A3B42] bg-[#0F282D] px-3.5 py-2.5 text-white sm:px-5">
            <div className="flex min-w-0 items-center gap-2.5">
              {/* macOS dots */}
              <div className="hidden shrink-0 items-center gap-1.5 sm:flex" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/80" />
              </div>

              {/* Pulsing Green LIVE indicator + zerva-ai.pages.dev URL pill */}
              <div className="inline-flex min-w-0 items-center gap-2 rounded-lg border border-white/15 bg-black/25 px-2.5 py-1">
                <span className="inline-flex items-center gap-1 rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  <span>LIVE</span>
                </span>
                <span className="truncate font-mono text-[11px] font-medium text-white/95">zerva-ai.pages.dev</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIsLiveInteractive((prev) => !prev)}
                className={
                  isLiveInteractive
                    ? 'inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-emerald-300/40 bg-emerald-500/20 px-2.5 py-1 font-display text-xs font-semibold text-emerald-100 transition hover:bg-emerald-500/30'
                    : 'inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 font-display text-xs font-semibold text-white transition hover:border-white/40 hover:bg-white/20'
                }
              >
                {isLiveInteractive ? (
                  <>
                    <Lock className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Exit Live View / Unlock Scroll</span>
                    <span className="sm:hidden">Exit Live View</span>
                  </>
                ) : (
                  <>
                    <Unlock className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Enable Live Interaction</span>
                    <span className="sm:hidden">Interact</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleReload}
                aria-label="Reload Zerva AI preview"
                title="Reload preview"
                className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-lg border border-white/20 bg-white/5 text-white/90 transition hover:border-white/40 hover:bg-white/15 hover:text-white"
              >
                <RotateCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              </button>

              <a
                href={ZERVA_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-[#126B72] px-3 py-1 font-display text-xs font-bold text-white transition hover:bg-[#0D555B]"
              >
                <span>Open Fullscreen ↗</span>
              </a>
            </div>
          </div>

          {/* Transparent Live Iframe Viewport (Zero Dark Overlay Obstruction) */}
          <div className="relative h-[520px] max-h-[75dvh] w-full flex-1 bg-[#0b0d10] md:h-[560px] md:max-h-none lg:h-[640px]">
            {/* Subtle top progress shimmer bar while loading (never obscures iframe) */}
            {isLoading && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-0.5 overflow-hidden bg-white/10"
              >
                <div className="h-full w-1/3 animate-pulse bg-[#126B72]" />
              </div>
            )}

            <iframe
              key={iframeKey}
              src={ZERVA_LIVE_URL}
              title="Zerva AI Live Studio"
              loading="eager"
              allow="clipboard-read; clipboard-write; autoplay; fullscreen"
              onLoad={() => setIsLoading(false)}
              className={`h-[520px] max-h-[75dvh] w-full border-0 bg-[#0b0d10] md:h-[560px] md:max-h-none lg:h-[640px] ${
                isLiveInteractive ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            />

            {/* Transparent Scroll-Trap Shield with subtle bottom-right pill when locked */}
            {!isLiveInteractive && (
              <button
                type="button"
                onClick={() => setIsLiveInteractive(true)}
                aria-label="Click to interact live with Zerva AI preview"
                className="group absolute inset-0 z-10 flex items-end justify-end bg-transparent p-3.5 focus:outline-none sm:p-4"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white/95 px-3.5 py-1.5 font-display text-xs font-bold text-[#111A1D] shadow-lg backdrop-blur-md transition group-hover:scale-[1.03] group-hover:border-[#126B72] group-hover:text-[#126B72]">
                  <Play className="h-3 w-3 fill-current text-[#126B72]" />
                  <span>Click to Interact Live</span>
                </span>
              </button>
            )}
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
