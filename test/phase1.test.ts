import { test } from 'node:test';
import assert from 'node:assert/strict';
import { billHasGst, computeBill, gstSummary, itemTaxLabel } from '../lib/gst';
import { isUpiId, upiPayUrl } from '../lib/branding';
import { itemsToRemember } from '../lib/catalog';
import { PLAN_LIMITS, maxEmployees, photoBillsThisMonth, photosAllowed, usageMonth } from '../lib/plan';
import { newPublicToken } from '../lib/publicBill';

test('a non-GST item is never taxed and stays out of the GST summary', () => {
  const bill = computeBill(
    [
      { name: 'Phone', qty: 1, unitPrice: 11800, gstRate: 18 },
      { name: 'Loose rice', qty: 2, unitPrice: 5000, gstRate: 18, nonGst: true },
    ],
    'inclusive',
  );
  assert.equal(bill.items[1].gstRate, 0);
  assert.equal(bill.items[1].gstAmount, 0);
  assert.equal(bill.items[1].nonGst, true);
  assert.equal(bill.gstTotal, 1800);
  const rows = gstSummary({ ...bill, gstMode: 'inclusive' });
  assert.deepEqual(rows.map((r) => r.rate), [18]);
  assert.equal(rows[0].taxable, 10000);
});

test('a bill with only non-GST items shows no tax details', () => {
  const bill = computeBill([{ name: 'Rice', qty: 1, unitPrice: 5000, gstRate: 5, nonGst: true }], 'exclusive');
  assert.equal(bill.grandTotal, 5000);
  assert.equal(billHasGst({ ...bill, gstMode: 'exclusive' }), false);
});

test('a 0% item is not labelled non-GST', () => {
  assert.equal(itemTaxLabel({ gstRate: 0 }), 'GST 0%');
  assert.equal(itemTaxLabel({ gstRate: 0, nonGst: true }), 'Non-GST');
});

test('the non-GST flag is never written as undefined for Firestore', () => {
  const bill = computeBill([{ name: 'Phone', qty: 1, unitPrice: 100, gstRate: 18 }], 'inclusive');
  assert.equal('nonGst' in bill.items[0], false);
});

test('a non-GST item is remembered as non-GST, and changes are noticed', () => {
  const out = itemsToRemember([{ name: 'Rice', price: 5000, gst: 5, nonGst: true }], []);
  assert.deepEqual(out, [{ name: 'Rice', price: 5000, gst: 0, nonGst: true }]);
  const known = [{ name: 'Rice', price: 5000, gst: 0, source: 'mine' as const }];
  assert.equal(itemsToRemember([{ name: 'Rice', price: 5000, gst: 0, nonGst: true }], known).length, 1);
});

test('plan limits follow the business plan', () => {
  assert.deepEqual(PLAN_LIMITS.free, { photosPerBill: 1, photoBillsPerMonth: 20, phones: 1 });
  assert.equal(PLAN_LIMITS.pro.photosPerBill, 3);
  assert.equal(PLAN_LIMITS.pro.phones, 3);
  // Early access: every shop is Pro.
  assert.equal(photosAllowed({ plan: '', photoUsage: { month: usageMonth(), count: 500 } }), 3);
  assert.equal(maxEmployees({ plan: '' }), 2);
});

test('photo usage only counts this month', () => {
  const now = new Date(2026, 11, 15);
  assert.equal(photoBillsThisMonth({ photoUsage: { month: '2026-12', count: 7 } }, now), 7);
  assert.equal(photoBillsThisMonth({ photoUsage: { month: '2026-11', count: 7 } }, now), 0);
  assert.equal(photoBillsThisMonth({ photoUsage: null }, now), 0);
});

test('UPI IDs are checked like the security rules do', () => {
  assert.equal(isUpiId('sharma.mobiles@okhdfcbank'), true);
  assert.equal(isUpiId('9876543210@ybl'), true);
  assert.equal(isUpiId('not a upi'), false);
  assert.equal(isUpiId('missing-at'), false);
});

test('the UPI link carries the exact amount and the bill number', () => {
  const url = upiPayUrl({ upiId: 'shop@okicici', name: 'Sharma Mobiles' }, { grandTotal: 129950, billNumber: 42 });
  assert.match(url, /^upi:\/\/pay\?/);
  assert.match(url, /pa=shop%40okicici/);
  assert.match(url, /am=1299\.50/);
  assert.match(url, /cu=INR/);
  assert.match(url, /tn=Bill%20WB-0042/);
  assert.match(url, /pn=Sharma%20Mobiles/);
});

test('bill link tokens are 32 random letters and digits', () => {
  const a = newPublicToken();
  const b = newPublicToken();
  assert.match(a, /^[A-Za-z0-9]{32}$/);
  assert.notEqual(a, b);
});
