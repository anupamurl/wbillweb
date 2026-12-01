import { brand } from './brand';

/**
 * Site-wide copy and navigation, so the header, footer, metadata and
 * structured data never drift apart. `brand` (generated from the shared
 * tokens) stays the source for the URL and support email.
 */
export const site = {
  name: 'WBill',
  /** Full brand name, as the business plan states it. */
  fullName: 'WBill – Digital Billing App',
  defaultTitle: 'WBill – Digital Billing App | Free Bills with Item Photos',
  /** Names search engines and AI assistants should treat as this brand. */
  alternateNames: ['WBill – Digital Billing App', 'WBill - Digital Billing App', 'wbill', 'W Bill', 'wbill.app'],
  description:
    'WBill is a free billing app for small shops. Make digital bills in seconds and share them on WhatsApp from your phone. Add item photos, a UPI QR and your logo. Unlimited bills, free.',
  tagline: 'Bills with photos. Customer sees exactly what they bought.',
  email: brand.email,
  url: brand.url,
  /**
   * WhatsApp support, from the business plan (section 18). Put the support
   * number here as digits with country code (e.g. '9198xxxxxxxx'); until it
   * is set, the site shows the hours but no WhatsApp button.
   */
  whatsapp: '',
  supportHours: '10 am – 7 pm',
  supportReply: 'We reply within 24 hours.',
};

export const primaryNav = [
  { href: '/features/', label: 'Features' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/about/', label: 'About' },
  { href: '/support/', label: 'Support' },
] as const;

export const footerNav = [
  {
    heading: 'Product',
    links: [
      { href: '/features/', label: 'Features' },
      { href: '/features/#photos', label: 'Item photos' },
      { href: '/features/#gst', label: 'GST bills' },
      { href: '/pricing/', label: 'Pricing' },
      { href: '/#faq', label: 'FAQ' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { href: '/about/', label: 'About' },
      { href: '/support/', label: 'Support' },
      { href: `mailto:${brand.email}`, label: 'Contact' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { href: '/invoice-format/', label: 'Bill format guides' },
      { href: '/invoice-format/gst-invoice-format/', label: 'GST bill format' },
      { href: '/invoice-format/bill-book-format/', label: 'Bill book format' },
      { href: '/invoice-format/send-bill-on-whatsapp/', label: 'Send a bill on WhatsApp' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { href: '/privacy/', label: 'Privacy policy' },
      { href: '/your-data/', label: 'Your data rights' },
      { href: '/terms/', label: 'Terms of service' },
    ],
  },
] as const;
