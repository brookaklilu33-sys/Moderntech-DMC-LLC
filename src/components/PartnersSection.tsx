import { MEDIA_ASSETS } from '../data/content';
import { useInView } from '../hooks/useInView';

interface PartnerLogo {
  name: string;
  sector: string;
  src: string;
  invertOrDarkBg?: boolean;
  scaleClass?: string;
}

const LEFT_PARTNERS: PartnerLogo[] = [
  {
    name: 'Ethiopian Airlines',
    sector: 'Aviation',
    src: '/src/assets/partners/ethiopian_airlines.svg',
    scaleClass: 'w-[74px] max-h-10',
  },
  {
    name: 'flydubai',
    sector: 'Aviation',
    src: '/src/assets/partners/flydubai.svg',
    scaleClass: 'w-[74px] max-h-7',
  },
  {
    name: 'Ethiopian Skylight Hotel',
    sector: 'Hospitality',
    src: '/src/assets/partners/skylight_hotel.png',
    scaleClass: 'w-[76px] max-h-10',
  },
  {
    name: 'Hilton Hotels & Resorts',
    sector: 'Hospitality',
    src: '/src/assets/partners/hilton_hotels.svg',
    scaleClass: 'h-9 w-auto max-w-[72px]',
  },
  {
    name: 'telebirr',
    sector: 'Digital Payments',
    src: '/src/assets/partners/telebirr.png',
    scaleClass: 'w-[74px] max-h-11',
  },
  {
    name: 'Safaricom',
    sector: 'Telecom',
    src: '/src/assets/partners/safaricom.svg',
    scaleClass: 'w-[76px] max-h-8',
  },
];

const RIGHT_PARTNERS: PartnerLogo[] = [
  {
    name: 'Commercial Bank of Ethiopia',
    sector: 'Banking',
    src: '/src/assets/partners/cbe.png',
    scaleClass: 'h-12 w-auto max-w-[70px]',
  },
  {
    name: 'Dashen Bank',
    sector: 'Banking',
    src: '/src/assets/partners/dashen_bank.png',
    scaleClass: 'h-11 w-auto max-w-[70px]',
  },
  {
    name: 'Awash Bank',
    sector: 'Banking',
    src: '/src/assets/partners/awash_bank.png',
    scaleClass: 'h-11 w-auto max-w-[70px]',
  },
  {
    name: 'Zemen Bank',
    sector: 'Banking',
    src: '/src/assets/partners/zemen_bank.png',
    scaleClass: 'w-[76px] max-h-11',
  },
  {
    name: 'Bank of Abyssinia',
    sector: 'Banking',
    src: '/src/assets/partners/bank_of_abyssinia.png',
    scaleClass: 'h-9 w-auto max-w-[70px]',
  },
  {
    name: 'African Union',
    sector: 'Continental Institution',
    src: '/src/assets/partners/african_union.svg',
    scaleClass: 'h-11 w-auto max-w-[70px]',
  },
];

const HEX_CLIP =
  'polygon(50% 0%, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%)';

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
  const delayMs = 80 + index * 90;

  return (
    <div
      className={`${floatClass}`}
      style={{ animationDelay: `${index * 0.45}s` }}
    >
      <div
        className={`group relative flex h-[116px] w-[108px] items-center justify-center transition-all duration-700 ease-out hover:-translate-y-1.5 hover:scale-105 sm:h-[126px] sm:w-[116px] ${
          visible ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
        }`}
        style={{ transitionDelay: `${visible ? delayMs : 0}ms` }}
        title={`${partner.name} · ${partner.sector}`}
      >
        {/* Subtle outer shadow wrapper matching pointy-top hexagon */}
        <div
          className="absolute inset-0 bg-[#123E68]/10 transition-colors duration-300 group-hover:bg-[#D6AD61]/70"
          style={{ clipPath: HEX_CLIP }}
        />
        <div
          className="absolute inset-[1.5px] flex flex-col items-center justify-center bg-white p-4"
          style={{ clipPath: HEX_CLIP }}
        >
          <img
            src={partner.src}
            alt={partner.name}
            className={`object-contain transition-transform duration-300 group-hover:scale-110 ${
              partner.scaleClass ?? 'max-h-10 max-w-[74px]'
            }`}
            loading="lazy"
            decoding="async"
          />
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
  const row1 = items.slice(0, 2);
  const row2 = items.slice(2, 4);
  const row3 = items.slice(4, 6);
  const staggerClass =
    align === 'left'
      ? 'translate-x-[18px] sm:translate-x-[34px]'
      : '-translate-x-[18px] sm:-translate-x-[34px]';

  return (
    <div className="flex flex-col items-center">
      {/* Row 1 */}
      <div className="flex items-center justify-center gap-2 sm:gap-2.5">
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
        className={`-mt-[28px] flex items-center justify-center gap-2 sm:-mt-[31px] sm:gap-2.5 ${staggerClass}`}
      >
        {row2.map((p, idx) => (
          <HexLogoTile
            key={p.name}
            partner={p}
            index={offsetIndex + 2 + idx}
            visible={visible}
          />
        ))}
      </div>
      {/* Row 3 */}
      <div className="-mt-[28px] flex items-center justify-center gap-2 sm:-mt-[31px] sm:gap-2.5">
        {row3.map((p, idx) => (
          <HexLogoTile
            key={p.name}
            partner={p}
            index={offsetIndex + 4 + idx}
            visible={visible}
          />
        ))}
      </div>
    </div>
  );
}

