import type { Metadata } from 'next';
import RidePage from './RidePage';

export const metadata: Metadata = {
  title: 'Getting around Ulsan · BITE & GO Ulsan',
  description: 'Taxi cards in Korean with audio, plus KTX Ulsan Station, the Donghae Line, buses and airport links.',
};

export default function Page() {
  return <RidePage />;
}
