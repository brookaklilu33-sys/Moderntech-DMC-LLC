import { COMPANY_CONTACT } from '../data/content';

export interface InquiryPayload {
  fullName: string;
  organization: string;
  businessEmail: string;
  country: string;
  phoneWhatsapp: string;
  arrivalDate: string;
  departureDate: string;
  travelers: string;
  rooms: string;
  nights: string;
  servicesRequired: string[];
  budget: string;
  additionalInformation: string;
  /** Anti-spam honeypot field — should remain empty for human users. */
  website?: string;
}

export interface InquiryResult {
  delivered: boolean;
  deliveryMode: 'email-sent' | 'not-configured';
  referenceCode: string;
  submittedAt: string;
  recipient: string;
  mailtoHref: string;
  summaryText: string;
}

export class InquirySubmissionError extends Error {
  fallbackResult?: Omit<InquiryResult, 'delivered' | 'deliveryMode' | 'submittedAt'>;

  constructor(
    message: string,
    fallbackResult?: Omit<InquiryResult, 'delivered' | 'deliveryMode' | 'submittedAt'>
  ) {
    super(message);
    this.name = 'InquirySubmissionError';
    this.fallbackResult = fallbackResult;
  }
}

export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResult> {
  const response = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => null)) as
    | (InquiryResult & { error?: string })
    | null;

  if (!response.ok) {
    const message =
      data?.error ||
      `Unable to submit your proposal request right now. You can also email ${COMPANY_CONTACT.email} directly.`;
    throw new InquirySubmissionError(
      message,
      data?.summaryText && data?.mailtoHref
        ? {
            referenceCode: data.referenceCode || 'MT-DMC',
            recipient: data.recipient || COMPANY_CONTACT.email,
            mailtoHref: data.mailtoHref,
            summaryText: data.summaryText,
          }
        : undefined
    );
  }

  if (!data || !data.referenceCode) {
    throw new InquirySubmissionError(
      `Unexpected server response. Please email ${COMPANY_CONTACT.email} directly.`
    );
  }

  return data;
}
