import type { Metadata } from 'next';
import RidePage from './RidePage';

export const metadata: Metadata = {
  title: 'Getting around Ulsan · BITE & GO Ulsan',
  description: 'Taxi cards in Korean with audio, plus KTX Ulsan Station, the Donghae Line, buses and airport links.',
  openGraph: { type: 'website', siteName: 'BITE & GO Ulsan', url: './', title: "울산 교통 가이드 · Getting around Ulsan", description: 'Taxi cards in Korean with audio, plus KTX Ulsan Station, the Donghae Line, buses and airport links.' },
};

export default function Page() {
  return <RidePage />;
}
