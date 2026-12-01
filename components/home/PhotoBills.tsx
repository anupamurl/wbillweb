import { delay } from '@/lib/motion';
import { Eyebrow, StatusTag } from '@/components/landing/primitives';
import { InvoiceSheet } from '@/components/landing/mocks';

/** The plan's photo rules (sections 2, 7 and 9), in shop-owner words. */
export const photoFacts = [
  { title: 'Up to 3 photos per bill', body: 'Take photos of the items you sold — model, colour, size or condition.' },
  { title: 'In the PDF and the bill link', body: 'The customer sees the photos right on the bill they receive.' },
  { title: 'Small and fast', body: 'Photos are compressed on your phone before upload, so they send quickly and use little data.' },
  { title: 'Free plan included', body: 'Free: 1 photo per bill, 20 photo bills a month. Pro: up to 3 photos on every bill.' },
];

export default function PhotoBills({ headingLevel = 'h2' }: { headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  return (
    <section id="photos" aria-labelledby="photos-title" className="relative scroll-mt-16 overflow-hidden border-y border-line bg-canvas-deep">
      <div className="wb-container wb-section grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <Eyebrow className="wb-reveal">Item photos</Eyebrow>
            <StatusTag status="live" />
          </div>
          <Heading id="photos-title" className="wb-reveal wb-h2 mt-5 text-ink" style={delay(60)}>
            No more “which item?” arguments.
          </Heading>
          <p className="wb-reveal wb-lead mt-6 max-w-lg" style={delay(120)}>
            Add photos of what you sold to the bill. When the customer comes back for a return or warranty claim,
            the bill shows exactly what they bought.
          </p>
          <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {photoFacts.map((fact, index) => (
              <li key={fact.title} className="wb-reveal" style={delay(index * 60)}>
                <p className="font-semibold tracking-[-0.01em] text-ink">{fact.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{fact.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-ink-faint">
            Location data is removed before upload. Please don’t photograph customers or their documents.
          </p>
        </div>

        <div className="wb-reveal mx-auto w-full max-w-sm" style={delay(120)}>
          <InvoiceSheet photos className="wb-shadow-lg rotate-[1.5deg]" />
          <p className="mt-6 text-center text-xs text-ink-faint">Mockup with demo data. Sample drawings stand in for real photos.</p>
        </div>
      </div>
    </section>
  );
}
