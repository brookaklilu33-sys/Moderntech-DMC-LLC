import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { IMAGE_META, MEDIA_ASSETS } from '../data/content';

interface NavbarProps {
  onGetProposal: () => void;
}

const NAV_LINKS = [
  { label: 'COP32', href: '#cop32' },
  { label: 'Hotels', href: '#hotels' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'Drivers', href: '#drivers' },
  { label: 'VIP Concierge', href: '#vip-concierge' },
  { label: 'Flights', href: '#flights' },
];

export function Navbar({ onGetProposal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#123E68]/12 bg-white/95 shadow-[0_8px_28px_rgba(18,62,104,0.08)] backdrop-blur-md'
          : 'border-b border-white/15 bg-[#164B7E]/82 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Supplied Moderntech DMC Brand Logo (animated) */}
        <a
          href="#top"
          className={`logo-sheen group relative flex shrink-0 items-center whitespace-nowrap border transition-all duration-300 hover:scale-[1.04] focus-visible:rounded ${
            scrolled
              ? 'border-[#D6AD61]/45 bg-[#123E68] px-3 py-1.5 shadow-[0_6px_18px_rgba(18,62,104,0.2)] hover:border-[#D6AD61]'
              : 'border-white/20 bg-[#0F3559]/45 px-2.5 py-1 hover:border-[#D6AD61]/80 hover:bg-[#123E68]/70'
          }`}
          aria-label="Moderntech DMC Home"
        >
          {/* Animated champagne-gold bottom underline accent */}
          <span
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-50 bg-[#D6AD61] transition-transform duration-500 ease-out group-hover:scale-x-100"
            aria-hidden="true"
          />
          <img
            src={MEDIA_ASSETS.logoStacked}
            alt="Moderntech DMC"
            width={IMAGE_META.logoStacked.width}
            height={IMAGE_META.logoStacked.height}
            className={`relative z-10 w-auto object-contain mix-blend-lighten transition-all duration-300 group-hover:brightness-110 ${
              scrolled ? 'h-9 md:h-10' : 'h-11 md:h-13'
            }`}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
          />
        </a>

        {/* Zone 2: 5 crisp single-line capability links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`group relative shrink-0 whitespace-nowrap py-1 text-[13px] font-medium tracking-[0.04em] transition-colors ${
                scrolled
                  ? 'text-[#123E68]/82 hover:text-[#123E68]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#D6AD61] transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary conversion button */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onGetProposal}
            className={`hidden shrink-0 whitespace-nowrap border px-5 py-2.5 text-[12px] font-semibold tracking-[0.06em] transition-colors duration-200 md:inline-flex ${
              scrolled
                ? 'border-[#164B7E] bg-[#164B7E] text-white hover:border-[#1B527D] hover:bg-[#1B527D]'
                : 'border-[#D6AD61] bg-[#D6AD61] text-[#071B35] hover:border-[#F2E8D5] hover:bg-[#F2E8D5]'
            }`}
          >
            Get My Proposal
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex h-11 w-11 items-center justify-center border transition-colors md:hidden ${
              scrolled
                ? 'border-[#123E68]/25 text-[#123E68] hover:border-[#164B7E]'
                : 'border-white/30 text-white hover:border-[#D6AD61] hover:text-[#D6AD61]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#123E68]/10 bg-white px-6 pb-8 pt-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {[
              ...NAV_LINKS,
              { label: 'Conferences', href: '#conferences' },
              { label: 'Addis Ababa Map', href: '#addis-ababa' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[48px] items-center border-b border-[#123E68]/10 text-base font-medium text-[#123E68] transition-colors hover:text-[#25689C]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onGetProposal();
            }}
            className="mt-6 flex min-h-[48px] w-full items-center justify-center bg-[#164B7E] px-6 text-sm font-semibold tracking-[0.05em] text-white transition-colors hover:bg-[#1B527D]"
          >
            Get My Proposal
          </button>
        </div>
      )}

      {/* Subtle corporate scroll progress hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#D6AD61]/90 transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
    </header>
  );
}
