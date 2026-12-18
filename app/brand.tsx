// BITE & GO brand pieces: logo, service icons, wave accent. Colours: coral #FF6B57, charcoal #232323, cream #FFF4E6, teal #19B6B2.
import type { Lang } from './i18n';

export const tagline = 'Eat Local. Stay Local. Explore More.';

// App icon "B": seagull over Gwangan Bridge at sunset (Shin picked 2026-12-12). Same art as the PWA icons.
export function Mark({ size = 40 }: { size?: number }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="bgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF6B57" /><stop offset="1" stopColor="#FFB38A" /></linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#bgSky)" />
      <circle cx="32" cy="42" r="13" fill="#FFE3B8" />
      <path d="M0 42H64V50A14 14 0 0 1 50 64H14A14 14 0 0 1 0 50Z" fill="#19B6B2" />
      <g stroke="#232323" fill="none" strokeLinecap="round">
        <path d="M19 42V28M45 42V28" strokeWidth="2.6" />
        <path d="M3 40Q11 38 19 28.5Q32 42 45 28.5Q53 38 61 40" strokeWidth="2" />
        <path d="M0 42.5H64" strokeWidth="2.8" />
      </g>
      <path d="M18 49H26M38 49H48M27 55H37" stroke="#fff" strokeOpacity=".55" strokeWidth="1.8" strokeLinecap="round" />
      <g transform="translate(32,17) scale(0.14)">
        <path d="M18-4C50-78 118-104 170-88C120-70 78-36 40 14Z" fill="#E9EEF0" />
        <path d="M132-96C150-98 162-94 170-88C155-84 142-78 128-70Z" fill="#232323" />
        <path d="M-40 14L-78 36L-70 22L-84 22L-38 4Z" fill="#E9EEF0" />
        <ellipse cx="0" cy="8" rx="52" ry="24" fill="#fff" />
        <circle cx="44" cy="-8" r="22" fill="#fff" />
        <path d="M62-12L92-4L62 4Z" fill="#FFB020" />
        <circle cx="50" cy="-13" r="5" fill="#232323" />
        <path d="M-6 2C-46-70-120-92-176-58C-120-56-72-28-34 22Z" fill="#fff" />
        <path d="M-140-80C-156-74-168-66-176-58C-160-58-146-56-132-52Z" fill="#232323" />
      </g>
    </svg>
  );
}

export function Logo({ small = false }: { small?: boolean }) {
  return (
    <span className={`brand${small ? ' sm' : ''}`}>
      <Mark size={small ? 34 : 42} />
      <span className="wm">
        <b>BITE<i>&amp;</i>GO <em className="city">ULSAN</em></b>
        <small lang="ko">바이트앤고 울산</small>
      </span>
    </span>
  );
}

