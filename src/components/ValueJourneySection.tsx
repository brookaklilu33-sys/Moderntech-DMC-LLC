import { ArrowRight, Check } from 'lucide-react';
import { COMPETITIVE_VALUE_POINTS, ONE_STOP_JOURNEY } from '../data/content';

export function ValueJourneySection() {
  return (
    <div id="value">
      {/* Part A: Competitive Pricing & Value */}
      <section
        className="bg-[#164B7E] py-20 text-white md:py-24"
        aria-labelledby="value-heading"
      >
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#D6AD61] uppercase">
                Competitive Pricing &amp; Value
              </p>
              <h2
                id="value-heading"
                className="mt-4 font-serif text-[clamp(2.4rem,4.5vw,3.9rem)] leading-[1.02] font-medium tracking-[-0.02em] text-white"
              >
                Premium Service.
                <span className="block text-[#F2E8D5]">Competitive Rates.</span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-[1.72] text-white/78">
                By sourcing across hotel categories, fleet providers, and flight
                channels in one centralized proposal, we match your visit requirements
                with practical, transparent options tailored to your budget.
              </p>
            </div>

            <div className="lg:col-span-7">
              <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {COMPETITIVE_VALUE_POINTS.map((point, index) => (
                  <li
                    key={point}
                    className={`flex items-center gap-4 border-b border-white/15 pb-4 ${
                      index === COMPETITIVE_VALUE_POINTS.length - 1 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <Check
                      className="h-4 w-4 shrink-0 text-[#D6AD61]"
                      aria-hidden="true"
                    />
                    <span className="font-serif text-[23px] leading-snug text-white">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[12px] leading-[1.6] text-white/55">
                All quotations reflect live supplier availability, travel dates, vehicle
                class, and group size at the time of inquiry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Part B: One-Stop Service Model */}
      <section
        className="bg-[#F5ECD9] py-20 text-[#123E68] md:py-24"
        aria-labelledby="journey-heading"
      >
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="mb-12 flex flex-col gap-6 border-b border-[#123E68]/12 pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#9A742B] uppercase">
                One-Stop Service Model
              </p>
              <h2
                id="journey-heading"
                className="mt-3 font-serif text-[clamp(2.3rem,4.4vw,3.8rem)] leading-[1.02] font-medium tracking-[-0.02em] text-[#123E68]"
              >
                One Request. Everything Coordinated.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-[1.68] text-[#123E68]/78">
              Replace fragmented vendor bookings with one coordinated itinerary from
              departure to your return airport transfer.
            </p>
          </div>

          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-7 lg:gap-3">
            {ONE_STOP_JOURNEY.map((stage, idx) => (
              <li
                key={stage.step}
                className="relative flex flex-col justify-between border-t border-[#123E68]/25 pt-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#9A742B]">
                    {stage.step}
                  </span>
                  {idx < ONE_STOP_JOURNEY.length - 1 && (
                    <ArrowRight
                      className="hidden h-3.5 w-3.5 text-[#123E68]/40 lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="mt-4 font-serif text-[21px] leading-[1.18] font-medium text-[#123E68]">
                  {stage.label}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
