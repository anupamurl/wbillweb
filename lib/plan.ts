import type { Shop } from './models';

/**
 * Plans and their limits, from the business plan (v1.0, section 7).
 * Mirrors wbillmobile/lib/core/plan.dart — change both.
 *
 * Payments are not live yet, so every shop gets Pro as free early access
 * (plan section 15, days 16–45). When payments open, set EARLY_ACCESS_PRO
 * to false in both apps; a paid shop is then marked by `plan: 'pro'` on its
 * shop document, which only the server (not the app) can write.
 */
export const EARLY_ACCESS_PRO = true;

export type PlanId = 'free' | 'pro';

export const PLAN_LIMITS = {
  free: { photosPerBill: 1, photoBillsPerMonth: 20, phones: 1 },
  pro: { photosPerBill: 3, photoBillsPerMonth: Infinity, phones: 3 },
} as const;

export function planOf(shop: Pick<Shop, 'plan'> | null | undefined): PlanId {
  if (EARLY_ACCESS_PRO) return 'pro';
  return shop?.plan === 'pro' ? 'pro' : 'free';
}

export function isPro(shop: Pick<Shop, 'plan'> | null | undefined): boolean {
  return planOf(shop) === 'pro';
}

export function limitsOf(shop: Pick<Shop, 'plan'> | null | undefined) {
  return PLAN_LIMITS[planOf(shop)];
}

/** "2026-12": the month a photo bill counts against. */
export function usageMonth(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

/** Photo bills this shop has made this month (Free plan limit). */
export function photoBillsThisMonth(shop: Pick<Shop, 'photoUsage'> | null | undefined, now = new Date()): number {
  const u = shop?.photoUsage;
  return u && u.month === usageMonth(now) ? u.count : 0;
}

/** How many photos the next bill may carry; 0 when the monthly limit is used up. */
export function photosAllowed(shop: Pick<Shop, 'plan' | 'photoUsage'> | null | undefined, now = new Date()): number {
  const limits = limitsOf(shop);
  return photoBillsThisMonth(shop, now) >= limits.photoBillsPerMonth ? 0 : limits.photosPerBill;
}

/** Most employees a shop may add: the owner's phone counts as one. */
export function maxEmployees(shop: Pick<Shop, 'plan'> | null | undefined): number {
  return limitsOf(shop).phones - 1;
}
