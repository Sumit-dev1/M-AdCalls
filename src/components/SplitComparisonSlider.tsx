import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight, PhoneCall, Sparkles, Volume2 } from 'lucide-react';

/**
 * Interactive "2012 Pre-4G vs. 2026 Zerva AI" curtain comparison slider with 60fps clip-path wipe,
 * mouse + touch drag (via pointer capture), keyboard arrow controls, and safe center-handle clearance.
 */
export function SplitComparisonSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [splitPct, setSplitPct] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const updateSplitFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.min(92, Math.max(8, rawPct)));
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(true);
    setHasInteracted(true);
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
      setHasInteracted(true);
      setSplitPct((prev) => Math.max(8, prev - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setHasInteracted(true);
      setSplitPct((prev) => Math.min(92, prev + 4));
    }
  };

  return (
    <div className="select-none">
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Compare 2012 Pre-4G PreCall experience versus 2026 Zerva AI Video Studio"
        aria-valuemin={8}
        aria-valuemax={92}
        aria-valuenow={Math.round(splitPct)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative h-[340px] w-full cursor-ew-resize touch-none overflow-hidden rounded-2xl border border-[#E6E3DC] bg-[#0F282D] shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#126B72] sm:h-[360px]"
      >
        {/* Instruction Pill (bottom-center so top-corner badges and center handle remain uncluttered) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-3 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#E6E3DC] bg-white/95 px-3.5 py-1 font-mono text-[10px] font-semibold text-[#111A1D] shadow-sm transition-opacity duration-300 ${
            hasInteracted ? 'opacity-0' : 'opacity-100'
          }`}
        >
          Drag to compare 2012 ↔ 2026
        </div>

        {/* ============================================================
            RIGHT / BASE LAYER — 2026 AI Video Studio (Deep Forest Teal #0F282D)
            Content pinned strictly to right 50% with pl-7 sm:pl-12 clearance from center handle
            ============================================================ */}
        <div className="pointer-events-none absolute inset-0 bg-[#0F282D] text-white">
          <div className="ml-auto flex h-full w-1/2 flex-col justify-between p-3.5 pl-7 sm:p-7 sm:pl-12">
            <div className="flex items-start justify-end">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-wider text-white sm:px-3 sm:text-[10.5px]">
                <Sparkles className="h-3 w-3 shrink-0" />
                <span>AI Studio · 2026</span>
              </span>
            </div>

            <div className="my-auto grid grid-cols-1 items-center gap-3 md:grid-cols-12 md:gap-4">
              {/* Prompt & Studio Meta */}
              <div className="space-y-2 md:col-span-7">
                <div className="rounded-xl border border-white/15 bg-white/[0.07] p-3 sm:p-4">
                  <p className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#B8E1E4]">
                    Zerva Agent · 1 Photo / URL
                  </p>
                  <p className="mt-1 font-display text-xs font-bold leading-snug text-white sm:text-sm">
                    “15s Hinglish Creator Reel + Voiceover”
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono text-[9.5px] text-white/90">
                    <span className="rounded bg-[#126B72] px-2 py-0.5 font-semibold text-white">1080p HD</span>
                    <span className="hidden rounded bg-white/10 px-2 py-0.5 sm:inline">20+ Languages</span>
                  </div>
                </div>
                <div className="hidden items-center justify-end gap-1.5 font-mono text-[10px] text-white/75 sm:flex">
                  <span className="rounded border border-white/15 bg-white/5 px-2 py-0.5">9:16 Reels</span>
                  <span className="rounded border border-white/15 bg-white/5 px-2 py-0.5">4:5 Feed</span>
                </div>
              </div>

              {/* Compact 9:16 Vertical Creator Frame Preview */}
              <div className="hidden justify-end md:col-span-5 md:flex">
                <div className="flex aspect-[9/14] w-28 flex-col justify-between overflow-hidden rounded-xl border border-white/25 bg-[#091B1F] p-2.5 shadow-sm lg:w-32">
                  <div className="flex items-center justify-between font-mono text-[8.5px] text-[#B8E1E4]">
                    <span className="rounded bg-[#126B72] px-1.5 py-0.5 font-bold text-white">9:16</span>
                    <Volume2 className="h-3 w-3" />
                  </div>
                  <div className="my-auto flex flex-col items-center text-center">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#126B72] font-display text-xs font-bold text-white">
                      AI
                    </span>
                    <span className="mt-1.5 font-display text-[11px] font-bold text-white">Creator Reel</span>
                    <span className="font-mono text-[8.5px] text-white/70">Lip-Sync Ready</span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
                    <div className="h-full w-4/5 rounded-full bg-[#126B72]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden items-center justify-end font-mono text-[10px] text-white/70 sm:flex">
              <span>zerva-ai.pages.dev · Web Studio</span>
            </div>
          </div>
        </div>

        {/* ============================================================
            LEFT / CURTAIN LAYER — 2012 Pre-4G India (Warm Cream / Stone)
            Content pinned strictly to left 50% with pr-7 sm:pr-12 clearance from center handle
            ============================================================ */}
        <div
          style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-[#F7F6F2] via-[#EFECE4] to-[#E6E1D5] text-[#111A1D]"
        >
          <div className="flex h-full w-1/2 flex-col justify-between p-3.5 pr-7 sm:p-7 sm:pr-12">
            <div className="flex items-start justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E3DC] bg-white px-2.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#126B72] sm:px-3 sm:text-[10.5px]">
                <PhoneCall className="h-3 w-3 shrink-0" />
                <span>Pre-4G · 2012</span>
              </span>
            </div>

            <div className="my-auto grid grid-cols-1 items-center gap-3 md:grid-cols-12 md:gap-4">
              {/* Compact Symbian / S40 Hardware Screen Mockup */}
              <div className="hidden justify-start md:col-span-5 md:flex">
                <div className="flex aspect-[9/14] w-28 flex-col justify-between overflow-hidden rounded-xl border border-[#111A1D]/20 bg-[#182226] p-2.5 text-white shadow-sm lg:w-32">
                  <div className="flex items-center justify-between border-b border-white/15 pb-1 font-mono text-[8.5px] text-white/75">
                    <span>2G EDGE</span>
                    <span>S40</span>
                  </div>
                  <div className="my-auto rounded-lg border border-white/15 bg-white/[0.06] p-2 text-left">
                    <span className="block font-mono text-[8px] font-bold text-[#9ED6DA]">PRE-CALL HD</span>
                    <span className="mt-0.5 block font-display text-[11px] font-bold leading-tight text-white">
                      Opt-In Ad Playing
                    </span>
                    <span className="mt-1 inline-block rounded bg-[#126B72] px-1.5 py-0.5 font-mono text-[8px] font-bold text-white">
                      +1 Min Free
                    </span>
                  </div>
                  <div className="flex items-center justify-between font-mono text-[8px] text-white/65">
                    <span>10s Skip</span>
                    <span>LIVE</span>
                  </div>
                </div>
              </div>

              {/* 2012 Context Card */}
              <div className="space-y-2 md:col-span-7">
                <div className="rounded-xl border border-[#E6E3DC] bg-white p-3 shadow-xs sm:p-4">
                  <p className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#126B72]">
                    m-AdCall · Pre-Call Engine
                  </p>
                  <p className="mt-1 font-display text-xs font-bold leading-snug text-[#111A1D] sm:text-sm">
                    “2G EDGE · Opt-In · 1 Min Free Talktime”
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono text-[9.5px] text-[#111A1D]">
                    <span className="rounded bg-[#126B72] px-2 py-0.5 font-semibold text-white">Symbian · S40</span>
                    <span className="hidden rounded border border-[#E6E3DC] bg-[#F7F6F2] px-2 py-0.5 sm:inline">
                      7.6M+ Users
                    </span>
                  </div>
                </div>
                <div className="hidden items-center gap-1.5 font-mono text-[10px] text-[#526066] sm:flex">
                  <span className="rounded border border-[#E6E3DC] bg-white px-2 py-0.5">Tata DoCoMo</span>
                  <span className="rounded border border-[#E6E3DC] bg-white px-2 py-0.5">MTS · Idea</span>
                </div>
              </div>
            </div>

            <div className="hidden items-center justify-start font-mono text-[10px] text-[#526066] sm:flex">
              <span>Indore 2012 · Pre-Cached Playback</span>
            </div>
          </div>
        </div>

        {/* ============================================================
            CLEAN TEAL VERTICAL DIVIDER & CENTERED DRAG HANDLE
            ============================================================ */}
        <div
          style={{ left: `${splitPct}%` }}
          className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
        >
          <div className="h-full w-[2px] bg-[#126B72]" />
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#126B72] bg-white text-[#126B72] shadow-md transition-transform duration-150">
            <ChevronLeft className="h-4 w-4 -mr-0.5" />
            <ChevronRight className="h-4 w-4 -ml-0.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
