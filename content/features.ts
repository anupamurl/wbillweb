import type { IconName } from '@/components/Icon';
import type { Availability } from '@/components/landing/primitives';

/**
 * Every WBill feature with its real status, from the business plan
 * (sections 5, 7, 14 and 16) checked against what the code does today.
 * The home page, the Features page and the About page all read this list,
 * so a status only ever needs changing here.
 *
 *   live    — Available now
 *   planned — Coming soon (Phase 1)
 *   later   — Coming later (Phase 2 and after)
 */
export type Feature = {
  id: string;
  title: string;
  body: string;
  icon: IconName;
  status: Availability;
  group: 'billing' | 'gst' | 'photos' | 'brand' | 'shop';
};

export const features: Feature[] = [
  // Billing and sharing
  {
    id: 'unlimited',
    group: 'billing',
    icon: 'receipt',
    status: 'live',
    title: 'Free, unlimited bills',
    body: 'Make as many bills as you want. No monthly limit, no card needed. Each bill gets the next bill number and today’s date.',
  },
  {
    id: 'signup',
    group: 'billing',
    icon: 'phone',
    status: 'live',
    title: 'Sign up with your phone',
    body: 'Enter your mobile number and the OTP. No password to remember.',
  },
  {
    id: 'shop',
    group: 'billing',
    icon: 'store',
    status: 'live',
    title: 'Your shop on every bill',
    body: 'Add your shop name, address, phone and GSTIN (if you have one) once. They appear on every bill.',
  },
  {
    id: 'share',
    group: 'billing',
    icon: 'share',
    status: 'live',
    title: 'Share from your phone',
    body: 'Send the bill as a PDF on WhatsApp, SMS or any app — from your own phone. WBill never sends messages on its own.',
  },
  {
    id: 'link',
    group: 'billing',
    icon: 'chat',
    status: 'planned',
    title: 'Share as a bill link',
    body: 'Send a link the customer opens in any browser. Links are long and random, so nobody can guess them.',
  },
  {
    id: 'history',
    group: 'billing',
    icon: 'search',
    status: 'live',
    title: 'Find and resend old bills',
    body: 'Every bill is saved, newest first. Search by customer name, phone or bill number, and resend any bill in a tap.',
  },
  {
    id: 'export',
    group: 'billing',
    icon: 'download',
    status: 'planned',
    title: 'Excel export',
    body: 'Download your bills as an Excel sheet. Export stays free on every plan.',
  },
  {
    id: 'offline',
    group: 'billing',
    icon: 'bolt',
    status: 'later',
    title: 'Offline billing',
    body: 'Make bills on one phone even when the internet is down.',
  },

  // GST
  {
    id: 'business-type',
    group: 'gst',
    icon: 'layers',
    status: 'live',
    title: 'Setup for your business type',
    body: 'Pick your business type — for example mobile shop, clothing, electronics or hardware. While you type, WBill suggests matching items with a GST %.',
  },
  {
    id: 'gst-rate',
    group: 'gst',
    icon: 'percent',
    status: 'live',
    title: 'GST rate per item',
    body: 'Accept the suggested rate or change it. Bills show the tax breakup and your GSTIN.',
  },
  {
    id: 'non-gst',
    group: 'gst',
    icon: 'check',
    status: 'planned',
    title: 'GST or non-GST per item',
    body: 'Mark any item non-GST. One bill can be GST, non-GST or mixed. If no item has GST, the bill shows no tax details.',
  },
  {
    id: 'more-types',
    group: 'gst',
    icon: 'sparkle',
    status: 'later',
    title: 'More business types',
    body: 'More business types and item lists, added over time.',
  },

  // Item photos
  {
    id: 'photos',
    group: 'photos',
    icon: 'camera',
    status: 'planned',
    title: 'Up to 3 item photos per bill',
    body: 'Add photos of what the customer bought. The customer sees exactly what they bought, so there is no “which item?” argument later.',
  },

  // Your brand
  {
    id: 'logo',
    group: 'brand',
    icon: 'brush',
    status: 'planned',
    title: 'Your logo, colours and bill designs',
    body: 'Make bills look like your shop. Pro plan.',
  },
  {
    id: 'upi',
    group: 'brand',
    icon: 'hash',
    status: 'planned',
    title: 'UPI QR on the bill',
    body: 'A UPI QR with the exact bill amount, so customers can pay with any UPI app. WBill never touches the money. Pro plan.',
  },
  {
    id: 'branded-page',
    group: 'brand',
    icon: 'document',
    status: 'planned',
    title: 'Branded bill page',
    body: 'Bill links open on a page with your shop’s name and logo. Pro plan.',
  },

  // Your shop
  {
    id: 'phones',
    group: 'shop',
    icon: 'team',
    status: 'live',
    title: 'Staff phones',
    body: 'Owner and staff bill from their own phones and share the same bills. Free: 1 phone. Pro: up to 3 phones.',
  },
  {
    id: 'business-plan',
    group: 'shop',
    icon: 'users',
    status: 'later',
    title: 'Staff permissions and branches',
    body: 'More phones, staff permissions and branches, in the Business plan.',
  },
];

export const featureGroups: Array<{ id: Feature['group']; title: string; lead: string }> = [
  { id: 'billing', title: 'Billing and sharing', lead: 'Make the bill, share it, find it again, resend it.' },
  { id: 'gst', title: 'GST, your way', lead: 'GST is the shop’s choice — per item.' },
  { id: 'photos', title: 'Item photos', lead: 'Show the customer exactly what they bought.' },
  { id: 'brand', title: 'Your brand on the bill', lead: 'Bills that look professional and build trust.' },
  { id: 'shop', title: 'Your whole shop', lead: 'Owner and staff, on their own phones.' },
];

/** What WBill will never be (business plan, sections 2 and 22). */
export const whatWbillIsNot = [
  'No accounting — no ledgers, profit reports or expenses.',
  'No udhaar or dues tracking.',
  'No stock or inventory.',
  'WBill never handles money. A UPI QR sends payment straight to your bank.',
  'WBill never sends messages on its own. You share from your phone.',
  'No ads, and we never sell shop or customer data.',
];

/** The GST responsibility line. Shown wherever GST suggestions are mentioned. */
export const gstResponsibility =
  'Suggested GST rates are suggestions. You can change any rate. The shop is responsible for its GST rates and filings.';
