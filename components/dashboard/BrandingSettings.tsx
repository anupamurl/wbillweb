'use client';

import { useState, type FormEvent } from 'react';
import { BILL_DESIGNS, BRAND_COLORS, DEFAULT_BRAND_COLOR, isBrandColor, isUpiId, normalizeUpiId, type BillDesign } from '@/lib/branding';
import { updateShopBranding } from '@/lib/data';
import type { Shop } from '@/lib/models';
import { EARLY_ACCESS_PRO, isPro } from '@/lib/plan';

/**
 * Pro: bill colour, bill design and the UPI ID for the payment QR.
 * During early access every shop has Pro; the note says so plainly.
 */
export default function BrandingSettings({ shop }: { shop: Shop }) {
  const pro = isPro(shop);
  const [color, setColor] = useState(shop.brandColor || DEFAULT_BRAND_COLOR);
  const [design, setDesign] = useState<BillDesign>(shop.billDesign);
  const [upi, setUpi] = useState(shop.upiId);
  const [status, setStatus] = useState<'' | 'saving' | 'saved'>('');
  const [error, setError] = useState('');

  async function save(event: FormEvent) {
    event.preventDefault();
    setError('');
    const upiId = normalizeUpiId(upi);
    if (upiId && !isUpiId(upiId)) {
      setError('Enter a UPI ID like shopname@okicici, or leave it blank.');
      return;
    }
    if (!isBrandColor(color)) {
      setError('Pick a colour.');
      return;
    }
    setStatus('saving');
    try {
      await updateShopBranding(shop.id, { upiId, brandColor: color === DEFAULT_BRAND_COLOR ? '' : color, billDesign: design });
      setUpi(upiId);
      setStatus('saved');
      setTimeout(() => setStatus(''), 2500);
    } catch {
      setError('Could not save. Check your connection and try again.');
      setStatus('');
    }
  }

  return (
    <section className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-ink">Bill design and UPI</h2>
        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
          {EARLY_ACCESS_PRO ? 'Pro · free in early access' : 'Pro'}
        </span>
      </div>
      <p className="mt-1 text-sm text-ink-soft">Your colour and design on every bill and bill link, and a UPI QR with the exact amount.</p>

      {!pro ? (
        <p className="mt-5 rounded-xl bg-canvas p-4 text-sm text-ink-soft">
          Bill colours, designs and the UPI QR are part of Pro. See the pricing page for details.
        </p>
      ) : (
        <form onSubmit={save} className="mt-6 flex flex-col gap-6">
          <fieldset>
            <legend className="text-xs font-medium text-ink-soft">Colour</legend>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {BRAND_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  aria-label={`Colour ${c}`}
                  aria-pressed={color.toLowerCase() === c.toLowerCase()}
                  className={`h-9 w-9 rounded-full border-2 transition-transform ${color.toLowerCase() === c.toLowerCase() ? 'scale-110 border-ink' : 'border-transparent'}`}
                  style={{ background: c }}
                />
              ))}
              <label className="ml-1 flex items-center gap-2 text-xs text-ink-soft">
                Custom
                <input type="color" value={color} onChange={(e) => setColor(e.target.value.toUpperCase())} className="h-9 w-12 cursor-pointer rounded border border-border bg-surface" />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-xs font-medium text-ink-soft">Bill design</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {BILL_DESIGNS.map((d) => (
                <label
                  key={d.id}
                  className={`flex cursor-pointer flex-col gap-1 rounded-xl border p-3 text-sm transition-colors ${design === d.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40'}`}
                >
                  <span className="flex items-center gap-2 font-medium text-ink">
                    <input type="radio" name="design" value={d.id} checked={design === d.id} onChange={() => setDesign(d.id)} className="accent-[var(--wbill-primary)]" />
                    {d.name}
                  </span>
                  <span className="text-xs text-ink-soft">{d.body}</span>
                  <DesignPreview design={d.id} color={color} />
                </label>
              ))}
            </div>
          </fieldset>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-ink-soft">UPI ID for the payment QR (optional)</span>
            <input
              value={upi}
              onChange={(e) => setUpi(e.target.value)}
              placeholder="shopname@okicici"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              maxLength={100}
              className="h-12 w-full rounded-xl border border-border bg-surface px-3.5 text-sm text-ink shadow-sm focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15"
            />
            <span className="text-xs text-ink-soft">
              Customers scan the QR on the bill to pay the exact amount into your account. WBill never touches the money. Check the ID
              carefully — payments go wherever it points.
            </span>
          </label>

          {error && <p className="text-sm text-error">{error}</p>}
          <button type="submit" disabled={status === 'saving'} className="wb-btn wb-btn-md self-start bg-primary text-white hover:bg-primary/90 disabled:opacity-60">
            {status === 'saving' ? 'Saving…' : status === 'saved' ? 'Saved' : 'Save'}
          </button>
        </form>
      )}
    </section>
  );
}

/** A tiny sketch of each design, in the chosen colour. */
function DesignPreview({ design, color }: { design: BillDesign; color: string }) {
  return (
    <span aria-hidden="true" className="mt-2 block overflow-hidden rounded-md border border-border bg-white">
      {design === 'bold' ? <span className="block h-5" style={{ background: color }} /> : design === 'classic' ? <span className="block h-1" style={{ background: color }} /> : null}
      <span className="block space-y-1 p-2">
        <span className="block h-1.5 w-1/2 rounded bg-ink/20" />
        <span className={`block h-3 rounded ${design === 'minimal' ? 'border border-ink/10' : 'bg-ink/5'}`} />
        <span className="ml-auto block h-2.5 w-1/3 rounded" style={{ background: design === 'minimal' ? '#161616' : color }} />
      </span>
    </span>
  );
}
