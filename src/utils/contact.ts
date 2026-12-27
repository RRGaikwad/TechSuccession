/**
 * Normalizes an Indian or international phone string to wa.me digits format.
 * Handles "+91 95116 18005", "919511618005", or "9511618005".
 */
export function normalizeWhatsAppDigits(raw?: string): string {
  const digits = (raw || '').replace(/\D/g, '');
  if (!digits) return '919511618005';
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

/**
 * Builds a properly URL-encoded WhatsApp chat URL.
 * Safe for "&", "#", spaces, and non-Latin text such as Marathi.
 */
export function buildWhatsAppUrl(phone?: string, message?: string): string {
  const digits = normalizeWhatsAppDigits(phone);
  if (!message) return `https://wa.me/${digits}`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Formats a phone string cleanly for `tel:` href attributes.
 */
export function formatTelHref(raw?: string): string {
  const digits = normalizeWhatsAppDigits(raw);
  return `tel:+${digits}`;
}

/**
 * Formats a phone string cleanly for display (e.g., "+91 95116 18005").
 */
export function formatDisplayPhone(raw?: string): string {
  const digits = normalizeWhatsAppDigits(raw);
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return raw?.trim() || `+${digits}`;
}
