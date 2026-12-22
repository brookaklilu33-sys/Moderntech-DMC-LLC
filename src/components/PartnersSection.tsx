import { useEffect, useState } from 'react';
import { IMAGE_META, MEDIA_ASSETS } from '../data/content';
import { useInView } from '../hooks/useInView';

interface PartnerLogo {
  name: string;
  sector: string;
  src: string;
  width: number;
  height: number;
  scaleClass?: string;
}

// Left 9-hexagon cluster: Continental, Aviation, Hospitality & Telecom
const LEFT_PARTNERS: PartnerLogo[] = [
  // Row 1 (3)
  {
    name: 'African Union',
    sector: 'Continental Summit',
    src: '/img/partners/african_union.svg',
    width: 145,
    height: 130,
    scaleClass: 'h-11 w-auto max-w-[66px]',
  },
  {
    name: 'United Nations',
    sector: 'Multilateral Institution',
    src: '/img/partners/un.svg',
    width: 512,
    height: 436,
    scaleClass: 'h-11 w-auto max-w-[68px]',
  },
  {
    name: 'European Union',
    sector: 'International Mission',
    src: '/img/partners/eu.svg',
    width: 900,
    height: 600,
    scaleClass: 'w-[62px] max-h-10',
  },
  // Row 2 (3)
  {
    name: 'Ethiopian Airlines',
    sector: 'Aviation',
    src: '/img/partners/ethiopian_airlines.svg',
    width: 570,
    height: 240,
    scaleClass: 'w-[70px] max-h-10',
  },
  {
    name: 'Ethiopian Skylight Hotel',
    sector: 'Hospitality',
    src: '/img/partners/skylight_hotel.webp',
    width: 240,
    height: 64,
    scaleClass: 'w-[72px] max-h-9',
  },
  {
    name: 'Hilton Hotels & Resorts',
    sector: 'Hospitality',
    src: '/img/partners/hilton_hotels.svg',
    width: 354,
    height: 270,
    scaleClass: 'h-9 w-auto max-w-[66px]',
  },
  // Row 3 (3)
  {
    name: 'flydubai',
    sector: 'Aviation',
    src: '/img/partners/flydubai.svg',
    width: 158,
    height: 32,
    scaleClass: 'w-[68px] max-h-7',
  },
  {
    name: 'telebirr',
    sector: 'Digital Payments',
    src: '/img/partners/telebirr.webp',
    width: 240,
    height: 135,
    scaleClass: 'w-[68px] max-h-10',
  },
  {
    name: 'Safaricom',
    sector: 'Telecom',
    src: '/img/partners/safaricom.svg',
    width: 240,
    height: 54,
    scaleClass: 'w-[70px] max-h-7',
  },
];

// Right 9-hexagon cluster: Global Organizations & Major Ethiopian Banks
const RIGHT_PARTNERS: PartnerLogo[] = [
  // Row 1 (3)
  {
    name: 'UNDP',
    sector: 'UN Development',
    src: '/img/partners/undp.svg',
    width: 238,
    height: 482,
    scaleClass: 'h-12 w-auto max-w-[52px]',
  },
  {
    name: 'World Health Organization',
    sector: 'Global Health',
    src: '/img/partners/who.svg',
    width: 312,
    height: 321,
    scaleClass: 'h-11 w-auto max-w-[64px]',
  },
  {
    name: 'IGAD',
    sector: 'Regional Organization',
    src: '/img/partners/igad.svg',
    width: 600,
    height: 600,
    scaleClass: 'h-11 w-auto max-w-[64px]',
  },
  // Row 2 (3)
  {
    name: 'World Bank Group',
    sector: 'Development Finance',
    src: '/img/partners/world_bank.svg',
    width: 312,
    height: 63,
    scaleClass: 'w-[74px] max-h-9',
  },
  {
    name: 'Commercial Bank of Ethiopia',
    sector: 'Banking',
    src: '/img/partners/cbe.webp',
    width: 220,
    height: 215,
    scaleClass: 'h-11 w-auto max-w-[64px]',
  },
  {
    name: 'Dashen Bank',
    sector: 'Banking',
    src: '/img/partners/dashen_bank.webp',
    width: 213,
    height: 220,
    scaleClass: 'h-10 w-auto max-w-[64px]',
  },
  // Row 3 (3)
  {
    name: 'Awash Bank',
    sector: 'Banking',
    src: '/img/partners/awash_bank.webp',
    width: 220,
    height: 220,
    scaleClass: 'h-10 w-auto max-w-[64px]',
  },
  {
    name: 'Zemen Bank',
    sector: 'Banking',
    src: '/img/partners/zemen_bank.webp',
    width: 240,
    height: 142,
    scaleClass: 'w-[70px] max-h-10',
  },
  {
    name: 'Bank of Abyssinia',
    sector: 'Banking',
    src: '/img/partners/bank_of_abyssinia.webp',
    width: 193,
    height: 126,
    scaleClass: 'h-9 w-auto max-w-[66px]',
  },
];

