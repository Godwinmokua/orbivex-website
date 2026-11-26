/**
 * Editable corporate contact details for ORBIVEX TECHNOLOGIES.
 * Update these values once official office lines, addresses, and social handles are finalized.
 */
export const ORBIVEX_CONTACT = {
  companyName: 'ORBIVEX TECHNOLOGIES',
  tagline: 'INNOVATE. DEVELOP. ELEVATE.',
  email: 'info@orbivex.co.ke',
  salesEmail: 'solutions@orbivex.co.ke',
  careersEmail: 'careers@orbivex.co.ke',
  phoneDisplay: '+254 700 000 000',
  phoneHref: 'tel:+254700000000',
  whatsappNumber: '254700000000',
  whatsappPrefill:
    'Hello ORBIVEX TECHNOLOGIES, I would like to discuss a technology project or service inquiry.',
  website: 'www.orbivex.co.ke',
  addressLine1: 'Westlands Business District, 6th Floor',
  addressLine2: 'Nairobi, Kenya',
  businessHours: 'Mon – Fri: 8:00 AM – 6:00 PM EAT | 24/7 Managed SOC & NOC Support',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.364476137573!2d36.7927116!3d-1.2647608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f173c0a1f9de7%3A0xad2c84df1f7f2ec8!2sWestlands%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1710000000000!5m2!1sen!2ske',
  socials: {
    linkedin: 'https://www.linkedin.com',
    x: 'https://x.com',
    github: 'https://github.com',
    facebook: 'https://www.facebook.com',
  },
  isPlaceholderNotice:
    'Placeholder corporate contact details displayed — easily editable in src/lib/contactConfig.ts once official lines are supplied.',
};

export function getWhatsAppLink(customMessage?: string) {
  const msg = encodeURIComponent(customMessage || ORBIVEX_CONTACT.whatsappPrefill);
  return `https://wa.me/${ORBIVEX_CONTACT.whatsappNumber}?text=${msg}`;
}
