import type { Metadata } from 'next';

/** Bill links are private to whoever holds them: never indexed, never cached by search engines. */
export const metadata: Metadata = {
  title: 'Your bill',
  description: 'A bill shared with you through WBill.',
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  referrer: 'no-referrer',
};

export default function BillLinkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
