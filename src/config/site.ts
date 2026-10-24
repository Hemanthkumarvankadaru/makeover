
/** Digits only, country code first, no "+" and no spaces (required by wa.me links). */
export const WHATSAPP_NUMBER = '919398725756';

export const WHATSAPP_DISPLAY = '+91 93987 25756';
export const WHATSAPP_TEL_HREF = `tel:+${WHATSAPP_NUMBER}`;

export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/REPLACE_WITH_SALON_INSTAGRAM_HANDLE',
  facebook: 'https://facebook.com/REPLACE_WITH_SALON_FACEBOOK_PAGE',
};

export function buildWhatsAppLink(message?: string): string {
  return message
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${WHATSAPP_NUMBER}`;
}
