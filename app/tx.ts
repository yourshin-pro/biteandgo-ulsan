import type { Lang } from './i18n';
import { tr } from './l10n';

// Text with optional inline ja/zh. Falls back to the shared l10n table, then English.
export type T4 = { en: string; ko: string; ja?: string; zh?: string };
export const tx = (t: T4, lang: Lang): string => t[lang] ?? tr(t, lang);
