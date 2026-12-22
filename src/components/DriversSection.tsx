import { ArrowRight, Check, Clock } from 'lucide-react';
import { IMAGE_META, MEDIA_ASSETS, PERSONAL_DRIVER_FEATURES } from '../data/content';
import { useInView } from '../hooks/useInView';
import { ShimmerImage } from './ShimmerImage';

interface DriversSectionProps {
  onArrangeDriver: () => void;
}

export function DriversSection({ onArrangeDriver }: DriversSectionProps) {
  const { ref: sectionRef, inView } = useInView<HTMLDivElement>(0.12);

  return (
    <section
      id="drivers"
      className="bg-white py-24 text-[#123E68] md:py-32"
      aria-labelledby="drivers-heading"
    >
      <div ref={sectionRef} className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div
          className={`corp-reveal grid gap-12 lg:grid-cols-12 lg:items-end ${
            inView ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B88D3E] uppercase">
              Personal Chauffeur &amp; Driver Coordination
            </p>
            <h2
              id="drivers-heading"
              className="mt-4 font-serif text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[0.98] font-medium tracking-[-0.02em] text-[#123E68]"
            >
              Your Driver.
              <span className="block text-[#25689C]">When You Need One.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[16px] leading-[1.7] text-[#123E68]/78">
              Dedicated local drivers coordinated around early-morning Bole Airport
              arrivals, multi-venue conference days, bilateral meetings, and late
              evening returns across Addis Ababa.
            </p>
          </div>
        </div>

        {/* Full-bleed executive chauffeur showcase */}
        <div
          className={`corp-reveal relative mt-12 aspect-[16/9] w-full overflow-hidden bg-[#123E68] ${
            inView ? 'is-visible' : ''
          }`}
          style={{ transitionDelay: '120ms' }}
        >
          <ShimmerImage
            src={MEDIA_ASSETS.driverPersonal247}
            srcSet={IMAGE_META.driverPersonal247.srcSet}
            sizes="(max-width: 1360px) 100vw, 1360px"
            width={IMAGE_META.driverPersonal247.width}
            height={IMAGE_META.driverPersonal247.height}
            alt="Professional Ethiopian chauffeur in tailored dark suit holding open the door of an executive black Toyota Land Cruiser at dusk"
            shimmerTone="dark"
            className="object-cover object-center transition-transform duration-700 hover:scale-[1.015]"
            loading="lazy"
            decoding="async"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#123E68]/65 via-[#123E68]/10 to-transparent" />
          <div className="pointer-events-none absolute right-6 bottom-6 left-6 flex flex-col gap-3 text-white sm:flex-row sm:items-end sm:justify-between md:right-10 md:bottom-8 md:left-10">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-[#D6AD61]" aria-hidden="true" />
              <p className="font-serif text-[24px] leading-tight md:text-[30px]">
                24/7 Availability — Advance Booking &amp; Confirmation
              </p>
            </div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F2E8D5] uppercase">
              Addis Ababa · Scheduled Dispatch
            </p>
          </div>
        </div>

        {/* 9 Driver Capabilities + CTA */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {PERSONAL_DRIVER_FEATURES.map((feature, index) => (
                <li
                  key={feature}
                  className={`corp-reveal-subtle flex items-start gap-3.5 border-b border-[#123E68]/10 pb-4 text-[14.5px] leading-[1.6] text-[#123E68]/82 ${
                    index === 0 ? 'sm:col-span-2' : ''
                  } ${inView ? 'is-visible' : ''}`}
                  style={{ transitionDelay: `${inView ? 180 + index * 45 : 0}ms` }}
                >
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[#B88D3E]"
                    aria-hidden="true"
                  />
                  <span className={index === 0 ? 'font-medium text-[#123E68]' : ''}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`corp-reveal relative pt-6 lg:col-span-4 ${
              inView ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: '220ms' }}
          >
            <div
              className={`corp-rule-draw absolute inset-x-0 top-0 h-px bg-[#D6AD61] ${
                inView ? 'is-visible' : ''
              }`}
              aria-hidden="true"
            />
            <h3 className="font-serif text-[28px] leading-[1.15] font-medium text-[#123E68]">
              Dedicated Mobility for Your Schedule
            </h3>
            <p className="mt-3 text-[14px] leading-[1.68] text-[#123E68]/72">
              Whether you need a single airport pickup or a standby personal driver
              across your conference week, we coordinate driver assignments through our
              vetted Addis Ababa partner network.
            </p>
            <button
              type="button"
              onClick={onArrangeDriver}
              className="btn-sheen group mt-7 inline-flex cursor-pointer items-center gap-3 bg-[#164B7E] px-7 py-3.5 text-[12px] font-semibold tracking-[0.14em] text-white uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#123E68] active:scale-[0.98]"
            >
              Arrange a Personal Driver
              <ArrowRight
                className="h-4 w-4 text-[#D6AD61] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
            <p className="mt-5 text-[12px] leading-[1.6] text-[#123E68]/52">
              Driver and vehicle assignments are not confirmed until your booking
              schedule is formally accepted and confirmed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
