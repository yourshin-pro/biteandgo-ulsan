import type { Metadata, Viewport } from 'next';
import './globals.css';
import InstallApp from './InstallApp';

export const metadata: Metadata = {
  title: 'BITE & GO Ulsan · 울산 로컬 여행',
  description: 'Ulsan local travel in your language: 44 local restaurants, 46 places to visit, 25 stays, tours, rides and GO AI.',
  metadataBase: new URL('https://ulsan.biteandgo.kr'),
  alternates: { canonical: './' },
  // Link preview (KakaoTalk, LINE, iMessage, social): Daewangam Park coast (Unsplash).
  openGraph: {
    type: 'website',
    siteName: 'BITE & GO Ulsan',
    url: './',
    title: 'BITE & GO Ulsan · 울산 로컬 여행',
    description: 'Eat Local. Stay Local. Explore More. Food, tours, stays and rides in Ulsan, in your language.',
    images: [{ url: 'https://images.unsplash.com/photo-1602227019790-94cf15ae215e?auto=format&fit=crop&w=1200&h=630&q=80', width: 1200, height: 630, alt: 'Daewangam Park, Ulsan' }],
  },
  // Installable web app (PWA): manifest comes from app/manifest.ts; iOS home-screen settings below.
  applicationName: 'BITE & GO Ulsan',
  appleWebApp: { capable: true, title: 'BITE&GO 울산', statusBarStyle: 'default' },
  formatDetection: { telephone: false },
  twitter: { card: 'summary_large_image', images: ['https://images.unsplash.com/photo-1602227019790-94cf15ae215e?auto=format&fit=crop&w=1200&h=630&q=80'] },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#FF6B57' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700;800&family=Noto+Sans+SC:wght@400;700;800&display=swap"
        />
      </head>
      <body>
        {children}
        <InstallApp />
      </body>
    </html>
  );
}
