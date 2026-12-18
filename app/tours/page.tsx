import type { Metadata } from 'next';
import ToursPage from './ToursPage';

export const metadata: Metadata = {
  title: 'Tours & experiences in Ulsan · BITE & GO Ulsan',
  description: 'Whale-watching, Yeongnam Alps hikes, UNESCO petroglyphs, night views and classes in Ulsan, with local operators.',
  openGraph: { type: 'website', siteName: 'BITE & GO Ulsan', url: './', title: "울산 투어 & 체험 · Tours & day trips", description: 'Whale-watching, Yeongnam Alps hikes, UNESCO petroglyphs, night views and classes in Ulsan, with local operators.' },
};

export default function Page() {
  return <ToursPage />;
}
