import type { Metadata, Viewport } from 'next';
import './globals.css';
import InstallApp from './InstallApp';

export const metadata: Metadata = {
  title: 'BITE & GO Ulsan · 울산 로컬 여행',
  description: 'Ulsan local travel in your language: 30 local restaurants, 30 places to visit, 20 stays, tours, rides and GO AI.',
  metadataBase: new URL('https://ulsan.biteandgo.kr'),
  alternates: { canonical: './' },
  // Link preview (KakaoTalk, LINE, iMessage, social): designed 1200x630 cards from app/og.tsx via each route's opengraph-image.tsx.
  openGraph: {
    type: 'website',
    siteName: 'BITE & GO Ulsan',
    url: './',
    title: "BITE & GO 울산 · Ulsan, like a local",
    description: "울산 맛집 30곳, 가볼 만한 곳 30곳, 숙소 20곳에 투어·교통·축제·한국어 수업까지. Eat Local. Stay Local. Explore More. (EN · 한국어 · 日本語 · 中文)",
  },
  // Installable web app (PWA): manifest comes from app/manifest.ts; iOS home-screen settings below.
  applicationName: 'BITE & GO Ulsan',
  appleWebApp: { capable: true, title: 'BITE&GO 울산', statusBarStyle: 'default' },
  formatDetection: { telephone: false },
  twitter: { card: 'summary_large_image' },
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
