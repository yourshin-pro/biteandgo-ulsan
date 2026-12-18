import type { Metadata } from 'next';
import DocPage from '../DocPage';

export const metadata: Metadata = { title: 'About BITE & GO' };

export default function Page() {
  return <DocPage id="about" />;
}
