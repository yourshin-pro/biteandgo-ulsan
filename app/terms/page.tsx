import type { Metadata } from 'next';
import DocPage from '../DocPage';

export const metadata: Metadata = { title: 'Terms of use (draft) · BITE & GO' };

export default function Page() {
  return <DocPage id="terms" />;
}
