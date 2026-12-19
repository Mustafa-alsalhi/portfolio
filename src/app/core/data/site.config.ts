import { SiteConfig } from '../models/portfolio.models';

/**
 * Central site configuration.
 * Replace any `[PLACEHOLDER]` values before deploying to production.
 * Links containing `[PLACEHOLDER]` or empty strings are automatically
 * disabled/hidden gracefully in the UI so visitors never hit broken URLs.
 */
export const SITE_CONFIG: SiteConfig = {
  brandName: 'CodeMSA',
  ownerName: {
    ar: 'مصطفى محمد ياسين صالح',
    en: 'Mustafa Mohammed Yaseen Saleh',
  },
  displayName: 'Mustafa Alsalhi',

  // Confirmed active profile
  githubUrl: 'https://github.com/Mustafa-alsalhi',

  // Replace with your real values before launch
  linkedinUrl: '[LINKEDIN_URL]',
  email: '[EMAIL]',
  phone: '[PHONE_NUMBER]',
  whatsappNumber: '[WHATSAPP_INTERNATIONAL_NUMBER]', // e.g. '9677XXXXXXXX' (digits only, with country code)
  cvUrl: '[CV_PDF_PATH_OR_URL]', // e.g. '/cv/Mustafa-Alsalhi-CV.pdf'
  siteUrl: '[SITE_DOMAIN]', // e.g. 'https://codemsa.dev'

  /**
   * Optional JSON POST endpoint (Formspree, Web3Forms, or custom ASP.NET Core API).
   * When left empty (''), the contact form transparently presents 1-click
   * mailto:, WhatsApp, and copy-email actions without claiming a server submission.
   */
  contactEndpoint: '',
};

/**
 * Returns true only when a config value is non-empty and not a `[PLACEHOLDER]`.
 */
export function isConfiguredValue(value: string | null | undefined): boolean {
  if (!value) {
    return false;
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return false;
  }
  return !(trimmed.startsWith('[') && trimmed.endsWith(']'));
}

/**
 * Returns true when a URL is configured and safe to use in href.
 */
export function isConfiguredUrl(value: string | null | undefined): boolean {
  if (!isConfiguredValue(value)) {
    return false;
  }
  const trimmed = value!.trim();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/')
  );
}

/**
 * Builds a clean WhatsApp link when whatsappNumber is configured.
 */
export function buildWhatsAppUrl(message?: string): string | null {
  if (!isConfiguredValue(SITE_CONFIG.whatsappNumber)) {
    return null;
  }
  const digits = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  if (!digits) {
    return null;
  }
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Builds a mailto: link when email is configured.
 */
export function buildMailtoUrl(subject?: string, body?: string): string | null {
  if (!isConfiguredValue(SITE_CONFIG.email)) {
    return null;
  }
  const params = new URLSearchParams();
  if (subject) {
    params.set('subject', subject);
  }
  if (body) {
    params.set('body', body);
  }
  const query = params.toString();
  return query ? `mailto:${SITE_CONFIG.email}?${query}` : `mailto:${SITE_CONFIG.email}`;
}
