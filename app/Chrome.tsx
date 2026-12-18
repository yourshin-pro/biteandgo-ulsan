'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Logo, SvcIcon, Wave, svc, tagline } from './brand';
import { dict, langs, type Lang } from './i18n';
import { nav2 } from './copy2';
import { curs, useCur, type Cur } from './money';
import './tours.css';
import './base.css';
import './extra.css';
import './brand.css';
import './ulsan.css';

// Book icon for the STUDY tab (Korean classes).
function StudyIcon() {
  return (
    <svg width={22} height={22} viewBox="0 0 32 32" aria-hidden="true"><path d="M4 7c4-1.6 8-1.6 12 1v19c-4-2.6-8-2.6-12-1z" fill="#19B6B2" /><path d="M28 7c-4-1.6-8-1.6-12 1v19c4-2.6 8-2.6 12-1z" fill="#FF6B57" /><path d="M16 8v19" stroke="#fff" strokeWidth="1.4" /></svg>
  );
}

// Suitcase icon for the LOCAL tab (travel essentials and places to visit).
function LocalIcon() {
  return (
    <svg width={22} height={22} viewBox="0 0 32 32" aria-hidden="true"><path d="M12 7V5.5A2.5 2.5 0 0 1 14.5 3h3A2.5 2.5 0 0 1 20 5.5V7h-2.6V5.6h-2.8V7z" fill="#8A5A3C" /><rect x="4" y="7" width="24" height="20" rx="4" fill="#F08A5D" /><rect x="9" y="7" width="2.6" height="20" fill="#FFD7C2" /><rect x="20.4" y="7" width="2.6" height="20" fill="#FFD7C2" /></svg>
  );
}

export function Header({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const t = dict[lang];
  const n = nav2[lang];
  const [cur, setCur] = useCur();
  const path = usePathname() || '/';
  const sv = svc[lang];
  // Every menu click opens the new page at the very top (anchor links like /#ai keep their jump).
  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [path]);
  const toTop = (href: string) => () => {
    if (href === path) window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  };
  const tabs = [
    { href: '/', k: 'home' as const, label: sv.home, on: path === '/' },
    { href: '/bite', k: 'eat' as const, label: sv.eat[0], on: path.startsWith('/bite') },
    { href: '/stay', k: 'stay' as const, label: sv.stay[0], on: path.startsWith('/stay') },
    { href: '/tours', k: 'tour' as const, label: sv.tour[0], on: path.startsWith('/tours') },
    { href: '/ride', k: 'ride' as const, label: sv.ride[0], on: path.startsWith('/ride') },
    { href: '/local', k: 'local' as const, label: n.local, on: path.startsWith('/local') },
    { href: '/study', k: 'study' as const, label: 'STUDY', on: path.startsWith('/study') },
  ];
  return (
    <header className="top">
      <Link className="logo" href="/" onClick={toTop('/')} aria-label="BITE & GO Ulsan home">
        <Logo small />
      </Link>
      <nav className="nav" aria-label="Main">
        <Link href="/bite" scroll={true} onClick={toTop('/bite')}>{t.nav.bite}</Link>
        <Link href="/tours" scroll={true} onClick={toTop('/tours')}>{t.nav.go}</Link>
        <Link href="/stay" scroll={true} onClick={toTop('/stay')}>{t.nav.stay}</Link>
        <Link href="/ride" scroll={true} onClick={toTop('/ride')}>{n.ride}</Link>
        <Link href="/local" scroll={true} onClick={toTop('/local')}>{n.local}</Link>
        <Link href="/study" scroll={true} onClick={toTop('/study')}>STUDY</Link>
        <Link href="/#ai">{t.nav.ai}</Link>
        <Link href="/partners" className="muted" onClick={toTop('/partners')}>{t.nav.partners}</Link>
      </nav>
      <nav className="tabbar" aria-label="Quick" style={{ gridTemplateColumns: `repeat(${tabs.length}, 1fr)` }}>
        {tabs.map((x) => (
          <Link key={x.k} href={x.href} onClick={toTop(x.href)} aria-current={x.on ? 'page' : undefined}>
            {x.k === 'local' ? <LocalIcon /> : x.k === 'study' ? <StudyIcon /> : <SvcIcon k={x.k} size={22} />}
            <span>{x.label}</span>
          </Link>
        ))}
      </nav>
      <div className="top-r">
        <div className="lang" role="group" aria-label="Language">
          {langs.map((l) => (
            <button key={l.id} lang={l.id} title={l.name} aria-label={l.name} aria-pressed={lang === l.id} onClick={() => setLang(l.id)}>
              {l.short}
            </button>
          ))}
        </div>
        <select className="cur" aria-label={n.cur} value={cur} onChange={(e) => setCur(e.target.value as Cur)}>
          {curs.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        <Link className="btn ghost signin" href="/help" title={n.signin}>{t.nav.signin}</Link>
      </div>
    </header>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const t = dict[lang];
  return (
    <footer className="foot">
      <Wave className="foot-wave" />
      <div>
        <Logo />
        <p className="tagline">{tagline}</p>
        <p>{t.footer.tagline}</p>
      </div>
      <nav aria-label="Footer">
        <Link href="/about">{t.footer.about}</Link><Link href="/help">{t.footer.help}</Link>
        <Link href="/partners">{t.nav.partners}</Link>
        <Link href="/terms">{t.footer.terms}</Link><Link href="/privacy">{t.footer.privacy}</Link>
        <a href="#install">{({ en: '📲 Install app', ko: '📲 앱 설치', ja: '📲 アプリ追加', zh: '📲 安装应用' } as Record<Lang, string>)[lang]}</a>
      </nav>
      <p className="copy">© 2026 BITE &amp; GO · {nav2[lang].photos}</p>
    </footer>
  );
}
