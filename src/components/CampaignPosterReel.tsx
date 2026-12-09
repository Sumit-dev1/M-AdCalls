import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent, type WheelEvent } from 'react';
import { ArrowRight } from 'lucide-react';

interface CampaignPosterReelProps {
  onOpenDossier: (campaignId: string) => void;
}

const FLAGSHIP_POSTERS = [
  {
    id: 'htc',
    brand: 'HTC One',
    stat: '67% RECALL',
    product: 'MAd-PreCall',
    photo: '/assets/campaigns/htc.jpg',
    line: 'Youth launch driving post-call e-commerce visits.',
  },
  {
    id: 'gosf',
    brand: 'Google GOSF',
    stat: '70K+ VIEWS',
    product: 'MAd-PreCall',
    photo: '/assets/campaigns/gosf.jpg',
    line: 'Pan-India female-segmented HD pre-call campaign.',
  },
  {
    id: 'bol-bachchan',
    brand: 'Star Gold · Bol Bachchan',
    stat: '1 MIN FREE',
    product: 'MAd-PreCall',
    photo: '',
    isStarGold: true,
    line: 'Instant talktime rewards on MTS and DoCoMo.',
  },
  {
    id: 'kfc',
    brand: 'KFC · Rice Bowl',
    stat: '6-STATE MEAL',
    product: 'MAd-PreApp',
    photo: '/assets/campaigns/kfc.jpg',
    line: 'Ages 18–35 targeted right before meal hours.',
  },
  {
    id: 'fastrack',
    brand: 'Fastrack Explorer',
    stat: '30% OFF',
    product: 'MAd-PreCall',
    photo: '/assets/campaigns/fastrack.jpg',
    line: 'Youth retail offer paired with post-call screen.',
  },
  {
    id: 'ff6',
    brand: 'Star Movies · FF6',
    stat: '1-HR BUZZER',
    product: 'MAd-PreCall',
    photo: '/assets/campaigns/ff6.jpg',
    line: 'Metro premiere tuned with timed buzzer reminder.',
  },
  {
    id: 'rexton',
    brand: 'Mahindra Rexton',
    stat: '100% REWARD',
    product: 'MAd-PreCall',
    photo: '/assets/campaigns/rexton.jpg',
    line: 'Full-screen SUV launch with instant reward points.',
  },
  {
    id: 'goibibo',
    brand: 'Goibibo App',
    stat: 'APP INSTALLS',
    product: 'MAd-PreApp',
    photo: '/assets/campaigns/goibibo.jpg',
    line: 'Targeted pre-app video driving travel app installs.',
  },
];

const AUTO_SCROLL_PX_PER_SEC = 40;
const RESUME_DELAY_MS = 1500;
const DRAG_CLICK_THRESHOLD_PX = 6;

/**
 * Bidirectional infinite campaign poster reel auto-scrolling right-to-left via requestAnimationFrame,
 * with full support for native wheel/trackpad, mobile touch swipe, desktop mouse drag, and pause/resume.
 */
