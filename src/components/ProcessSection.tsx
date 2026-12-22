import { PROCESS_STEPS } from '../data/content';
import { useInView } from '../hooks/useInView';

export function ProcessSection() {
  const { ref: processRef, inView: processInView } = useInView<HTMLDivElement>(0.15);
  const { ref: quoteRef, inView: quoteInView } = useInView<HTMLDivElement>(0.2);

  return (
    <>
      {/* 4-Step Addis Ababa Service Process */}
      <section id="process" className="bg-white py-24 text-[#164B7E] md:py-28">
        <div ref={processRef} className="mx-auto max-w-[1360px] px-6 md:px-10">
          <div
            className={`corp-reveal mb-14 grid gap-8 lg:grid-cols-12 lg:items-end ${
              processInView ? 'is-visible' : ''
            }`}
          >
            <div className="lg:col-span-7">
              <p className="mb-5 text-[12px] font-medium tracking-[0.16em] text-[#123E68] uppercase">
                + Our Service Process
              </p>
              <h2 className="font-serif text-[clamp(2.3rem,4.2vw,3.7rem)] leading-[1.06] font-normal tracking-[-0.015em] text-[#164B7E]">
                One Local Partner.
                <br />
                <span className="italic text-[#123E68]">
                  A Better Organized Visit.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-[15px] leading-[1.7] text-[#164B7E]/72 lg:col-span-5 lg:justify-self-end">
              A clear coordination workflow from initial inquiry to on-ground
              support throughout your stay in Addis Ababa.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {PROCESS_STEPS.map((step, idx) => (
              <div
                key={step.number}
                className={`corp-reveal corp-card-lift relative flex flex-col pt-6 ${
                  processInView ? 'is-visible' : ''
                }`}
                style={{ transitionDelay: `${processInView ? 120 + idx * 100 : 0}ms` }}
              >
                <span
                  className={`corp-rule-draw absolute inset-x-0 top-0 h-px bg-[#D6AD61] ${
                    processInView ? 'is-visible' : ''
                  }`}
                  style={{ transitionDelay: `${processInView ? 100 + idx * 100 : 0}ms` }}
                  aria-hidden="true"
                />
                <span className="font-serif text-[44px] leading-none font-normal tabular-nums text-[#123E68]">
                  {step.number}
                </span>
                <h3 className="mt-5 font-serif text-[25px] leading-[1.2] font-normal text-[#164B7E]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.68] text-[#164B7E]/72 md:text-[15px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Champagne-Gold Brand Statement */}
      <section className="bg-white px-4 pb-10 md:px-8 md:pb-16">
        <div
          ref={quoteRef}
          className={`corp-reveal mx-auto max-w-[1360px] bg-[#F2E8D5] px-7 py-16 text-[#164B7E] md:px-16 md:py-20 ${
            quoteInView ? 'is-visible' : ''
          }`}
        >
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 text-[12px] font-medium tracking-[0.16em] text-[#164B7E]/70 uppercase">
              + Addis Ababa Ground Partner
            </p>
            <blockquote className="font-serif text-[clamp(1.7rem,3.1vw,2.6rem)] leading-[1.28] font-normal italic text-[#164B7E]">
              “Professional destination management, corporate transportation,
              accommodation coordination, and conference support in Addis Ababa,
              Ethiopia.”
            </blockquote>
            <p className="mt-7 text-[13px] font-semibold tracking-[0.14em] text-[#164B7E]/80 uppercase">
              — Moderntech DMC
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
