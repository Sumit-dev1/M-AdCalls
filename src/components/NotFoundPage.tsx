import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { PageKey } from '../data/types';

interface NotFoundPageProps {
  onNavigate: (page: PageKey) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <section className="hero-sky-wash border-b hairline py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl rounded-2xl border hairline border-t-4 border-t-cobalt bg-surfaceWhite p-8 text-center card-soft sm:p-12">
          <span className="inline-block rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-3.5 py-1 font-mono text-xs font-semibold text-[#0E7490]">
            404 · Route Not Found
          </span>
          <h1 className="mt-4 font-serif text-3xl font-bold text-ink sm:text-5xl">
            That archive entry couldn’t be found.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-inkMuted sm:text-base">
            The requested URL does not match an active archive section. Return to the main showcase or jump directly to
            our verified campaigns and Chapter II venture.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0E7490] px-5 py-2.5 font-display text-sm font-semibold text-white transition hover:bg-charcoal"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return Home</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('partners')}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-sageBorder bg-sageMain px-5 py-2.5 font-display text-sm font-semibold text-ink transition hover:border-charcoal hover:bg-charcoal hover:text-paper"
            >
              <span>Browse 15 Campaigns</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('whats-new')}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#B9E2EC] bg-[#E4F4F8] px-5 py-2.5 font-display text-sm font-semibold text-[#0E7490] transition hover:bg-[#0E7490] hover:text-white"
            >
              <span>Explore Zerva AI</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
