import { useState } from 'react';
import { AddisMapSection } from './components/AddisMapSection';
import { ConferenceSection } from './components/ConferenceSection';
import { ContactSection, type InquiryPreset } from './components/ContactSection';
import { Cop32Section } from './components/Cop32Section';
import { DriversSection } from './components/DriversSection';
import { FleetSection } from './components/FleetSection';
import { FlightsSection } from './components/FlightsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HotelsSection } from './components/HotelsSection';
import { Navbar } from './components/Navbar';
import { PartnersSection } from './components/PartnersSection';
import { PrivacyModal } from './components/PrivacyModal';
import { ProcessSection } from './components/ProcessSection';
import { QuotaBanner } from './components/QuotaBanner';
import { ValueJourneySection } from './components/ValueJourneySection';
import { VipConciergeSection } from './components/VipConciergeSection';

export default function App() {
  const [inquiryPreset, setInquiryPreset] = useState<InquiryPreset | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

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

        <FleetSection
          onRequestVehicle={(vehicleServiceLabel) =>
            scrollToContact({
              services: [vehicleServiceLabel, 'Personal driver'],
            })
          }
        />

        <DriversSection
          onArrangeDriver={() =>
            scrollToContact({
              services: ['Personal driver', 'Airport pickup'],
            })
          }
        />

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

        <FlightsSection
          onFindFlight={() =>
            scrollToContact({
              services: ['International flight assistance'],
            })
          }
        />

        <ValueJourneySection />

        <ConferenceSection
          onDiscussEvent={() =>
            scrollToContact({
              services: ['Meeting and event support', 'Conference transportation'],
            })
          }
        />

        <AddisMapSection />

        <ProcessSection />

        <PartnersSection />

        <ContactSection preset={inquiryPreset} />
      </main>

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />
      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
