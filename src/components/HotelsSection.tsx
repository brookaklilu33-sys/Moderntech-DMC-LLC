import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import { HOTEL_NETWORK_EXAMPLES, HOTEL_SERVICE_CAPABILITIES } from '../data/content';
import { useInView } from '../hooks/useInView';
import { ShimmerImage } from './ShimmerImage';

interface HotelsSectionProps {
  onFindHotel: () => void;
  onGroupAccommodation: () => void;
}

export function HotelsSection({
  onFindHotel,
  onGroupAccommodation,
}: HotelsSectionProps) {
  const { ref: sectionRef, inView } = useInView<HTMLDivElement>(0.1);

  return (
    <section
      id="hotels"
      className="bg-[#F3F7FB] py-24 text-[#123E68] md:py-32"
      aria-labelledby="hotels-heading"
    >
      <div ref={sectionRef} className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div
          className={`grid gap-10 pb-14 transition-all duration-700 ease-out lg:grid-cols-12 lg:items-end ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B88D3E] uppercase">
              Accommodation Partner Network
            </p>
            <h2
              id="hotels-heading"
              className="mt-4 font-serif text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[0.98] font-medium tracking-[-0.02em] text-[#123E68]"
            >
              Find Your Stay.
              <span
                className={`block text-[#25689C] transition-all delay-150 duration-700 ease-out ${
                  inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                At Every Level.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="max-w-xl text-[16px] leading-[1.7] text-[#123E68]/78">
              From internationally recognized luxury hotels to comfortable business
              accommodation and budget-conscious options, Moderntech DMC helps
              coordinate hotel arrangements across Addis Ababa.
            </p>
            <p className="mt-4 text-[13px] font-medium text-[#123E68]/65">
              In addition to the flagship Addis Ababa properties shown below, we
              source other premium, mid-range, and budget-friendly hotels based on
              your dates, district preference, and budget.
            </p>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {HOTEL_NETWORK_EXAMPLES.map((hotel, idx) => (
            <article
              key={hotel.id}
              className={`group flex flex-col border-b border-[#123E68]/12 pb-6 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-[#D6AD61] ${
                inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
              style={{ transitionDelay: `${inView ? 100 + idx * 100 : 0}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#DDE7F2]">
                <ShimmerImage
                  src={hotel.image ?? ''}
                  srcSet={hotel.imageSrcSet}
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  width={hotel.imageWidth}
                  height={hotel.imageHeight}
                  alt={hotel.imageAlt}
                  shimmerTone="light"
                  className={`object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
                    hotel.imagePosition ?? 'object-center'
                  }`}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="mt-2 min-h-[18px]">
                {hotel.photoCreditLabel && hotel.photoCreditUrl && (
                  <a
                    href={hotel.photoCreditUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10.5px] leading-tight text-[#123E68]/50 transition-colors hover:text-[#164B7E] hover:underline"
                  >
                    {hotel.photoCreditLabel}
                  </a>
                )}
              </div>

              <p className="mt-3 text-[10px] font-semibold tracking-[0.16em] text-[#B88D3E] uppercase">
                {hotel.category}
              </p>
              <h3 className="mt-2 font-serif text-[26px] leading-[1.12] font-medium text-[#123E68] transition-colors group-hover:text-[#25689C]">
                {hotel.name}
              </h3>
              <p className="mt-1.5 text-[12px] font-medium text-[#25689C]">
                {hotel.district}
              </p>
              <p className="mt-3 flex-1 text-[13.5px] leading-[1.65] text-[#123E68]/72">
                {hotel.description}
              </p>

              <div className="mt-4 pt-3">
                <a
                  href={hotel.officialGalleryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-[#164B7E]/30 pb-0.5 text-[11px] font-semibold tracking-[0.12em] text-[#164B7E] uppercase transition-colors hover:border-[#D6AD61] hover:text-[#123E68]"
                >
                  Official Gallery
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-5 text-[12px] text-[#123E68]/52">
          Properties shown are actual Addis Ababa hotels we assist clients in sourcing
          and coordinating. Official galleries open directly on each hotel&apos;s own
          website. No exclusive partnership, official brand endorsement, or guaranteed
          room inventory is implied; availability and rates are subject to confirmation.
        </p>

        <div className="mt-16 grid gap-10 border-t border-[#123E68]/12 pt-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-serif text-[32px] leading-[1.1] font-medium text-[#123E68]">
              Accommodation Coordination Services
            </h3>
            <p className="mt-4 text-[14px] leading-[1.7] text-[#123E68]/72">
              Tell us your room count, district preference, and budget tier. We prepare
              comparable hotel options aligned with your meeting or conference venues.
            </p>
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={onFindHotel}
                className="btn-sheen group inline-flex cursor-pointer items-center gap-2.5 bg-[#164B7E] px-6 py-3.5 text-[12px] font-semibold tracking-[0.13em] text-white uppercase shadow-[0_6px_18px_rgba(22,75,126,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#123E68] hover:shadow-[0_10px_24px_rgba(18,62,104,0.28)] active:scale-[0.98]"
              >
                Find My Hotel
                <ArrowRight
                  className="h-4 w-4 text-[#D6AD61] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={onGroupAccommodation}
                className="btn-slide-fill inline-flex cursor-pointer items-center gap-2.5 border border-[#164B7E]/35 bg-white px-6 py-3.5 text-[12px] font-semibold tracking-[0.13em] text-[#164B7E] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:border-[#164B7E] hover:text-white active:scale-[0.98]"
              >
                Request Group Accommodation
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ul className="grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
              {HOTEL_SERVICE_CAPABILITIES.map((item, idx) => (
                <li
                  key={item}
                  className={`flex items-start gap-3 border-b border-[#123E68]/8 pb-3 text-[14px] leading-[1.55] text-[#123E68]/82 transition-all duration-500 ease-out ${
                    inView ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-0'
                  }`}
                  style={{ transitionDelay: `${inView ? 220 + idx * 45 : 0}ms` }}
                >
                  <Check
                    className="mt-1 h-3.5 w-3.5 shrink-0 text-[#B88D3E]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
