import Link from 'next/link';
import Icon, { type IconName } from '@/components/Icon';
import { delay } from '@/lib/motion';
import { SectionIntro, StatusTag, type Availability } from '@/components/landing/primitives';

const benefits: Array<{ icon: IconName; title: string; body: string; status: Availability; href: string }> = [
  {
    icon: 'camera',
    title: 'Item photos on the bill',
    body: 'Up to 3 photos of what was sold. The customer sees exactly what they bought.',
    status: 'planned',
    href: '/features/#photos',
  },
  {
    icon: 'percent',
    title: 'GST is your choice',
    body: 'Set the GST rate per item, with suggestions for your business type. Or bill without GST.',
    status: 'live',
    href: '/features/#gst',
  },
  {
    icon: 'share',
    title: 'Share from your phone',
    body: 'Send the bill on WhatsApp, SMS or any app. No messaging charges.',
    status: 'live',
    href: '/features/#billing',
  },
  {
    icon: 'receipt',
    title: 'Free, unlimited bills',
    body: 'No bill limit, no card. Billing, search and export stay free.',
    status: 'live',
    href: '/pricing/',
  },
];

export default function KeyBenefits() {
  return (
    <section id="benefits" aria-labelledby="benefits-title" className="wb-section scroll-mt-16 border-t border-line">
      <div className="wb-container">
        <SectionIntro
          id="benefits-title"
          eyebrow="Why shops choose WBill"
          title="Simple billing that builds trust."
          lead="Everything a small shop needs to move from paper to digital bills — and nothing it doesn’t."
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, index) => (
            <li key={b.title} className="wb-reveal" style={delay(index * 60)}>
              <Link href={b.href} className="group flex h-full flex-col rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-line-strong">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-canvas-deep text-ink">
                  <Icon name={b.icon} className="h-5 w-5" />
                </span>
                <span className="mt-6 text-lg font-semibold tracking-[-0.02em] text-ink">{b.title}</span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{b.body}</span>
                <StatusTag status={b.status} className="mt-5 self-start" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
