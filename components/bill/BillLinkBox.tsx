'use client';

import { useState } from 'react';
import Icon from '@/components/Icon';
import { billLinkUrl } from '@/lib/publicBill';

/** The bill link, with Copy and Open. Anyone with the link can see this one bill. */
export default function BillLinkBox({ token }: { token: string }) {
  const url = billLinkUrl(token);
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy the bill link:', url);
    }
  }

  return (
    <div className="mt-4 rounded-2xl border border-border bg-surface p-5">
      <p className="text-sm font-medium text-ink">Bill link</p>
      <p className="mt-1 text-xs text-ink-soft">The customer opens it in any browser. Anyone with the link can see this bill — share it only with the customer.</p>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input readOnly value={url} aria-label="Bill link" onFocus={(e) => e.target.select()} className="h-11 min-w-0 flex-1 rounded-xl border border-border bg-canvas px-3 text-xs text-ink-soft" />
        <div className="flex gap-2">
          <button type="button" onClick={copy} className="wb-btn wb-btn-md flex-1 gap-2 border border-border bg-surface text-ink hover:border-primary/50 hover:text-primary sm:flex-none">
            <Icon name={copied ? 'check' : 'document'} className="h-4 w-4" />
            {copied ? 'Copied' : 'Copy'}
          </button>
          <a href={url} target="_blank" rel="noopener noreferrer" className="wb-btn wb-btn-md flex-1 gap-2 border border-border bg-surface text-ink hover:border-primary/50 hover:text-primary sm:flex-none">
            Open
            <Icon name="arrow" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