const HEX_CLIP =
  'polygon(50% 0%, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%)';

function useCountUp(target: number, active: boolean, durationMs = 1300) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setValue(target);
      return;
    }
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * target));
      if (t < 1) rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, active, durationMs]);

  return value;
}

function HexLogoTile({
  partner,
  index,
  visible,
}: {
  partner: PartnerLogo;
  index: number;
  visible: boolean;
}) {
  const floatClass =
    index % 2 === 0 ? 'animate-hex-float-a' : 'animate-hex-float-b';
  const delayMs = 60 + index * 65;

  return (
    <div
      className={floatClass}
      style={{ animationDelay: `${(index * 0.38).toFixed(2)}s` }}
    >
      <div
        className={`group relative flex h-[106px] w-[98px] items-center justify-center transition-all duration-700 ease-out hover:z-30 hover:-translate-y-2 hover:scale-110 sm:h-[118px] sm:w-[108px] ${
          visible ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
        }`}
        style={{ transitionDelay: `${visible ? delayMs : 0}ms` }}
        title={`${partner.name} · ${partner.sector}`}
      >
        {/* Soft hover halo */}
        <span
          className="pointer-events-none absolute -inset-1 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(circle, rgba(214,173,97,0.42) 0%, transparent 72%)',
          }}
          aria-hidden="true"
        />
        {/* Outer bevel hexagon border */}
        <div
          className="absolute inset-0 bg-[#123E68]/14 transition-colors duration-300 group-hover:bg-[#D6AD61]"
          style={{ clipPath: HEX_CLIP }}
        />
        {/* White tile surface */}
        <div
          className="absolute inset-[1.5px] flex flex-col items-center justify-center bg-white p-3.5 transition-colors duration-300 group-hover:bg-[#FFFEFA]"
          style={{ clipPath: HEX_CLIP }}
        >
          <img
            src={partner.src}
            alt={partner.name}
            width={partner.width}
            height={partner.height}
            className={`object-contain transition-transform duration-300 group-hover:scale-110 ${
              partner.scaleClass ?? 'max-h-10 max-w-[68px]'
            }`}
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* Crisp hover caption */}
        <div className="pointer-events-none absolute -bottom-8 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap border border-[#D6AD61]/60 bg-[#123E68] px-2.5 py-1 text-[10px] font-medium tracking-[0.04em] text-white opacity-0 shadow-lg transition-all duration-200 group-hover:-bottom-9 group-hover:opacity-100">
          <span>{partner.name}</span>
          <span className="ml-1.5 text-[#D6AD61]">· {partner.sector}</span>
        </div>
      </div>
    </div>
  );
}

function HexCluster({
  items,
  align,
  visible,
  offsetIndex,
}: {
  items: PartnerLogo[];
  align: 'left' | 'right';
  visible: boolean;
  offsetIndex: number;
}) {
  const row1 = items.slice(0, 3);
  const row2 = items.slice(3, 6);
  const row3 = items.slice(6, 9);
  const staggerClass =
    align === 'left'
      ? 'translate-x-[16px] sm:translate-x-[26px]'
      : '-translate-x-[16px] sm:-translate-x-[26px]';

  return (
    <div className="relative z-10 flex flex-col items-center">
      {/* Row 1 */}
      <div className="flex items-center justify-center gap-1.5 sm:gap-2">
        {row1.map((p, idx) => (
          <HexLogoTile
            key={p.name}
            partner={p}
            index={offsetIndex + idx}
            visible={visible}
          />
        ))}
      </div>
      {/* Row 2: mirrored honeycomb offset hugging central emblem */}
      <div
        className={`-mt-[24px] flex items-center justify-center gap-1.5 sm:-mt-[27px] sm:gap-2 ${staggerClass}`}
      >
        {row2.map((p, idx) => (
          <HexLogoTile
            key={p.name}
            partner={p}
            index={offsetIndex + 3 + idx}
            visible={visible}
          />
        ))}
      </div>
      {/* Row 3 */}
      <div className="-mt-[24px] flex items-center justify-center gap-1.5 sm:-mt-[27px] sm:gap-2">
        {row3.map((p, idx) => (
          <HexLogoTile
            key={p.name}
            partner={p}
            index={offsetIndex + 6 + idx}
            visible={visible}
          />
        ))}
      </div>
    </div>
  );
}

