import type { Metadata } from 'next';
import ShopPage from './ShopPage';

const description = 'Ulsan gift sets to reserve and pick up (petroglyph goods, Jangsaengpo whale items), a shopping helper in your language, and eSIM and transport-card essentials before you arrive.';

export const metadata: Metadata = {
  title: 'Travel mini shop · BITE & GO Ulsan',
  description,
  openGraph: { type: 'website', siteName: 'BITE & GO Ulsan', url: './', title: '여행 미니숍 · Ulsan travel mini shop', description },
};

export default function Page() {
  return <ShopPage />;
}