export function CampaignPosterReel({ onOpenDossier }: CampaignPosterReelProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const floatPosRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isTouchActiveRef = useRef(false);
  const isMouseDraggingRef = useRef(false);
  const isProgrammaticWriteRef = useRef(false);
  const cooldownUntilRef = useRef(0);
  const dragOriginRef = useRef({ x: 0, scrollLeft: 0 });
  const suppressNextClickRef = useRef(false);
  const [isGrabbing, setIsGrabbing] = useState(false);

  // Start slightly into Set 1/Set 2 boundary or normalize scrollLeft cleanly on wrap
  const wrapScrollPosition = (el: HTMLDivElement) => {
    const halfWidth = el.scrollWidth / 2;
    if (halfWidth <= 0) return;

    if (el.scrollLeft >= halfWidth) {
      isProgrammaticWriteRef.current = true;
      el.scrollLeft -= halfWidth;
      floatPosRef.current = el.scrollLeft;
    } else if (el.scrollLeft <= 0) {
      isProgrammaticWriteRef.current = true;
      el.scrollLeft += halfWidth;
      floatPosRef.current = el.scrollLeft;
    }
  };

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
    };
    motionQuery.addEventListener('change', handleMotionChange);

    // Initialize just past zero (or keep cleanly wrappable) once layout settles
    floatPosRef.current = el.scrollLeft;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const node = viewportRef.current;
      const canAutoScroll =
        node &&
        !reducedMotion &&
        !isHoveredRef.current &&
        !isTouchActiveRef.current &&
        !isMouseDraggingRef.current &&
        now >= cooldownUntilRef.current;

      if (canAutoScroll && node) {
        const halfWidth = node.scrollWidth / 2;
        if (halfWidth > 0) {
          floatPosRef.current += AUTO_SCROLL_PX_PER_SEC * dt;
          if (floatPosRef.current >= halfWidth) {
            floatPosRef.current -= halfWidth;
          }
          isProgrammaticWriteRef.current = true;
          node.scrollLeft = floatPosRef.current;
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  // Desktop mouse drag-to-scroll listeners
  useEffect(() => {
    const handleWindowPointerMove = (e: globalThis.PointerEvent) => {
      if (!isMouseDraggingRef.current) return;
      const el = viewportRef.current;
      if (!el) return;

      const dx = e.clientX - dragOriginRef.current.x;
      if (Math.abs(dx) > DRAG_CLICK_THRESHOLD_PX) {
        suppressNextClickRef.current = true;
      }

      const halfWidth = el.scrollWidth / 2;
      let nextScroll = dragOriginRef.current.scrollLeft - dx;
      if (halfWidth > 0) {
        while (nextScroll >= halfWidth) {
          nextScroll -= halfWidth;
          dragOriginRef.current.scrollLeft -= halfWidth;
        }
        while (nextScroll <= 0) {
          nextScroll += halfWidth;
          dragOriginRef.current.scrollLeft += halfWidth;
        }
      }

      isProgrammaticWriteRef.current = true;
      el.scrollLeft = nextScroll;
      floatPosRef.current = el.scrollLeft;
    };

    const handleWindowPointerUp = () => {
      if (!isMouseDraggingRef.current) return;
      isMouseDraggingRef.current = false;
      setIsGrabbing(false);
      cooldownUntilRef.current = performance.now() + RESUME_DELAY_MS;
    };

    window.addEventListener('pointermove', handleWindowPointerMove);
    window.addEventListener('pointerup', handleWindowPointerUp);
    window.addEventListener('pointercancel', handleWindowPointerUp);
    return () => {
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', handleWindowPointerUp);
      window.removeEventListener('pointercancel', handleWindowPointerUp);
    };
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = viewportRef.current;
    if (!el) return;

    isMouseDraggingRef.current = true;
    suppressNextClickRef.current = false;
    setIsGrabbing(true);
    dragOriginRef.current = { x: e.clientX, scrollLeft: el.scrollLeft };
    cooldownUntilRef.current = performance.now() + RESUME_DELAY_MS;
  };

  const handleScroll = () => {
    const el = viewportRef.current;
    if (!el) return;

    if (isProgrammaticWriteRef.current) {
      isProgrammaticWriteRef.current = false;
      return;
    }

    wrapScrollPosition(el);
    floatPosRef.current = el.scrollLeft;
    cooldownUntilRef.current = performance.now() + RESUME_DELAY_MS;
  };

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    const el = viewportRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    // Allow leftward wheel/trackpad scroll even if currently parked near left edge
    if (halfWidth > 0 && el.scrollLeft <= 2 && e.deltaX < 0) {
      isProgrammaticWriteRef.current = true;
      el.scrollLeft = halfWidth + el.scrollLeft;
      floatPosRef.current = el.scrollLeft;
    }
    cooldownUntilRef.current = performance.now() + RESUME_DELAY_MS;
  };

  const handleClickCapture = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (suppressNextClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
      suppressNextClickRef.current = false;
    }
  };

  const renderPosterCard = (
    camp: (typeof FLAGSHIP_POSTERS)[number],
    keySuffix: string,
    isDuplicate = false,
  ) => (
    <button
      key={`${camp.id}-${keySuffix}`}
      type="button"
      onClick={() => onOpenDossier(camp.id)}
      tabIndex={isDuplicate ? -1 : 0}
      aria-hidden={isDuplicate ? true : undefined}
      className="group relative flex h-[340px] w-[260px] shrink-0 flex-col justify-end overflow-hidden rounded-2xl border border-[#E6E3DC] bg-[#1C2A2E] p-5 text-left shadow-sm transition-transform duration-300 hover:-translate-y-2 sm:h-[365px] sm:w-[290px] lg:w-[310px]"
    >
      {camp.photo ? (
        <img
          src={camp.photo}
          alt={isDuplicate ? '' : camp.brand}
          draggable={false}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-start bg-gradient-to-br from-[#3B1306] via-[#662209] to-[#1A130F] pt-14 text-center transition duration-500 group-hover:scale-105">
          <div className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(#FDE047_1px,transparent_1px)] [background-size:14px_14px]" />
          {camp.isStarGold && (
            <div className="relative z-10 inline-flex items-center gap-2 rounded-xl border border-amber-300/40 bg-black/45 px-4 py-2 backdrop-blur-xs">
              <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
                <path
                  d="M12 2l2.7 5.8 6.3.8-4.7 4.4 1.2 6.3L12 16.2l-5.5 3.1 1.2-6.3L3 8.6l6.3-.8L12 2z"
                  fill="#FBBF24"
                />
              </svg>
              <span className="font-display text-base font-extrabold tracking-wider text-amber-200">STAR GOLD</span>
            </div>
          )}
        </div>
      )}

      {/* Readability Scrim Over Poster Photography */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111A1D]/95 via-[#111A1D]/60 to-[#111A1D]/15" />

      <span className="absolute left-4 top-4 z-10 rounded-full border border-white/25 bg-[#111A1D]/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
        {camp.product}
      </span>

      <div className="relative z-10">
        <p className="font-display text-2xl font-black tracking-tight text-white sm:text-[1.7rem]">{camp.stat}</p>
        <h3 className="mt-1 font-display text-base font-bold text-white">{camp.brand}</h3>
        <p className="mt-1 text-xs leading-snug text-white/80">{camp.line}</p>

        <div className="mt-3.5 transition-all duration-300 md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#126B72] px-3.5 py-2 font-display text-xs font-bold text-white transition group-hover:bg-[#0D555B]">
            <span>Inspect Dossier</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </button>
  );

  return (
    <div
      ref={viewportRef}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        cooldownUntilRef.current = performance.now() + 250;
      }}
      onTouchStart={() => {
        isTouchActiveRef.current = true;
        cooldownUntilRef.current = performance.now() + RESUME_DELAY_MS;
      }}
      onTouchEnd={() => {
        isTouchActiveRef.current = false;
        cooldownUntilRef.current = performance.now() + RESUME_DELAY_MS;
      }}
      onTouchCancel={() => {
        isTouchActiveRef.current = false;
        cooldownUntilRef.current = performance.now() + RESUME_DELAY_MS;
      }}
      onPointerDown={handlePointerDown}
      onScroll={handleScroll}
      onWheel={handleWheel}
      onClickCapture={handleClickCapture}
      className={`campaign-reel-viewport relative mt-6 select-none overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [-webkit-overflow-scrolling:touch] ${
        isGrabbing ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      <div className="flex w-max gap-5 px-2">
        {FLAGSHIP_POSTERS.map((camp) => renderPosterCard(camp, 'primary', false))}
        {FLAGSHIP_POSTERS.map((camp) => renderPosterCard(camp, 'duplicate', true))}
      </div>
    </div>
  );
}
