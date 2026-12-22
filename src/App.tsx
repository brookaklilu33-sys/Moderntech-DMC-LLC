import { Suspense, lazy, useEffect, useState } from 'react';
import type { InquiryPreset } from './components/ContactSection';
import { Cop32Section } from './components/Cop32Section';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HotelsSection } from './components/HotelsSection';
import { Navbar } from './components/Navbar';
import { QuotaBanner } from './components/QuotaBanner';
import { scheduleIdleImageWarmup } from './utils/preloadImages';

// Code-split below-the-fold sections (including the Google Maps SDK bundle)
// so new devices download and render the hero immediately.
const FleetSection = lazy(() =>
  import('./components/FleetSection').then((m) => ({ default: m.FleetSection }))
);
const DriversSection = lazy(() =>
  import('./components/DriversSection').then((m) => ({ default: m.DriversSection }))
);
const VipConciergeSection = lazy(() =>
  import('./components/VipConciergeSection').then((m) => ({
    default: m.VipConciergeSection,
  }))
);
const FlightsSection = lazy(() =>
  import('./components/FlightsSection').then((m) => ({ default: m.FlightsSection }))
);
const ValueJourneySection = lazy(() =>
  import('./components/ValueJourneySection').then((m) => ({
    default: m.ValueJourneySection,
  }))
);
const ConferenceSection = lazy(() =>
  import('./components/ConferenceSection').then((m) => ({
    default: m.ConferenceSection,
  }))
);
const AddisMapSection = lazy(() =>
  import('./components/AddisMapSection').then((m) => ({ default: m.AddisMapSection }))
);
const ProcessSection = lazy(() =>
  import('./components/ProcessSection').then((m) => ({ default: m.ProcessSection }))
);
const PartnersSection = lazy(() =>
  import('./components/PartnersSection').then((m) => ({ default: m.PartnersSection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const PrivacyModal = lazy(() =>
  import('./components/PrivacyModal').then((m) => ({ default: m.PrivacyModal }))
);

function SectionFallback({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <div
      className={`min-h-[360px] w-full ${
        tone === 'dark' ? 'skeleton-shimmer-dark' : 'skeleton-shimmer-light'
      }`}
      aria-hidden="true"
    />
  );
}

export default function App() {
  const [inquiryPreset, setInquiryPreset] = useState<InquiryPreset | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    scheduleIdleImageWarmup();
  }, []);

  const scrollToContact = (preset?: Omit<InquiryPreset, 'stamp'>) => {
    if (preset) {
      setInquiryPreset({ ...preset, stamp: Date.now() });
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#123E68]">
      <QuotaBanner />
      <Navbar onGetProposal={() => scrollToContact()} />

      <main>
        <HeroSection
          onPlanCop32={() =>
            scrollToContact({
              services: [
                'Complete COP32 package',
                'Hotel accommodation',
                'Airport pickup',
                'Personal driver',
              ],
            })
          }
        />

        <Cop32Section
          onPlanCop32={() =>
            scrollToContact({
              services: [
                'Complete COP32 package',
                'Hotel accommodation',
                'Airport pickup',
                'Personal driver',
                'Conference transportation',
              ],
            })
          }
        />

        <HotelsSection
          onFindHotel={() =>
            scrollToContact({
              services: ['Hotel accommodation'],
            })
          }
          onGroupAccommodation={() =>
            scrollToContact({
              services: ['Hotel accommodation', 'Conference transportation'],
            })
          }
        />

        <Suspense fallback={<SectionFallback tone="dark" />}>
          <FleetSection
            onRequestVehicle={(vehicleServiceLabel) =>
              scrollToContact({
                services: [vehicleServiceLabel, 'Personal driver'],
              })
            }
          />
        </Suspense>

        <Suspense fallback={<SectionFallback tone="light" />}>
          <DriversSection
            onArrangeDriver={() =>
              scrollToContact({
                services: ['Personal driver', 'Airport pickup'],
              })
            }
          />
        </Suspense>

        <Suspense fallback={<SectionFallback tone="dark" />}>
          <VipConciergeSection
            onRequestConcierge={() =>
              scrollToContact({
                services: [
                  'Corporate hospitality',
                  'Airport pickup',
                  'Personal driver',
                  'Toyota Land Cruiser',
                ],
              })
            }
          />
        </Suspense>

        <Suspense fallback={<SectionFallback tone="light" />}>
          <FlightsSection
            onFindFlight={() =>
              scrollToContact({
                services: ['International flight assistance'],
              })
            }
          />
        </Suspense>

        <Suspense fallback={<SectionFallback tone="light" />}>
          <ValueJourneySection />
        </Suspense>

        <Suspense fallback={<SectionFallback tone="light" />}>
          <ConferenceSection
            onDiscussEvent={() =>
              scrollToContact({
                services: ['Meeting and event support', 'Conference transportation'],
              })
            }
          />
        </Suspense>

        <Suspense fallback={<SectionFallback tone="light" />}>
          <AddisMapSection />
        </Suspense>

        <Suspense fallback={<SectionFallback tone="dark" />}>
          <ProcessSection />
        </Suspense>

        <Suspense fallback={<SectionFallback tone="light" />}>
          <PartnersSection />
        </Suspense>

        <Suspense fallback={<SectionFallback tone="light" />}>
          <ContactSection preset={inquiryPreset} />
        </Suspense>
      </main>

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />
      {privacyOpen && (
        <Suspense fallback={null}>
          <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}
