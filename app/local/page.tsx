import type { Metadata } from 'next';
import LocalPage from './LocalPage';

export const metadata: Metadata = {
  title: 'Travel essentials & 46 places to visit in Ulsan · BITE & GO Ulsan',
  description: 'Emergency numbers, luggage storage, SIM cards, money, pharmacies, plus 46 places worth visiting from the Ulsan district tourism lists.',
};

export default function Page() {
  return <LocalPage />;
}
