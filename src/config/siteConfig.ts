/**
 * Central site configuration with configurable environment variables.
 */
export const siteConfig = {
  brandName: 'RAVISHA STUDIOS',
  brandTagline: 'Creative & Digital Growth Agency',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://ravishastudios.com',

  contact: {
    email: import.meta.env.VITE_CONTACT_EMAIL || 'lepri69gg82@gmail.com',
    /**
     * Primary WhatsApp number in international digits only (91 + 9088559797).
     */
    whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '919088559797',
    /**
     * Optional direct WhatsApp redirect link (e.g., wa.me or wa.link URL).
     * When set, WhatsApp enquiries redirect directly to this link.
     */
    whatsappLink: import.meta.env.VITE_WHATSAPP_LINK || '',
    phones: [
      { display: '+91 9088559797', href: 'tel:+919088559797', label: 'Primary & WhatsApp' },
      { display: '+91 8100553162', href: 'tel:+918100553162', label: 'Secondary' },
    ],
    location: import.meta.env.VITE_STUDIO_LOCATION || 'Kolkata, India · Serving Clients Worldwide',
  },

  social: {
    instagram: import.meta.env.VITE_INSTAGRAM_URL || 'https://instagram.com/ravishastudios',
    linkedin: import.meta.env.VITE_LINKEDIN_URL || 'https://linkedin.com/company/ravisha-studios',
  },

  /**
   * Form submission endpoint. Defaults to the local/integrated SQL + Email API (/api/enquiries).
   */
  formEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '/api/enquiries',
} as const;

export function getWhatsAppUrl(prefilledMessage?: string): string {
  const baseMessage =
    prefilledMessage ||
    'Hello Ravisha Studios, I would like to discuss a project for my business.';

  if (siteConfig.contact.whatsappLink) {
    try {
      const url = new URL(siteConfig.contact.whatsappLink);
      if (!url.searchParams.has('text')) {
        url.searchParams.set('text', baseMessage);
      }
      return url.toString();
    } catch {
      return siteConfig.contact.whatsappLink;
    }
  }

  const cleanNumber = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  if (!cleanNumber) {
    return `https://wa.me/?text=${encodeURIComponent(baseMessage)}`;
  }
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(baseMessage)}`;
}
