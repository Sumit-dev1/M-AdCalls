import { useEffect, useState } from 'react';
import { Award, ChevronDown, Facebook, Landmark, Layers, Linkedin } from 'lucide-react';
import { ClosingCtaStrip } from '../components/ClosingCtaStrip';
import {
  MOBILE_CAROUSEL_TRACK_CLASS,
  MobileCarouselDots,
  useMobileCarousel,
} from '../components/MobileCarouselControls';
import { FOUNDER_DIRECTORS, PEOPLE_DATA } from '../data/companyData';
import type { PageKey, PersonProfile } from '../data/types';

interface AboutSectionProps {
  onOpenProfile: (person: PersonProfile) => void;
  onNavigate?: (page: PageKey) => void;
  mcaRegistryTrigger?: number;
}

export function AboutSection({ onOpenProfile, onNavigate, mcaRegistryTrigger = 0 }: AboutSectionProps) {
  const [showGovernance, setShowGovernance] = useState(() =>
    typeof window !== 'undefined' ? window.location.hash.toLowerCase() === '#mca-registry' : false
  );
  const stageCarousel = useMobileCarousel<HTMLDivElement>(3);

  useEffect(() => {
    const checkHashAndExpand = () => {
      if (window.location.hash.toLowerCase() === '#mca-registry') {
        setShowGovernance(true);
        window.requestAnimationFrame(() => {
          document.getElementById('mca-registry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    };

    checkHashAndExpand();
    window.addEventListener('hashchange', checkHashAndExpand);
    return () => window.removeEventListener('hashchange', checkHashAndExpand);
  }, [mcaRegistryTrigger]);

  return (
    <section id="about" className="overflow-x-clip border-b hairline bg-sageAlt py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] space-y-10 px-4 sm:space-y-12 sm:px-6 lg:px-8">
        {/* 1. Full-Width Story Header + 2-Column Leadership & Metrics Split */}
        <div>
          <div className="max-w-3xl">
            <span className="text-sm font-semibold text-cobalt">About, Origin Timeline &amp; IP Portfolio</span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-5xl">
              Bootstrapped mobile adtech built on customer consent.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-inkMuted sm:text-base">
              Co-founded by <strong>Jay Kumar Jain</strong> and <strong>Vijay Kumar Jain</strong>,{' '}
              <strong>M-AdCall Digital Media Private Limited</strong> is an Indore-based mobile video advertising and
              instant-reward platform monetizing pre-call and pre-app screens through permission-based (“opt-in”)
              commercials. Bootstrapped without institutional dilution, it reached{' '}
              <strong>1M+ regular active users</strong>, <strong>7.6M engaged users</strong>,{' '}
              <strong>25M+/mo completed video ads</strong>, and over <strong>100M+ total HD video ads served</strong>{' '}
              across India.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Left Column: Side-by-Side Co-Founder Cards */}
            <div className="min-w-0 lg:col-span-6">
              <div className="grid h-full grid-cols-1 gap-4 sm:grid-cols-2">
                {PEOPLE_DATA.map((p) => (
                  <div
                    key={p.id}
                    className={`flex h-full min-w-0 flex-col justify-between rounded-xl border hairline border-t-[3px] ${p.accent} bg-surfaceWhite p-4 card-soft card-soft-hover sm:p-5`}
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <img
                          src={p.photo}
                          alt={`${p.name} — ${p.role}`}
                          loading="lazy"
                          className="h-12 w-12 shrink-0 rounded-full border-2 border-tangerine/70 object-cover object-top shadow-sm"
                        />
                        <div className="min-w-0">
                          <h3 className="truncate font-display text-base font-bold text-ink">{p.name}</h3>
                          <span className="block text-xs font-semibold text-cobalt">
                            {p.role} · DIN {p.din}
                          </span>
                        </div>
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-inkMuted sm:text-sm">{p.shortBio}</p>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t hairline pt-3">
                      <button
                        type="button"
                        onClick={() => onOpenProfile(p)}
                        className="inline-flex min-h-[44px] items-center text-xs font-semibold text-cobalt hover:underline md:min-h-0"
                      >
                        Executive Profile →
                      </button>
                      <div className="flex items-center gap-1.5">
                        {p.socials.map((s) => (
                          <a
                            key={s.label}
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${p.name} ${s.label}`}
                            className="flex h-10 w-10 items-center justify-center rounded-md border hairline text-inkMuted hover:border-charcoal hover:text-ink md:h-7 md:w-7"
                          >
                            {s.icon === 'linkedin' ? (
                              <Linkedin className="h-3.5 w-3.5" />
                            ) : (
                              <Facebook className="h-3.5 w-3.5" />
                            )}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Editorial Company & IP Milestone Card + Compact 2x2 Metrics */}
            <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-6">
              <div className="studio-dark-wash overflow-hidden rounded-xl border border-charcoalCard p-5 text-paper shadow-lg sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 font-mono text-[10.5px]">
                  <span className="font-semibold text-paper/85">INC. MARCH 26, 2012 · INDORE, MP</span>
                  <span className="rounded-full border border-teal-400/35 bg-teal-400/15 px-2.5 py-0.5 font-semibold text-limePulse">
                    SELF-FUNDED / BOOTSTRAPPED
                  </span>
                </div>

                <div className="mt-4">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-300">
                    Company &amp; IP Milestone Card
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-bold text-white sm:text-2xl">
                    M-AdCall Digital Media Private Limited
                  </h3>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                    <p className="font-mono text-[9.5px] uppercase tracking-wider text-paper/60">Corporate Identity</p>
                    <p className="mt-0.5 font-mono text-xs font-bold text-white">CIN: U74300MP2012PTC028068</p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                    <p className="font-mono text-[9.5px] uppercase tracking-wider text-paper/60">National Honors</p>
                    <p className="mt-0.5 font-display text-xs font-bold text-limePulse">
                      IAMAI 2015 Startup of the Year
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                    <p className="font-mono text-[9.5px] uppercase tracking-wider text-paper/60">Parent Ecosystem</p>
                    <p className="mt-0.5 font-display text-xs font-bold text-white">
                      Astute Systems 2005 VAS Roots
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                    <p className="font-mono text-[9.5px] uppercase tracking-wider text-paper/60">Global Showcase</p>
                    <p className="mt-0.5 font-display text-xs font-bold text-teal-300">
                      MWC 2015 Barcelona · Booth D25
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="min-w-0 rounded-xl border hairline border-t-[3px] border-t-cobalt bg-surfaceWhite p-3.5 card-soft">
                  <p className="font-display text-lg font-bold text-ink tabular-nums sm:text-xl">7.6M+</p>
                  <p className="mt-0.5 text-xs text-inkMuted">Engaged Users</p>
                </div>
                <div className="min-w-0 rounded-xl border hairline border-t-[3px] border-t-limePulse bg-surfaceWhite p-3.5 card-soft">
                  <p className="font-display text-lg font-bold text-ink tabular-nums sm:text-xl">1M+</p>
                  <p className="mt-0.5 text-xs text-inkMuted">Regular Active</p>
                </div>
                <div className="min-w-0 rounded-xl border hairline border-t-[3px] border-t-tangerine bg-surfaceWhite p-3.5 card-soft">
                  <p className="font-display text-lg font-bold text-ink tabular-nums sm:text-xl">25M+/mo</p>
                  <p className="mt-0.5 text-xs text-inkMuted">Peak Ads</p>
                </div>
                <div className="min-w-0 rounded-xl border hairline border-t-[3px] border-t-[#EAB308] bg-surfaceWhite p-3.5 card-soft">
                  <p className="font-display text-lg font-bold text-cobalt tabular-nums sm:text-xl">100M+</p>
                  <p className="mt-0.5 text-xs text-inkMuted">HD Ads Served</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Origin & Timeline Clarification */}
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-cobalt">
              Origin &amp; Timeline Clarification (2003–2005 vs. 2012)
            </span>
            <span className="font-mono text-[11px] text-inkMuted">ROC Gwalior Filings · Three Milestones</span>
          </div>

          <div
            ref={stageCarousel.trackRef}
            onScroll={stageCarousel.handleScroll}
            className={`${MOBILE_CAROUSEL_TRACK_CLASS} md:grid md:grid-cols-3 md:gap-4`}
          >
            <div className="flex w-[82vw] max-w-[320px] shrink-0 snap-center min-w-0 flex-col rounded-xl border hairline border-t-[3px] border-t-tangerine bg-surfaceWhite p-5 card-soft md:w-auto md:max-w-none md:shrink">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-[#E4F4F8] px-2.5 py-0.5 font-mono text-[11px] font-bold text-cobalt">
                  STAGE 1 · 1998 / EARLY 2005
                </span>
                <Layers className="h-4 w-4 shrink-0 text-cobalt" />
              </div>
              <h3 className="mt-3 font-display text-base font-bold text-ink">Parent VAS Roots</h3>
              <p className="mt-2 text-xs leading-relaxed text-inkMuted sm:text-sm">
                <strong>Astute Systems Technology Pvt. Ltd.</strong> in Indore (<strong>₹1.35 crore</strong> paid-up
                capital; mobile VAS operations from early <strong>2005</strong> under a <strong>1998</strong>{' '}
                registration) built On-Device Portals for <strong>8+ telcos</strong> with{' '}
                <strong>16M registered users</strong> across Tata DoCoMo, MTS, and PT Bakrie.
              </p>
            </div>

            <div className="flex w-[82vw] max-w-[320px] shrink-0 snap-center min-w-0 flex-col rounded-xl border hairline border-t-[3px] border-t-cobalt bg-surfaceWhite p-5 card-soft md:w-auto md:max-w-none md:shrink">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-[#E4F4F8] px-2.5 py-0.5 font-mono text-[11px] font-bold text-cobalt">
                  STAGE 2 · MARCH 26, 2012
                </span>
                <Landmark className="h-4 w-4 shrink-0 text-cobalt" />
              </div>
              <h3 className="mt-3 font-display text-base font-bold text-ink">Incorporation</h3>
              <p className="mt-2 text-xs leading-relaxed text-inkMuted sm:text-sm">
                Formal incorporation of <strong>M-AdCall Digital Media Private Limited</strong> at ROC Gwalior (
                <span className="font-mono text-xs text-ink">CIN: U74300MP2012PTC028068</span>), incubated from the
                Astute Systems mobile ecosystem.
              </p>
            </div>

            <div className="flex w-[82vw] max-w-[320px] shrink-0 snap-center min-w-0 flex-col rounded-xl border hairline border-t-[3px] border-t-limePulse bg-surfaceWhite p-5 card-soft md:w-auto md:max-w-none md:shrink">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-[#E2F7EE] px-2.5 py-0.5 font-mono text-[11px] font-bold text-cobalt">
                  STAGE 3 · 2014–2015
                </span>
                <Award className="h-4 w-4 shrink-0 text-cobalt" />
              </div>
              <h3 className="mt-3 font-display text-base font-bold text-ink">Scale &amp; Recognition</h3>
              <p className="mt-2 text-xs leading-relaxed text-inkMuted sm:text-sm">
                Reached <strong>7.6M engaged users</strong> (<strong>1M+ active</strong>),{' '}
                <strong>25M+/mo peak completed ads</strong>, <strong>100M+ HD ads served</strong> across India, and{' '}
                <strong>IAMAI Startup of the Year</strong> honors.
              </p>
            </div>
          </div>
          <MobileCarouselDots
            count={3}
            activeIndex={stageCarousel.activeIndex}
            onSelect={stageCarousel.scrollToIndex}
            ariaLabel="Origin stages pagination"
          />
        </div>

        {/* 3. IAMAI 2015 Award Feature Card */}
        <div className="grid grid-cols-1 items-center gap-6 overflow-hidden rounded-xl border hairline bg-surfaceWhite p-5 card-soft sm:p-7 md:grid-cols-12">
          <div className="min-w-0 md:col-span-6 lg:col-span-6">
            <img
              src="/assets/banners/iamai-award.jpg"
              alt="IAMAI 5th India Digital Awards — Digital Startup of the Year"
              loading="lazy"
              className="w-full rounded-lg border hairline object-contain"
            />
          </div>
          <div className="min-w-0 md:col-span-6 lg:col-span-6">
            <span className="inline-block rounded-full border border-[#F3DFA2] bg-[#FEF3C7] px-3 py-0.5 text-xs font-semibold text-ink">
              IAMAI Recognition · Jan 2015
            </span>
            <h3 className="mt-3 font-serif text-2xl font-bold text-ink sm:text-3xl">
              Digital Startup of the Year — 5th India Digital Awards
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-inkMuted">
              Awarded top honors during the IAMAI India Digital Summit, where co-founder{' '}
              <strong>Jay Kumar Jain</strong> credited partners Micromax and Tata DoCoMo while reporting{' '}
              <strong>1M+ regular users</strong> and <strong>25M+ monthly completed video ads</strong> (over{' '}
              <strong>100M total HD ads served</strong>).
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href="https://m.economictimes.com/small-biz/startups/m-adcall-wins-digital-startup-of-the-year-award/articleshow/45967322.cms"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-paper transition hover:bg-tangerine hover:text-ink sm:w-auto md:min-h-0"
              >
                <span>The Economic Times ↗</span>
              </a>
              <a
                href="https://www.businesswireindia.com/news/news-details/m-adcall-wins-digital-startup-year-atiamais-5th-india-digital-aw/42326"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border hairline bg-sageMain px-4 py-2 text-xs font-semibold text-ink transition hover:border-charcoal sm:w-auto md:min-h-0"
              >
                <span>Business Wire India ↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* 4. Corporate Governance & Board of Directors (Auto-expands on #mca-registry deep link) */}
        <div
          id="mca-registry"
          className="scroll-mt-24 overflow-hidden rounded-xl border hairline border-t-4 border-t-cobalt bg-surfaceWhite card-soft"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b hairline bg-[#F4F0E6] px-4 py-4 sm:px-8">
            <div className="min-w-0">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cobalt">
                Ministry of Corporate Affairs Filings · ROC Gwalior
              </span>
              <h3 className="mt-0.5 font-serif text-xl font-bold text-ink sm:text-2xl">
                Corporate Registry &amp; Board of Directors
              </h3>
            </div>
            <button
              type="button"
              aria-expanded={showGovernance}
              onClick={() => setShowGovernance((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border hairline bg-surfaceWhite px-4 py-2 text-xs font-semibold text-ink transition hover:border-charcoal md:min-h-0"
            >
              <span>{showGovernance ? 'Collapse Registry' : 'Show Registry'}</span>
              <ChevronDown
                className="h-4 w-4 transition-transform"
                style={{ transform: showGovernance ? 'rotate(180deg)' : 'rotate(0deg)' }}
              />
            </button>
          </div>

          {showGovernance && (
            <div className="space-y-6 p-4 sm:p-8">
              <div className="grid grid-cols-1 gap-3 rounded-xl border hairline bg-sageMain/75 p-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase text-cobalt">CIN &amp; ROC</p>
                  <p className="mt-1 font-mono font-semibold text-ink">U74300MP2012PTC028068</p>
                  <p className="mt-0.5 text-inkMuted">ROC Gwalior · Inc. Mar 26, 2012</p>
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase text-cobalt">Classification</p>
                  <p className="mt-1 font-semibold text-ink">NIC 74300 (Advertising)</p>
                  <p className="mt-0.5 text-inkMuted">Unlisted Private Limited</p>
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase text-cobalt">Share Capital</p>
                  <p className="mt-1 font-semibold text-ink">₹10,00,000 (₹10 lakh)</p>
                  <p className="mt-0.5 text-inkMuted">Authorized &amp; Paid-up · Self-funded</p>
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase text-cobalt">Registered Office</p>
                  <p className="mt-1 font-semibold text-ink">88, Jaora Compound</p>
                  <p className="mt-0.5 text-inkMuted">Indore, MP – 452001</p>
                </div>
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-cobalt">
                    Board of Directors (2 Members)
                  </h4>
                  <span className="font-mono text-[11px] text-inkMuted">DIN Registry · MCA Verified</span>
                </div>
                <div className="mt-4 w-full overflow-x-auto rounded-lg border hairline">
                  <table className="w-full min-w-[560px] text-left text-xs sm:text-sm">
                    <thead className="border-b hairline bg-sageMain font-display text-xs uppercase text-inkMuted">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Director Name</th>
                        <th className="px-4 py-3 font-semibold">Designation</th>
                        <th className="px-4 py-3 font-semibold">DIN</th>
                        <th className="px-4 py-3 font-semibold">Appointed</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-sageBorder bg-surfaceWhite text-ink">
                      {FOUNDER_DIRECTORS.map((d) => (
                        <tr key={d.din} className="hover:bg-sageMain/50">
                          <td className="px-4 py-2.5 font-medium text-ink">{d.name}</td>
                          <td className="px-4 py-2.5 text-inkMuted">{d.role}</td>
                          <td className="px-4 py-2.5 font-mono text-xs text-cobalt">{d.din}</td>
                          <td className="px-4 py-2.5 text-xs text-inkMuted whitespace-nowrap">{d.appointed}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 5. Closing Contextual CTA Strip */}
        <ClosingCtaStrip
          eyebrow="Chapter I Archive → Chapter II Venture"
          title="Explore Zerva AI or Connect With Founding Leadership."
          description="See how the founding team applies m-AdCall's constrained-bandwidth systems discipline to Zerva AI today, or inquire directly regarding historical IP and governance."
          primaryAction={{
            label: 'Explore Zerva AI',
            href: 'https://zerva-ai.pages.dev',
            external: true,
          }}
          secondaryAction={{
            label: 'Contact Founders',
            onClick: () => onNavigate?.('contact'),
          }}
        />
      </div>
    </section>
  );
}
