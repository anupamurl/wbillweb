import type { Metadata } from 'next';
import Link from 'next/link';
import HomeHero from '@/components/home/HomeHero';
import PaperToDigital from '@/components/home/PaperToDigital';
import Solution from '@/components/home/Solution';
import HowItWorks from '@/components/home/HowItWorks';
import KeyBenefits from '@/components/home/KeyBenefits';
import PhotoBills from '@/components/home/PhotoBills';
import Universal from '@/components/home/Universal';
import CustomerExperience from '@/components/home/CustomerExperience';
import FinalCta from '@/components/home/FinalCta';
import Faq from '@/components/Faq';
import FaqJsonLd from '@/components/FaqJsonLd';
import Icon from '@/components/Icon';
import SoftwareApplicationJsonLd from '@/components/SoftwareApplicationJsonLd';
import { SectionIntro } from '@/components/landing/primitives';
import { PlanCards, PricingNote } from '@/components/pricing/PricingPlans';
import { landingFaq } from '@/content/landingFaq';
import { brand } from '@/lib/brand';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: site.defaultTitle },
  description: site.description,
  alternates: { canonical: `${brand.url}/` },
};

/**
 * The story, following the business plan: the promise → the problem
 * (section 3) → the solution (section 4) → how it works (section 5) →
 * key benefits → item photos → who it is for → what customers get →
 * price → questions → the ask.
 */
export default function Home() {
  return (
    <main>
      <SoftwareApplicationJsonLd />
      <HomeHero />
      <PaperToDigital />
      <Solution />
      <HowItWorks />
      <KeyBenefits />
      <PhotoBills />
      <Universal />
      <CustomerExperience />

      <section id="pricing" aria-labelledby="pricing-title" className="wb-section scroll-mt-16">
        <div className="wb-container">
          <SectionIntro
            id="pricing-title"
            align="center"
            eyebrow="Pricing"
            title="Free billing. Pro when you want more."
            lead="Unlimited bills are free for every shop. Pro adds item photos, your logo and a UPI QR — and it is free in early access right now."
          />
          <div className="mt-16">
            <PlanCards />
          </div>
          <PricingNote />
          <p className="mt-4 text-center">
            <Link href="/pricing/" className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink">
              <span className="wb-link">Compare every feature</span>
              <Icon name="arrow" className="wb-arrow h-4 w-4" />
            </Link>
          </p>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-title" className="wb-section scroll-mt-16 border-t border-line">
        <div className="wb-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionIntro
            id="faq-title"
            eyebrow="FAQ"
            title="Questions, answered."
            lead={
              <>
                Something else on your mind? Write to{' '}
                <a href={`mailto:${site.email}`} className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
                  {site.email}
                </a>{' '}
                and a person will reply within 24 hours.
              </>
            }
          />
          <Faq items={landingFaq} />
        </div>
        <FaqJsonLd items={landingFaq} />
      </section>

      <FinalCta />
    </main>
  );
}
