import { formatBillNo, type Bill, type Shop } from './models';

/**
 * Pro bill branding (colour + design) and the UPI QR. Mirrors
 * wbillmobile/lib/core/branding.dart and the checks in firestore.rules.
 */

export const DEFAULT_BRAND_COLOR = '#0F62FE';

/** Colours offered in the picker; any #RRGGBB is accepted. */
export const BRAND_COLORS = ['#0F62FE', '#161616', '#198038', '#DA1E28', '#8A3FFC', '#D12771', '#B28600', '#007D79'] as const;

export type BillDesign = 'classic' | 'bold' | 'minimal';

export const BILL_DESIGNS: Array<{ id: BillDesign; name: string; body: string }> = [
  { id: 'classic', name: 'Classic', body: 'A thin colour bar and a light summary card.' },
  { id: 'bold', name: 'Bold', body: 'Your colour across the top, with the shop name in white.' },
  { id: 'minimal', name: 'Minimal', body: 'Black and white with a single colour accent.' },
];

export function asBillDesign(value: unknown): BillDesign {
  return value === 'bold' || value === 'minimal' ? value : 'classic';
}

export function isBrandColor(value: unknown): value is string {
  return typeof value === 'string' && /^#[0-9A-Fa-f]{6}$/.test(value);
}

/** A UPI ID (VPA) such as "sharma@okicici". Same pattern as firestore.rules. */
export function isUpiId(value: string): boolean {
  return value.length <= 100 && /^[A-Za-z0-9._-]{2,256}@[A-Za-z][A-Za-z0-9]{1,63}$/.test(value);
}

export function normalizeUpiId(value: string): string {
  return value.trim().replace(/\s+/g, '');
}

/**
 * The UPI deep link a payment QR encodes, with the exact bill amount.
 * WBill never touches the money: the customer's UPI app pays the shop
 * directly.
 */
export function upiPayUrl(shop: Pick<Shop, 'upiId' | 'name'>, bill: Pick<Bill, 'grandTotal' | 'billNumber'>): string {
  const params = new URLSearchParams({
    pa: shop.upiId,
    pn: shop.name.slice(0, 50),
    am: (bill.grandTotal / 100).toFixed(2),
    cu: 'INR',
    tn: `Bill ${formatBillNo(bill.billNumber)}`,
  });
  // UPI apps expect %20, not +, for spaces.
  return `upi://pay?${params.toString().replace(/\+/g, '%20')}`;
}

/** A QR code for `text`, as a PNG data URL (loads the QR library on first use). */
export async function qrDataUrl(text: string, size = 240): Promise<string> {
  const QR = await import('qrcode');
  return QR.toDataURL(text, { width: size, margin: 1, errorCorrectionLevel: 'M' });
}
