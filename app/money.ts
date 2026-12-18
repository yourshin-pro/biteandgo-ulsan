'use client';

import { useEffect, useState } from 'react';

// All prices are stored in KRW. Other currencies are shown as an estimate.
// Reference rates checked 9 Dec 2026 (mid-market): US$1 ≈ ₩1,320 · ¥1 ≈ ₩8.2 · 1元 ≈ ₩198.
export type Cur = 'KRW' | 'USD' | 'JPY' | 'CNY';
export const curs: { id: Cur; label: string }[] = [
  { id: 'KRW', label: '₩ KRW' },
  { id: 'USD', label: '$ USD' },
  { id: 'JPY', label: '¥ JPY' },
  { id: 'CNY', label: '元 CNY' },
];
const rate: Record<Cur, number> = { KRW: 1, USD: 1320, JPY: 8.2, CNY: 198 };
export const rateDate = '2026-12-09';

const ok = (v: string | null): v is Cur => v === 'KRW' || v === 'USD' || v === 'JPY' || v === 'CNY';

export function useCur() {
  const [cur, set] = useState<Cur>('KRW');
  useEffect(() => {
    try { const v = localStorage.getItem('bg-cur'); if (ok(v)) set(v); } catch {}
    const on = (e: Event) => set((e as CustomEvent<Cur>).detail);
    window.addEventListener('bg-cur', on);
    return () => window.removeEventListener('bg-cur', on);
  }, []);
  const setCur = (c: Cur) => {
    try { localStorage.setItem('bg-cur', c); } catch {}
    window.dispatchEvent(new CustomEvent('bg-cur', { detail: c }));
  };
  return [cur, setCur] as const;
}

const n = (v: number) => v.toLocaleString('en-US');
// Format a KRW amount in the chosen currency. Non-KRW gets "≈".
export function fmt(krw: number, cur: Cur): string {
  if (cur === 'KRW') return '₩' + n(krw);
  const v = krw / rate[cur];
  if (cur === 'USD') return '≈ US$' + n(Math.round(v));
  if (cur === 'JPY') return '≈ ¥' + n(Math.round(v / 10) * 10);
  return '≈ ' + n(Math.round(v)) + '元';
}
export const range = (r: [number, number], cur: Cur) => (r[0] === r[1] ? fmt(r[0], cur) : `${fmt(r[0], cur)} – ${fmt(r[1], cur).replace('≈ ', '')}`);
