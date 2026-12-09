import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const MOBILE_CAROUSEL_TRACK_CLASS =
  'flex flex-nowrap items-stretch gap-4 overflow-x-auto overscroll-x-contain touch-pan-x touch-pan-y snap-x snap-mandatory -mx-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [-webkit-overflow-scrolling:touch] md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:overscroll-auto md:touch-auto md:snap-none';

export const MOBILE_CARD_CAROUSEL_TRACK_CLASS =
  'flex flex-nowrap items-stretch gap-[14px] overflow-x-auto overscroll-x-contain touch-pan-x touch-pan-y snap-x snap-mandatory -mx-4 px-4 scroll-px-4 py-2 sm:-mx-6 sm:px-6 sm:scroll-px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [-webkit-overflow-scrolling:touch] md:mx-0 md:px-0 md:scroll-px-0 md:py-0 md:overflow-visible md:overscroll-auto md:touch-auto md:snap-none';

export const MOBILE_CAROUSEL_CARD_CLASS = 'w-[82vw] max-w-[320px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink';

export const MOBILE_CARD_CAROUSEL_ITEM_CLASS =
  'flex-none w-[84%] max-w-[320px] snap-center md:flex-auto md:w-auto md:max-w-none';

export const MOBILE_LOGO_CAROUSEL_ITEM_CLASS =
  'flex-none w-[56%] max-w-[200px] snap-center md:flex-auto md:w-auto md:max-w-none';

/**
 * Tracks horizontal scroll-snap position for mobile step carousels and scrolls cleanly to a target index.
 */
export function useMobileCarousel<T extends HTMLElement>(itemCount: number, resetKey?: string | number) {
  const trackRef = useRef<T | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
    if (trackRef.current && window.innerWidth < 768) {
      trackRef.current.scrollTo({ left: 0 });
    }
  }, [itemCount, resetKey]);

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track || itemCount <= 1) return;

    const children = track.children;
    if (!children.length) return;

    const viewportCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    for (let i = 0; i < children.length; i++) {
      const child = children[i] as HTMLElement;
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const distance = Math.abs(childCenter - viewportCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = i;
      }
    }

    setActiveIndex(closestIdx);
  }, [itemCount]);

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[index] as HTMLElement | undefined;
    if (!child) return;

    const targetLeft = Math.max(0, child.offsetLeft - (track.clientWidth - child.offsetWidth) / 2);
    track.scrollTo({ left: targetLeft, behavior: 'smooth' });
    setActiveIndex(index);
  }, []);

  return { trackRef, activeIndex, handleScroll, scrollToIndex };
}

interface MobileCarouselDotsProps {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  ariaLabel?: string;
  itemLabel?: string;
  variant?: 'light' | 'dark';
}

/**
 * Compact mobile-only pagination dots synced with horizontal scroll-snap step carousels.
 */
export function MobileCarouselDots({
  count,
  activeIndex,
  onSelect,
  ariaLabel = 'Carousel pagination',
  itemLabel = 'step',
  variant = 'light',
}: MobileCarouselDotsProps) {
  if (count <= 1) return null;

  const activeDotClass = variant === 'dark' ? 'w-5 bg-limePulse' : 'w-5 bg-[#0E7490]';
  const inactiveDotClass =
    variant === 'dark' ? 'w-1.5 bg-white/25 hover:bg-white/45' : 'w-1.5 bg-sageBorder hover:bg-charcoal/40';

  return (
    <div className="mt-2 flex items-center justify-center gap-1 md:hidden" role="group" aria-label={ariaLabel}>
      {Array.from({ length: count }).map((_, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={idx}
            type="button"
            onClick={() => onSelect(idx)}
            aria-label={`Go to ${itemLabel} ${idx + 1} of ${count}`}
            aria-current={isActive ? 'true' : undefined}
            className="flex min-h-[28px] min-w-[20px] items-center justify-center p-1"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-200 ${
                isActive ? activeDotClass : inactiveDotClass
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}

interface MobileCarouselCounterControlsProps {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  ariaLabel?: string;
  itemLabel?: string;
}

/**
 * Compact mobile-only counter pill + Prev/Next navigation buttons for multi-card carousels (> 6 items).
 */
export function MobileCarouselCounterControls({
  count,
  activeIndex,
  onSelect,
  ariaLabel = 'Carousel navigation',
  itemLabel = 'item',
}: MobileCarouselCounterControlsProps) {
  if (count <= 1) return null;

  const clampedIndex = Math.min(Math.max(activeIndex, 0), count - 1);

  return (
    <div className="mt-3 flex items-center justify-between gap-3 md:hidden" role="group" aria-label={ariaLabel}>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-3 py-1 font-mono text-xs font-semibold tabular-nums text-[#0E7490]">
        <span>{clampedIndex + 1}</span>
        <span className="text-[#0E7490]/60">/</span>
        <span>{count}</span>
      </span>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onSelect(Math.max(0, clampedIndex - 1))}
          disabled={clampedIndex === 0}
          aria-label={`Previous ${itemLabel}`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border hairline bg-surfaceWhite text-ink shadow-xs transition hover:border-[#0E7490] hover:text-[#0E7490] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onSelect(Math.min(count - 1, clampedIndex + 1))}
          disabled={clampedIndex >= count - 1}
          aria-label={`Next ${itemLabel}`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border hairline bg-surfaceWhite text-ink shadow-xs transition hover:border-[#0E7490] hover:text-[#0E7490] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
