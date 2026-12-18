import type { Metadata } from 'next';
import StayPage from './StayPage';

export const metadata: Metadata = {
  title: 'Where to stay in Ulsan · BITE & GO Ulsan',
  description: '20 hotels, hot-spring stays, guesthouses and Airbnb homes in Samsan, Taehwa River, Ilsan Beach, Jangsaengpo and the Yeongnam Alps.',
  openGraph: { type: 'website', siteName: 'BITE & GO Ulsan', url: './', title: "울산 숙소 20곳 · Stay in Ulsan", description: '20 hotels, hot-spring stays, guesthouses and Airbnb homes in Samsan, Taehwa River, Ilsan Beach, Jangsaengpo and the Yeongnam Alps.' },
};

export default function Page() {
  return <StayPage />;
}
