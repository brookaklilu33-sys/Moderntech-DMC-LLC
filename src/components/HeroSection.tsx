import { ArrowRight, ChevronDown } from 'lucide-react';
import { HERO_PROMISE_PILLARS, IMAGE_META, MEDIA_ASSETS } from '../data/content';
import { ShimmerImage } from './ShimmerImage';

interface HeroSectionProps {
  onPlanCop32: () => void;
}

export function HeroSection({ onPlanCop32 }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#123E68] text-white"
    >
      {/* Supplied Addis Ababa street & Commercial Bank of Ethiopia tower backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-[#1B527D]">
        <ShimmerImage
          src={MEDIA_ASSETS.heroAddisTower}
          srcSet={IMAGE_META.heroAddisTower.srcSet}
          sizes="100vw"
          width={IMAGE_META.heroAddisTower.width}
          height={IMAGE_META.heroAddisTower.height}
          alt="Addis Ababa street view featuring the illuminated Commercial Bank of Ethiopia tower"
          shimmerTone="dark"
          className="object-cover object-[50%_20%]"
          loading="eager"
          fetchPriority="high"
          decoding="sync"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#164B7E]/76 via-[#1B527D]/46 to-white/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#123E68]/82 via-[#1B527D]/36 to-[#164B7E]/62" />
      </div>

      {/* Main editorial focal composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center px-6 pb-12 pt-32 md:px-10 md:pt-36">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="animate-fade-in-up lg:col-span-7">
            <p className="mb-6 flex items-center gap-3 text-[11px] font-semibold tracking-[0.18em] text-[#F5ECD9] uppercase md:text-[12px]">
              <span className="inline-block h-px w-8 shrink-0 bg-[#D6AD61]" aria-hidden="true" />
              Everything Addis Ababa · One Trusted Partner
            </p>
            <h1 className="font-serif text-[clamp(3.1rem,6.8vw,6.1rem)] leading-[0.95] font-normal tracking-[-0.02em] text-white drop-shadow-[0_2px_18px_rgba(18,62,104,0.35)]">
              Your Arrival.
              <br />
              <span className="italic text-[#F5ECD9]">Our Responsibility.</span>
            </h1>
          </div>

          <div
            className="animate-fade-in-up max-w-md border-t-2 border-[#D6AD61] bg-white/94 p-7 text-[#123E68] shadow-[0_20px_50px_rgba(18,62,104,0.18)] backdrop-blur-md lg:col-span-5"
            style={{ animationDelay: '140ms' }}
          >
            <p className="text-[15px] leading-[1.7] text-[#123E68]/90 md:text-[16px]">
              From premium hotel accommodation and executive transportation to
              airline reservations, conference logistics, and 24/7 local driver
              coordination, Moderntech DMC brings together everything you need
              for a seamless stay in Addis Ababa.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onPlanCop32}
                className="btn-sheen group inline-flex min-h-[46px] shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap bg-[#164B7E] px-6 py-3 text-[13px] font-semibold tracking-[0.05em] text-white shadow-[0_8px_20px_rgba(22,75,126,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1B527D] active:scale-[0.98]"
              >
                Plan Your COP32 Visit
                <ArrowRight
                  className="h-4 w-4 text-[#D6AD61] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <a
                href="#hotels"
                className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap border-b border-[#164B7E]/35 pb-0.5 text-[13px] font-medium tracking-[0.04em] text-[#164B7E] transition-colors hover:border-[#D6AD61] hover:text-[#123E68]"
              >
                Explore Our Network
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom core promise bar */}
      <div
        className="animate-fade-in-up relative z-10 border-t border-[#123E68]/12 bg-white/95 backdrop-blur-sm"
        style={{ animationDelay: '260ms' }}
      >
        <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between md:px-10">
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-4 md:flex-1 md:gap-10">
            {HERO_PROMISE_PILLARS.map((item) => (
              <div key={item.index} className="flex items-center gap-2.5">
                <span className="font-mono text-[11px] tabular-nums text-[#B98D3C]">
                  {item.index}
                </span>
                <span className="text-[12px] font-medium tracking-[0.02em] text-[#123E68] md:text-[13px]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <a
            href="#cop32"
            aria-label="Scroll to COP32 delegation management"
            className="group hidden shrink-0 items-center gap-2 whitespace-nowrap text-[11px] font-semibold tracking-[0.14em] text-[#1B527D] uppercase transition-colors hover:text-[#123E68] lg:inline-flex"
          >
            Scroll
            <ChevronDown
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
