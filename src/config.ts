/**
 * Site configuration — replace these values (or set the VITE_* env vars in a .env file)
 * once real contact details exist. Nothing here is a real company contact.
 *
 *  VITE_WHATSAPP_NUMBER  digits only, with country code, e.g. 919XXXXXXXXX
 *  VITE_CONTACT_EMAIL    enquiry email address
 *  VITE_FORM_ENDPOINT    optional Formspree-style URL; when set, the form POSTs JSON there
 *  VITE_INSTAGRAM_URL / VITE_LINKEDIN_URL  social profile links
 */
const env = import.meta.env

const whatsappNumber = ((env.VITE_WHATSAPP_NUMBER as string | undefined) ?? '').replace(/\D/g, '')

export const siteConfig = {
  whatsappNumber,
  email: (env.VITE_CONTACT_EMAIL as string | undefined) ?? '',
  formEndpoint: (env.VITE_FORM_ENDPOINT as string | undefined) ?? '',
  /** Shown on the page until real details are configured. */
  placeholderPhone: '+91 XXXXX XXXXX',
  placeholderEmail: 'hello@your-domain.com',
  social: {
    instagram: (env.VITE_INSTAGRAM_URL as string | undefined) ?? 'https://www.instagram.com/',
    linkedin: (env.VITE_LINKEDIN_URL as string | undefined) ?? 'https://www.linkedin.com/',
  },
}

export const whatsappLink = (text = '') => {
  const base = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}`
    : 'https://wa.me/'
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}
