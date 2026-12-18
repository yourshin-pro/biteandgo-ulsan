import type { MetadataRoute } from 'next';

// Web app manifest (served at /manifest.webmanifest): lets phones install BITE & GO to the home screen.
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'BITE & GO Ulsan · 바이트앤고 울산',
    short_name: 'BITE&GO 울산',
    description: 'Eat Local. Stay Local. Explore More. Food, tours, stays and rides in Ulsan, in your language.',
    start_url: '/?source=app',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#FFF4E6',
    theme_color: '#FF6B57',
    lang: 'en',
    categories: ['travel', 'food', 'lifestyle'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'BITE', short_name: 'BITE', url: '/bite', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
      { name: 'GO', short_name: 'GO', url: '/tours', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
      { name: 'STAY', short_name: 'STAY', url: '/stay', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
      { name: 'RIDE', short_name: 'RIDE', url: '/ride', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
    ],
  };
}
