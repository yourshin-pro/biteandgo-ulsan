import type { Metadata } from 'next';
import { Suspense } from 'react';
import VoucherPage from './VoucherPage';

export const metadata: Metadata = { title: 'Your pickup voucher · BITE & GO Ulsan', robots: { index: false } };

export default function Page() {
  return <Suspense fallback={null}><VoucherPage /></Suspense>;
}
