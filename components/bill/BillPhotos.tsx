/* eslint-disable @next/next/no-img-element -- Storage download URLs; next/image can't optimise a static export. */
import type { BillPhoto } from '@/lib/models';

/** Up to 3 item photos on a bill. Each opens full size in a new tab. */
export default function BillPhotos({ photos }: { photos: BillPhoto[] }) {
  if (!photos.length) return null;
  return (
    <section aria-label="Item photos" className="mt-6">
      <p className="text-xs font-medium uppercase tracking-[0.08em] text-ink-soft">Item photos</p>
      <ul className="mt-2 grid grid-cols-3 gap-2">
        {photos.map((p, i) => (
          <li key={p.path}>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl border border-border bg-canvas">
              <img src={p.url} alt={`Item photo ${i + 1} of ${photos.length}`} loading="lazy" className="aspect-square w-full object-cover" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
