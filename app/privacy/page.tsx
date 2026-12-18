import type { Metadata } from 'next';
import DocPage from '../DocPage';

export const metadata: Metadata = { title: 'Privacy policy (draft) · BITE & GO' };

export default function Page() {
  return <DocPage id="privacy" />;
}
