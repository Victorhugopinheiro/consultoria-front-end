/** +55 11 98316-8952, digits only as wa.me requires. */
const WHATSAPP_NUMBER = "5511983168952";

/** Link that opens a WhatsApp chat with the message already typed. */
export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
