import { brand } from '@/lib/brand';
import { site } from '@/lib/site';

/**
 * SoftwareApplication structured data with one Offer per plan that can be
 * joined today. Pro is listed at its published price; it is in free early
 * access until payments open. Business is not offered yet, so it is left out.
 */
export default function SoftwareApplicationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${brand.url}/#app`,
    name: site.fullName,
    alternateName: site.alternateNames,
    url: brand.url,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Billing Software',
    operatingSystem: 'Web, Android, iOS',
    description: site.description,
    inLanguage: 'en-IN',
    offers: [
      {
        '@type': 'Offer',
        name: 'Free',
        price: '0',
        priceCurrency: 'INR',
        description: 'Unlimited digital bills, free.',
        url: `${brand.url}/pricing/`,
      },
      {
        '@type': 'Offer',
        name: 'Pro',
        price: '999',
        priceCurrency: 'INR',
        description: 'Pro plan, per year (or ₹99 per month). Free in early access until payments open.',
        url: `${brand.url}/pricing/`,
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: '999',
          priceCurrency: 'INR',
          unitText: 'YEAR',
        },
      },
    ],
    publisher: { '@id': `${brand.url}/#organization` },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
