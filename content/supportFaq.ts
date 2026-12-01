import type { FaqItem } from '@/components/Faq';

export const supportFaq: FaqItem[] = [
  {
    question: "I didn't receive my OTP code",
    answer:
      "Check that your number is entered correctly, including the country code, and wait a minute — SMS delivery can lag. You can also continue with Google instead. If the code still hasn't arrived, email us and we'll look into it.",
  },
  {
    question: 'Can I use both my phone number and Google to sign in?',
    answer:
      'Yes. Once you are signed in, open Profile in your dashboard to link the other sign-in method to the same account.',
  },
  {
    question: 'How do I share a bill on WhatsApp?',
    answer:
      'Open the bill and tap Share on WhatsApp, or download the PDF and send it from any app. The bill goes from your own phone — WBill never sends messages on its own.',
  },
  {
    question: 'A suggested GST rate looks wrong. What do I do?',
    answer:
      'Change it — every suggested rate can be edited. Suggested GST rates are suggestions; the shop is responsible for its GST rates and filings. Please also tell us, so we can fix the suggestion for everyone.',
  },
  {
    question: 'Where do I find my bills?',
    answer:
      'Sign in and open Bills in your dashboard. Every bill is listed newest first, and Customers shows each customer with their purchase history.',
  },
  {
    question: 'How do I delete my account and data?',
    answer:
      "Use Delete account in Profile on the website or in Settings in the app, or see the Your data rights page. You lose access at once. The law requires us to keep the data in restricted storage for one year, and then we erase it.",
  },
  {
    question: 'I found a bug',
    answer:
      'Message us on WhatsApp or email us with what you were doing, what you expected, and what happened instead — screenshots help. We read every report.',
  },
  {
    question: 'How do I request a feature?',
    answer: 'Message or email us — we read every suggestion. WBill stays focused on billing and sharing, so we won’t add accounting or stock features.',
  },
];