export function PartnersSection() {
  const { ref: sectionRef, inView } = useInView<HTMLDivElement>(0.1);
  const corporateCount = useCountUp(19, inView, 1200);
  const institutionCount = useCountUp(18, inView, 1450);

  return (
    <section
      id="ecosystem"
      className="bg-white py-20 text-[#123E68] md:py-28"
      aria-labelledby="ecosystem-heading"
    >
      <div className="mx-auto max-w-[1360px] px-4 md:px-10">
        <div
          ref={sectionRef}
          className="relative overflow-hidden border border-[#123E68]/12 bg-[radial-gradient(ellipse_at_top_right,#E1ECF8_0%,#F6F9FD_42%,#FFFFFF_78%),radial-gradient(ellipse_at_bottom_left,#F5ECD9_0%,transparent_55%)] px-5 py-16 shadow-[0_20px_60px_rgba(18,62,104,0.08)] sm:px-10 md:py-20"
        >
          {/* Ambient drifting gradient orbs */}
          <div
            className="animate-ambient-drift pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#25689C]/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="animate-ambient-drift pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#D6AD61]/18 blur-3xl"
            style={{ animationDelay: '-5s' }}
            aria-hidden="true"
          />

          {/* Header */}
          <div
            className={`corp-reveal relative z-10 mx-auto max-w-3xl text-center ${
              inView ? 'is-visible' : ''
            }`}
          >
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#B88D3E] uppercase">
              <span className="h-px w-6 bg-[#D6AD61]" aria-hidden="true" />
              AU Summit &amp; International Ecosystem
              <span className="h-px w-6 bg-[#D6AD61]" aria-hidden="true" />
            </p>
            <h2
              id="ecosystem-heading"
              className="mt-3 font-serif text-[clamp(2.2rem,4.3vw,3.6rem)] leading-[1.06] font-medium tracking-[-0.02em] text-[#123E68]"
            >
              Trusted for the{' '}
              <span className="italic text-[#25689C]">AU Summit</span> &amp;{' '}
              <span className="italic text-[#B88D3E]">Global Institutions</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[14.5px] leading-[1.72] text-[#123E68]/75 md:text-[15.5px]">
              We have supported delegations for the African Union Summit and served more
              than 19+ corporate and institutional clients across Addis Ababa—connecting
              airlines, international hotels, continental organizations, global agencies,
              telecom providers, and Ethiopia&apos;s leading banks.
            </p>
          </div>

          {/* Animated Track Record KPI Bar */}
          <div
            className={`corp-reveal relative z-10 mx-auto mt-10 grid max-w-4xl grid-cols-2 divide-y divide-[#123E68]/10 border border-[#123E68]/12 bg-white/85 shadow-[0_10px_30px_rgba(18,62,104,0.06)] backdrop-blur-sm sm:grid-cols-4 sm:divide-x sm:divide-y-0 ${
              inView ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: '120ms' }}
          >
            {[
              {
                value: `${corporateCount}+`,
                label: 'Corporate Clients',
                sub: 'Served in Addis Ababa',
              },
              {
                value: 'AU Summit',
                label: 'Summit Logistics',
                sub: 'High-Level Delegations',
              },
              {
                value: `${institutionCount}`,
                label: 'Key Networks',
                sub: 'UN, EU, AU & Ethiopian Brands',
              },
              {
                value: '24/7',
                label: 'Protocol Desk',
                sub: 'Arrival & Dispatch Support',
              },
            ].map((stat, idx) => (
              <div
                key={stat.label}
                className="group relative overflow-hidden px-5 py-5 text-center transition-colors duration-300 hover:bg-[#F7F9FC]"
              >
                <span
                  className="animate-kpi-bar pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#D6AD61]"
                  style={{ animationDelay: `${idx * 0.6}s` }}
                  aria-hidden="true"
                />
                <p className="font-serif text-[28px] leading-none font-semibold tracking-[-0.02em] text-[#123E68] transition-colors group-hover:text-[#25689C] sm:text-[31px]">
                  {stat.value}
                </p>
                <p className="mt-2 text-[10.5px] font-semibold tracking-[0.12em] text-[#B88D3E] uppercase">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-[11px] text-[#123E68]/58">{stat.sub}</p>
              </div>
            ))}
          </div>

          {/* Symmetrical 18-Hexagon Animated Ecosystem Cluster */}
          <div className="relative mt-14 flex flex-col items-center justify-center gap-10 xl:flex-row xl:gap-8">
            {/* Flowing SVG network connector arcs behind the clusters (desktop) */}
            <svg
              className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full xl:block"
              viewBox="0 0 1200 380"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M120 75 Q 390 130 600 190 Q 810 250 1080 305"
                stroke="#D6AD61"
                strokeOpacity="0.4"
                strokeWidth="1.2"
                strokeDasharray="6 10"
                className="animate-dash-flow"
              />
              <path
                d="M120 305 Q 390 250 600 190 Q 810 130 1080 75"
                stroke="#25689C"
                strokeOpacity="0.28"
                strokeWidth="1.2"
                strokeDasharray="5 11"
                className="animate-dash-flow"
                style={{ animationDelay: '-1.3s' }}
              />
              <line
                x1="150"
                y1="190"
                x2="1050"
                y2="190"
                stroke="#123E68"
                strokeOpacity="0.1"
                strokeWidth="1"
                strokeDasharray="4 8"
                className="animate-dash-flow"
              />
            </svg>

            <HexCluster
              items={LEFT_PARTNERS}
              align="left"
              visible={inView}
              offsetIndex={0}
            />

            {/* Central Animated Moderntech DMC Emblem Hexagon with Orbital Rings */}
            <div
              className={`relative z-20 flex items-center justify-center transition-all duration-700 ease-out ${
                inView ? 'scale-100 opacity-100' : 'scale-85 opacity-0'
              }`}
            >
              {/* Slow clockwise outer orbital ring */}
              <svg
                className="animate-orbit-slow pointer-events-none absolute h-[268px] w-[268px] sm:h-[296px] sm:w-[296px]"
                viewBox="0 0 280 280"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="140"
                  cy="140"
                  r="134"
                  stroke="#D6AD61"
                  strokeOpacity="0.48"
                  strokeWidth="1.2"
                  strokeDasharray="8 10"
                />
                <circle cx="140" cy="6" r="4" fill="#D6AD61" />
                <circle cx="274" cy="140" r="3" fill="#25689C" />
              </svg>

              {/* Reverse counter-rotating inner ring */}
              <svg
                className="animate-orbit-reverse pointer-events-none absolute h-[238px] w-[238px] sm:h-[262px] sm:w-[262px]"
                viewBox="0 0 250 250"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="125"
                  cy="125"
                  r="120"
                  stroke="#25689C"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                  strokeDasharray="3 9"
                />
                <circle cx="125" cy="245" r="3" fill="#D6AD61" />
              </svg>

              <div className="animate-center-hex group relative flex h-[204px] w-[188px] shrink-0 items-center justify-center transition-transform duration-500 hover:scale-105 sm:h-[224px] sm:w-[206px]">
                <div
                  className="absolute inset-0 bg-gradient-to-br from-[#F2E8D5] via-[#D6AD61] to-[#B98D3C] shadow-2xl"
                  style={{ clipPath: HEX_CLIP }}
                />
                <div
                  className="logo-sheen absolute inset-[4px] flex flex-col items-center justify-center bg-[#123E68] p-6"
                  style={{ clipPath: HEX_CLIP }}
                >
                  <img
                    src={MEDIA_ASSETS.logoStacked}
                    alt="Moderntech DMC"
                    width={IMAGE_META.logoStacked.width}
                    height={IMAGE_META.logoStacked.height}
                    className="relative z-10 h-24 w-auto object-contain mix-blend-lighten transition-transform duration-500 group-hover:scale-105 sm:h-26"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>

            <HexCluster
              items={RIGHT_PARTNERS}
              align="right"
              visible={inView}
              offsetIndex={2}
            />
          </div>

          {/* Transparent disclaimer */}
          <p className="relative z-10 mx-auto mt-16 max-w-3xl text-center text-[11.5px] leading-[1.6] text-[#123E68]/55">
            Logos belong to their respective owners and represent key international
            organizations, continental institutions, airlines, hotels, telecom and
            digital payment platforms, and Ethiopian commercial banks across the Addis
            Ababa ecosystem. Display reflects destination coordination familiarity and
            institutional operating context—not official sponsorship, endorsement, or
            exclusive contractual partnership.
          </p>
        </div>
      </div>
    </section>
  );
}
