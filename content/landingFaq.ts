import type { FaqItem } from '@/components/Faq';
import { priceSummary } from './pricing';

/** Home page FAQ. Also published as FAQPage structured data. Keep answers short and plain. */
export const landingFaq: FaqItem[] = [
  {
    question: 'What is WBill?',
    answer:
      'WBill – Digital Billing App helps small shops replace paper bill books with digital bills. Make a bill in seconds, share it with your customer on WhatsApp, and find it again any time. Billing is free and unlimited.',
  },
  {
    question: 'Is WBill free? What do I get with Pro?',
    answer: priceSummary,
  },
  {
    question: 'Does WBill do accounting or stock?',
    answer:
      'No. WBill only makes, shares and stores bills. There are no ledgers, udhaar, stock, expense or profit reports. It stays simple on purpose.',
  },
  {
    question: 'Who is responsible for GST on my bills?',
    answer:
      'You are. When you set up items, WBill suggests a GST rate for your business type. These are only suggestions — you can change any rate. The shop is responsible for its GST rates and filings.',
  },
  {
    question: 'Can I make bills without GST?',
    answer:
      'Yes. GST is your choice. You do not need a GSTIN to use WBill. If your shop has a GSTIN, add it to your profile and it appears on your GST bills.',
  },
  {
    question: 'How do item photos on bills work?',
    answer:
      'Add up to 3 photos of what the customer bought, so there is no “which item?” argument later. Photos are made small on your phone before upload, location data is removed, and they appear in the PDF and the bill link. Free shops get 1 photo per bill and 20 photo bills a month; Pro shops get up to 3 photos on every bill.',
  },
  {
    question: 'How do I share a bill on WhatsApp?',
    answer:
      'Save the bill and tap Share. It goes from your own phone as a PDF and a bill link on WhatsApp, SMS or any app. WBill never sends messages on its own. Your customer does not need any app or account to open it.',
  },
  {
    question: 'Is my data safe?',
    answer:
      'Your bills and customer details belong to you. Only your shop can see them. Data is encrypted and access is controlled. We never show ads, and we never sell your data or use it for marketing. See our privacy policy for details.',
  },
  {
    question: 'How do I delete my account?',
    answer:
      'Open Profile on the website or Settings in the app and tap Delete account. Deleting a bill, a customer or your account deletes its data and photos. Some data is kept in restricted storage only as long as the law requires — the privacy policy explains this.',
  },
  {
    question: 'Which phones does WBill work on?',
    answer:
      'WBill works today in the web browser on any phone or computer. The WBill mobile app for Android and iPhone is coming to Google Play and the App Store.',
  },
];
