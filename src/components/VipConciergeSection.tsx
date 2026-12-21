import { ArrowRight, ShieldCheck } from 'lucide-react';
import { VIP_CONCIERGE_SERVICES } from '../data/content';
import { useInView } from '../hooks/useInView';

interface VipConciergeSectionProps {
  onRequestConcierge: () => void;
}

export function VipConciergeSection({
  onRequestConcierge,
}: VipConciergeSectionProps) {
  const { ref: sectionRef, inView } = useInView<HTMLDivElement>(0.12);

  return (
    <section
      id="vip-concierge"
      className="bg-[#123E68] py-24 text-white md:py-32"
      aria-labelledby="vip-concierge-heading"
    >
      <div ref={sectionRef} className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div
          className={`grid gap-10 border-b border-white/15 pb-14 transition-all duration-700 ease-out lg:grid-cols-12 lg:items-end ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#D6AD61] uppercase">
              VIP &amp; Executive Concierge
            </p>
            <h2
              id="vip-concierge-heading"
              className="mt-4 font-serif text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[0.98] font-medium tracking-[-0.02em] text-white"
            >
              Discreet Protocol.
              <span
                className={`block text-[#F2E8D5] transition-all delay-150 duration-700 ease-out ${
                  inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                Seamless Arrivals.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[16px] leading-[1.72] text-white/80">
              Specialized meet-and-greet reception, high-level protocol coordination,
              and dedicated concierge support designed for dignitaries, ministers,
              ambassadors, C-suite executives, keynote speakers, and visiting
              institutional delegations in Addis Ababa.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onRequestConcierge}
                className="btn-sheen group inline-flex cursor-pointer items-center gap-3 bg-[#D6AD61] px-7 py-3.5 text-[12px] font-semibold tracking-[0.14em] text-[#123E68] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F2E8D5] active:scale-[0.98]"
              >
                Request VIP Concierge
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {VIP_CONCIERGE_SERVICES.map((item, idx) => (
            <article
              key={item.index}
              className={`group relative flex flex-col border-t border-white/18 pt-6 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-[#D6AD61] ${
                inView ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0'
              }`}
              style={{ transitionDelay: `${inView ? 120 + idx * 90 : 0}ms` }}
            >
              <span
                className="absolute inset-x-0 top-[-1px] h-[2px] origin-left scale-x-0 bg-[#D6AD61] transition-transform duration-500 ease-out group-hover:scale-x-100"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[12px] tracking-[0.14em] text-[#D6AD61]">
                  {item.index}
                </span>
                <span className="text-[10px] font-semibold tracking-[0.16em] text-white/55 uppercase">
                  {item.subtitle}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-[30px] leading-[1.12] font-medium text-white transition-colors duration-300 group-hover:text-[#F2E8D5]">
                {item.title}
              </h3>
              <p className="mt-3.5 text-[14.5px] leading-[1.68] text-white/76">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div
          className={`mt-14 flex flex-col gap-4 border-t border-white/12 pt-8 text-[12.5px] leading-[1.6] text-white/62 transition-all delay-500 duration-700 ease-out md:flex-row md:items-center md:justify-between ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <div className="flex items-start gap-2.5 md:items-center">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-[#D6AD61] md:mt-0"
              aria-hidden="true"
            />
            <p>
              Designed for embassy protocol desks, executive assistants, bilateral
              teams, and high-level COP32 delegates requiring coordinated arrivals.
            </p>
          </div>
          <p className="text-[12px] text-white/50 md:max-w-md md:text-right">
            Fast-track immigration, VIP lounge access, and official diplomatic
            protocol clearances are governed by Ethiopian airport and government
            authorities and are subject to eligibility and advance confirmation.
          </p>
        </div>
      </div>
    </section>
  );
}
