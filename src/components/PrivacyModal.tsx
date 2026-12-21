import { useEffect } from 'react';
import { X } from 'lucide-react';
import { COMPANY_CONTACT } from '../data/content';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#123E68]/75 p-4 backdrop-blur-sm md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto bg-white p-7 text-[#164B7E] shadow-2xl md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close privacy policy"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center border border-[#164B7E]/15 text-[#164B7E] transition-colors hover:border-[#D6AD61] hover:bg-[#F2E8D5]"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-[11px] font-semibold tracking-[0.14em] text-[#123E68] uppercase">
          Legal & Privacy
        </p>
        <h3
          id="privacy-modal-title"
          className="mt-2 font-serif text-[32px] leading-tight text-[#164B7E]"
        >
          Privacy Policy
        </h3>

        <div className="mt-6 space-y-5 text-[14px] leading-[1.72] text-[#164B7E]/78">
          <p>
            Moderntech DMC respects the privacy of organizations, corporate
            travelers, and partners visiting this website.
          </p>
          <div>
            <h4 className="font-semibold text-[#164B7E]">Inquiry Information</h4>
            <p className="mt-1">
              Details entered in the contact form (such as name, organization,
              business email, country, travel dates, and service requirements)
              are formatted locally in your browser so you can transmit your
              brief directly to {COMPANY_CONTACT.email}. No information is sold
              or shared with unrelated third parties.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-[#164B7E]">
              Interactive Maps & Location Search
            </h4>
            <p className="mt-1">
              This website integrates Google Maps Platform features to display
              destinations and enable location searches in Ethiopia. Use of the
              interactive map is subject to the{' '}
              <a
                href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#123E68] underline"
              >
                Google Maps End User Additional Terms of Service
              </a>{' '}
              and the{' '}
              <a
                href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#123E68] underline"
              >
                Google Privacy Policy
              </a>
              .
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-[#164B7E]">Contact</h4>
            <p className="mt-1">
              For privacy questions or updates regarding your correspondence,
              please contact{' '}
              <a
                href={`mailto:${COMPANY_CONTACT.email}`}
                className="font-medium text-[#123E68] underline"
              >
                {COMPANY_CONTACT.email}
              </a>
              .
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-8 inline-flex min-h-[44px] items-center bg-[#164B7E] px-6 text-[13px] font-semibold text-white transition-colors hover:bg-[#123E68]"
        >
          Close
        </button>
      </div>
    </div>
  );
}
