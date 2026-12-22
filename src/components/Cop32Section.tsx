import { ArrowRight, Check } from 'lucide-react';
import { COP32_PILLARS } from '../data/content';
import { useInView } from '../hooks/useInView';

interface Cop32SectionProps {
  onPlanCop32: () => void;
}

export function Cop32Section({ onPlanCop32 }: Cop32SectionProps) {
  const { ref: sectionRef, inView } = useInView<HTMLDivElement>(0.12);

  return (
    <section
      id="cop32"
      className="bg-white py-24 text-[#123E68] md:py-32"
      aria-labelledby="cop32-heading"
    >
      <div ref={sectionRef} className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div
          className={`corp-reveal grid gap-10 border-b border-[#123E68]/12 pb-14 lg:grid-cols-12 lg:items-end ${
            inView ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B88D3E] uppercase">
              COP32 Addis Ababa Coordination
            </p>
            <h2
              id="cop32-heading"
              className="mt-4 font-serif text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[0.98] font-medium tracking-[-0.02em] text-[#123E68]"
            >
              Coming to COP32?
              <span className="block text-[#25689C]">
                We&apos;ll Organize Your Stay.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-[16px] leading-[1.7] text-[#123E68]/78">
              Attending COP32 in Addis Ababa requires dependable local logistics.
              Moderntech DMC coordinates accommodation, executive transportation,
              personal drivers, flight assistance, and daily movement across the city
              through one structured local contact.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onPlanCop32}
                className="btn-sheen group inline-flex cursor-pointer items-center gap-3 bg-[#164B7E] px-7 py-4 text-[12px] font-semibold tracking-[0.14em] text-white uppercase shadow-[0_8px_20px_rgba(22,75,126,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#123E68] active:scale-[0.98]"
              >
                Plan Your COP32 Visit
                <ArrowRight
                  className="h-4 w-4 text-[#D6AD61] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {COP32_PILLARS.map((pillar, index) => (
            <div
              key={pillar.key}
              className={`corp-reveal corp-card-lift group relative border-t border-[#123E68]/15 pt-6 hover:border-[#D6AD61] ${
                inView ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${inView ? 100 + index * 60 : 0}ms` }}
            >
              <span
                className="absolute inset-x-0 top-[-1px] h-[2px] origin-left scale-x-0 bg-[#D6AD61] transition-transform duration-500 ease-out group-hover:scale-x-100"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#B88D3E]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-[10px] font-semibold tracking-[0.16em] text-[#123E68]/45 uppercase">
                  {pillar.key}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-[28px] leading-[1.1] font-medium text-[#123E68] transition-colors group-hover:text-[#25689C]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.65] text-[#123E68]/72">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        <div
          className={`corp-reveal-subtle mt-14 flex flex-col gap-4 border-t border-[#123E68]/10 pt-8 text-[13px] text-[#123E68]/65 md:flex-row md:items-center md:justify-between ${
            inView ? 'is-visible' : ''
          }`}
          style={{ transitionDelay: '320ms' }}
        >
          <div className="flex items-start gap-2.5 md:items-center">
            <Check
              className="mt-0.5 h-4 w-4 shrink-0 text-[#B88D3E] md:mt-0"
              aria-hidden="true"
            />
            <p>
              Ideal for climate organizations, corporate delegations, NGOs, pavilion
              teams, speakers, and institutional visitors.
            </p>
          </div>
          <p className="text-[12px] text-[#123E68]/52 md:text-right">
            Independent local destination management provider. Not an official COP32
            appointment or endorsement.
          </p>
        </div>
      </div>
    </section>
  );
}
