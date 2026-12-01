'use client';

import { deleteDoc, doc, getDoc, serverTimestamp, setDoc, type Timestamp } from 'firebase/firestore';
import { asBillDesign, isBrandColor, type BillDesign } from './branding';
import { firestore } from './firebase';
import type { GstMode } from './gst';
import { photosOf, type Bill, type BillItem, type BillPhoto, type Shop } from './models';
import { isPro } from './plan';

/**
 * Bill links (wbill.app/b/?t=<token>). Mirrors wbillmobile/lib/data/public_bill_repository.dart.
 *
 *   publicBills/{token}   A copy of one bill, made in the same transaction
 *                         as the bill: no customer phone, no staff details.
 *                         The 32-character random token is the only key —
 *                         links can't be guessed or listed (firestore.rules).
 *   shopProfiles/{shopId} What the link shows about the shop. Public by
 *                         design; the owner's app keeps it current.
 */

export const TOKEN_LENGTH = 32;
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

/** 32 characters from a 62-letter alphabet: ~190 bits from the browser's secure random source. */
export function newPublicToken(): string {
  const out: string[] = [];
  const bytes = new Uint8Array(64);
  while (out.length < TOKEN_LENGTH) {
    crypto.getRandomValues(bytes);
    for (const b of bytes) {
      if (b < 248 && out.length < TOKEN_LENGTH) out.push(ALPHABET[b % 62]); // 248 = 4 × 62: no bias
    }
  }
  return out.join('');
}

export function billLinkUrl(token: string): string {
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://wbill.app';
  return `${origin}/b/?t=${token}`;
}

export type PublicBill = {
  token: string;
  shopId: string;
  billNumber: number;
  date: Date;
  customerName: string;
  items: BillItem[];
  subtotal: number;
  gstTotal: number;
  gstMode: GstMode | '';
  grandTotal: number;
  photos: BillPhoto[];
};

export type ShopProfile = {
  name: string;
  address: string;
  phone: string;
  gstin: string;
  logo: string;
  upiId: string;
  brandColor: string;
  billDesign: BillDesign;
  pro: boolean;
};

/** The public copy of a just-made bill, written inside the bill's transaction. */
export function publicBillData(shopId: string, billId: string, bill: Omit<Bill, 'id' | 'date' | 'status' | 'createdBy' | 'createdByName' | 'customerPhone' | 'publicToken'>, date: unknown) {
  return {
    shopId,
    billId,
    billNumber: bill.billNumber,
    date,
    customerName: bill.customerName,
    items: bill.items,
    subtotal: bill.subtotal,
    gstTotal: bill.gstTotal,
    gstMode: bill.gstMode,
    grandTotal: bill.grandTotal,
    ...(bill.photos.length ? { photos: bill.photos } : {}),
    createdAt: serverTimestamp(),
  };
}

export async function getPublicBill(token: string): Promise<PublicBill | null> {
  if (!/^[A-Za-z0-9]{32}$/.test(token)) return null;
  const snap = await getDoc(doc(firestore(), 'publicBills', token));
  if (!snap.exists()) return null;
  const d = snap.data() as Record<string, unknown>;
  const ts = d.date as Timestamp | undefined;
  return {
    token,
    shopId: String(d.shopId ?? ''),
    billNumber: Number(d.billNumber) || 0,
    date: ts && typeof ts.toDate === 'function' ? ts.toDate() : new Date(),
    customerName: typeof d.customerName === 'string' ? d.customerName : '',
    items: ((d.items as Record<string, unknown>[]) ?? []).map((i) => ({
      name: String(i.name ?? ''),
      qty: Number(i.qty) || 0,
      unitPrice: Number(i.unitPrice) || 0,
      lineTotal: Number(i.lineTotal) || 0,
      gstRate: Number(i.gstRate) || 0,
      gstAmount: Number(i.gstAmount) || 0,
      ...(i.nonGst === true ? { nonGst: true } : {}),
    })),
    subtotal: Number(d.subtotal) || 0,
    gstTotal: Number(d.gstTotal) || 0,
    gstMode: d.gstMode === 'inclusive' || d.gstMode === 'exclusive' || d.gstMode === 'none' ? d.gstMode : '',
    grandTotal: Number(d.grandTotal) || 0,
    photos: photosOf(d.photos),
  };
}

export async function getShopProfile(shopId: string): Promise<ShopProfile | null> {
  if (!shopId) return null;
  const snap = await getDoc(doc(firestore(), 'shopProfiles', shopId));
  if (!snap.exists()) return null;
  const d = snap.data() as Record<string, unknown>;
  const str = (k: string) => (typeof d[k] === 'string' ? (d[k] as string) : '');
  return {
    name: str('name'),
    address: str('address'),
    phone: str('phone'),
    gstin: str('gstin'),
    logo: str('logo'),
    upiId: str('upiId'),
    brandColor: isBrandColor(d.brandColor) ? (d.brandColor as string) : '',
    billDesign: asBillDesign(d.billDesign),
    pro: d.pro === true,
  };
}

function profileOf(shop: Shop) {
  const pro = isPro(shop);
  return {
    name: shop.name,
    address: shop.address,
    phone: shop.phone,
    ...(shop.gstin ? { gstin: shop.gstin } : {}),
    ...(shop.logo ? { logo: shop.logo } : {}),
    ...(pro && shop.upiId ? { upiId: shop.upiId } : {}),
    ...(pro && shop.brandColor ? { brandColor: shop.brandColor } : {}),
    ...(pro ? { billDesign: shop.billDesign } : {}),
    pro,
  };
}

const lastSynced = new Map<string, string>();

/**
 * Keeps shopProfiles/{shopId} in step with the shop. Owner only. Cheap to
 * call on every shop change: it writes only when something differs.
 */
export async function syncShopProfile(shop: Shop): Promise<void> {
  const profile = profileOf(shop);
  const key = JSON.stringify(profile);
  if (lastSynced.get(shop.id) === key) return;
  await setDoc(doc(firestore(), 'shopProfiles', shop.id), { ...profile, updatedAt: serverTimestamp() });
  lastSynced.set(shop.id, key);
}

/** Deletes bill links and the shop profile, so every link stops working (account closed). */
export async function deletePublicData(shopId: string, bills: Pick<Bill, 'publicToken'>[]): Promise<void> {
  // One by one: a link that is already gone must not stop the rest.
  const tokens = bills.map((b) => b.publicToken).filter(Boolean);
  for (let i = 0; i < tokens.length; i += 20) {
    await Promise.all(tokens.slice(i, i + 20).map((t) => deleteDoc(doc(firestore(), 'publicBills', t)).catch(() => {})));
  }
  await deleteDoc(doc(firestore(), 'shopProfiles', shopId)).catch(() => {});
  lastSynced.delete(shopId);
}
