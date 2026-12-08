import { Facebook, Linkedin, Twitter } from 'lucide-react';
import type { PageKey } from '../data/types';

interface FooterProps {
  onNavigate: (page: PageKey) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="overflow-x-clip border-t border-charcoalCard bg-charcoal py-10 text-xs text-paper/75">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            <img
              src="/assets/madcall-logo.png"
              alt="m-AdCall"
              className="h-8 w-auto bg-white px-2 py-1 rounded-sm object-contain"
              loading="lazy"
            />
            <span className="hidden text-paper/30 sm:inline">|</span>
            <span className="font-mono text-[11px] leading-relaxed">
              India’s Opt-In Mobile Video AdTech Pioneer · Est. 2012
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium sm:gap-5">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex min-h-[44px] items-center hover:text-limePulse md:min-h-0"
            >
              Technology
            </button>
            <button
              type="button"
              onClick={() => onNavigate('adcart')}
              className="inline-flex min-h-[44px] items-center hover:text-limePulse md:min-h-0"
            >
              Architecture
            </button>
            <button
              type="button"
              onClick={() => onNavigate('partners')}
              className="inline-flex min-h-[44px] items-center hover:text-limePulse md:min-h-0"
            >
              Campaigns &amp; 15 Cases
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex min-h-[44px] items-center hover:text-limePulse md:min-h-0"
            >
              About &amp; IP
            </button>
            <button
              type="button"
              onClick={() => onNavigate('whats-new')}
              className="inline-flex min-h-[44px] items-center gap-1.5 hover:text-limePulse md:min-h-0"
            >
              <span>What’s New (Zerva AI)</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('media')}
              className="inline-flex min-h-[44px] items-center hover:text-limePulse md:min-h-0"
            >
              Media
            </button>
            <button
              type="button"
              onClick={() => onNavigate('mwc')}
              className="inline-flex min-h-[44px] items-center hover:text-limePulse md:min-h-0"
            >
              MWC 15
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[44px] items-center hover:text-limePulse md:min-h-0"
            >
              Licensing &amp; Contact
            </button>
            <span className="hidden text-paper/25 sm:inline">|</span>
            <a
              href="https://www.facebook.com/madcalldigital"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="m-AdCall on Facebook"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md hover:text-tangerine md:h-auto md:w-auto"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/madcalldigital"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="m-AdCall on LinkedIn"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md hover:text-tangerine md:h-auto md:w-auto"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="https://twitter.com/madcalldigital"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="m-AdCall on Twitter"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md hover:text-tangerine md:h-auto md:w-auto"
            >
              <Twitter className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-2 text-[11px] leading-relaxed text-paper/60 sm:flex-row sm:items-center">
          <p className="min-w-0">
            <strong className="text-paper/85">M-AdCall Digital Media Private Limited</strong> · CIN:{' '}
            <span className="font-mono text-paper/80">U74300MP2012PTC028068</span> · Inc. Mar 26, 2012 · Indore, MP
          </p>
          <p className="lg:shrink-0">
            Legacy Archive &amp; IP Portfolio ·{' '}
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="underline decoration-white/25 hover:text-paper"
            >
              Full MCA Registry
            </button>
          </p>
        </div>
      </div>
    </footer>
  );
}
