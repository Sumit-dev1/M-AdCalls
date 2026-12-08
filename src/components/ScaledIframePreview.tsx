import { useEffect, useRef, useState } from 'react';

const DESKTOP_W = 1280;
const DESKTOP_H = 800;

interface ScaledIframePreviewProps {
  targetUrl: string;
  title: string;
  fallbackImgUrl?: string;
  fallbackTitle: string;
  fallbackSubtitle: string;
  ctaLabel: string;
  interactive: boolean;
}

export function ScaledIframePreview({
  targetUrl,
  title,
  fallbackImgUrl,
  fallbackTitle,
  fallbackSubtitle,
  ctaLabel,
  interactive,
}: ScaledIframePreviewProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.45);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const measure = () => {
      const w = el.clientWidth || el.getBoundingClientRect().width || 0;
      if (w > 0) setScale(w / DESKTOP_W);
    };

    measure();
    if (typeof ResizeObserver === 'function') {
      const obs = new ResizeObserver(() => measure());
      obs.observe(el);
      return () => obs.disconnect();
    }
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [targetUrl]);

  return (
    <div ref={wrapRef} className="relative w-full overflow-hidden bg-[#F7F4EC]" style={{ aspectRatio: '16 / 10' }}>
      {/* Editorial Fallback / Poster Layer */}
      <div className="absolute inset-0 z-0">
        {fallbackImgUrl ? (
          <>
            <img src={fallbackImgUrl} alt={title} className="h-full w-full object-cover object-top" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/65 via-transparent to-transparent" />
            <div className="absolute bottom-3 right-3 z-20">
              <a
                href={targetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-surfaceWhite/95 px-3 py-1.5 font-display text-xs font-semibold text-[#0E7490] shadow-md transition hover:bg-[#0E7490] hover:text-white"
              >
                <span>{ctaLabel} ↗</span>
              </a>
            </div>
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#F7F4EC] p-6 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-3 py-1 font-mono text-[10.5px] font-semibold text-[#0E7490]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0E7490]" />
              {fallbackTitle}
            </span>
            <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-inkMuted sm:text-sm">{fallbackSubtitle}</p>
            <a
              href={targetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0E7490] px-4 py-2 font-display text-xs font-semibold text-white transition hover:bg-charcoal"
            >
              <span>{ctaLabel} ↗</span>
            </a>
          </div>
        )}
      </div>

      {/* Live Scaled Desktop Iframe */}
      <iframe
        key={targetUrl}
        src={targetUrl}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className={`absolute top-0 left-0 z-10 border-0 bg-transparent ${
          interactive ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        style={{
          width: `${DESKTOP_W}px`,
          height: `${DESKTOP_H}px`,
          transformOrigin: 'top left',
          transform: `scale(${scale})`,
        }}
      />
    </div>
  );
}
