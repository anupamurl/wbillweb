/**
 * Plans and prices, from the WBill business plan (v1.0, 1 Dec 2026):
 * Free ₹0 · Pro ₹999/year (about ₹83/month) or ₹99/month · Business
 * ₹2,499/year, coming later. Edit here and the plan cards, the comparison
 * table and the FAQs all follow.
 *
 * There is no payment system yet. Nothing is charged, there is no buy
 * button, and Pro is "early access — free for now". Shops get notice
 * before anything is ever charged.
 *
 * Availability is stated per capability, matching what is actually built:
 *   true    — available now
 *   'app'   — built into the WBill mobile app, which is coming to the
 *             App Store and Google Play
 *   'soon'  — planned, not built yet
 *   false   — not in this plan
 *   string  — a short literal value shown as-is
 */
export type Cell = boolean | 'app' | 'soon' | string;

export type Plan = {
  id: 'free' | 'pro' | 'business';
  name: string;
  /** Headline price, e.g. "₹999". */
  price: string;
  /** What the price covers, e.g. "/ year". */
  period: string;
  /** A short line under the price. */
  priceNote: string;
  /** Shown as a pill on the card, e.g. "Early access". */
  badge?: string;
  blurb: string;
  highlights: Array<{ label: string; status?: 'app' | 'soon' }>;
  recommended?: boolean;
  /** The card's button. Without `href` the card shows `label` as plain text, not a button. */
  cta: { label: string; href?: string };
};

export const plans: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    price: '₹0',
    period: 'forever',
    priceNote: 'No card needed.',
    blurb: 'Unlimited digital bills. Everything you need to stop using a paper bill book.',
    highlights: [
      { label: 'Unlimited bills' },
      { label: 'Item and GST % suggestions for your business type' },
      { label: 'Share bills as PDF on WhatsApp' },
      { label: 'History, search and resend' },
      { label: '1 item photo per bill, 20 photo bills a month', status: 'soon' },
    ],
    cta: { label: 'Get started free', href: '/signup/' },
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '₹999',
    period: '/ year',
    priceNote: 'That is ₹83 a month. Or pay ₹99 monthly.',
    badge: 'Early access',
    blurb: 'Early access — free for now. ₹999/year once payments open.',
    highlights: [
      { label: 'Everything in Free' },
      { label: 'Up to 3 item photos on every bill', status: 'soon' },
      { label: 'Your logo, colours and bill designs', status: 'soon' },
      { label: 'UPI QR with the exact amount', status: 'soon' },
      { label: 'Branded bill link page', status: 'soon' },
      { label: 'Up to 3 phones per shop' },
    ],
    recommended: true,
    cta: { label: 'Join early access', href: '/signup/' },
  },
  {
    id: 'business',
    name: 'Business',
    price: '₹2,499',
    period: '/ year',
    priceNote: 'Coming later.',
    blurb: 'For shops with more staff or more than one branch.',
    highlights: [
      { label: 'Everything in Pro' },
      { label: 'More phones per shop', status: 'soon' },
      { label: 'Staff permissions', status: 'soon' },
      { label: 'Branches', status: 'soon' },
    ],
    cta: { label: 'Coming later' },
  },
];

export const comparison: Array<{ group: string; rows: Array<{ label: string; cells: [Cell, Cell, Cell] }> }> = [
  {
    group: 'Billing',
    rows: [
      { label: 'Unlimited bills', cells: [true, true, true] },
      { label: 'Business-type setup with item and GST % suggestions', cells: [true, true, true] },
      { label: 'GST rate per item', cells: [true, true, true] },
      { label: 'Mark any item non-GST', cells: ['soon', 'soon', 'soon'] },
      { label: 'Share as PDF on WhatsApp', cells: [true, true, true] },
      { label: 'Share as a bill link', cells: ['soon', 'soon', 'soon'] },
      { label: 'History, search and resend', cells: [true, true, true] },
      { label: 'Excel export of bills', cells: ['soon', 'soon', 'soon'] },
    ],
  },
  {
    group: 'Item photos',
    rows: [
      { label: 'Photos per bill', cells: ['1', 'Up to 3', 'Up to 3'] },
      { label: 'Photo bills a month', cells: ['20', 'Unlimited', 'Unlimited'] },
      { label: 'Old bills keep their photos if Pro ends', cells: [true, true, true] },
    ],
  },
  {
    group: 'Your brand',
    rows: [
      { label: 'Logo, colours and bill designs', cells: [false, 'soon', 'soon'] },
      { label: 'UPI QR with the exact amount on the bill', cells: [false, 'soon', 'soon'] },
      { label: 'Branded bill link page', cells: [false, 'soon', 'soon'] },
      { label: '“Made with WBill” line on the bill', cells: ['Shown', 'Removed', 'Removed'] },
    ],
  },
  {
    group: 'Your shop',
    rows: [
      { label: 'Phones per shop', cells: ['1', 'Up to 3', 'More'] },
      { label: 'Staff permissions and branches', cells: [false, false, 'soon'] },
    ],
  },
  {
    group: 'For your customers',
    rows: [{ label: 'Receiving bills from you', cells: ['Always free', 'Always free', 'Always free'] }],
  },
];

/** Shown under every plan listing. */
export const neverLocked = 'Billing, search and export stay free. Your bills are never locked.';

/** One plain-English paragraph on what the plans cost, reused by FAQs. */
export const priceSummary =
  'Billing is free and unlimited. Pro costs ₹999 a year (about ₹83 a month), or ₹99 a month. Pro adds up to 3 item photos per bill, your logo and bill designs, a UPI QR on the bill and up to 3 phones per shop. Right now Pro is in early access and free. We will give you notice before payments start. A Business plan for shops with more staff or branches will come later.';