export function PartnersSection() {
  const { ref: clusterRef, inView } = useInView<HTMLDivElement>(0.15);

  return (
    <section
      id="ecosystem"
      className="bg-white py-20 text-[#123E68] md:py-28"
      aria-labelledby="ecosystem-heading"
    >
      <div className="mx-auto max-w-[1360px] px-4 md:px-10">
        <div className="relative overflow-hidden border border-[#123E68]/10 bg-[radial-gradient(ellipse_at_top_right,#E4EEF9_0%,#F6F9FD_42%,#FFFFFF_78%),radial-gradient(ellipse_at_bottom_left,#F5ECD9_0%,transparent_55%)] px-6 py-16 shadow-[0_18px_50px_rgba(18,62,104,0.06)] sm:px-10 md:py-20">
          {/* Header */}
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B88D3E] uppercase">
              Addis Ababa Ecosystem &amp; Networks
            </p>
            <h2
              id="ecosystem-heading"
              className="mt-3 font-serif text-[clamp(2.2rem,4.3vw,3.6rem)] leading-[1.06] font-medium tracking-[-0.02em] text-[#123E68]"
            >
              Connected Across Ethiopia&apos;s{' '}
              <span className="italic text-[#25689C]">Leading Institutions</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[14.5px] leading-[1.7] text-[#123E68]/72 md:text-[15.5px]">
              Coordinating corporate stays and COP32 visits across Addis Ababa brings
              together established airlines, hospitality brands, telecom and digital
              payment providers, commercial banks, and continental institutions.
            </p>
          </div>

          {/* Symmetrical Hexagon Ecosystem Cluster */}
          <div
            ref={clusterRef}
            className="mt-14 flex flex-col items-center justify-center gap-8 xl:flex-row xl:gap-6"
          >
            <HexCluster
              items={LEFT_PARTNERS}
              align="left"
              visible={inView}
              offsetIndex={0}
            />

            {/* Central Moderntech DMC Emblem Hexagon */}
            <div
              className={`transition-all duration-700 ease-out ${
                inView ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
              }`}
            >
              <div className="animate-center-hex relative flex h-[210px] w-[194px] shrink-0 items-center justify-center sm:h-[234px] sm:w-[216px]">
                <div
                  className="absolute inset-0 bg-[#D6AD61] shadow-2xl"
                  style={{ clipPath: HEX_CLIP }}
                />
                <div
                  className="absolute inset-[4px] flex flex-col items-center justify-center bg-[#123E68] p-7"
                  style={{ clipPath: HEX_CLIP }}
                >
                  <img
                    src={MEDIA_ASSETS.logoStacked}
                    alt="Moderntech DMC"
                    className="h-28 w-auto max-w-none scale-[1.22] object-contain mix-blend-lighten sm:h-32"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            <HexCluster
              items={RIGHT_PARTNERS}
              align="right"
              visible={inView}
              offsetIndex={1}
            />
          </div>

          {/* Transparent disclaimer */}
          <p className="mx-auto mt-14 max-w-3xl text-center text-[11.5px] leading-[1.6] text-[#123E68]/52">
            Logos belong to their respective owners and represent key Ethiopian
            airlines, hotels, telecom and mobile payment platforms, commercial banks,
            and regional institutions operating across Addis Ababa. Display indicates
            ecosystem familiarity and destination coordination context only—not
            official sponsorship, endorsement, or exclusive contractual partnership.
          </p>
        </div>
      </div>
    </section>
  );
}
