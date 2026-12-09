import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight, Phone, PhoneCall, PhoneOff, Sparkles } from 'lucide-react';

const T9_MINI_KEYS: Array<{ main: string; sub: string }> = [
  { main: '1', sub: 'oo' },
  { main: '2', sub: 'ABC' },
  { main: '3', sub: 'DEF' },
  { main: '4', sub: 'GHI' },
  { main: '5', sub: 'JKL' },
  { main: '6', sub: 'MNO' },
  { main: '7', sub: 'PQRS' },
  { main: '8', sub: 'TUV' },
  { main: '9', sub: 'WXYZ' },
  { main: '*', sub: '+' },
  { main: '0', sub: '␣' },
  { main: '#', sub: '⇧' },
];

const EQ_BARS = [
  { delay: '0ms', height: 'h-7' },
  { delay: '160ms', height: 'h-9' },
  { delay: '320ms', height: 'h-6' },
  { delay: '120ms', height: 'h-10' },
  { delay: '260ms', height: 'h-7' },
];

const ORBITING_AI_BADGES = [
  { label: '1080p HD', delay: '0s' },
  { label: '20+ Languages', delay: '0.6s' },
  { label: 'Auto Lip-Sync', delay: '1.2s' },
];

const MIN_SPLIT = 5;
const MAX_SPLIT = 95;

function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

/**
 * Computes the smooth 50 -> 35 -> 65 -> 50 oscillation value over ~3.2s.
 */
function sampleIntroSplit(progress: number): number {
  if (progress <= 0.28) {
    return 50 - 15 * easeInOutSine(progress / 0.28);
  }
  if (progress <= 0.72) {
    return 35 + 30 * easeInOutSine((progress - 0.28) / 0.44);
  }
  return 65 - 15 * easeInOutSine((progress - 0.72) / 0.28);
}

/**
 * Interactive "Center-Morph" Phone Reveal Slider:
 * One pixel-locked phone silhouette dead-center morphs cleanly from a 2012 Nokia S40/Symbian candybar
 * into a borderless 2026 Zerva AI smartphone as the user drags or triggers the intro sweep.
 */
