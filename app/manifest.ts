import type { MetadataRoute } from 'next';
import { brand } from '@/lib/brand';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'WBill – Digital Billing App',
    short_name: 'WBill',
    description: 'Bills with photos. Customer sees exactly what they bought. Free digital bills for small shops, shared from your phone.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FAFAF7',
    theme_color: brand.colors.light.primary,
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
