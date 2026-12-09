import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import {
  MOBILE_CARD_CAROUSEL_ITEM_CLASS,
  MOBILE_CARD_CAROUSEL_TRACK_CLASS,
  MobileCarouselDots,
  useMobileCarousel,
} from '../components/MobileCarouselControls';
import { MWC_DATA } from '../data/companyData';

interface MwcSectionProps {
  onConnectPartnershipsDesk: () => void;
}

const MWC_HIGHLIGHTS = [
  { label: 'Booth Location', value: 'Hall 8 · Booth D25' },
  { label: 'Reach Cited', value: '3M+ Users' },
  { label: 'Monthly Volume', value: '45M/mo Views' },
  { label: 'GCC Expansion', value: 'Alquiyadia Alliance' },
];

export function MwcSection({ onConnectPartnershipsDesk }: MwcSectionProps) {
  const mwcContactsCarousel = useMobileCarousel<HTMLDivElement>(MWC_DATA.contacts.length);

  return (
    <section
      id="mwc"
      className="studio-dark-wash overflow-x-clip border-b border-charcoalCard py-12 text-paper sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* 1. Balanced Header */}
        <div className="mb-7 max-w-5xl">
          <span className="text-sm font-semibold text-teal-400">
            Mobile World Congress 2015 · Barcelona Showcase Archive
          </span>
          <h2
            className="mt-2 font-serif text-2xl font-bold leading-tight text-paper sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Mobile World Congress 2015 — Gulf &amp; UAE Expansion
          </h2>
        </div>

        {/* 2. Aligned 2-Column Layout (Zero Empty Dark Void) */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left Column */}
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            <div className="rounded-2xl border border-teal-400/20 bg-[#0d2227] p-4 shadow-xl">
              <div className="overflow-hidden rounded-xl bg-white/95 p-3 shadow-inner">
                <img
                  src={MWC_DATA.banner}
                  alt="MWC 2015 Barcelona — m-AdCall Hall 8 Booth D25"
                  loading="lazy"
                  className="w-full rounded-lg object-contain"
                />
              </div>
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="font-mono text-[11px] text-paper/80">{MWC_DATA.venueCaption}</span>
                <span className="rounded-full border border-teal-400/30 bg-teal-400/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-teal-300">
                  {MWC_DATA.boothPill}
                </span>
              </div>

              {/* Booth Highlights Strip Beneath Banner */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
                {MWC_HIGHLIGHTS.map((hl) => (
                  <div key={hl.label} className="rounded-lg border border-white/10 bg-[#102930] px-3 py-2">
                    <p className="font-mono text-[9.5px] uppercase tracking-wider text-teal-300/80">{hl.label}</p>
                    <p className="mt-0.5 font-display text-xs font-bold text-white">{hl.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {MWC_DATA.metrics.map((m) => (
                <div
                  key={m.label}
                  className="min-w-0 rounded-xl border border-white/10 border-t-2 border-t-teal-400/60 bg-[#10262b] p-3 text-left sm:p-4"
                >
                  <p className={`font-display text-base font-bold ${m.accentClass} tabular-nums sm:text-xl`}>
                    {m.value}
                  </p>
                  <p className="mt-1 text-[11px] leading-tight text-paper/75">{m.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="flex min-w-0 flex-col justify-between gap-5 lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#10262b]/80 p-5 sm:p-6">
              <p className="text-sm leading-relaxed text-paper/85 sm:text-base">
                Exhibited in Barcelona at <strong>Hall 8, Booth D25</strong> (March 2015) after winning IAMAI Digital
                Startup of the Year, announcing Gulf and UAE market expansion via Saudi Arabia’s{' '}
                <strong>Alquiyadia Advertising Group</strong>—citing <strong>3 million users</strong> and{' '}
                <strong>45 million monthly ad views</strong> at the event.
              </p>
              <div className="mt-4">
                <a
                  href={MWC_DATA.reportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-teal-400/35 bg-teal-400/10 px-4 py-2 text-xs font-semibold text-teal-300 transition hover:bg-teal-400 hover:text-slate-950 sm:w-auto md:min-h-0"
                >
                  <span>Read MWC / Eye of Riyadh Report ↗</span>
                </a>
              </div>
            </div>

            <div className="flex flex-1 flex-col">
              <div
                ref={mwcContactsCarousel.trackRef}
                onScroll={mwcContactsCarousel.handleScroll}
                className={`flex-1 ${MOBILE_CARD_CAROUSEL_TRACK_CLASS} md:grid md:grid-cols-2 md:items-stretch md:gap-4`}
              >
                {MWC_DATA.contacts.map((c) => (
                  <div
                    key={c.name}
                    className={`flex min-w-0 flex-col justify-between rounded-2xl border border-white/10 bg-[#10262b] p-5 transition hover:border-teal-400/35 ${MOBILE_CARD_CAROUSEL_ITEM_CLASS}`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-teal-400">
                          {c.deskLabel}
                        </p>
                      </div>
                      <div className="mt-3 flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-teal-400/30 bg-teal-500/15 font-display text-xs font-bold text-teal-300">
                          {c.initials}
                        </span>
                        <div className="min-w-0">
                          <h3 className="truncate font-display text-base font-bold text-white">{c.name}</h3>
                          <p className="text-xs text-paper/70">{c.role}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2 border-t border-white/10 pt-3.5 text-xs text-paper/85">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-paper/75">
                          <Phone className="h-3.5 w-3.5 shrink-0 text-teal-400/70" />
                          <span className="font-mono">{c.phone}</span>
                        </div>
                        <span className="inline-block rounded border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[9.5px] text-paper/60">
                          Archived 2015 Conference Contact
                        </span>
                      </div>

                      {c.email && c.emailHref ? (
                        <a
                          href={c.emailHref}
                          className="flex min-h-[32px] items-center gap-2 break-all transition hover:text-teal-300"
                        >
                          <Mail className="h-3.5 w-3.5 shrink-0 text-teal-400" />
                          <span className="underline decoration-teal-400/45 underline-offset-2">{c.email}</span>
                        </a>
                      ) : (
                        <div className="flex min-h-[32px] items-center gap-2 text-paper/80">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-400" />
                          <span>{c.venue}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <MobileCarouselDots
                count={MWC_DATA.contacts.length}
                activeIndex={mwcContactsCarousel.activeIndex}
                onSelect={mwcContactsCarousel.scrollToIndex}
                variant="dark"
                itemLabel="contact card"
                ariaLabel="MWC desk contacts pagination"
              />
            </div>
          </div>
        </div>

        {/* 3. Full-Width Bottom Partnerships & IP Callout Bar */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-teal-400/25 bg-gradient-to-r from-[#102a30] to-[#0d2126] p-5 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <h3 className="font-display text-base font-bold text-white">
              IP Licensing, Historical Alliances &amp; Founder Desk
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-paper/75">
              Connect directly regarding m-AdCall technology patents, carrier history, or archive materials.
            </p>
          </div>
          <button
            type="button"
            onClick={onConnectPartnershipsDesk}
            className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-teal-400 px-5 py-2.5 font-display text-xs font-semibold text-slate-950 transition hover:bg-teal-300 sm:w-auto md:min-h-0"
          >
            <span>Contact Founder &amp; IP Desk</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
