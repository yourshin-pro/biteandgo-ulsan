import type { Metadata } from 'next';
import BitePage from './BitePage';

export const metadata: Metadata = {
  title: 'Local food in Ulsan · BITE & GO Ulsan',
  description: 'Where Ulsan locals eat: Eonyang bulgogi, Jeongja snow crab, fish markets, night-market food and more, with phrases to order in Korean.',
  openGraph: { type: 'website', siteName: 'BITE & GO Ulsan', url: './', title: "울산 로컬 맛집 30 · Where Ulsan locals eat", description: 'Where Ulsan locals eat: Eonyang bulgogi, Jeongja snow crab, fish markets, night-market food and more, with phrases to order in Korean.' },
};

export default function Page() {
  return <BitePage />;
}