type Icon = 'eat' | 'stay' | 'tour' | 'ride' | 'home';
export function SvcIcon({ k, size = 30 }: { k: Icon; size?: number }) {
  const p = { width: size, height: size, viewBox: '0 0 32 32', 'aria-hidden': true as const };
  if (k === 'eat')
    return (
      <svg {...p}><g fill="#FF6B57"><rect x="5" y="3" width="2.4" height="9" rx="1.2" /><rect x="9.3" y="3" width="2.4" height="9" rx="1.2" /><rect x="13.6" y="3" width="2.4" height="9" rx="1.2" /><path d="M5 10h11v2c0 2.8-2.5 5-5.5 5S5 14.8 5 12z" /><rect x="8.8" y="15" width="3.4" height="14" rx="1.7" /><ellipse cx="23" cy="10" rx="4.6" ry="7" /><rect x="21.3" y="15" width="3.4" height="14" rx="1.7" /></g></svg>
    );
  if (k === 'stay')
    return (
      <svg {...p}><g fill="#F4A73B"><rect x="3" y="6" width="3.4" height="22" rx="1.7" /><rect x="3" y="18" width="26" height="6" rx="2" /><rect x="25.6" y="16" width="3.4" height="12" rx="1.7" /><rect x="8" y="12" width="7" height="5" rx="2.5" /><path d="M16 12h9a4 4 0 0 1 4 4v1H16z" /></g></svg>
    );
  if (k === 'tour')
    return (
      <svg {...p}><path d="M2 28l9-12 5 6 4-5 10 11z" fill="#8FDAD7" /><path d="M16 2a7 7 0 0 1 7 7c0 5.3-7 12-7 12S9 14.3 9 9a7 7 0 0 1 7-7z" fill="#19B6B2" /><circle cx="16" cy="9" r="2.6" fill="#fff" /></svg>
    );
  if (k === 'ride')
    return (
      <svg {...p}><path d="M7.5 9.5C8.3 7.4 10 6 12.4 6h7.2c2.4 0 4.1 1.4 4.9 3.5l1.6 4.3c1.7.6 2.9 2.2 2.9 4.1V24a1.6 1.6 0 0 1-1.6 1.6H26v1.6a1.8 1.8 0 0 1-3.6 0v-1.6H9.6v1.6a1.8 1.8 0 0 1-3.6 0v-1.6H4.6A1.6 1.6 0 0 1 3 24v-6.1c0-1.9 1.2-3.5 2.9-4.1z" fill="#3A8FD6" /><path d="M9.6 13.4l1.2-3.2c.3-.8 1-1.2 1.8-1.2h6.8c.8 0 1.5.4 1.8 1.2l1.2 3.2z" fill="#DCEEFF" /><circle cx="8.5" cy="19" r="2" fill="#fff" /><circle cx="23.5" cy="19" r="2" fill="#fff" /></svg>
    );
  return (
    <svg {...p}><path d="M16 4l12 10v13a1.5 1.5 0 0 1-1.5 1.5H20v-8h-8v8H5.5A1.5 1.5 0 0 1 4 27V14z" fill="currentColor" /></svg>
  );
}

// Soft wave accent (coral, cream, teal) used under heroes and above the footer.
export function Wave({ className = '' }: { className?: string }) {
  return (
    <svg className={`wave ${className}`} viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 50c180-30 360-30 540 0s360 30 540 0 270-30 360-12v42H0z" fill="#19B6B2" opacity=".7" />
      <path d="M0 58c200-26 400-26 600 4s420 26 600-2 200-20 240-10v30H0z" fill="#FF6B57" opacity=".85" />
      <path d="M0 66c240-18 480-18 720 2s480 18 720-4v16H0z" fill="var(--bg)" />
    </svg>
  );
}

export const svc: Record<Lang, { home: string; eat: [string, string]; stay: [string, string]; tour: [string, string]; ride: [string, string]; more: string; search: string }> = {
  en: { home: 'Home', eat: ['BITE', 'Local food'], stay: ['STAY', 'Places to sleep'], tour: ['GO', 'Experiences'], ride: ['RIDE', 'Getting around'], more: 'More for your trip', search: 'Search food, stays, tours or places' },
  ko: { home: '홈', eat: ['BITE', '로컬 음식'], stay: ['STAY', '머물 곳'], tour: ['GO', '현지 체험'], ride: ['RIDE', '이동 방법'], more: '여행에 필요한 것', search: '맛집, 숙소, 투어, 장소 검색' },
  ja: { home: 'ホーム', eat: ['BITE', '地元の味'], stay: ['STAY', '泊まる場所'], tour: ['GO', '現地体験'], ride: ['RIDE', '移動ガイド'], more: '旅に役立つもの', search: 'グルメ・宿・ツアー・場所を検索' },
  zh: { home: '首页', eat: ['BITE', '本地美食'], stay: ['STAY', '住哪里'], tour: ['GO', '本地体验'], ride: ['RIDE', '怎么出行'], more: '旅行实用工具', search: '搜索美食、住宿、游览或地点' },
};
