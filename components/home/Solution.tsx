import { delay } from '@/lib/motion';
import { SectionIntro, StatusTag, type Availability } from '@/components/landing/primitives';

/** Business plan section 4: each problem, and how WBill solves it. */
const rows: Array<{ problem: string; solution: string; status: Availability }> = [
  { problem: 'Paper bills cost money and get lost', solution: 'Unlimited free digital bills, saved and searchable', status: 'live' },
  { problem: 'Customers lose bills', solution: 'The bill goes to the customer’s WhatsApp. You can resend it any time', status: 'live' },
  { problem: '“Which item?” disputes', solution: 'Up to 3 item photos on the bill', status: 'planned' },
  { problem: 'Item and GST setup takes time', solution: 'Pick your business type. Item names and GST % are suggested while you type', status: 'live' },
  { problem: 'Billing apps are too complex', solution: 'Only billing and sharing. Simple screens, nothing extra to learn', status: 'live' },
  { problem: 'Plain bills look informal', solution: 'Your logo, colours, bill designs and a UPI QR on the bill', status: 'planned' },
];

export default function Solution() {
  return (
    <section id="solution" aria-labelledby="solution-title" className="wb-section scroll-mt-16">
      <div className="wb-container">
        <SectionIntro
          id="solution-title"
          eyebrow="The solution"
          title="Every paper problem, solved simply."
          lead="WBill does one job: digital bills you can share and find again. Nothing extra to learn."
        />

        {/* Desktop: a real table. Mobile: stacked cards, so nothing scrolls sideways. */}
        <div className="mt-14 hidden overflow-hidden rounded-3xl border border-line bg-surface md:block">
          <table className="w-full text-left">
            <caption className="sr-only">Problems with paper bills and how WBill solves each one</caption>
            <thead>
              <tr className="border-b border-line text-sm text-ink-soft">
                <th scope="col" className="w-[36%] px-7 py-4 font-medium">Problem</th>
                <th scope="col" className="px-7 py-4 font-medium">How WBill solves it</th>
                <th scope="col" className="w-40 px-7 py-4 font-medium">
                  <span className="sr-only">Status</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.problem} className="border-t border-line first:border-0">
                  <th scope="row" className="px-7 py-5 font-normal text-ink-soft">{row.problem}</th>
                  <td className="px-7 py-5 font-medium text-ink">{row.solution}</td>
                  <td className="px-7 py-5 text-right">
                    <StatusTag status={row.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="mt-12 space-y-3 md:hidden">
          {rows.map((row, index) => (
            <li key={row.problem} className="wb-reveal rounded-2xl border border-line bg-surface p-5" style={delay(index * 50)}>
              <p className="text-sm text-ink-soft">{row.problem}</p>
              <p className="mt-2 font-medium leading-snug text-ink">{row.solution}</p>
              <StatusTag status={row.status} className="mt-3" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
