/** Public WhatsApp contact number in international URL format (without '+'). */
export const WHATSAPP_NUMBER = '6282175305291';

/** Public contact email address. */
export const CONTACT_EMAIL = 'choqypenandasirait@gmail.com';

/** Default prefilled message for direct portfolio WhatsApp actions. */
export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Choqy, I visited your portfolio and would like to discuss an opportunity or collaboration.';

/** Builds a WhatsApp click-to-chat URL with a safely encoded prefilled message. */
export function createWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
