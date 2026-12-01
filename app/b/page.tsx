'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import BillPhotos from '@/components/bill/BillPhotos';
import UpiQr from '@/components/bill/UpiQr';
import ShopLogo from '@/components/ShopLogo';
import WbillMark from '@/components/WbillMark';
import { DEFAULT_BRAND_COLOR } from '@/lib/branding';
import { formatPaise } from '@/lib/currency';
import { formatRate, gstSummary, itemTaxLabel } from '@/lib/gst';
import { formatBillNo } from '@/lib/models';
import { getPublicBill, getShopProfile, type PublicBill, type ShopProfile } from '@/lib/publicBill';

type State = { status: 'loading' } | { status: 'missing' } | { status: 'error' } | { status: 'ready'; bill: PublicBill; shop: ShopProfile | null };

/**
 * The bill link a customer opens: wbill.app/b/?t=<token>. A query string,
 * not a path segment, because the site is a static export. Shows the bill,
 * its item photos and — for Pro shops — the shop's colour and a UPI QR.
 * The customer's phone number is never part of the public copy.
 */
function BillLinkInner() {
  const token = useSearchParams().get('t') ?? '';
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const bill = await getPublicBill(token);
        if (!live) return;
        if (!bill) return setState({ status: 'missing' });
        const shop = await getShopProfile(bill.shopId).catch(() => null);
        if (live) setState({ status: 'ready', bill, shop });
      } catch {
        if (live) setState({ status: 'error' });
      }
    })();
    return () => {
      live = false;
    };
  }, [token]);

  if (state.status !== 'ready') {
    const message =
      state.status === 'loading'
        ? 'Opening your bill…'
        : state.status === 'missing'
          ? 'This bill link is not valid, or the shop has removed it.'
          : 'Could not open the bill. Check your connection and try again.';
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-6 text-center">
        <WbillMark size={36} />
        <p className="text-ink-soft" role={state.status === 'loading' ? 'status' : 'alert'}>
          {message}
        </p>
      </main>
    );
  }

  const { bill, shop } = state;
  const accent = shop?.pro && shop.brandColor ? shop.brandColor : DEFAULT_BRAND_COLOR;
  const boldHeader = shop?.pro && shop.billDesign === 'bold';
  const gstRows = gstSummary(bill);
  const shopName = shop?.name || 'Shop';

  return (
    <main className="mx-auto max-w-xl px-4 pb-16 pt-6 sm:pt-10">
      <article className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
        <div style={{ background: accent }} className={boldHeader ? 'px-6 py-6 text-white sm:px-8' : 'h-1.5'}>
          {boldHeader && <ShopHeader shop={shop} name={shopName} light showGstin={gstRows.length > 0} />}
        </div>

        <div className="p-6 sm:p-8">
          {!boldHeader && (
            <div className="border-b border-border pb-5">
              <ShopHeader shop={shop} name={shopName} showGstin={gstRows.length > 0} />
            </div>
          )}

          <div className={`flex items-start justify-between gap-4 ${boldHeader ? '' : 'mt-5'}`}>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-ink-soft">Bill</p>
              <h1 className="mt-0.5 text-2xl font-semibold text-ink">{formatBillNo(bill.billNumber)}</h1>
              <p className="mt-1 text-sm text-ink-soft">{bill.date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-ink-soft">Total</p>
              <p className="mt-0.5 text-2xl font-semibold tabular-nums" style={{ color: accent }}>
                {formatPaise(bill.grandTotal)}
              </p>
            </div>
          </div>

          {bill.customerName && (
            <p className="mt-4 text-sm text-ink">
              <span className="text-ink-soft">Billed to: </span>
              {bill.customerName}
            </p>
          )}

          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-sm">
              <caption className="sr-only">Items on this bill</caption>
              <thead>
                <tr className="border-b border-border bg-canvas text-left text-xs text-ink-soft">
                  <th scope="col" className="px-4 py-2.5 font-medium">Item</th>
                  <th scope="col" className="px-3 py-2.5 text-right font-medium">Qty</th>
                  <th scope="col" className="px-3 py-2.5 text-right font-medium">Price</th>
                  <th scope="col" className="px-4 py-2.5 text-right font-medium">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {bill.items.map((item, i) => (
                  <tr key={i}>
                    <td className="px-4 py-2.5 text-ink">
                      {item.name}
                      {gstRows.length > 0 && <span className="block text-[0.7rem] text-ink-soft">{itemTaxLabel(item)}</span>}
                    </td>
                    <td className="px-3 py-2.5 text-right tabular-nums text-ink-soft">{item.qty}</td>
                    <td className="px-3 py-2.5 text-right tabular-nums text-ink-soft">{formatPaise(item.unitPrice)}</td>
                    <td className="px-4 py-2.5 text-right font-medium tabular-nums text-ink">{formatPaise(item.lineTotal)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {gstRows.length > 0 && (
            <div className="mt-4 overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-xs">
                <caption className="sr-only">GST breakup</caption>
                <thead>
                  <tr className="border-b border-border bg-canvas text-left text-ink-soft">
                    <th scope="col" className="px-3 py-2 font-medium">GST</th>
                    <th scope="col" className="px-3 py-2 text-right font-medium">Taxable</th>
                    <th scope="col" className="px-3 py-2 text-right font-medium">CGST</th>
                    <th scope="col" className="px-3 py-2 text-right font-medium">SGST</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border tabular-nums text-ink-soft">
                  {gstRows.map((r) => (
                    <tr key={r.rate}>
                      <td className="px-3 py-2 text-ink">{formatRate(r.rate)}</td>
                      <td className="px-3 py-2 text-right">{formatPaise(r.taxable)}</td>
                      <td className="px-3 py-2 text-right">{formatPaise(r.cgst)}</td>
                      <td className="px-3 py-2 text-right">{formatPaise(r.sgst)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
            <span className="text-base font-semibold text-ink">Total</span>
            <span className="text-xl font-semibold tabular-nums text-ink">{formatPaise(bill.grandTotal)}</span>
          </div>
          {bill.gstMode === 'inclusive' && bill.gstTotal > 0 && (
            <p className="mt-1 text-right text-xs text-ink-soft">Includes GST of {formatPaise(bill.gstTotal)}</p>
          )}

          <BillPhotos photos={bill.photos} />

          {shop?.pro && shop.upiId && <UpiQr upiId={shop.upiId} shopName={shopName} billNumber={bill.billNumber} grandTotal={bill.grandTotal} />}

          <p className="mt-8 text-center text-sm font-medium text-ink">Thank you for your purchase!</p>
          <p className="mt-1 text-center text-xs text-ink-soft">
            To correct or remove your details on this bill, ask the shop or see{' '}
            <Link href="/your-data/" className="underline">
              wbill.app/your-data
            </Link>
            .
          </p>
        </div>
      </article>

      {!shop?.pro && (
        <p className="mt-6 text-center text-xs text-ink-soft">
          <Link href="/" className="inline-flex items-center gap-1.5 hover:text-ink">
            <WbillMark size={14} /> Make bills free on WBill
          </Link>
        </p>
      )}
    </main>
  );
}

function ShopHeader({ shop, name, light = false, showGstin }: { shop: ShopProfile | null; name: string; light?: boolean; showGstin: boolean }) {
  const soft = light ? 'text-white/80' : 'text-ink-soft';
  return (
    <div className="flex items-center gap-3.5">
      <ShopLogo logo={shop?.logo} name={name} size={52} className={light ? 'bg-white' : ''} />
      <div className="min-w-0">
        <p className={`truncate text-lg font-semibold ${light ? 'text-white' : 'text-ink'}`}>{name}</p>
        {shop?.address && <p className={`text-xs ${soft}`}>{shop.address}</p>}
        {shop?.phone && <p className={`text-xs ${soft}`}>Ph: {shop.phone}</p>}
        {showGstin && shop?.gstin && <p className={`text-xs font-medium ${light ? 'text-white' : 'text-ink'}`}>GSTIN: {shop.gstin}</p>}
      </div>
    </div>
  );
}

export default function BillLinkPage() {
  return (
    <Suspense fallback={null}>
      <BillLinkInner />
    </Suspense>
  );
}
