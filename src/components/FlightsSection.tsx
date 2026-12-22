import { ArrowRight, Check, Plane } from 'lucide-react';
import {
  AIRLINE_OPTIONS,
  FLIGHT_SERVICES,
  IMAGE_META,
  MEDIA_ASSETS,
} from '../data/content';
import { useInView } from '../hooks/useInView';
import { ShimmerImage } from './ShimmerImage';

interface FlightsSectionProps {
  onFindFlight: () => void;
}

export function FlightsSection({ onFindFlight }: FlightsSectionProps) {
  const { ref: sectionRef, inView: sectionInView } = useInView<HTMLDivElement>(0.12);
  const { ref: airlinesRef, inView: airlinesInView } = useInView<HTMLDivElement>(0.2);

  return (
    <section
      id="flights"
      className="bg-[#F3F7FB] py-24 text-[#123E68] md:py-32"
      aria-labelledby="flights-heading"
    >
      <div ref={sectionRef} className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div
          className={`corp-reveal grid gap-10 pb-12 lg:grid-cols-12 lg:items-end ${
            sectionInView ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B88D3E] uppercase">
              Air Tickets &amp; Flight Arrangements
            </p>
            <h2
              id="flights-heading"
              className="mt-4 font-serif text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[0.98] font-medium tracking-[-0.02em] text-[#123E68]"
            >
              Your Journey Starts
              <span className="block text-[#25689C]">Before Arrival.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[16px] leading-[1.7] text-[#123E68]/78">
              Competitive airfare sourcing through available airline and booking
              channels. We coordinate international and domestic flight itineraries so
              your arrival times align directly with airport reception and hotel check-in.
            </p>
          </div>
        </div>

        {/* Airline typographic showcase bar */}
        <div
          ref={airlinesRef}
          className="mb-10 grid gap-6 border-y border-[#123E68]/12 py-8 md:grid-cols-3 md:items-center"
        >
          {AIRLINE_OPTIONS.map((airline, idx) => (
            <div
              key={airline}
              className={`group flex items-center gap-4 transition-all duration-700 ease-out ${
                idx > 0 ? 'md:border-l md:border-[#123E68]/12 md:pl-8' : ''
              } ${
                airlinesInView
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-5 opacity-0'
              }`}
              style={{ transitionDelay: `${idx * 140}ms` }}
            >
              <span
                className="animate-plane-glide inline-flex"
                style={{ animationDelay: `${idx * 0.7}s` }}
              >
                <Plane
                  className="h-4 w-4 shrink-0 text-[#B88D3E] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
              <div>
                <p className="font-serif text-[25px] leading-tight font-medium text-[#123E68] transition-colors group-hover:text-[#25689C]">
                  {airline}
                </p>
                <p className="mt-0.5 text-[11px] tracking-[0.12em] text-[#123E68]/52 uppercase">
                  {idx === 2 ? 'Global & Regional Routes' : 'Booking Assistance Available'}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* 16:9 business travel lounge visual */}
          <div
            className={`corp-reveal relative aspect-[16/9] overflow-hidden bg-[#123E68] lg:col-span-7 lg:aspect-auto lg:min-h-[380px] ${
              sectionInView ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: '140ms' }}
          >
            <ShimmerImage
              src={MEDIA_ASSETS.flightsLounge}
              srcSet={IMAGE_META.flightsLounge.srcSet}
              sizes="(max-width: 1023px) 100vw, 58vw"
              width={IMAGE_META.flightsLounge.width}
              height={IMAGE_META.flightsLounge.height}
              alt="Sunlit international airport business lounge overlooking commercial passenger airliners"
              shimmerTone="dark"
              className="object-cover object-[30%_50%] transition-transform duration-700 hover:scale-[1.02]"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* 8 Flight Services + CTA */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="mb-4 text-[11px] font-semibold tracking-[0.16em] text-[#123E68]/60 uppercase">
                Flight Coordination Scope
              </p>
              <ul className="space-y-3">
                {FLIGHT_SERVICES.map((service, idx) => (
                  <li
                    key={service}
                    className={`corp-reveal-subtle flex items-start gap-3 border-b border-[#123E68]/10 pb-2.5 text-[14px] leading-[1.55] text-[#123E68]/82 ${
                      sectionInView ? 'is-visible' : ''
                    }`}
                    style={{ transitionDelay: `${sectionInView ? 180 + idx * 45 : 0}ms` }}
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B88D3E]"
                      aria-hidden="true"
                    />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onFindFlight}
                className="btn-sheen group inline-flex cursor-pointer items-center gap-3 bg-[#164B7E] px-7 py-3.5 text-[12px] font-semibold tracking-[0.14em] text-white uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#123E68] active:scale-[0.98]"
              >
                Find My Flight
                <ArrowRight
                  className="h-4 w-4 text-[#D6AD61] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <p className="mt-4 text-[12px] leading-[1.6] text-[#123E68]/52">
                Airlines listed above represent available routing options for booking
                assistance and do not imply official airline partnership or endorsement.
                Airfares, seat availability, and change rules are subject to carrier
                and booking-channel terms; lowest fares are not guaranteed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
