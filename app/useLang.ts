'use client';

import { useEffect, useState } from 'react';
import type { Lang } from './i18n';

const ok = (v: string | null): v is Lang => v === 'en' || v === 'ko' || v === 'ja' || v === 'zh';
const html: Record<Lang, string> = { en: 'en', ko: 'ko', ja: 'ja', zh: 'zh-Hans' };

// Language choice shared across pages through localStorage. First visit follows the browser language.
export function useLang() {
  const [lang, setLang] = useState<Lang>('en');
  useEffect(() => {
    try {
      const saved = localStorage.getItem('bg-lang');
      const guess = (navigator.language || '').slice(0, 2);
      if (ok(saved)) setLang(saved);
      else if (ok(guess)) setLang(guess);
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = html[lang];
    try { localStorage.setItem('bg-lang', lang); } catch {}
  }, [lang]);
  return [lang, setLang] as const;
}
