import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Building2, Check, Clock, Loader2, Mail, Phone, PhoneCall } from 'lucide-react';
import { INQUIRY_AREAS, OFFICE_ORDER, OFFICES } from '../data/officesData';
import type { OfficeKey } from '../data/types';
import { submitInquiry } from '../utils/contactService';

export interface ContactPrefill {
  area: string;
  brief: string;
  nonce: number;
}

interface ContactSectionProps {
  prefill: ContactPrefill | null;
  onNotify: (title: string, msg: string) => void;
}

export function ContactSection({ prefill, onNotify }: ContactSectionProps) {
  const [officeKey, setOfficeKey] = useState<OfficeKey>('indore');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState(INQUIRY_AREAS[0].value);
  const [brief, setBrief] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [deliveryModeNote, setDeliveryModeNote] = useState<string | null>(null);

  const getSubmitLabel = (selectedArea: string) => {
    if (selectedArea === 'Zerva AI Collaboration & Early Access') return 'Request Zerva AI Demo →';
    if (selectedArea === 'Telco / OEM Partnership') return 'Send Partnership Inquiry →';
    if (selectedArea === 'IP & Architecture Licensing' || selectedArea === 'Ad & Reward Architecture Spec') {
      return 'Send Licensing Inquiry →';
    }
    if (
      selectedArea === 'MAd-PreCall / PreApp Archive Dossier' ||
      selectedArea === 'Specific Case Study Request' ||
      selectedArea === 'Press & Archival Materials Request'
    ) {
      return 'Request Archived Dossier →';
    }
    return 'Send Inquiry →';
  };

  useEffect(() => {
    if (!prefill) return;
    setSubmittedSummary(null);
    setErrorMsg('');
    if (prefill.area) setArea(prefill.area);
    if (prefill.brief !== undefined) setBrief(prefill.brief);
  }, [prefill]);

  const activeOffice = OFFICES[officeKey];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimName = name.trim();
    const trimEmail = email.trim();
    const trimCompany = company.trim();
    const trimPhone = phone.trim();

    if (!trimName || !trimEmail || !trimCompany || !trimPhone) {
      setErrorMsg('Please fill in Name, Email, Company Name, and Contact No.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimEmail)) {
      setErrorMsg('Please provide a valid email address.');
      return;
    }

    setErrorMsg('');
    setSubmitting(true);
    try {
      const result = await submitInquiry({
        name: trimName,
        email: trimEmail,
        company: trimCompany,
        phone: trimPhone,
        area,
        brief: brief.trim(),
      });
      setSubmittedSummary(
        `Thank you for sharing, ${trimName} (${trimCompany}). Someone from the m-AdCall team will reach out regarding "${area}" at ${trimEmail} shortly.`
      );
      setDeliveryModeNote(result.mode === 'local' && result.message ? result.message : null);
      onNotify('Inquiry Dispatched', `Inquiry queued for ${trimCompany}.`);
      setName('');
      setEmail('');
      setCompany('');
      setPhone('');
      setBrief('');
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Unable to submit right now. Please email support@m-adcall.com.';
      setErrorMsg(msg);
      onNotify('Submission Error', msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-x-clip bg-sageAlt py-12 sm:py-16 lg:py-24">
      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* 1. Full-Width Section Header */}
        <div className="mb-7 max-w-3xl">
          <span className="text-sm font-semibold text-cobalt">Licensing &amp; Contact · Global Offices</span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-ink sm:text-4xl">
            Connect with the founders &amp; IP licensing desk.
          </h2>
        </div>

        {/* Balanced 2-Column Split (items-start prevents tall stretching voids) */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left Column */}
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex min-w-0 flex-col justify-between rounded-xl border hairline bg-surfaceWhite p-4 card-soft card-soft-hover">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#E4F4F8] text-cobalt">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-xs font-semibold text-inkMuted">Founders, IP &amp; Licensing Desk</span>
                </div>
                <a
                  href="mailto:support@m-adcall.com"
                  className="mt-2.5 inline-flex min-h-[32px] items-center break-all font-display text-xs font-bold text-ink underline decoration-tangerine underline-offset-4 hover:text-cobalt"
                >
                  support@m-adcall.com
                </a>
              </div>

              <div className="flex min-w-0 flex-col justify-between rounded-xl border hairline bg-surfaceWhite p-4 card-soft card-soft-hover">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#E2F7EE] text-cobalt">
                    <PhoneCall className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-xs font-semibold text-inkMuted">Archive Case Studies · Arpit</span>
                </div>
                <div className="mt-2 space-y-0.5">
                  <a href="tel:+917312706500" className="block font-display text-xs font-bold text-ink hover:text-cobalt">
                    +91 731 2706500
                  </a>
                  <a
                    href="mailto:arpit@m-adcall.com"
                    className="block break-all text-xs font-semibold text-cobalt hover:underline"
                  >
                    arpit@m-adcall.com
                  </a>
                </div>
              </div>
            </div>

            {/* Segmented Office Tabs Bar */}
            <div className="grid grid-cols-2 gap-1.5 rounded-xl border hairline bg-[#E8E3D5] p-1.5 sm:grid-cols-4">
              {OFFICE_ORDER.map((k) => {
                const off = OFFICES[k];
                const active = k === officeKey;
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setOfficeKey(k)}
                    className={
                      active
                        ? 'inline-flex min-h-[44px] items-center justify-center rounded-lg bg-charcoal px-2.5 py-2 text-xs font-semibold text-paper shadow-xs transition md:min-h-0'
                        : 'inline-flex min-h-[44px] items-center justify-center rounded-lg bg-transparent px-2.5 py-2 text-xs font-semibold text-ink transition hover:bg-surfaceWhite/75 md:min-h-0'
                    }
                  >
                    {off.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* Active Location Details Card */}
            <div className="flex flex-col rounded-2xl border hairline border-t-[3px] border-t-tangerine bg-surfaceWhite p-6 card-soft">
              <div>
                <span className="inline-block rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-2.5 py-0.5 text-xs font-semibold text-cobalt">
                  {activeOffice.tag}
                </span>
                <h3 className="mt-2.5 font-display text-lg font-bold text-ink">{activeOffice.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-inkMuted">{activeOffice.addr}</p>

                <div className="mt-5 space-y-2.5 border-t hairline pt-4 text-xs font-medium text-ink">
                  <div className="flex items-start gap-2.5">
                    <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cobalt" />
                    <span className="break-words">{activeOffice.phone}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cobalt" />
                    <a href={`mailto:${activeOffice.mail}`} className="break-all font-semibold text-cobalt hover:underline">
                      {activeOffice.mail}
                    </a>
                  </div>
                  {activeOffice.cin && (
                    <div className="flex items-start gap-2.5">
                      <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cobalt" />
                      <span className="break-words font-mono text-[11px] text-inkMuted">{activeOffice.cin}</span>
                    </div>
                  )}
                </div>
              </div>

              {officeKey === 'indore' && activeOffice.mapUrl && (
                <div className="mt-5 border-t hairline pt-4 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] font-semibold uppercase text-cobalt">HQ Coordinates</span>
                      <p className="mt-0.5 font-mono text-[11px] font-semibold text-ink">{activeOffice.coords}</p>
                    </div>
                    <a
                      href={activeOffice.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-1.5 rounded-full border border-cobalt/35 bg-[#E4F4F8] px-3.5 py-1.5 text-[11px] font-semibold text-cobalt transition hover:bg-cobalt hover:text-white sm:w-auto md:min-h-0"
                    >
                      <span>Open Maps ↗</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Compact Response Time & Quick Links Block */}
            <div className="rounded-xl border hairline bg-surfaceWhite p-4 card-soft sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E4F4F8] text-[#0E7490]">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0E7490]">
                      Response Time SLA
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-ink">
                      Typically replies within <strong className="font-semibold">1–2 business days</strong> (IST).
                    </p>
                  </div>
                </div>

                <a
                  href="https://zerva-ai.pages.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#0E7490] px-3.5 py-2 font-display text-xs font-semibold text-white transition hover:bg-charcoal"
                >
                  <span>Explore Zerva AI</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Form / Confirmation State */}
          <div className="min-w-0 lg:col-span-7">
            {submittedSummary === null ? (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border hairline border-t-4 border-t-cobalt bg-surfaceWhite p-6 card-soft sm:p-8"
              >
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b hairline pb-4">
                      <h3 className="font-display text-xl font-bold text-ink">
                        Licensing, Archive &amp; Case Study Desk
                      </h3>
                      <span className="rounded-full border hairline bg-sageMain px-2.5 py-0.5 text-xs text-inkMuted">
                        * Required fields
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="min-w-0">
                        <label htmlFor="fName" className="block text-xs font-semibold text-ink">
                          Name *
                        </label>
                        <input
                          id="fName"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your full name"
                          className="mt-1.5 min-h-[44px] w-full rounded-lg border hairline bg-sageMain px-3.5 py-2.5 text-sm text-ink placeholder-inkMuted/60 focus:border-cobalt focus:ring-2 focus:ring-tangerine/40 focus:bg-white focus:outline-none md:min-h-0"
                        />
                      </div>
                      <div className="min-w-0">
                        <label htmlFor="fEmail" className="block text-xs font-semibold text-ink">
                          Email *
                        </label>
                        <input
                          id="fEmail"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@brand.com"
                          className="mt-1.5 min-h-[44px] w-full rounded-lg border hairline bg-sageMain px-3.5 py-2.5 text-sm text-ink placeholder-inkMuted/60 focus:border-cobalt focus:ring-2 focus:ring-tangerine/40 focus:bg-white focus:outline-none md:min-h-0"
                        />
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="min-w-0">
                        <label htmlFor="fCompany" className="block text-xs font-semibold text-ink">
                          Company Name *
                        </label>
                        <input
                          id="fCompany"
                          type="text"
                          required
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Brand or agency"
                          className="mt-1.5 min-h-[44px] w-full rounded-lg border hairline bg-sageMain px-3.5 py-2.5 text-sm text-ink placeholder-inkMuted/60 focus:border-cobalt focus:ring-2 focus:ring-tangerine/40 focus:bg-white focus:outline-none md:min-h-0"
                        />
                      </div>
                      <div className="min-w-0">
                        <label htmlFor="fPhone" className="block text-xs font-semibold text-ink">
                          Contact No *
                        </label>
                        <input
                          id="fPhone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98XXX XXXXX"
                          className="mt-1.5 min-h-[44px] w-full rounded-lg border hairline bg-sageMain px-3.5 py-2.5 text-sm text-ink placeholder-inkMuted/60 focus:border-cobalt focus:ring-2 focus:ring-tangerine/40 focus:bg-white focus:outline-none md:min-h-0"
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label htmlFor="fArea" className="block text-xs font-semibold text-ink">
                        Area of Interest
                      </label>
                      <select
                        id="fArea"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border hairline bg-sageMain px-3.5 py-2.5 text-sm text-ink focus:border-cobalt focus:ring-2 focus:ring-tangerine/40 focus:bg-white focus:outline-none md:min-h-0"
                      >
                        {INQUIRY_AREAS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="mt-4">
                      <label htmlFor="fBrief" className="block text-xs font-semibold text-ink">
                        Inquiry Notes / Spec Reference
                      </label>
                      <textarea
                        id="fBrief"
                        rows={3}
                        value={brief}
                        onChange={(e) => setBrief(e.target.value)}
                        placeholder="Share your IP inquiry, press/research request, or archived case study reference..."
                        className="mt-1.5 min-h-[88px] w-full rounded-lg border hairline bg-sageMain px-3.5 py-2.5 text-sm text-ink placeholder-inkMuted/60 focus:border-cobalt focus:ring-2 focus:ring-tangerine/40 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    {errorMsg && (
                      <p role="alert" className="mb-3 font-mono text-xs font-bold text-red-600">
                        {errorMsg}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-charcoal px-4 py-3 font-display text-sm font-semibold text-paper transition hover:bg-tangerine hover:text-ink disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending Inquiry...</span>
                        </>
                      ) : (
                        <span>{getSubmitLabel(area)}</span>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <div className="h-full rounded-2xl border hairline border-t-4 border-t-limePulse bg-surfaceWhite p-6 text-ink card-soft sm:p-8">
                <div className="flex h-full flex-col justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-limePulse text-ink">
                    <Check className="h-6 w-6" />
                  </div>
                  <span className="mt-5 inline-block self-start rounded-full border border-[#B7DFD1] bg-[#E2F7EE] px-3 py-0.5 text-xs font-semibold text-cobalt">
                    Inquiry Received
                  </span>
                  <h3 className="mt-3 font-serif text-3xl font-bold text-ink">Thank you for sharing.</h3>
                  <p className="mt-3 text-sm leading-relaxed text-inkMuted sm:text-base">{submittedSummary}</p>
                  {deliveryModeNote && (
                    <p className="mt-2 font-mono text-[11px] text-[#0E7490]">{deliveryModeNote}</p>
                  )}
                  <div className="mt-6 rounded-xl border hairline bg-sageMain p-4 text-xs text-inkMuted">
                    Direct Urgent Desk:{' '}
                    <a href="tel:+917312706500" className="font-semibold text-ink hover:text-cobalt">
                      +91 731 2706500
                    </a>{' '}
                    (Arpit) ·{' '}
                    <a href="mailto:support@m-adcall.com" className="font-semibold text-cobalt hover:underline">
                      support@m-adcall.com
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedSummary(null);
                      setDeliveryModeNote(null);
                    }}
                    className="mt-6 inline-flex min-h-[44px] w-full self-start items-center justify-center gap-2 rounded-xl border border-charcoal bg-charcoal px-5 py-2.5 font-display text-sm font-semibold text-paper transition hover:bg-tangerine hover:border-tangerine hover:text-ink sm:w-auto md:min-h-0"
                  >
                    <span>Send Another Brief</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
