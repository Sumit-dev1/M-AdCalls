import { useEffect, useState } from 'react';
import { ArrowDownRight, Check } from 'lucide-react';
import {
  MOBILE_CARD_CAROUSEL_ITEM_CLASS,
  MOBILE_CARD_CAROUSEL_TRACK_CLASS,
  MobileCarouselDots,
  useMobileCarousel,
} from '../components/MobileCarouselControls';
import {
  AD_CART_PORTFOLIO_EXAMPLES,
  BUYING_MODELS,
  INVENTORY_PLACEMENTS,
  MODEL_NAMES,
  TELEMETRY_BUNDLES,
} from '../data/architectureData';
import type { ModelKey } from '../data/types';

interface ArchitectureSectionProps {
  onOpenDossier: (campaignId: string) => void;
  onTransferSpec: (briefText: string) => void;
}

export function ArchitectureSection({ onOpenDossier, onTransferSpec }: ArchitectureSectionProps) {
  const [activeModel, setActiveModel] = useState<ModelKey>('CPV');
  const [placements, setPlacements] = useState<string[]>(() =>
    INVENTORY_PLACEMENTS.filter((o) => o.defaultChecked).map((o) => o.value)
  );
  const [addons, setAddons] = useState<string[]>(() =>
    TELEMETRY_BUNDLES.filter((o) => o.defaultChecked).map((o) => o.value)
  );
  const [specConfirmed, setSpecConfirmed] = useState(false);
  const settlementCarousel = useMobileCarousel<HTMLDivElement>(BUYING_MODELS.length);

  useEffect(() => {
    if (!specConfirmed) return;
    const t = window.setTimeout(() => setSpecConfirmed(false), 2200);
    return () => window.clearTimeout(t);
  }, [specConfirmed]);

  const toggleItem = (list: string[], value: string, setter: (next: string[]) => void) => {
    setter(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
  };

  const handleTransfer = () => {
    const briefText =
      `Settlement Model: ${MODEL_NAMES[activeModel]}` +
      `\nTouchpoints Modeled (${placements.length}): ${placements.join(', ') || 'Custom Selection'}` +
      `\nTelemetry & Benchmarks (${addons.length}): ${addons.join(', ') || 'Standard Delivery'}`;
    setSpecConfirmed(true);
    onTransferSpec(briefText);
  };

  return (
    <section
      id="ad-cart"
      className="studio-dark-wash relative overflow-hidden border-b border-charcoalCard py-12 text-paper sm:py-16 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold text-limePulse">
            Ad &amp; Reward Architecture · Interactive Economics Simulator
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-paper sm:text-5xl">
            Attention-backed monetization &amp; reward logic.
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-paper/75">
            Inspect how m-AdCall structured its four outcome-linked settlement models (CPV, CPVV, CPC, and Reward
            Points), 3–5 ads/day caller frequency capping, and carrier telemetry across pre-4G networks.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="min-w-0 lg:col-span-8">
            <div>
              <div className="mb-3 flex items-center justify-between gap-2 whitespace-nowrap">
                <span className="min-w-0 truncate text-xs font-semibold uppercase tracking-wider text-teal-400">
                  STEP 01 · SELECT SETTLEMENT MODEL
                </span>
                <span className="shrink-0 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] font-medium text-paper/75">
                  System Model
                </span>
              </div>

              <div
                ref={settlementCarousel.trackRef}
                onScroll={settlementCarousel.handleScroll}
                className={`${MOBILE_CARD_CAROUSEL_TRACK_CLASS} md:grid md:grid-cols-2 md:gap-4`}
              >
                {BUYING_MODELS.map((m) => {
                  const sel = m.key === activeModel;
                  return (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setActiveModel(m.key)}
                      className={
                        sel
                          ? `flex min-w-0 flex-col justify-between rounded-xl border-2 border-limePulse bg-[#1B3B48] p-5 text-left shadow-md ring-1 ring-limePulse/30 transition ${MOBILE_CARD_CAROUSEL_ITEM_CLASS}`
                          : `flex min-w-0 flex-col justify-between rounded-xl border border-white/12 bg-charcoalCard/85 p-5 text-left transition hover:border-white/30 hover:bg-charcoalCard ${MOBILE_CARD_CAROUSEL_ITEM_CLASS}`
                      }
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2">
                            <span
                              className={
                                sel
                                  ? 'flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-limePulse bg-limePulse/20'
                                  : 'flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-white/35 bg-transparent'
                              }
                            >
                              <span
                                className={`h-2 w-2 rounded-full ${sel ? 'bg-limePulse' : 'bg-transparent'}`}
                              />
                            </span>
                            <span
                              className={
                                sel
                                  ? 'rounded-md bg-limePulse px-2.5 py-0.5 font-semibold text-ink'
                                  : 'rounded-md bg-white/10 px-2.5 py-0.5 font-semibold text-paper'
                              }
                            >
                              {m.badgeLabel}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span
                              className={
                                sel
                                  ? 'rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-medium text-paper/90'
                                  : 'rounded-full border border-white/12 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-paper/70'
                              }
                            >
                              {m.goal}
                            </span>
                            <span className={sel ? 'font-semibold text-limePulse' : 'text-paper/50'}>
                              {sel ? 'Selected' : 'Choose'}
                            </span>
                          </div>
                        </div>
                        <h3 className="mt-3 font-display text-lg font-bold text-paper">{m.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-paper/75">{m.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
              <MobileCarouselDots
                count={BUYING_MODELS.length}
                activeIndex={settlementCarousel.activeIndex}
                onSelect={settlementCarousel.scrollToIndex}
                variant="dark"
                itemLabel="settlement model"
                ariaLabel="Settlement model cards pagination"
              />
            </div>

            {/* Step 02 & Step 03 */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="min-w-0 rounded-xl border border-white/12 bg-charcoalCard p-5">
                <div className="flex items-center justify-between gap-2 whitespace-nowrap">
                  <span className="min-w-0 truncate text-[11px] font-semibold uppercase tracking-wider text-limePulse sm:text-xs">
                    STEP 02 · TOUCHPOINT PLACEMENT LAYER
                  </span>
                  <span className="shrink-0 rounded-full border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-paper/70">
                    Multi-Select
                  </span>
                </div>
                <div className="mt-4 space-y-2.5 text-sm">
                  {INVENTORY_PLACEMENTS.map((opt) => {
                    const checked = placements.includes(opt.value);
                    return (
                      <label
                        key={opt.value}
                        className={
                          checked
                            ? 'flex min-h-[44px] cursor-pointer items-start gap-3 rounded-lg border border-limePulse/45 bg-[#1B3B48]/70 p-3 transition hover:border-limePulse/70'
                            : 'flex min-h-[44px] cursor-pointer items-start gap-3 rounded-lg border border-white/10 bg-black/20 p-3 transition hover:border-white/30'
                        }
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={checked}
                          onChange={() => toggleItem(placements, opt.value, setPlacements)}
                        />
                        <span
                          className={
                            checked
                              ? 'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-limePulse bg-limePulse text-ink transition'
                              : 'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-white/35 bg-transparent text-transparent transition'
                          }
                        >
                          <Check className={`h-3.5 w-3.5 ${checked ? '' : 'opacity-0'}`} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-display text-sm font-semibold text-paper">{opt.title}</span>
                          <span className="mt-0.5 block text-xs text-paper/65">{opt.desc}</span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="min-w-0 rounded-xl border border-white/12 bg-charcoalCard p-5">
                <div className="flex items-center justify-between gap-2 whitespace-nowrap">
                  <span className="min-w-0 truncate text-[11px] font-semibold uppercase tracking-wider text-tangerine sm:text-xs">
                    STEP 03 · TELEMETRY &amp; BENCHMARKS
                  </span>
                  <span className="shrink-0 rounded-full border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-paper/70">
                    Multi-Select
                  </span>
                </div>
                <div className="mt-4 space-y-2.5 text-sm">
                  {TELEMETRY_BUNDLES.map((opt) => {
                    const checked = addons.includes(opt.value);
                    return (
                      <label
                        key={opt.value}
                        className={
                          checked
                            ? 'flex min-h-[44px] cursor-pointer items-start gap-3 rounded-lg border border-tangerine/45 bg-[#1B3B48]/70 p-3 transition hover:border-tangerine/70'
                            : 'flex min-h-[44px] cursor-pointer items-start gap-3 rounded-lg border border-white/10 bg-black/20 p-3 transition hover:border-white/30'
                        }
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={checked}
                          onChange={() => toggleItem(addons, opt.value, setAddons)}
                        />
                        <span
                          className={
                            checked
                              ? 'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-tangerine bg-tangerine text-ink transition'
                              : 'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-white/35 bg-transparent text-transparent transition'
                          }
                        >
                          <Check className={`h-3.5 w-3.5 ${checked ? '' : 'opacity-0'}`} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-display text-sm font-semibold text-paper">{opt.title}</span>
                          <span className="mt-0.5 block text-xs text-paper/65">{opt.desc}</span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Dynamic Related Portfolio Examples */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-5 text-xs sm:gap-3">
              <span className="w-full font-semibold text-paper/75 sm:w-auto">Related Portfolio Examples:</span>
              {AD_CART_PORTFOLIO_EXAMPLES.map((ex) => {
                const isMatch = ex.models.includes(activeModel);
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => onOpenDossier(ex.id)}
                    className={
                      isMatch
                        ? 'inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-limePulse bg-limePulse/15 px-3.5 py-2 font-semibold text-limePulse ring-1 ring-limePulse/35 transition hover:border-limePulse md:min-h-0 md:px-3.5 md:py-1.5'
                        : 'inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-2 font-medium text-paper transition hover:border-limePulse hover:text-limePulse md:min-h-0 md:px-3.5 md:py-1.5'
                    }
                  >
                    <span>{ex.label}</span>
                    {isMatch && (
                      <span className="rounded bg-limePulse px-1.5 py-0.5 font-mono text-[9px] font-bold text-ink">
                        {activeModel === 'Reward Points' ? 'Rewards Match' : `${activeModel} Match`}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Sticky Architecture Spec Summary */}
          <div className="min-w-0 lg:col-span-4 lg:sticky lg:top-24">
            <div className="mb-3 flex items-center justify-between gap-2 whitespace-nowrap">
              <span className="min-w-0 truncate text-xs font-semibold uppercase tracking-wider text-teal-400">
                SYSTEM SPEC · ARCHITECTURE SUMMARY
              </span>
              <span className="shrink-0 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] font-medium text-paper/75">
                Simulated
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-teal-400/25 border-t-2 border-t-teal-400 bg-[#10252a] p-5 text-white shadow-xl sm:p-6">
              <div className="border-b border-white/10 pb-3.5">
                <span className="font-display text-base font-bold text-white">Architecture Spec Summary</span>
                <p className="font-mono text-[10px] uppercase tracking-wider text-teal-300">
                  3–5 Ads/Day Cap · Pre-4G Settlement
                </p>
              </div>

              <div className="text-sm">
                <div className="border-b border-dashed border-white/15 py-3.5">
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-slate-400">Settlement Model</p>
                    <span className="rounded-full border border-teal-400/25 bg-teal-500/15 px-2.5 py-0.5 text-[11px] font-medium text-teal-300">
                      Configured
                    </span>
                  </div>
                  <span className="inline-flex items-center rounded-lg border border-teal-400/30 bg-teal-400/15 px-3 py-1.5 text-xs font-semibold text-teal-200">
                    {MODEL_NAMES[activeModel]}
                  </span>
                </div>

                <div className="border-b border-dashed border-white/15 py-3.5">
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-slate-400">Touchpoints Modeled</p>
                    <span className="rounded-full border border-teal-400/25 bg-teal-500/15 px-2.5 py-0.5 text-[11px] font-medium text-teal-300">
                      {placements.length} selected
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {placements.length > 0 ? (
                      placements.map((p) => (
                        <span
                          key={p}
                          className="inline-flex items-center rounded-lg border border-teal-400/30 bg-teal-400/15 px-3 py-1.5 text-xs font-semibold text-teal-200"
                        >
                          {p}
                        </span>
                      ))
                    ) : (
                      <span className="inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-400">
                        None selected
                      </span>
                    )}
                  </div>
                </div>

                <div className="py-3.5">
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-slate-400">Telemetry &amp; Benchmarks</p>
                    <span className="rounded-full border border-teal-400/25 bg-teal-500/15 px-2.5 py-0.5 text-[11px] font-medium text-teal-300">
                      {addons.length} selected
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {addons.length > 0 ? (
                      addons.map((a) => (
                        <span
                          key={a}
                          className="inline-flex items-center rounded-lg border border-teal-400/30 bg-teal-400/15 px-3 py-1.5 text-xs font-semibold text-teal-200"
                        >
                          {a}
                        </span>
                      ))
                    ) : (
                      <span className="inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-400">
                        Standard delivery
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-2 rounded-xl border border-white/10 bg-white/5 p-3.5 text-xs leading-relaxed text-slate-300">
                Inquiring about IP licensing or historical architecture? Contact Arpit at{' '}
                <strong className="font-semibold text-white">+91 731 2706500</strong> or{' '}
                <a
                  href="mailto:support@m-adcall.com"
                  className="font-semibold text-teal-300 hover:text-limePulse hover:underline"
                >
                  support@m-adcall.com
                </a>
                .
              </div>

              <button
                type="button"
                onClick={handleTransfer}
                className={
                  specConfirmed
                    ? 'mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-limePulse px-4 py-3 font-display text-sm font-semibold text-ink transition'
                    : 'mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-tangerine px-4 py-3 font-display text-sm font-semibold text-ink transition hover:bg-limePulse'
                }
              >
                {specConfirmed ? (
                  <span>Architecture spec loaded ✓</span>
                ) : (
                  <>
                    <span>Inspect Spec in Licensing Desk</span>
                    <ArrowDownRight className="h-4 w-4 shrink-0" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
