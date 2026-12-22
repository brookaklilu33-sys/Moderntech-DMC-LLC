import { ArrowRight } from 'lucide-react';
import { FLEET_CATEGORIES } from '../data/content';
import { useInView } from '../hooks/useInView';
import { ShimmerImage } from './ShimmerImage';

interface FleetSectionProps {
  onRequestVehicle: (inquiryServiceLabel: string) => void;
}

export function FleetSection({ onRequestVehicle }: FleetSectionProps) {
  const [featured, ...others] = FLEET_CATEGORIES;
  const { ref: headingRef, inView: headingInView } = useInView<HTMLHeadingElement>(0.25);
  const { ref: featuredRef, inView: featuredInView } = useInView<HTMLElement>(0.15);
  const { ref: gridRef, inView: gridInView } = useInView<HTMLDivElement>(0.12);

  return (
    <section
      id="fleet"
      className="bg-[#164B7E] py-24 text-white md:py-32"
      aria-labelledby="fleet-heading"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="grid gap-8 border-b border-white/15 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#D6AD61] uppercase">
              Executive Transportation &amp; Fleet Network
            </p>
            <h2
              ref={headingRef}
              id="fleet-heading"
              className="mt-4 overflow-hidden font-serif text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[0.98] font-medium tracking-[-0.02em] text-white"
            >
              <span
                className={`block transition-all duration-700 ease-out ${
                  headingInView
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-8 opacity-0'
                }`}
              >
                Your City. Your Schedule.
              </span>
              <span
                className={`block text-[#F2E8D5] transition-all delay-200 duration-700 ease-out ${
                  headingInView
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-8 opacity-0'
                }`}
              >
                Your Ride.
              </span>
            </h2>
          </div>

          <div
            className={`corp-reveal-subtle lg:col-span-5 ${
              headingInView ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: '180ms' }}
          >
            <p className="text-[16px] leading-[1.7] text-white/82">
              Competitive fleet sourcing. Professional drivers. Transportation arranged
              around your schedule — from individual executive sedans and flagship Toyota
              Land Cruisers to delegation Coaster buses.
            </p>
          </div>
        </div>

        {/* Flagship 01: Toyota Land Cruiser */}
        <article
          ref={featuredRef}
          className={`corp-reveal mt-14 grid gap-8 border-b border-white/15 pb-14 lg:grid-cols-12 lg:items-center ${
            featuredInView ? 'is-visible' : ''
          }`}
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-[#123E68] lg:col-span-7">
            <ShimmerImage
              src={featured.image}
              srcSet={featured.imageSrcSet}
              sizes="(max-width: 1023px) 100vw, 58vw"
              width={featured.imageWidth}
              height={featured.imageHeight}
              alt={featured.imageAlt}
              shimmerTone="dark"
              className={`object-cover transition-transform duration-700 hover:scale-[1.025] ${
                featured.imagePosition ?? 'object-center'
              }`}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="lg:col-span-5 lg:pl-6">
            <div className="flex items-center gap-4">
              <span className="font-mono text-[13px] tracking-[0.16em] text-[#D6AD61]">
                {featured.index}
              </span>
              <span className="h-px w-8 bg-[#D6AD61]/60" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.16em] text-white/65 uppercase">
                {featured.subtitle}
              </span>
            </div>

            <h3 className="mt-4 font-serif text-[40px] leading-[1.04] font-medium text-white md:text-[46px]">
              {featured.title}
            </h3>

            <p className="mt-5 text-[15px] leading-[1.72] text-white/80">
              {featured.description}
            </p>

            <p className="mt-5 text-[13px] text-[#F2E8D5]">
              <span className="font-semibold tracking-[0.08em] text-[#D6AD61] uppercase">
                Ideal for:{' '}
              </span>
              {featured.idealFor}
            </p>

            <button
              type="button"
              onClick={() => onRequestVehicle(featured.inquiryServiceLabel)}
              className="btn-sheen group mt-8 inline-flex cursor-pointer items-center gap-3 bg-[#D6AD61] px-7 py-3.5 text-[12px] font-semibold tracking-[0.14em] text-[#123E68] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F2E8D5] active:scale-[0.98]"
            >
              Request a Vehicle
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </article>

        {/* Categories 02 - 05 */}
        <div ref={gridRef} className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {others.map((vehicle, idx) => (
            <article
              key={vehicle.id}
              className={`corp-reveal corp-card-lift group flex flex-col border-b border-white/15 pb-8 hover:border-[#D6AD61] ${
                gridInView ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${gridInView ? idx * 95 : 0}ms` }}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#123E68]">
                <ShimmerImage
                  src={vehicle.image}
                  srcSet={vehicle.imageSrcSet}
                  sizes="(max-width: 767px) 100vw, 50vw"
                  width={vehicle.imageWidth}
                  height={vehicle.imageHeight}
                  alt={vehicle.imageAlt}
                  shimmerTone="dark"
                  className={`object-cover transition-transform duration-700 group-hover:scale-[1.035] ${
                    vehicle.imagePosition ?? 'object-center'
                  }`}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="mt-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[12px] tracking-[0.14em] text-[#D6AD61]">
                    {vehicle.index}
                  </span>
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-white/60 uppercase">
                    {vehicle.subtitle}
                  </span>
                </div>
              </div>

              <h3 className="mt-3 font-serif text-[30px] leading-[1.1] font-medium text-white transition-colors group-hover:text-[#F2E8D5]">
                {vehicle.title}
              </h3>

              <p className="mt-3 flex-1 text-[14.5px] leading-[1.68] text-white/78">
                {vehicle.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[12.5px] text-white/65">
                  <span className="text-[#D6AD61]">Best for: </span>
                  {vehicle.idealFor}
                </p>
                <button
                  type="button"
                  onClick={() => onRequestVehicle(vehicle.inquiryServiceLabel)}
                  className="inline-flex cursor-pointer items-center gap-2 border-b border-[#D6AD61]/70 pb-1 text-[12px] font-semibold tracking-[0.12em] text-[#F2E8D5] uppercase transition-colors hover:border-white hover:text-white"
                >
                  Request a Vehicle
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-[12px] leading-[1.6] text-white/60">
          Vehicles are coordinated through Moderntech DMC&apos;s fleet provider network in
          Addis Ababa; not all vehicles are company-owned. Specific models, pricing, and
          availability are confirmed per booking.
        </p>
      </div>
    </section>
  );
}
