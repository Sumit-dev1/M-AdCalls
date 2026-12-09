import { Facebook, Linkedin, Twitter } from 'lucide-react';
import type { PageKey } from '../data/types';

interface FooterProps {
  onNavigate: (page: PageKey, opts?: { scrollToId?: string; hash?: string }) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="overflow-x-clip border-t border-[#1A3B42] bg-[#0F282D] py-10 text-xs text-paper/80">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            {/* Transparent knockout white SVG logo mark (eliminates white rectangular box on dark footer) */}
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="m-AdCall Home"
              className="inline-flex items-center gap-2 text-left transition hover:opacity-90"
            >
              <svg
                width="132"
                height="30"
                viewBox="0 0 132 30"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-auto shrink-0"
                aria-hidden="true"
              >
                <rect x="1" y="3" width="24" height="24" rx="6" stroke="#5EDBB1" strokeWidth="1.75" />
                <path
                  d="M8.5 19.5V11.5C8.5 10.6716 9.17157 10 10 10H10.5C11.15 10 11.73 10.42 11.94 11.03L13 14.2L14.06 11.03C14.27 10.42 14.85 10 15.5 10H16C16.8284 10 17.5 10.6716 17.5 11.5V19.5"
                  stroke="#FAF8F4"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="21" cy="7" r="2.25" fill="#5EDBB1" />
                <text
                  x="33"
                  y="20.5"
                  fill="#FAF8F4"
                  fontFamily="Fraunces, Georgia, serif"
                  fontSize="18"
                  fontWeight="700"
                  letterSpacing="-0.02em"
                >
                  m-AdCall
                </text>
              </svg>
            </button>
            <span className="hidden text-paper/30 sm:inline">|</span>
            <span className="font-mono text-[11px] leading-relaxed">
              India’s Opt-In Mobile Video AdTech Pioneer · Est. 2012
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium sm:gap-5">
            <button
              type="button"
              onClick={() => onNavigate('whats-new')}
              className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-white hover:text-limePulse md:min-h-0"
            >
              <span>Zerva AI</span>
              <span className="h-1.5 w-1.5 rounded-full bg-limePulse" />
            </button>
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
            <a
              href="/about#mca-registry"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about', { scrollToId: 'mca-registry', hash: 'mca-registry' });
              }}
              className="underline decoration-white/25 hover:text-paper"
            >
              Full MCA Registry
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
