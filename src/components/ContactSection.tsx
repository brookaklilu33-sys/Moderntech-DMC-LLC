import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, Check, Copy, Mail } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  COMPANY_CONTACT,
  INQUIRY_MULTI_SERVICES,
} from '../data/content';
import {
  InquirySubmissionError,
  submitInquiry,
  type InquiryPayload,
  type InquiryResult,
} from '../services/inquiryService';
import { useInView } from '../hooks/useInView';

export interface InquiryPreset {
  services?: string[];
  budget?: string;
  stamp: number;
}

interface ContactSectionProps {
  preset: InquiryPreset | null;
}

const INITIAL_FORM: InquiryPayload = {
  fullName: '',
  organization: '',
  businessEmail: '',
  country: '',
  phoneWhatsapp: '',
  arrivalDate: '',
  departureDate: '',
  travelers: '',
  rooms: '',
  nights: '',
  servicesRequired: [],
  budget: 'Flexible — recommend options',
  additionalInformation: '',
  website: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ preset }: ContactSectionProps) {
  const [form, setForm] = useState<InquiryPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<InquiryResult | null>(null);
  const [copied, setCopied] = useState(false);
  const { ref: sectionRef, inView } = useInView<HTMLDivElement>(0.1);

  useEffect(() => {
    if (!preset) return;
    setResult(null);
    setCopied(false);
    setForm((prev) => ({
      ...prev,
      servicesRequired:
        preset.services && preset.services.length > 0
          ? Array.from(new Set([...preset.services]))
          : prev.servicesRequired,
      budget: preset.budget ?? prev.budget,
    }));
  }, [preset]);

  const updateField = <K extends keyof InquiryPayload>(
    key: K,
    value: InquiryPayload[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const toggleService = (service: string) => {
    setForm((prev) => {
      const exists = prev.servicesRequired.includes(service);
      const nextServices = exists
        ? prev.servicesRequired.filter((item) => item !== service)
        : [...prev.servicesRequired, service];
      return { ...prev, servicesRequired: nextServices };
    });
    if (errors.servicesRequired) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.servicesRequired;
        return next;
      });
    }
  };

  const validate = (): boolean => {
    const next: Record<string, string> = {};

    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    if (!form.organization.trim()) {
      next.organization = 'Please enter your company or organization.';
    }
    if (!form.businessEmail.trim() || !EMAIL_PATTERN.test(form.businessEmail.trim())) {
      next.businessEmail = 'Please enter a valid business email address.';
    }
    if (!form.country.trim()) {
      next.country = 'Please enter your country.';
    }
    if (
      form.arrivalDate &&
      form.departureDate &&
      form.departureDate < form.arrivalDate
    ) {
      next.departureDate = 'Departure date cannot be earlier than arrival date.';
    }
    for (const field of ['travelers', 'rooms', 'nights'] as const) {
      const raw = form[field].trim();
      if (raw !== '') {
        const num = Number(raw);
        if (!Number.isInteger(num) || num < 1) {
          next[field] = 'Enter a whole number of 1 or more.';
        }
      }
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const inquiryResult = await submitInquiry(form);
      setResult(inquiryResult);
    } catch (err) {
      if (err instanceof InquirySubmissionError) {
        setSubmitError(err.message);
      } else {
        setSubmitError(
          `Unable to reach the inquiry server. Please email ${COMPANY_CONTACT.email} directly.`
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    'mt-1.5 w-full border border-[#123E68]/20 bg-white px-4 py-3 text-[14.5px] text-[#123E68] placeholder:text-[#123E68]/38 transition-colors focus:border-[#164B7E] focus:outline-none';
  const labelClass =
    'block text-[11px] font-semibold tracking-[0.14em] text-[#123E68]/80 uppercase';

  return (
    <section
      id="contact"
      className="bg-[#F3F7FB] py-24 text-[#123E68] md:py-32"
      aria-labelledby="contact-heading"
    >
      <div ref={sectionRef} className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left editorial briefing column */}
          <div className={`corp-reveal lg:col-span-4 ${inView ? 'is-visible' : ''}`}>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B88D3E] uppercase">
              Request a Coordinated Proposal
            </p>
            <h2
              id="contact-heading"
              className="mt-4 font-serif text-[clamp(2.4rem,4.4vw,3.6rem)] leading-[1.02] font-medium tracking-[-0.02em] text-[#123E68]"
            >
              Tell Us What You Need.
              <span className="block text-[#25689C]">
                We&apos;ll Coordinate the Rest.
              </span>
            </h2>

            <p className="mt-6 text-[15px] leading-[1.72] text-[#123E68]/75">
              Share your dates, traveler count, room requirements, flight needs, and
              vehicle preferences. Moderntech DMC prepares one clear Addis Ababa proposal
              across our coordinated hotel, fleet, driver, and airline channels.
            </p>

            <div className="mt-10 border-t border-[#123E68]/15 pt-8">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#123E68]/55 uppercase">
                Direct Coordination Desk
              </p>
              <a
                href={`mailto:${COMPANY_CONTACT.email}`}
                className="mt-2 inline-flex items-center gap-2 border-b border-[#D6AD61] pb-0.5 text-[15px] font-medium text-[#164B7E] transition-colors hover:text-[#123E68]"
              >
                <Mail className="h-4 w-4 text-[#B88D3E]" aria-hidden="true" />
                {COMPANY_CONTACT.email}
              </a>
              <p className="mt-2 text-[13px] text-[#123E68]/60">
                {COMPANY_CONTACT.city}
              </p>
            </div>

            <div className="mt-8 border-t border-[#123E68]/12 pt-6 text-[12.5px] leading-[1.65] text-[#123E68]/60">
              <p>
                Every inquiry is assigned a reference number and formatted directly for
                our Addis Ababa coordination desk at {COMPANY_CONTACT.email}.
              </p>
            </div>
          </div>

          {/* Right structured inquiry form */}
          <div
            className={`corp-reveal bg-white p-7 shadow-[0_12px_36px_rgba(18,62,104,0.06)] sm:p-10 lg:col-span-8 ${
              inView ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: '120ms' }}
          >
            {result ? (
              <div className="space-y-6">
                <div className="border-b border-[#123E68]/12 pb-6">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B88D3E] uppercase">
                    {result.delivered
                      ? 'Proposal Request Sent'
                      : 'Proposal Brief Prepared'}
                  </p>
                  <h3 className="mt-2 font-serif text-[34px] leading-tight font-medium text-[#123E68]">
                    Reference {result.referenceCode}
                  </h3>
                  {result.delivered ? (
                    <p className="mt-3 text-[14.5px] leading-[1.7] text-[#123E68]/78">
                      Thank you. Your proposal inquiry has been emailed directly to{' '}
                      <span className="font-medium text-[#164B7E]">
                        {result.recipient}
                      </span>
                      . Our Addis Ababa coordination team can reply directly to your
                      business email address.
                    </p>
                  ) : (
                    <p className="mt-3 text-[14.5px] leading-[1.7] text-[#123E68]/75">
                      Your inquiry brief is validated and ready for{' '}
                      <span className="font-medium text-[#164B7E]">
                        {result.recipient}
                      </span>
                      . Automatic background email sending is awaiting mail provider
                      credentials (Resend or SMTP) in server settings—click below to
                      send it immediately via your email client or copy the brief.
                    </p>
                  )}
                </div>

                <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap border border-[#123E68]/12 bg-[#F3F7FB] p-5 font-mono text-[12.5px] leading-[1.6] text-[#123E68]">
                  {result.summaryText}
                </pre>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={result.mailtoHref}
                    className="inline-flex items-center gap-2.5 bg-[#164B7E] px-6 py-3.5 text-[12px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#123E68]"
                  >
                    <Mail className="h-4 w-4 text-[#D6AD61]" aria-hidden="true" />
                    Send via Email Client
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center gap-2 border border-[#164B7E]/30 px-6 py-3.5 text-[12px] font-semibold tracking-[0.14em] text-[#164B7E] uppercase transition-colors hover:border-[#164B7E] hover:bg-[#F3F7FB]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#B88D3E]" aria-hidden="true" />
                        Brief Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        Copy Summary
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setResult(null)}
                    className="cursor-pointer border-b border-[#123E68]/35 pb-0.5 text-[12px] font-semibold tracking-[0.1em] text-[#123E68]/70 uppercase hover:text-[#123E68]"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-10">
                {/* Anti-spam honeypot field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website ?? ''}
                    onChange={(e) => updateField('website', e.target.value)}
                  />
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-800"
                  >
                    {submitError}
                  </div>
                )}

                {/* 1. Contact Information */}
                <div>
                  <h3 className="border-b border-[#123E68]/12 pb-3 font-serif text-[24px] font-medium text-[#123E68]">
                    01 · Contact Information
                  </h3>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className={labelClass}>
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="e.g. Dr. Hannah Mensah"
                        className={inputClass}
                        required
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-[12px] text-red-700">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="organization" className={labelClass}>
                        Company / Organization *
                      </label>
                      <input
                        id="organization"
                        type="text"
                        value={form.organization}
                        onChange={(e) => updateField('organization', e.target.value)}
                        placeholder="e.g. Global Climate Institute"
                        className={inputClass}
                        required
                      />
                      {errors.organization && (
                        <p className="mt-1 text-[12px] text-red-700">
                          {errors.organization}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="businessEmail" className={labelClass}>
                        Business Email *
                      </label>
                      <input
                        id="businessEmail"
                        type="email"
                        value={form.businessEmail}
                        onChange={(e) => updateField('businessEmail', e.target.value)}
                        placeholder="name@organization.org"
                        className={inputClass}
                        required
                      />
                      {errors.businessEmail && (
                        <p className="mt-1 text-[12px] text-red-700">
                          {errors.businessEmail}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="country" className={labelClass}>
                        Country *
                      </label>
                      <input
                        id="country"
                        type="text"
                        value={form.country}
                        onChange={(e) => updateField('country', e.target.value)}
                        placeholder="e.g. United Kingdom"
                        className={inputClass}
                        required
                      />
                      {errors.country && (
                        <p className="mt-1 text-[12px] text-red-700">{errors.country}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="phoneWhatsapp" className={labelClass}>
                        Telephone / WhatsApp
                      </label>
                      <input
                        id="phoneWhatsapp"
                        type="tel"
                        value={form.phoneWhatsapp}
                        onChange={(e) => updateField('phoneWhatsapp', e.target.value)}
                        placeholder="+44 20 0000 0000 (optional)"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Travel Information */}
                <div>
                  <h3 className="border-b border-[#123E68]/12 pb-3 font-serif text-[24px] font-medium text-[#123E68]">
                    02 · Travel Information
                  </h3>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                      <label htmlFor="arrivalDate" className={labelClass}>
                        Arrival Date
                      </label>
                      <input
                        id="arrivalDate"
                        type="date"
                        value={form.arrivalDate}
                        onChange={(e) => updateField('arrivalDate', e.target.value)}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="departureDate" className={labelClass}>
                        Departure Date
                      </label>
                      <input
                        id="departureDate"
                        type="date"
                        value={form.departureDate}
                        onChange={(e) => updateField('departureDate', e.target.value)}
                        className={inputClass}
                      />
                      {errors.departureDate && (
                        <p className="mt-1 text-[12px] text-red-700">
                          {errors.departureDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="travelers" className={labelClass}>
                        Number of Travelers
                      </label>
                      <input
                        id="travelers"
                        type="number"
                        min={1}
                        step={1}
                        value={form.travelers}
                        onChange={(e) => updateField('travelers', e.target.value)}
                        placeholder="e.g. 6"
                        className={inputClass}
                      />
                      {errors.travelers && (
                        <p className="mt-1 text-[12px] text-red-700">
                          {errors.travelers}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="rooms" className={labelClass}>
                        Number of Rooms
                      </label>
                      <input
                        id="rooms"
                        type="number"
                        min={1}
                        step={1}
                        value={form.rooms}
                        onChange={(e) => updateField('rooms', e.target.value)}
                        placeholder="e.g. 4"
                        className={inputClass}
                      />
                      {errors.rooms && (
                        <p className="mt-1 text-[12px] text-red-700">{errors.rooms}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="nights" className={labelClass}>
                        Number of Nights
                      </label>
                      <input
                        id="nights"
                        type="number"
                        min={1}
                        step={1}
                        value={form.nights}
                        onChange={(e) => updateField('nights', e.target.value)}
                        placeholder="e.g. 5"
                        className={inputClass}
                      />
                      {errors.nights && (
                        <p className="mt-1 text-[12px] text-red-700">{errors.nights}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="budget" className={labelClass}>
                        Budget Tier
                      </label>
                      <select
                        id="budget"
                        value={form.budget}
                        onChange={(e) => updateField('budget', e.target.value)}
                        className={inputClass}
                      >
                        {BUDGET_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* 3. Services Required (Multi-select) */}
                <div>
                  <h3 className="border-b border-[#123E68]/12 pb-3 font-serif text-[24px] font-medium text-[#123E68]">
                    03 · Services Required
                  </h3>
                  <p className="mt-2.5 text-[13px] text-[#123E68]/60">
                    Select all services you would like included in your proposal.
                  </p>
                  <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {INQUIRY_MULTI_SERVICES.map((service) => {
                      const selected = form.servicesRequired.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          aria-pressed={selected}
                          className={`flex cursor-pointer items-center gap-2.5 border px-3.5 py-2.5 text-left text-[13px] transition-colors ${
                            selected
                              ? 'border-[#164B7E] bg-[#164B7E] font-medium text-white'
                              : 'border-[#123E68]/18 bg-white text-[#123E68]/82 hover:border-[#164B7E]/50 hover:bg-[#F3F7FB]'
                          }`}
                        >
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                              selected
                                ? 'border-[#D6AD61] bg-[#D6AD61] text-[#123E68]'
                                : 'border-[#123E68]/30'
                            }`}
                            aria-hidden="true"
                          >
                            {selected && <Check className="h-3 w-3 stroke-[2.5]" />}
                          </span>
                          <span className="leading-snug">{service}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Additional Information */}
                <div>
                  <label htmlFor="additionalInformation" className={labelClass}>
                    04 · Additional Information
                  </label>
                  <textarea
                    id="additionalInformation"
                    rows={4}
                    value={form.additionalInformation}
                    onChange={(e) =>
                      updateField('additionalInformation', e.target.value)
                    }
                    placeholder="Preferred hotel tier or area, departure city for flights, meeting schedule, VIP arrival notes, or special requests."
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-col gap-4 border-t border-[#123E68]/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[12px] text-[#123E68]/55">
                    * Required fields. No obligation or payment is requested here.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-sheen group inline-flex cursor-pointer items-center justify-center gap-3 bg-[#164B7E] px-8 py-4 text-[12.5px] font-semibold tracking-[0.14em] text-white uppercase shadow-[0_8px_20px_rgba(22,75,126,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#123E68] active:scale-[0.98] disabled:opacity-60"
                  >
                    {submitting ? 'Sending Request...' : 'Get My Proposal'}
                    <ArrowRight
                      className="h-4 w-4 text-[#D6AD61] transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
