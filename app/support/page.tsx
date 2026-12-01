import type { Metadata } from 'next';
import Link from 'next/link';
import Faq from '@/components/Faq';
import FaqJsonLd from '@/components/FaqJsonLd';
import Icon from '@/components/Icon';
import { Eyebrow } from '@/components/landing/primitives';
import { supportFaq } from '@/content/supportFaq';
import { brand } from '@/lib/brand';
import { site } from '@/lib/site';
import { delay } from '@/lib/motion';

export const metadata: Metadata = {
  title: 'Support',
  description:
    'Get help with WBill. WhatsApp support 10 am – 7 pm, email support@wbill.app, and a reply within 24 hours. Answers to common questions about bills, GST and your data.',
  alternates: { canonical: `${brand.url}/support/` },
};

const topics = [
  { title: 'Signing in', body: 'OTP codes and getting into your account.' },
  { title: 'Bills and sharing', body: 'Making bills, sharing on WhatsApp, finding and resending old bills.' },
  { title: 'GST and items', body: 'Business type, item suggestions and GST rates.' },
  { title: 'Your data', body: 'Exporting, correcting or deleting your data.' },
];

export default function SupportPage() {
  return (
    <main>
      <section className="wb-container pb-16 pt-20 sm:pt-28">
        <Eyebrow className="wb-in">Support</Eyebrow>
        <h1 className="wb-in wb-hero-title mt-6 max-w-4xl text-ink" style={delay(60)}>
          How can we help?
        </h1>
        <p className="wb-in wb-lead mt-6 max-w-xl" style={delay(120)}>
          Something not working, a question about your bills, or a request about your data? Message us and a person
          will reply within 24 hours.
        </p>

        <div className="wb-in mt-14 grid gap-4 lg:grid-cols-[1.2fr_1fr]" style={delay(180)}>
          <div className="flex flex-col justify-between gap-10 rounded-[1.75rem] bg-ink p-8 text-canvas sm:p-10">
            <div>
              <p className="text-sm text-canvas/60">WhatsApp support</p>
              <p className="mt-2 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{site.supportHours}</p>
              <p className="mt-3 text-sm text-canvas/70">{site.supportReply} You can also email {brand.email}.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              {site.whatsapp && (
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wb-btn wb-btn-lg group bg-canvas text-ink hover:bg-canvas/90"
                >
                  <Icon name="chat" className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              )}
              <a
                href={`mailto:${brand.email}`}
                className={`wb-btn wb-btn-lg group ${site.whatsapp ? 'text-canvas/80 hover:text-canvas' : 'bg-canvas text-ink hover:bg-canvas/90'}`}
              >
                Email us
                <Icon name="arrow" className="wb-arrow h-4 w-4" />
              </a>
            </div>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line">
            {topics.map((topic) => (
              <li key={topic.title} className="bg-surface p-6">
                <p className="font-semibold text-ink">{topic.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{topic.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="support-faq" className="wb-section border-t border-line">
        <div className="wb-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 id="support-faq" className="wb-h2 mt-5 text-ink">
              Common questions
            </h2>
            <ul className="mt-8 space-y-3 text-sm">
              <li>
                <Link href="/#faq" className="group inline-flex items-center gap-1.5 text-ink">
                  <span className="wb-link">Product FAQ</span>
                  <Icon name="arrow" className="wb-arrow h-3.5 w-3.5" />
                </Link>
              </li>
              <li>
                <Link href="/privacy/" className="group inline-flex items-center gap-1.5 text-ink">
                  <span className="wb-link">Privacy policy</span>
                  <Icon name="arrow" className="wb-arrow h-3.5 w-3.5" />
                </Link>
              </li>
              <li>
                <Link href="/terms/" className="group inline-flex items-center gap-1.5 text-ink">
                  <span className="wb-link">Terms of service</span>
                  <Icon name="arrow" className="wb-arrow h-3.5 w-3.5" />
                </Link>
              </li>
              <li>
                <Link href="/invoice-format/" className="group inline-flex items-center gap-1.5 text-ink">
                  <span className="wb-link">Bill format guides</span>
                  <Icon name="arrow" className="wb-arrow h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>
          <Faq items={supportFaq} />
        </div>
        <FaqJsonLd items={supportFaq} />
      </section>
    </main>
  );
}
