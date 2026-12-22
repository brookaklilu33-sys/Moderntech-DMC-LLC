import { COMPANY_CONTACT, IMAGE_META, MEDIA_ASSETS } from '../data/content';
import { useInView } from '../hooks/useInView';

interface FooterProps {
  onOpenPrivacy: () => void;
}

export function Footer({ onOpenPrivacy }: FooterProps) {
  const { ref: footerRef, inView } = useInView<HTMLDivElement>(0.08);

  return (
    <footer className="bg-[#164B7E] pt-20 pb-10 text-white">
      <div
        ref={footerRef}
        className={`corp-reveal mx-auto max-w-[1360px] px-6 md:px-10 ${
          inView ? 'is-visible' : ''
        }`}
      >
        <div className="grid gap-12 border-b border-white/12 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img
              src={MEDIA_ASSETS.logoStacked}
              alt="Moderntech DMC"
              width={IMAGE_META.logoStacked.width}
              height={IMAGE_META.logoStacked.height}
              className="h-20 w-auto object-contain mix-blend-lighten"
              loading="lazy"
              decoding="async"
            />
            <p className="mt-6 max-w-xs text-[14px] leading-[1.7] text-white/70">
              {COMPANY_CONTACT.brandName} — {COMPANY_CONTACT.tagline}
            </p>
            <p className="mt-4 text-[13px]">
              <a
                href={`mailto:${COMPANY_CONTACT.email}`}
                className="border-b border-[#D6AD61]/50 pb-0.5 text-[#F2E8D5] transition-colors hover:border-[#D6AD61]"
              >
                {COMPANY_CONTACT.email}
              </a>
            </p>
            <p className="mt-2 text-[12px] text-white/50">
              {COMPANY_CONTACT.city}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <p className="mb-4 text-[11px] font-semibold tracking-[0.14em] text-[#D6AD61] uppercase">
                Services
              </p>
              <ul className="space-y-2.5 text-[13px] text-white/70">
                <li>
                  <a href="#cop32" className="transition-colors hover:text-white">
                    COP32 Coordination
                  </a>
                </li>
                <li>
                  <a href="#hotels" className="transition-colors hover:text-white">
                    Hotel Network
                  </a>
                </li>
                <li>
                  <a href="#fleet" className="transition-colors hover:text-white">
                    Executive Fleet
                  </a>
                </li>
                <li>
                  <a href="#drivers" className="transition-colors hover:text-white">
                    Personal Drivers
                  </a>
                </li>
                <li>
                  <a href="#vip-concierge" className="transition-colors hover:text-white">
                    VIP Concierge
                  </a>
                </li>
                <li>
                  <a href="#flights" className="transition-colors hover:text-white">
                    Flight Arrangements
                  </a>
                </li>
                <li>
                  <a href="#conferences" className="transition-colors hover:text-white">
                    Conference Logistics
                  </a>
                </li>
                <li>
                  <a href="#value" className="transition-colors hover:text-white">
                    Value &amp; Service Model
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-4 text-[11px] font-semibold tracking-[0.14em] text-[#D6AD61] uppercase">
                Addis Ababa
              </p>
              <ul className="space-y-2.5 text-[13px] text-white/70">
                <li>
                  <a href="#addis-ababa" className="transition-colors hover:text-white">
                    Bole International Airport
                  </a>
                </li>
                <li>
                  <a href="#addis-ababa" className="transition-colors hover:text-white">
                    Bole Business District
                  </a>
                </li>
                <li>
                  <a href="#addis-ababa" className="transition-colors hover:text-white">
                    Kazanchis &amp; UNECA
                  </a>
                </li>
                <li>
                  <a href="#addis-ababa" className="transition-colors hover:text-white">
                    Meskel Square
                  </a>
                </li>
                <li>
                  <a href="#addis-ababa" className="transition-colors hover:text-white">
                    Convention Centre Area
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-4 text-[11px] font-semibold tracking-[0.14em] text-[#D6AD61] uppercase">
                Company
              </p>
              <ul className="space-y-2.5 text-[13px] text-white/70">
                <li>
                  <a href="#process" className="transition-colors hover:text-white">
                    Service Process
                  </a>
                </li>
                <li>
                  <a href="#ecosystem" className="transition-colors hover:text-white">
                    Ethiopian Ecosystem
                  </a>
                </li>
                <li>
                  <a href="#contact" className="transition-colors hover:text-white">
                    Request a Proposal
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="text-left transition-colors hover:text-white"
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-[12px] text-white/50 sm:flex-row sm:items-center">
          <p>© 2026 Moderntech DMC. All rights reserved.</p>
          <p>
            Interactive maps powered by Google Maps Platform · Subject to{' '}
            <a
              href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white/80"
            >
              Google Maps Terms
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
