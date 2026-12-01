import type { Metadata } from 'next';
import Link from 'next/link';
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd';
import Icon from '@/components/Icon';
import PhotoBills from '@/components/home/PhotoBills';
import { Eyebrow, StatusTag } from '@/components/landing/primitives';
import { featureGroups, features, gstResponsibility, whatWbillIsNot, type Feature } from '@/content/features';
import { brand } from '@/lib/brand';
import { delay } from '@/lib/motion';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Features – Digital Bills, GST and Item Photos',
  description:
    'Everything WBill does, with honest status labels: free unlimited bills, GST suggestions for your business type, sharing on WhatsApp, and item photos on bills (coming soon).',
  alternates: { canonical: `${brand.url}/features/` },
  openGraph: { title: `Features | ${site.name}`, url: `${brand.url}/features/` },
};

/** Business plan section 16, in plain words. */
const gstPoints = [
  'After sign-up, pick your business type. WBill suggests item names with a GST %.',
  'Every rate is a suggestion you can edit. Accept it or change it.',
  'One bill can be GST, non-GST or mixed. (Marking a single item non-GST is coming soon.)',
  'If any item has GST, the bill shows your GSTIN and the tax breakup — CGST and SGST.',
  'If no item has GST, the bill shows no tax details.',
  'We update the suggested rates whenever GST rates change.',
];

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  return (
    <li className="wb-reveal flex flex-col rounded-3xl border border-line bg-surface p-6" style={delay((index % 3) * 60)}>
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-canvas-deep text-ink">
          <Icon name={feature.icon} className="h-5 w-5" />
        </span>
        <StatusTag status={feature.status} />
      </div>
      <h3 className="mt-6 text-lg font-semibold tracking-[-0.02em] text-ink">{feature.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{feature.body}</p>
    </li>
  );
}

function FeatureGroup({ id, className = '' }: { id: Feature['group']; className?: string }) {
  const group = featureGroups.find((g) => g.id === id)!;
  const items = features.filter((f) => f.group === id);
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`wb-section scroll-mt-16 ${className}`}>
      <div className="wb-container">
        <Eyebrow>{group.lead}</Eyebrow>
        <h2 id={`${id}-title`} className="wb-h2 mt-5 text-ink">
          {group.title}
        </h2>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function FeaturesPage() {
  const gstFeatures = features.filter((f) => f.group === 'gst');

  return (
    <main>
      <BreadcrumbJsonLd
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Features', path: '/features/' },
        ]}
      />

      <section className="relative overflow-hidden border-b border-line">
        <div className="wb-dots" aria-hidden="true" />
        <div className="wb-container relative pb-20 pt-20 sm:pt-28">
          <Eyebrow className="wb-in">Features</Eyebrow>
          <h1 className="wb-in wb-hero-title mt-6 max-w-4xl text-ink" style={delay(60)}>
            Billing and sharing. Done simply.
          </h1>
          <p className="wb-in wb-lead mt-6 max-w-2xl" style={delay(120)}>
            WBill does one job: make a digital bill, share it with your customer, and find it again. Every feature
            below shows its real status.
          </p>
          <ul aria-label="Status labels used on this page" className="wb-in mt-10 flex flex-wrap gap-3" style={delay(180)}>
            {(['live', 'planned', 'later'] as const).map((status) => (
              <li key={status}>
                <StatusTag status={status} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FeatureGroup id="billing" />

      <section id="gst" aria-labelledby="gst-title" className="wb-section scroll-mt-16 border-t border-line">
        <div className="wb-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Eyebrow>GST is the shop’s choice</Eyebrow>
            <h2 id="gst-title" className="wb-h2 mt-5 text-ink">
              GST bills and non-GST bills, your way.
            </h2>
            <p className="wb-lead mt-6">
              You do not need a GSTIN to use WBill. If you have one, WBill helps you set GST on each item — quickly.
            </p>
            <div role="note" className="mt-8 rounded-2xl border border-line-strong bg-canvas-deep p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Icon name="shield" className="h-4 w-4" />
                Please note
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink">{gstResponsibility}</p>
            </div>
          </div>
          <div>
            <ul className="space-y-3">
              {gstPoints.map((point) => (
                <li key={point} className="flex gap-3 leading-relaxed text-ink">
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  {point}
                </li>
              ))}
            </ul>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {gstFeatures.map((feature, index) => (
                <FeatureCard key={feature.id} feature={feature} index={index} />
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink-soft">
              Want to see a GST bill laid out?{' '}
              <Link href="/invoice-format/gst-invoice-format/" className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
                Read the GST bill format guide
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <PhotoBills />

      <FeatureGroup id="brand" />
      <FeatureGroup id="shop" className="border-t border-line" />

      <section id="not" aria-labelledby="not-title" className="wb-section scroll-mt-16 border-t border-line">
        <div className="wb-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Eyebrow>Kept simple on purpose</Eyebrow>
            <h2 id="not-title" className="wb-h2 mt-5 text-ink">
              What WBill is not.
            </h2>
            <p className="wb-lead mt-6">WBill is only digital bills and sharing. That is why it stays fast and easy.</p>
          </div>
          <ul className="border-t border-line">
            {whatWbillIsNot.map((item) => (
              <li key={item} className="flex gap-3 border-b border-line py-4 text-[1.02rem] text-ink">
                <Icon name="cross" className="mt-1 h-4 w-4 shrink-0 text-ink-faint" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wb-container pb-24 sm:pb-32">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[2rem] bg-ink p-8 text-canvas sm:p-12 md:flex-row md:items-center">
          <div>
            <h2 className="wb-h3">Make your first digital bill today.</h2>
            <p className="mt-3 max-w-md leading-relaxed text-canvas/70">Free and unlimited. Sign up with your phone number.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/pricing/" className="wb-btn wb-btn-lg text-canvas/80 hover:text-canvas">
              See pricing
            </Link>
            <Link href="/signup/" className="wb-btn wb-btn-lg group bg-canvas text-ink hover:bg-canvas/90">
              Get started free
              <Icon name="arrow" className="wb-arrow h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
