import { ArrowRight } from 'lucide-react';
import { CONFERENCE_SERVICES, IMAGE_META, MEDIA_ASSETS } from '../data/content';
import { useInView } from '../hooks/useInView';
import { ShimmerImage } from './ShimmerImage';

interface ConferenceSectionProps {
  onDiscussEvent: () => void;
}

export function ConferenceSection({ onDiscussEvent }: ConferenceSectionProps) {
  const { ref: sectionRef, inView } = useInView<HTMLDivElement>(0.12);

  return (
    <section
      id="conferences"
      className="bg-white py-24 text-[#164B7E] md:py-32"
    >
      <div ref={sectionRef} className="mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Top headline split */}
        <div
          className={`corp-reveal mb-12 grid gap-8 lg:grid-cols-12 lg:items-end ${
            inView ? 'is-visible' : ''
          }`}
        >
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
        <div
          className={`corp-reveal relative aspect-[16/9] w-full overflow-hidden bg-[#164B7E] ${
            inView ? 'is-visible' : ''
          }`}
          style={{ transitionDelay: '120ms' }}
        >
          <ShimmerImage
            src={MEDIA_ASSETS.conferenceHall}
            srcSet={IMAGE_META.conferenceHall.srcSet}
            sizes="(max-width: 1360px) 100vw, 1360px"
            width={IMAGE_META.conferenceHall.width}
            height={IMAGE_META.conferenceHall.height}
            alt="International conference hall and plenary seating prepared for delegates"
            shimmerTone="dark"
            className="object-cover object-center transition-transform duration-700 hover:scale-[1.015]"
            loading="lazy"
            decoding="async"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#164B7E]/60 via-transparent to-transparent" />
        </div>

        {/* 10 Conference logistics capabilities + CTA */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {CONFERENCE_SERVICES.map((service, idx) => (
              <div
                key={service}
                className={`corp-reveal-subtle flex items-start gap-4 border-b border-[#164B7E]/10 py-4 ${
                  inView ? 'is-visible' : ''
                }`}
                style={{ transitionDelay: `${inView ? 160 + idx * 40 : 0}ms` }}
              >
                <span className="mt-0.5 shrink-0 font-mono text-[11px] tabular-nums text-[#C09648]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-[15px] text-[#164B7E]/88">{service}</span>
              </div>
            ))}
          </div>

          <div
            className={`corp-reveal relative flex flex-col items-start gap-5 pt-6 lg:col-span-4 ${
              inView ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: '240ms' }}
          >
            <div
              className={`corp-rule-draw absolute inset-x-0 top-0 h-px bg-[#D6AD61] ${
                inView ? 'is-visible' : ''
              }`}
              aria-hidden="true"
            />
            <p className="text-[14px] leading-[1.68] text-[#164B7E]/70">
              Planning a side event, corporate forum, or multi-day delegation
              program alongside a major summit in Addis Ababa? Share your
              outline and schedule for a tailored coordination plan.
            </p>
            <button
              type="button"
              onClick={onDiscussEvent}
              className="btn-sheen group inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 bg-[#164B7E] px-7 py-3 text-[13px] font-semibold tracking-[0.05em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#123E68] active:scale-[0.98]"
            >
              Discuss Your Event
              <ArrowRight
                className="h-4 w-4 text-[#D6AD61] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