export function SplitComparisonSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [splitPct, setSplitPct] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const userTakenControlRef = useRef(false);
  const introRafRef = useRef<number | null>(null);

  const stopIntroAnimation = () => {
    userTakenControlRef.current = true;
    if (introRafRef.current !== null) {
      window.cancelAnimationFrame(introRafRef.current);
      introRafRef.current = null;
    }
  };

  // First-load auto-oscillation: glides 50% -> 35% -> 65% -> 50% once when scrolled into view
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    let started = false;

    const startIntro = () => {
      if (started || userTakenControlRef.current) return;
      started = true;
      const startTs = performance.now();
      const durationMs = 3200;

      const tick = (now: number) => {
        if (userTakenControlRef.current) return;
        const p = Math.min(1, (now - startTs) / durationMs);
        setSplitPct(sampleIntroSplit(p));
        if (p < 1) {
          introRafRef.current = window.requestAnimationFrame(tick);
        } else {
          introRafRef.current = null;
        }
      };

      introRafRef.current = window.requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === 'undefined') {
      startIntro();
      return () => stopIntroAnimation();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startIntro();
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      stopIntroAnimation();
    };
  }, []);

  const updateSplitFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.min(MAX_SPLIT, Math.max(MIN_SPLIT, rawPct)));
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    stopIntroAnimation();
    setDragging(true);
    setHasInteracted(true);
    if (e.pointerType === 'mouse') {
      e.preventDefault();
    }
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Fallback for synthetic pointer environments
    }
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stopIntroAnimation();
      setHasInteracted(true);
      setSplitPct((prev) => Math.max(MIN_SPLIT, prev - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stopIntroAnimation();
      setHasInteracted(true);
      setSplitPct((prev) => Math.min(MAX_SPLIT, prev + 4));
    }
  };

  return (
    <div className="select-none">
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Compare 2012 Pre-4G Nokia phone versus 2026 borderless Zerva AI smartphone"
        aria-valuemin={MIN_SPLIT}
        aria-valuemax={MAX_SPLIT}
        aria-valuenow={Math.round(splitPct)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onTouchStart={() => {
          stopIntroAnimation();
          setHasInteracted(true);
        }}
        onKeyDown={handleKeyDown}
        className="relative h-[440px] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-2xl border border-[#E6E3DC] bg-[#07242C] shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#126B72] sm:h-[480px]"
      >
        {/* Bottom Prompt Pill (fades cleanly after first manual interaction) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-1.5 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#E6E3DC] bg-white/95 px-2.5 py-[2px] font-mono text-[8.5px] font-semibold leading-tight text-[#111A1D] shadow-sm transition-opacity duration-300 sm:bottom-2.5 sm:px-3 sm:py-0.5 sm:text-[9.5px] ${
            hasInteracted ? 'opacity-0' : 'opacity-100'
          }`}
        >
          Drag to compare 2012 ↔ 2026
        </div>

        {/* ============================================================
            LAYER B — 2026 DEEP TEAL SIDE (Right of Handle)
            ============================================================ */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#07242C] text-white">
          {/* Subtle Electric Mint radial backlight behind centered smartphone */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,245,212,0.22),transparent_56%)]"
          />

          {/* Compact Corner Pill (all screen sizes, clear of center phone) */}
          <div className="absolute right-2.5 top-2 sm:right-6 sm:top-5">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#00F5D4]/35 bg-[#00F5D4]/10 px-2 py-[2px] font-mono text-[8.5px] font-bold uppercase leading-tight tracking-wider text-[#00F5D4] sm:px-3 sm:py-1 sm:text-[10.5px]">
              <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              <span>AI STUDIO · 2026</span>
            </span>
          </div>

          {/* Right-Side Flanking Readout + Orbiting AI Badges (md+ clean spacing right of center phone) */}
          <div className="hidden h-full flex-col justify-between py-6 pr-6 pl-4 md:flex lg:pr-8" style={{ marginLeft: 'calc(50% + 140px)' }}>
            <div className="pt-9">
              <div className="rounded-xl border border-white/15 bg-white/[0.06] p-3.5 backdrop-blur-md">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#00F5D4]">
                  ZERVA AGENT · 1 PHOTO / URL
                </p>
                <p className="mt-1 font-display text-sm font-bold leading-snug text-white">
                  Instant Multi-Ratio AI Creator Video
                </p>
              </div>

              {/* Orbiting Floating AI Badges */}
              <div className="mt-4 flex flex-wrap gap-2">
                {ORBITING_AI_BADGES.map((badge) => (
                  <span
                    key={badge.label}
                    style={{ animationDelay: badge.delay }}
                    className="animate-float-gentle inline-flex items-center rounded-full border border-[#00F5D4]/35 bg-[#0A303A]/90 px-3 py-1 font-mono text-[10px] font-semibold text-[#C8FFF4] shadow-sm"
                  >
                    {badge.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="text-right font-mono text-[10px] tracking-wide text-white/70">
              <span>zerva-ai.pages.dev · Web Studio</span>
            </div>
          </div>

          {/* PIXEL-LOCKED DEAD-CENTER 2026 BORDERLESS SMARTPHONE (210x375 mobile / 235x415 sm+) */}
          <div className="absolute left-1/2 top-1/2 h-[375px] w-[210px] -translate-x-1/2 -translate-y-1/2 rounded-[32px] border-[2px] border-[#9BB6BC]/70 bg-[#041216] p-1.5 shadow-2xl sm:h-[415px] sm:w-[235px]">
            <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[26px] bg-gradient-to-b from-[#0D3E4A] via-[#0A2730] to-[#041216] p-3">
              {/* Background Reel Ambient Artwork */}
              <img
                src="/assets/campaigns/fastrack.jpg"
                alt=""
                draggable={false}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-25 mix-blend-luminosity"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07242C]/65 via-transparent to-[#041216]/95" />

              {/* Top Dynamic Island + 9:16 Live Header */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="h-3.5 w-14 rounded-full bg-black/90 ring-1 ring-white/15" />
                <div className="mt-2 flex w-full items-center justify-between font-mono text-[8.5px]">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#00F5D4]/20 px-2 py-0.5 font-bold text-[#00F5D4]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00F5D4]" />
                    9:16 · LIVE
                  </span>
                  <span className="rounded bg-white/15 px-1.5 py-0.5 font-semibold text-white">Priya AI</span>
                </div>
              </div>

              {/* Animated CSS Audio Waveform + Creator Centerpiece */}
              <div className="relative z-10 my-auto flex flex-col items-center text-center">
                <div className="flex h-11 items-end gap-1.5" aria-hidden="true">
                  {EQ_BARS.map((bar, idx) => (
                    <span
                      key={idx}
                      style={{ animationDelay: bar.delay }}
                      className={`animate-eq-bounce w-1.5 rounded-full bg-[#00F5D4] ${bar.height}`}
                    />
                  ))}
                </div>
                <span className="mt-2.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-mono text-[8.5px] uppercase tracking-wider text-white/90">
                  Zerva Creator Voice
                </span>
              </div>

              {/* Animated Kinetic Hinglish Caption + Progress Bar */}
              <div className="relative z-10 space-y-2">
                <div className="rounded-xl border border-[#00F5D4]/30 bg-black/60 p-2.5 backdrop-blur-md">
                  <p className="font-mono text-[8px] font-bold uppercase tracking-wider text-[#00F5D4]">
                    Hinglish Auto-Caption
                  </p>
                  <p className="mt-0.5 font-display text-[11px] font-bold leading-snug text-white sm:text-xs">
                    “Sirf 1 photo se 15s viral ad ready!”
                  </p>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/20">
                  <div className="h-full w-3/4 rounded-full bg-[#00F5D4]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            LAYER A — 2012 WARM CREAM SIDE (Left of Handle)
            Clipped cleanly via clip-path so centered phone pixels align 1:1
            ============================================================ */}
        <div
          style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden bg-[#F6F3EC] text-[#111A1D]"
        >
          {/* Subtle Retro Dot Grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-60 bg-[radial-gradient(#C8C0AE_1px,transparent_1px)] [background-size:16px_16px]"
          />

          {/* Compact Corner Pill (all screen sizes, clear of center phone) */}
          <div className="absolute left-2.5 top-2 sm:left-6 sm:top-5">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#E6E3DC] bg-white px-2 py-[2px] font-mono text-[8.5px] font-bold uppercase leading-tight tracking-wider text-[#126B72] shadow-xs sm:px-3 sm:py-1 sm:text-[10.5px]">
              <PhoneCall className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              <span>PRE-4G · 2012</span>
            </span>
          </div>

          {/* Left-Side Flanking Archival Readout (md+ clean spacing left of center phone) */}
          <div className="hidden h-full flex-col justify-between py-6 pl-6 pr-4 md:flex lg:pl-8" style={{ marginRight: 'calc(50% + 140px)' }}>
            <div className="pt-9">
              <div className="rounded-xl border border-[#E6E3DC] bg-white p-3.5 shadow-xs">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#126B72]">
                  M-ADCALL · PRE-CALL ENGINE
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[9.5px] font-semibold">
                  <span className="rounded bg-[#126B72] px-2 py-0.5 text-white">Symbian · S40</span>
                  <span className="rounded border border-[#E6E3DC] bg-[#F7F6F2] px-2 py-0.5 text-[#111A1D]">
                    7.6M+ Users
                  </span>
                </div>
                <p className="mt-2 font-mono text-[9.5px] text-[#526066]">
                  Tata DoCoMo · MTS · Idea
                </p>
              </div>
            </div>

            <div className="font-mono text-[10px] tracking-wide text-[#526066]">
              <span>Indore 2012 · Pre-Cached Playback</span>
            </div>
          </div>

          {/* PIXEL-LOCKED DEAD-CENTER 2012 NOKIA S40/SYMBIAN CANDYBAR PHONE (210x375 mobile / 235x415 sm+) */}
          <div className="nokia-chassis absolute left-1/2 top-1/2 flex h-[375px] w-[210px] -translate-x-1/2 -translate-y-1/2 flex-col justify-between rounded-[28px] border-[3px] border-[#4A5362] bg-gradient-to-b from-[#2A303A] via-[#1C2129] to-[#12161C] p-2.5 text-white shadow-xl sm:h-[415px] sm:w-[235px]">
            {/* Top Earpiece Grille & Emblem */}
            <div className="flex flex-col items-center pb-1">
              <div className="flex items-center gap-1 rounded-full bg-[#0C0F14] px-2.5 py-0.5">
                <span className="h-0.5 w-2 rounded-full bg-[#4A5362]" />
                <span className="h-0.5 w-2.5 rounded-full bg-[#4A5362]" />
                <span className="h-0.5 w-2 rounded-full bg-[#4A5362]" />
              </div>
              <span className="mt-1 font-display text-[8.5px] font-bold tracking-[0.2em] text-[#CBD5E1]">
                m-AdCall
              </span>
            </div>

            {/* Thick Recessed LCD Bezel */}
            <div className="nokia-chrome-bezel rounded-xl p-[2px]">
              <div className="relative flex h-[136px] flex-col justify-between overflow-hidden rounded-[9px] border-2 border-[#0B0E12] bg-[#0B141C] p-2 sm:h-[156px]">
                {/* Stepped 2G EDGE Status Bar */}
                <div className="flex items-center justify-between font-mono text-[7.5px] text-white/85">
                  <div className="flex items-center gap-1">
                    <span className="flex items-end gap-[1.5px]" aria-hidden="true">
                      <span className="h-1 w-[2px] bg-[#5EDBB1]" />
                      <span className="h-1.5 w-[2px] bg-[#5EDBB1]" />
                      <span className="h-2 w-[2px] bg-white/30" />
                    </span>
                    <span className="font-bold text-[#F59E0B]">2G EDGE</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>78%</span>
                    <span className="inline-block h-2 w-3 rounded-[2px] border border-white/60 p-[1px]">
                      <span className="block h-full w-3/4 bg-[#5EDBB1]" />
                    </span>
                  </div>
                </div>

                {/* Real Campaign Frame Playing Inside LCD */}
                <div className="relative my-1.5 flex-1 overflow-hidden rounded-md border border-white/15">
                  <img
                    src="/assets/campaigns/rexton.jpg"
                    alt=""
                    draggable={false}
                    className="h-full w-full object-cover object-center opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <span className="absolute left-1.5 top-1 rounded bg-black/70 px-1 py-0.5 font-mono text-[7px] font-bold text-[#F59E0B]">
                    PRE-CALL AD
                  </span>
                  <div className="absolute bottom-1 left-1.5 right-1.5 flex items-center justify-between gap-1">
                    <span className="truncate font-display text-[9px] font-bold text-white">Mahindra Rexton</span>
                    <span className="shrink-0 rounded bg-[#126B72] px-1.5 py-0.5 font-mono text-[7px] font-bold text-white">
                      +1 Min Talktime
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between font-mono text-[7.5px] text-white/75">
                  <span>Sound</span>
                  <span className="text-[#5EDBB1]">Skip 10s</span>
                </div>
              </div>
            </div>

            {/* Bottom Hardware Half: Call Cluster + 5-Way D-Pad + Full 3x4 T9 Keypad */}
            <div className="mt-1.5 flex flex-1 flex-col justify-between">
              {/* Soft Keys + D-Pad + Green Call / Red End */}
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-1.5">
                <div className="flex flex-col gap-1">
                  <div className="h-3 rounded-t rounded-b-md border border-white/15 bg-[#323945]" />
                  <div className="flex h-5 items-center justify-center rounded bg-emerald-600 text-white shadow-xs">
                    <Phone className="h-2.5 w-2.5 fill-current" />
                  </div>
                </div>

                <div className="nokia-dpad-ring flex h-10 w-10 items-center justify-center rounded-xl sm:h-11 sm:w-11">
                  <div className="flex h-5 w-5 items-center justify-center rounded-md border border-white/25 bg-[#262C36] font-mono text-[7px] font-bold text-white">
                    OK
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="h-3 rounded-t rounded-b-md border border-white/15 bg-[#323945]" />
                  <div className="flex h-5 items-center justify-center rounded bg-red-600 text-white shadow-xs">
                    <PhoneOff className="h-2.5 w-2.5" />
                  </div>
                </div>
              </div>

              {/* Full 3x4 Tactile T9 Keypad */}
              <div className="mt-1.5 rounded-xl border border-[#0E1319] bg-[#0E141D] p-1.5">
                <div className="grid grid-cols-3 gap-1">
                  {T9_MINI_KEYS.map((k) => (
                    <div
                      key={k.main}
                      className="nokia-dome-key flex h-5 items-baseline justify-center gap-0.5 rounded-[5px] border border-[#4a5a70]/45 px-1 sm:h-6"
                    >
                      <span className="font-display text-[9px] font-bold text-[#E4F0FF] sm:text-[10px]">
                        {k.main}
                      </span>
                      <span className="font-mono text-[6px] text-[#7EBCF2]/80">{k.sub}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            VERTICAL SPLIT LINE & CENTERED ‹ › DRAG HANDLE
            ============================================================ */}
        <div
          style={{ left: `${splitPct}%` }}
          className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
        >
          <div className="h-full w-[2px] bg-[#126B72] shadow-[0_0_12px_rgba(18,107,114,0.45)]" />
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#126B72] bg-white text-[#126B72] shadow-md transition-transform duration-150">
            <ChevronLeft className="h-4 w-4 -mr-0.5" />
            <ChevronRight className="h-4 w-4 -ml-0.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
