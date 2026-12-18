import type { Metadata } from 'next';
import EventsPage from './EventsPage';

export const metadata: Metadata = {
  title: 'Festivals & events in Ulsan · BITE & GO Ulsan',
  description: 'Winter snow festivals, the Ganjeolgot New Year sunrise and Ulsan’s yearly festivals by district, with times and Naver Map links.',
  openGraph: { type: 'website', siteName: 'BITE & GO Ulsan', url: './', title: "지금 울산에서 · Festivals in Ulsan", description: 'Winter snow festivals, the Ganjeolgot New Year sunrise and Ulsan’s yearly festivals by district, with times and Naver Map links.' },
};

export default function Page() {
  return <EventsPage />;
}
