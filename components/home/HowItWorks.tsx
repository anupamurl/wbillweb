'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { DemoBadge, SectionIntro } from '@/components/landing/primitives';
import { AppBillScreen, ChatScreen, CustomerHistory, NewBillScreen, PhoneFrame } from '@/components/landing/mocks';

type Step = { title: string; body: string; detail: string; visual: ReactNode; wide?: boolean };

/** A small, clearly-labelled card for steps that have no phone screen mockup. */
function MiniCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="wb-shadow-lg rounded-2xl border border-line bg-surface p-5 text-ink">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold">{title}</p>
        <DemoBadge />
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function FieldRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-canvas px-3.5 py-2.5">
      <p className="text-[0.68rem] text-ink-faint">{label}</p>
      <p className="mt-0.5 text-sm font-medium tabular">{value}</p>
    </div>
  );
}

const businessTypes = ['Mobile shop', 'Clothing', 'Electronics', 'Hardware', 'Footwear', 'Furniture', 'Other'];

/** Business plan section 5, in seven plain steps. */
const steps: Step[] = [
  {
    title: 'Sign up with your phone',
    body: 'Enter your mobile number and the OTP we send. No password.',
    detail: 'Available now.',
    wide: true,
    visual: (
      <MiniCard title="Sign in">
        <div className="space-y-2.5">
          <FieldRow label="Mobile number" value="+91 98765 •••10" />
          <div className="flex gap-2" aria-hidden="true">
            {['4', '7', '1', '9', '2', '6'].map((d, i) => (
              <span key={i} className="flex h-10 flex-1 items-center justify-center rounded-lg border border-line bg-canvas font-mono text-sm">
                {d}
              </span>
            ))}
          </div>
        </div>
      </MiniCard>
    ),
  },
  {
    title: 'Choose your business type',
    body: 'For example mobile shop, clothing, electronics or hardware. Any shop can use WBill.',
    detail: 'Available now.',
    wide: true,
    visual: (
      <MiniCard title="Your business type">
        <ul className="flex flex-wrap gap-2">
          {businessTypes.map((t, i) => (
            <li key={t} className={`rounded-full border px-3 py-1.5 text-xs font-medium ${i === 0 ? 'border-ink bg-ink text-canvas' : 'border-line text-ink-soft'}`}>
              {t}
            </li>
          ))}
        </ul>
      </MiniCard>
    ),
  },
  {
    title: 'Set up your shop',
    body: 'Add your shop name, address and phone — and your GSTIN if you have one. Do it once.',
    detail: 'Available now.',
    wide: true,
    visual: (
      <MiniCard title="Shop details">
        <div className="space-y-2.5">
          <FieldRow label="Shop name" value="Meridian Store" />
          <FieldRow label="Address" value="FC Road, Pune" />
          <FieldRow label="GSTIN (optional)" value="27•••••••••1Z5" />
        </div>
      </MiniCard>
    ),
  },
  {
    title: 'Add items with suggestions',
    body: 'While you type, WBill suggests items for your business type with a GST %. Accept it or change the rate.',
    detail: 'Available now. Suggested rates are only suggestions — you are responsible for your GST.',
    visual: (
      <PhoneFrame label="Adding items to a bill" className="w-full">
        <NewBillScreen />
      </PhoneFrame>
    ),
  },
  {
    title: 'Create the bill',
    body: 'Pick items and quantities. The total is worked out for you. Add up to 3 photos of the items.',
    detail: 'Bills: available now. Item photos: coming soon.',
    visual: (
      <PhoneFrame label="A saved bill with item photos (coming soon)" className="w-full">
        <AppBillScreen photos />
      </PhoneFrame>
    ),
  },
  {
    title: 'Share from your phone',
    body: 'Send the bill as a PDF on WhatsApp, SMS or any app. The customer needs no app or account.',
    detail: 'PDF: available now. Bill link: coming soon.',
    visual: (
      <PhoneFrame label="The customer receives the bill on WhatsApp" className="w-full">
        <ChatScreen animate />
      </PhoneFrame>
    ),
  },
  {
    title: 'Find and resend any bill',
    body: 'Every bill is saved under the customer. Search for it and resend it in a tap.',
    detail: 'Available now.',
    wide: true,
    visual: <CustomerHistory className="wb-shadow-lg" />,
  },
];

/**
 * Desktop: the steps scroll past a pinned visual that follows the step in
 * the middle of the viewport. Mobile: each step carries its own visual.
 */
export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const refs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="how-it-works" aria-labelledby="how-title" className="wb-section scroll-mt-16 border-t border-line">
      <div className="wb-container">
        <SectionIntro
          id="how-title"
          eyebrow="How it works"
          title="From sign-up to first bill in minutes."
          lead="Seven simple steps. You only do the first three once."
        />

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <ol className="relative">
            <span className="absolute bottom-0 left-[0.95rem] top-2 hidden w-px bg-line lg:block" aria-hidden="true" />
            <span
              className="absolute left-[0.95rem] top-2 hidden w-px origin-top bg-ink transition-[height] duration-700 ease-[cubic-bezier(0.22,0.8,0.3,1)] lg:block"
              style={{ height: `${(active / (steps.length - 1)) * 92}%` }}
              aria-hidden="true"
            />
            {steps.map((step, index) => (
              <li
                key={step.title}
                ref={(el) => {
                  refs.current[index] = el;
                }}
                data-index={index}
                aria-current={active === index ? 'step' : undefined}
                className="relative pb-16 last:pb-0 lg:min-h-[44vh] lg:pb-0 lg:pl-16"
              >
                <span
                  className={`hidden h-8 w-8 items-center justify-center rounded-full border font-mono text-xs transition-colors duration-500 lg:absolute lg:left-0 lg:top-0 lg:flex ${
                    active >= index ? 'border-ink bg-ink text-canvas' : 'border-line-strong bg-canvas text-ink-faint'
                  }`}
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <p className="font-mono text-xs text-ink-faint lg:hidden">Step {index + 1}</p>
                <h3
                  className={`wb-h3 mt-3 transition-colors duration-500 lg:mt-0 ${active === index ? 'text-ink' : 'text-ink lg:text-ink-faint'}`}
                >
                  {step.title}
                </h3>
                <p className="mt-4 max-w-md leading-relaxed text-ink-soft">{step.body}</p>
                <p className="mt-3 text-sm text-ink-faint">{step.detail}</p>

                <div className="mx-auto mt-10 max-w-[16rem] lg:hidden">{step.visual}</div>
              </li>
            ))}
          </ol>

          <div className="relative hidden lg:block" aria-hidden="true">
            <div className="sticky top-[calc(50vh-17rem)] flex h-[34rem] items-center justify-center">
              {steps.map((step, index) => (
                <div
                  key={step.title}
                  className="absolute w-[16rem] transition-all duration-700 ease-[cubic-bezier(0.22,0.8,0.3,1)] xl:w-[17rem]"
                  style={{
                    opacity: active === index ? 1 : 0,
                    transform: `translateY(${(index - active) * 28}px) scale(${active === index ? 1 : 0.96})`,
                    width: step.wide ? '22rem' : undefined,
                  }}
                >
                  {step.visual}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
