/** Number as shown to visitors. */
export const WHATSAPP_DISPLAY_NUMBER = "+55 11 98316-8952";

/** Digits only, as wa.me requires. */
const WHATSAPP_NUMBER = WHATSAPP_DISPLAY_NUMBER.replace(/\D/g, "");

/** Link that opens a WhatsApp chat with the message already typed. */
export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
