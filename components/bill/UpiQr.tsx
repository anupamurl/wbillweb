'use client';

/* eslint-disable @next/next/no-img-element -- a generated data URL */
import { useEffect, useState } from 'react';
import { qrDataUrl, upiPayUrl } from '@/lib/branding';
import { formatPaise } from '@/lib/currency';

/**
 * "Scan to pay" with the exact bill amount (Pro). On a phone the button
 * opens the customer's UPI app directly. WBill never touches the money.
 */
export default function UpiQr({ upiId, shopName, billNumber, grandTotal }: { upiId: string; shopName: string; billNumber: number; grandTotal: number }) {
  const url = upiPayUrl({ upiId, name: shopName }, { grandTotal, billNumber });
  const [qr, setQr] = useState('');

  useEffect(() => {
    let live = true;
    qrDataUrl(url, 320)
      .then((d) => live && setQr(d))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [url]);

  return (
    <section aria-label="Pay with UPI" className="mt-6 flex items-center gap-4 rounded-2xl border border-border p-4">
      <div className="h-28 w-28 shrink-0 overflow-hidden rounded-lg bg-white p-1">
        {qr ? <img src={qr} alt={`UPI QR code to pay ${formatPaise(grandTotal)} to ${upiId}`} className="h-full w-full" /> : null}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-[0.08em] text-ink-soft">Scan to pay</p>
        <p className="mt-1 text-lg font-semibold tabular-nums text-ink">{formatPaise(grandTotal)}</p>
        <p className="text-sm text-ink-soft">with any UPI app</p>
        <p className="mt-1 truncate text-xs text-ink-soft">UPI ID: {upiId}</p>
        <a href={url} className="mt-2 inline-block text-sm font-medium text-primary hover:underline sm:hidden">
          Pay with a UPI app
        </a>
      </div>
    </section>
  );
}
