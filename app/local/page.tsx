import type { Metadata } from 'next';
import LocalPage from './LocalPage';

export const metadata: Metadata = {
  title: 'Travel essentials & 30 places to visit in Ulsan · BITE & GO Ulsan',
  description: 'Emergency numbers, luggage storage, SIM cards, money, pharmacies, plus 30 places worth visiting from the Ulsan district tourism lists.',
};

export default function Page() {
  return <LocalPage />;
}
