import { ArrowRight } from 'lucide-react';
import { CONFERENCE_SERVICES, MEDIA_ASSETS } from '../data/content';

interface ConferenceSectionProps {
  onDiscussEvent: () => void;
}

export function ConferenceSection({ onDiscussEvent }: ConferenceSectionProps) {
  return (
    <section
      id="conferences"
      className="bg-white py-24 text-[#164B7E] md:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Top headline split */}
        <div className="mb-12 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-5 text-[12px] font-medium tracking-[0.16em] text-[#123E68] uppercase">
              + Conference &amp; Event Logistics
            </p>
            <h2 className="font-serif text-[clamp(2.4rem,4.5vw,3.9rem)] leading-[1.04] font-normal tracking-[-0.015em] text-[#164B7E]">
              Every Conference.
              <br />
              <span className="italic text-[#123E68]">Every Detail. Coordinated.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end">
            <p className="max-w-md text-[15px] leading-[1.72] text-[#164B7E]/76 md:text-[16px]">
              Your local coordination partner for international conferences,
              bilateral meetings, executive forums, and corporate events hosted
              in Addis Ababa.
            </p>
          </div>
        </div>

        {/* Full-width conference venue showcase */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#164B7E]">
          <img
            src={MEDIA_ASSETS.conferenceHall}
            alt="International conference hall and plenary seating prepared for delegates"
            className="h-full w-full object-cover object-center"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#164B7E]/60 via-transparent to-transparent" />
        </div>

        {/* 10 Conference logistics capabilities + CTA */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {CONFERENCE_SERVICES.map((service, idx) => (
              <div
                key={service}
                className="flex items-start gap-4 border-b border-[#164B7E]/10 py-4"
              >
                <span className="mt-0.5 shrink-0 font-mono text-[11px] tabular-nums text-[#C09648]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-[15px] text-[#164B7E]/88">{service}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-start gap-5 border-t border-[#D6AD61] pt-6 lg:col-span-4">
            <p className="text-[14px] leading-[1.68] text-[#164B7E]/70">
              Planning a side event, corporate forum, or multi-day delegation
              program alongside a major summit in Addis Ababa? Share your
              outline and schedule for a tailored coordination plan.
            </p>
            <button
              type="button"
              onClick={onDiscussEvent}
              className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#164B7E] px-7 py-3 text-[13px] font-semibold tracking-[0.05em] text-white transition-colors hover:bg-[#123E68]"
            >
              Discuss Your Event
              <ArrowRight className="h-4 w-4 text-[#D6AD61]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
