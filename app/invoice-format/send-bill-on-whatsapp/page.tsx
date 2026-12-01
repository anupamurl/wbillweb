import type { Metadata } from 'next';
import Link from 'next/link';
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd';
import Faq, { type FaqItem } from '@/components/Faq';
import FaqJsonLd from '@/components/FaqJsonLd';
import Icon from '@/components/Icon';
import { ChatScreen, PhoneFrame } from '@/components/landing/mocks';
import { brand } from '@/lib/brand';
import { delay } from '@/lib/motion';

const title = 'How to Send a Bill on WhatsApp (Free, Step by Step)';
const description =
  'How to send a proper PDF bill to your customer on WhatsApp from your phone — free, in a few taps. Steps, tips and common mistakes for small shops.';
const url = `${brand.url}/invoice-format/send-bill-on-whatsapp/`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'article' },
};

const steps = [
  {
    title: 'Make the bill',
    body: 'In WBill, tap New bill. Add the customer’s name and mobile number, then the items, quantity and price. The total is worked out for you.',
  },
  {
    title: 'Save it',
    body: 'Save the bill. It gets the next bill number and today’s date, and it is stored under that customer.',
  },
  {
    title: 'Tap Share on WhatsApp',
    body: 'In the WBill app, tap Share on WhatsApp and pick the chat. On the website, tap Share to send the PDF, or tap WhatsApp to open a chat with the customer — the message already has the bill link in it.',
  },
  {
    title: 'Press send',
    body: 'The bill goes from your own WhatsApp, so it costs nothing extra. WBill never sends messages on its own — you always press send.',
  },
];

const tips = [
  'Send a PDF, not a photo of a paper bill. A PDF is sharp, easy to read and easy to forward.',
  'Check the mobile number before saving — a wrong digit sends the bill to the wrong person.',
  'Use WhatsApp Business if you have it. It works the same way.',
  'Write model, colour or size in the item name for items that look alike. It saves arguments at exchange time.',
];

const faq: FaqItem[] = [
  {
    question: 'Does my customer need an app to open the bill?',
    answer: 'No. The bill is a PDF that opens in WhatsApp on any phone. No app or account needed.',
  },
  {
    question: 'Does sending a bill on WhatsApp cost money?',
    answer: 'No. You send it from your own phone with your own WhatsApp, like any other message. WBill does not charge for sharing.',
  },
  {
    question: 'What if the customer does not use WhatsApp?',
    answer: 'Share the same PDF by SMS, email or any other app on your phone.',
  },
  {
    question: 'Can I send the bill again later?',
    answer: 'Yes. Every bill is saved. Search by customer name, phone or bill number and share it again.',
  },
  {
    question: 'Can I add photos of the item to the bill?',
    answer:
      'Yes. Add up to 3 photos per bill in WBill. They show in the PDF and the bill link, so the customer sees exactly what they bought.',
  },
];

export default function SendBillOnWhatsAppPage() {
  return (
    <>
      <BreadcrumbJsonLd
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Bill formats', path: '/invoice-format/' },
          { name: 'Send a bill on WhatsApp', path: '/invoice-format/send-bill-on-whatsapp/' },
        ]}
      />
      <FaqJsonLd items={faq} />

      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-sm text-text-secondary">
          <Link href="/invoice-format/" className="transition-colors hover:text-text-primary">
            Bill formats
          </Link>
          <span className="mx-2 text-text-disabled">/</span>
          <span className="text-text-primary">Send a bill on WhatsApp</span>
        </nav>

        <p className="wb-in mt-8 text-xs font-semibold uppercase tracking-[0.14em] text-primary">How-to guide · Any shop</p>
        <h1 className="wb-in mt-3 text-3xl font-bold tracking-[-0.03em] text-text-primary sm:text-4xl" style={delay(60)}>
          {title}
        </h1>
        <p className="wb-in mt-5 text-lg leading-relaxed text-text-secondary" style={delay(120)}>
          Your customers already use WhatsApp every day. Sending the bill there means they never lose it — and when they come back
          for an exchange or warranty claim, the bill is right in their chat. Here is how to do it properly, for free.
        </p>

        <section className="mt-14 grid gap-10 sm:grid-cols-[1fr_12rem] sm:items-start">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.01em] text-text-primary">Send a bill in 4 steps</h2>
            <ol className="mt-6 space-y-6">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-xs text-canvas" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-text-primary">{step.title}</h3>
                    <p className="mt-1 leading-relaxed text-text-secondary">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="mx-auto w-48 sm:w-full">
            <PhoneFrame label="A bill received as a PDF on WhatsApp (mockup with demo data)">
              <ChatScreen />
            </PhoneFrame>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-xl font-semibold tracking-[-0.01em] text-text-primary">Tips for a good WhatsApp bill</h2>
          <ul className="mt-5 space-y-3">
            {tips.map((tip) => (
              <li key={tip} className="flex items-start gap-3 text-text-secondary">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
                  <Icon name="check" className="h-3 w-3" />
                </span>
                <span className="leading-relaxed">{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="text-xl font-semibold tracking-[-0.01em] text-text-primary">What should the bill include?</h2>
          <p className="mt-4 leading-relaxed text-text-secondary">
            The same details as a paper bill: your shop name and phone, a bill number, the date, each item with quantity and
            price, and the total. If you are GST-registered, add your GSTIN and the GST on each item. See the{' '}
            <Link href="/invoice-format/bill-book-format/" className="font-medium text-primary hover:underline">
              bill book format
            </Link>{' '}
            and the{' '}
            <Link href="/invoice-format/gst-invoice-format/" className="font-medium text-primary hover:underline">
              GST bill format
            </Link>{' '}
            guides.
          </p>
        </section>

        <section className="mt-16 rounded-[1.75rem] bg-ink px-6 py-12 text-center text-canvas sm:px-10">
          <h2 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">Send your first WhatsApp bill today</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-canvas/70">
            WBill is free, with unlimited bills. Sign up with your phone number and make your first bill in minutes.
          </p>
          <Link href="/signup/" className="wb-btn wb-btn-md wb-btn-primary group mt-7">
            Get started free
            <Icon name="arrow" className="wb-arrow h-4 w-4" />
          </Link>
        </section>

        <section className="mt-16">
          <h2 className="text-xl font-semibold tracking-[-0.01em] text-text-primary">Questions</h2>
          <div className="mt-5">
            <Faq items={faq} />
          </div>
        </section>
      </main>
    </>
  );
}
