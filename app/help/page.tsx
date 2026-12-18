import type { Metadata } from 'next';
import DocPage from '../DocPage';

export const metadata: Metadata = { title: 'Help & FAQ · BITE & GO' };

export default function Page() {
  return <DocPage id="help" />;
}
