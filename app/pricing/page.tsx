import type { Metadata } from 'next';
import Link from 'next/link';
import Faq, { type FaqItem } from '@/components/Faq';
import FaqJsonLd from '@/components/FaqJsonLd';
import Icon from '@/components/Icon';
import { Eyebrow } from '@/components/landing/primitives';
import { ComparisonTable, PlanCards, PricingNote } from '@/components/pricing/PricingPlans';
import { brand } from '@/lib/brand';
import { site } from '@/lib/site';
import { priceSummary } from '@/content/pricing';
import { delay } from '@/lib/motion';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'WBill pricing: free unlimited bills for every shop. Pro is ₹999/year (₹83/month) or ₹99/month, now in free early access. Compare Free, Pro and Business.',
  alternates: { canonical: `${brand.url}/pricing/` },
  openGraph: { title: `Pricing | ${site.name}`, url: `${brand.url}/pricing/` },
};

const pricingFaq: FaqItem[] = [
  {
    question: 'Is the Free plan really free?',
    answer: 'Yes. Free costs ₹0, needs no card and has no bill limit. Make as many bills as you want, search them and resend them.',
  },
  {
    question: 'What does Pro cost?',
    answer: priceSummary,
  },
  {
    question: 'Will I be charged for Pro now?',
    answer:
      'No. Payments are not live yet, so Pro is early access and free for now. When payments open, early-access shops get 14 days’ notice and new shops get a 30-day free trial. Nothing is charged without telling you first.',
  },
  {
    question: 'What happens if I stop paying for Pro?',
    answer: 'Your shop moves back to Free. Billing, search and export stay free, and your old bills keep their photos. Your bills are never locked.',
  },
  {
    question: 'What does “Coming soon” mean?',
    answer: 'The feature is planned but not built yet. We show it so you know where WBill is going. It is not part of any plan until it is released.',
  },
  {
    question: 'When does the Business plan start?',
    answer: 'Later. The Business plan, for shops with more staff or branches, comes after Pro is running well. Until then, Pro covers up to 3 phones per shop.',
  },
  {
    question: 'Do my customers pay anything?',
    answer: 'No. Getting bills from you is always free for your customers, and they do not need a WBill account.',
  },
];

export default function PricingPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-line">
        <div className="wb-dots" aria-hidden="true" />
        <div className="wb-container relative pb-20 pt-20 text-center sm:pt-28">
          <Eyebrow className="wb-in justify-center">Pricing</Eyebrow>
          <h1 className="wb-in wb-hero-title mx-auto mt-6 max-w-4xl text-ink" style={delay(60)}>
            Free billing. Pro when you want more.
          </h1>
          <p className="wb-in wb-lead mx-auto mt-6 max-w-xl" style={delay(120)}>
            Unlimited bills are free for every shop. Pro adds item photos, your logo and a UPI QR on the bill — and
            right now it is free in early access.
          </p>
          <div className="mt-16 text-left">
            <PlanCards headingLevel="h2" />
          </div>
          <PricingNote />
        </div>
      </section>

      <section aria-labelledby="compare-title" className="wb-section">
        <div className="wb-container">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>Compare</Eyebrow>
              <h2 id="compare-title" className="wb-h3 mt-4 text-ink">
                Every feature, every plan
              </h2>
            </div>
            <dl className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-soft">
              <div className="flex items-center gap-2">
                <dt><Icon name="check" className="h-4 w-4 text-primary" /></dt>
                <dd>Available now</dd>
              </div>
              <div className="flex items-center gap-2">
                <dt><span className="rounded-full bg-canvas-deep px-1.5 py-0.5 text-[0.65rem] font-medium text-ink-soft">Coming soon</span></dt>
                <dd>Planned, not built yet</dd>
              </div>
            </dl>
          </div>
          <ComparisonTable />
        </div>
      </section>

      <section aria-labelledby="pricing-faq-title" className="wb-section border-t border-line">
        <div className="wb-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Eyebrow>Questions</Eyebrow>
            <h2 id="pricing-faq-title" className="wb-h2 mt-5 text-ink">
              About plans and billing
            </h2>
            <p className="wb-lead mt-6">
              Still unsure which plan fits?{' '}
              <Link href="/support/" className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
                Ask us
              </Link>
              .
            </p>
          </div>
          <Faq items={pricingFaq} />
        </div>
        <FaqJsonLd items={pricingFaq} />
      </section>
    </main>
  );
}
