import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const DEFAULT_RECIPIENT = 'trade@moderntechethiopia.com';

const ALLOWED_BUDGETS = new Set([
  'Premium',
  'Mid-range',
  'Budget-conscious',
  'Flexible — recommend options',
]);

const ALLOWED_SERVICES = new Set([
  'International flight assistance',
  'Hotel accommodation',
  'Airport pickup',
  'Personal driver',
  'Executive SUV',
  'Toyota Land Cruiser',
  'Sedan',
  'Minivan',
  'Coaster or group bus',
  'Conference transportation',
  'Meeting and event support',
  'Corporate hospitality',
  'Complete COP32 package',
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Lightweight per-IP rate limiter (8 submissions per 10 minutes)
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 8;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 5000) {
    for (const [k, v] of rateBuckets.entries()) {
      if (v.resetAt < now) rateBuckets.delete(k);
    }
  }
  const existing = rateBuckets.get(ip);
  if (!existing || existing.resetAt < now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  existing.count += 1;
  return existing.count > RATE_MAX;
}

function cleanLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

function cleanMultiline(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function cleanPositiveIntString(value: unknown): string {
  if (typeof value !== 'string' && typeof value !== 'number') return '';
  const str = String(value).trim();
  if (!str) return '';
  const num = Number(str);
  if (!Number.isInteger(num) || num < 1 || num > 10000) return '';
  return String(num);
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildHtmlEmail(fields: {
  referenceCode: string;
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
  budget: string;
  servicesRequired: string[];
  additionalInformation: string;
}): string {
  const row = (label: string, val: string) =>
    `<tr><td style="padding:8px 12px;border-bottom:1px solid #e5edf5;color:#4f6b8a;font-size:13px;width:190px;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #e5edf5;color:#123e68;font-size:14px;">${escapeHtml(val)}</td></tr>`;

  const servicesHtml =
    fields.servicesRequired.length > 0
      ? `<ul style="margin:0;padding-left:18px;color:#123e68;font-size:14px;">${fields.servicesRequired
          .map((s) => `<li style="margin:3px 0;">${escapeHtml(s)}</li>`)
          .join('')}</ul>`
      : '<span style="color:#4f6b8a;">General Addis Ababa coordination inquiry</span>';

  return `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#f3f7fb;font-family:Arial,Helvetica,sans-serif;">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #d7e2ee;">
      <div style="background:#164b7e;padding:22px 26px;color:#ffffff;">
        <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#d6ad61;">Moderntech DMC · Proposal Inquiry</p>
        <h1 style="margin:8px 0 0;font-size:22px;font-weight:600;">Reference ${escapeHtml(fields.referenceCode)}</h1>
      </div>
      <div style="padding:20px 26px;">
        <table style="width:100%;border-collapse:collapse;">
          ${row('Full Name', fields.fullName)}
          ${row('Company / Organization', fields.organization)}
          ${row('Business Email', fields.businessEmail)}
          ${row('Country', fields.country)}
          ${row('Telephone / WhatsApp', fields.phoneWhatsapp || 'Not provided')}
          ${row('Arrival Date', fields.arrivalDate || 'Not specified')}
          ${row('Departure Date', fields.departureDate || 'Not specified')}
          ${row('Travelers', fields.travelers || 'Not specified')}
          ${row('Rooms', fields.rooms || 'Not specified')}
          ${row('Nights', fields.nights || 'Not specified')}
          ${row('Budget Tier', fields.budget)}
          <tr>
            <td style="padding:8px 12px;border-bottom:1px solid #e5edf5;color:#4f6b8a;font-size:13px;vertical-align:top;">Services Required</td>
            <td style="padding:8px 12px;border-bottom:1px solid #e5edf5;">${servicesHtml}</td>
          </tr>
          ${row('Additional Information', fields.additionalInformation || 'None provided')}
        </table>
      </div>
      <div style="padding:14px 26px;background:#f7f9fc;font-size:12px;color:#5a7390;">
        Submitted via the Moderntech DMC Addis Ababa website. Reply directly to respond to ${escapeHtml(fields.fullName)}.
      </div>
    </div>
  </body>
</html>`;
}

async function sendViaResend(params: {
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from =
    process.env.RESEND_FROM?.trim() || 'Moderntech DMC <onboarding@resend.dev>';
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [params.to],
      reply_to: params.replyTo,
      subject: params.subject,
      text: params.text,
      html: params.html,
    }),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Resend HTTP ${res.status}: ${errText.slice(0, 200)}`);
  }
}

async function sendViaSmtp(params: {
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}): Promise<void> {
  const host = process.env.SMTP_HOST?.trim() || '';
  const port = Number(process.env.SMTP_PORT) || 587;
  const user = process.env.SMTP_USER?.trim() || '';
  const pass = process.env.SMTP_PASS || '';
  const from = process.env.SMTP_FROM?.trim() || user;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from,
    to: params.to,
    replyTo: params.replyTo,
    subject: params.subject,
    text: params.text,
    html: params.html,
  });
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/inquiries', async (req: Request, res: Response) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(ip)) {
      res.status(429).json({
        error: 'Too many inquiry requests. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    // Silent honeypot drop for bots
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(200).json({
        delivered: true,
        deliveryMode: 'email-sent',
        referenceCode: 'MT-DMC-OK',
        submittedAt: new Date().toISOString(),
        recipient: DEFAULT_RECIPIENT,
        summaryText: '',
        mailtoHref: `mailto:${DEFAULT_RECIPIENT}`,
      });
      return;
    }

    const fullName = cleanLine(body.fullName, 140);
    const organization = cleanLine(body.organization, 160);
    const businessEmail = cleanLine(body.businessEmail, 160);
    const country = cleanLine(body.country, 100);
    const phoneWhatsapp = cleanLine(body.phoneWhatsapp, 60);
    const arrivalDate = cleanLine(body.arrivalDate, 20);
    const departureDate = cleanLine(body.departureDate, 20);
    const travelers = cleanPositiveIntString(body.travelers);
    const rooms = cleanPositiveIntString(body.rooms);
    const nights = cleanPositiveIntString(body.nights);
    const rawBudget = cleanLine(body.budget, 60);
    const budget = ALLOWED_BUDGETS.has(rawBudget)
      ? rawBudget
      : 'Flexible — recommend options';
    const rawServices = Array.isArray(body.servicesRequired)
      ? body.servicesRequired
      : [];
    const servicesRequired = Array.from(
      new Set(
        rawServices
          .map((s) => cleanLine(s, 80))
          .filter((s) => ALLOWED_SERVICES.has(s))
      )
    );
    const additionalInformation = cleanMultiline(body.additionalInformation, 2500);

    if (!fullName || !organization || !EMAIL_RE.test(businessEmail) || !country) {
      res.status(400).json({
        error:
          'Please provide your full name, organization, a valid business email, and country.',
      });
      return;
    }

    if (arrivalDate && departureDate && departureDate < arrivalDate) {
      res.status(400).json({
        error: 'Departure date cannot be earlier than arrival date.',
      });
      return;
    }

    const recipient = cleanLine(process.env.INQUIRY_TO_EMAIL, 160) || DEFAULT_RECIPIENT;
    const refSuffix = crypto.randomBytes(3).toString('hex').toUpperCase();
    const referenceCode = `MT-DMC-${refSuffix}`;
    const submittedAt = new Date().toISOString();

    const summaryLines = [
      `Reference: ${referenceCode}`,
      `Full Name: ${fullName}`,
      `Company / Organization: ${organization}`,
      `Business Email: ${businessEmail}`,
      `Country: ${country}`,
      `Telephone / WhatsApp: ${phoneWhatsapp || 'Not provided'}`,
      '',
      `Arrival Date: ${arrivalDate || 'Not specified'}`,
      `Departure Date: ${departureDate || 'Not specified'}`,
      `Number of Travelers: ${travelers || 'Not specified'}`,
      `Number of Rooms: ${rooms || 'Not specified'}`,
      `Number of Nights: ${nights || 'Not specified'}`,
      `Budget Tier: ${budget}`,
      '',
      'Services Required:',
      ...(servicesRequired.length > 0
        ? servicesRequired.map((s) => `- ${s}`)
        : ['- General Addis Ababa coordination inquiry']),
      '',
      `Additional Information: ${additionalInformation || 'None provided'}`,
    ];

    const summaryText = summaryLines.join('\n');
    const subjectText = `Moderntech DMC Proposal Request [${referenceCode}] — ${organization}`;
    const mailtoHref = `mailto:${recipient}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(summaryText)}`;

    const hasResend = Boolean(process.env.RESEND_API_KEY?.trim());
    const hasSmtp = Boolean(
      process.env.SMTP_HOST?.trim() &&
        process.env.SMTP_USER?.trim() &&
        process.env.SMTP_PASS
    );

    if (!hasResend && !hasSmtp) {
      res.status(200).json({
        delivered: false,
        deliveryMode: 'not-configured',
        referenceCode,
        submittedAt,
        recipient,
        summaryText,
        mailtoHref,
      });
      return;
    }

    const html = buildHtmlEmail({
      referenceCode,
      fullName,
      organization,
      businessEmail,
      country,
      phoneWhatsapp,
      arrivalDate,
      departureDate,
      travelers,
      rooms,
      nights,
      budget,
      servicesRequired,
      additionalInformation,
    });

    try {
      if (hasResend) {
        await sendViaResend({
          to: recipient,
          replyTo: businessEmail,
          subject: subjectText,
          text: summaryText,
          html,
        });
      } else {
        await sendViaSmtp({
          to: recipient,
          replyTo: businessEmail,
          subject: subjectText,
          text: summaryText,
          html,
        });
      }

      res.status(200).json({
        delivered: true,
        deliveryMode: 'email-sent',
        referenceCode,
        submittedAt,
        recipient,
        summaryText,
        mailtoHref,
      });
    } catch (err) {
      console.error('Inquiry email delivery failed:', err instanceof Error ? err.message : 'Unknown error');
      res.status(502).json({
        error:
          'We could not deliver your email automatically right now. Please use the email link or try again shortly.',
        referenceCode,
        recipient,
        summaryText,
        mailtoHref,
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    const immutableOpts = { maxAge: '1y', immutable: true };
    app.use('/img', express.static(path.join(distPath, 'img'), immutableOpts));
    app.use('/assets', express.static(path.join(distPath, 'assets'), immutableOpts));
    app.use('/src/assets', express.static(path.join(distPath, 'src/assets'), immutableOpts));
    app.use(express.static(distPath, { index: false }));
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Moderntech DMC server listening on http://localhost:${PORT}`);
  });
}

void startServer();
