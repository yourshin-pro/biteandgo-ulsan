// Link preview cards (KakaoTalk, LINE, iMessage, X, Facebook): one 1200x630 design shared by every page.
// Each route's opengraph-image.tsx calls ogCard() with its own photo and words. Rendered at build time on Vercel;
// the photo and the Noto Sans KR subset are fetched then. If a fetch fails the card still renders (no photo / system font).
import { ImageResponse } from 'next/og';

export type OgTheme = 'busan' | 'ulsan';
export type OgCard = {
  theme: OgTheme;
  photo: string; // Unsplash id ("photo-...") or a full https URL to a JPEG/PNG
  kicker: string; // small line above the headline (Korean)
  title: string; // big headline (English)
  sub: string; // line under the headline (Korean)
  focus?: string; // CSS object-position for the photo, e.g. '70% 50%'
};

export const ogSize = { width: 1200, height: 630 };

const T = {
  busan: {
    city: 'BUSAN', cityKo: '부산', domain: 'biteandgo.kr',
    shade: '35,35,35', accent: '#FF6B57', kicker: '#FFB38A', tag: '#19B6B2',
    bar: 'linear-gradient(90deg, #FF6B57 0%, #FF6B57 58%, #19B6B2 58%, #19B6B2 100%)',
  },
  ulsan: {
    city: 'ULSAN', cityKo: '울산', domain: 'ulsan.biteandgo.kr',
    shade: '11,42,58', accent: '#FF8A4C', kicker: '#FFC56B', tag: '#19B6B2',
    bar: 'linear-gradient(90deg, #FF6B57 0%, #FF8A4C 45%, #FFB547 100%)',
  },
};

// App icon "B" (seagull over the bridge at sunset), same art as app/brand.tsx Mark().
const MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF6B57"/><stop offset="1" stop-color="#FFB38A"/></linearGradient><clipPath id="c"><rect width="64" height="64" rx="14"/></clipPath></defs><g clip-path="url(#c)"><rect width="64" height="64" fill="url(#s)"/><circle cx="32" cy="42" r="13" fill="#FFE3B8"/><rect y="42" width="64" height="22" fill="#19B6B2"/><g stroke="#232323" fill="none" stroke-linecap="round"><path d="M19 42V28M45 42V28" stroke-width="2.6"/><path d="M3 40Q11 38 19 28.5Q32 42 45 28.5Q53 38 61 40" stroke-width="2"/><path d="M0 42.5H64" stroke-width="2.8"/></g><path d="M18 49H26M38 49H48M27 55H37" stroke="#fff" stroke-opacity=".55" stroke-width="1.8" stroke-linecap="round"/><g transform="translate(32,17) scale(0.14)"><path d="M18-4C50-78 118-104 170-88C120-70 78-36 40 14Z" fill="#E9EEF0"/><path d="M132-96C150-98 162-94 170-88C155-84 142-78 128-70Z" fill="#232323"/><path d="M-40 14L-78 36L-70 22L-84 22L-38 4Z" fill="#E9EEF0"/><ellipse cx="0" cy="8" rx="52" ry="24" fill="#fff"/><circle cx="44" cy="-8" r="22" fill="#fff"/><path d="M62-12L92-4L62 4Z" fill="#FFB020"/><circle cx="50" cy="-13" r="5" fill="#232323"/><path d="M-6 2C-46-70-120-92-176-58C-120-56-72-28-34 22Z" fill="#fff"/><path d="M-140-80C-156-74-168-66-176-58C-160-58-146-56-132-52Z" fill="#232323"/></g></g></svg>`;
const markSrc = `data:image/svg+xml;base64,${Buffer.from(MARK).toString('base64')}`;

const SVC = [
  { k: 'BITE', ko: '맛집', c: '#FF6B57' },
  { k: 'GO', ko: '투어', c: '#19B6B2' },
  { k: 'STAY', ko: '숙소', c: '#F4A73B' },
  { k: 'RIDE', ko: '교통', c: '#5AA9F0' },
];

function photoUrl(p: string) {
  if (p.startsWith('http')) return p;
  return `https://images.unsplash.com/${p}?fm=jpg&fit=crop&crop=entropy&w=1200&h=630&q=82`;
}

async function loadPhoto(p: string): Promise<string | null> {
  try {
    const r = await fetch(photoUrl(p));
    if (!r.ok) return null;
    const type = r.headers.get('content-type') || 'image/jpeg';
    if (!/jpe?g|png/.test(type)) return null;
    const b = Buffer.from(await r.arrayBuffer());
    return `data:${type};base64,${b.toString('base64')}`;
  } catch {
    return null;
  }
}

async function loadFonts(text: string) {
  const fonts: { name: string; data: ArrayBuffer; weight: 700 | 900; style: 'normal' }[] = [];
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@700;900&text=${encodeURIComponent(text)}`)).text();
    const faces = [...css.matchAll(/font-weight:\s*(\d+);[\s\S]*?src:\s*url\(([^)]+)\)/g)];
    for (const [, w, url] of faces) {
      const r = await fetch(url);
      if (r.ok) fonts.push({ name: 'Noto Sans KR', data: await r.arrayBuffer(), weight: Number(w) as 700 | 900, style: 'normal' });
    }
  } catch {
    // fall back to the renderer's built-in font
  }
  return fonts;
}

export async function ogCard(c: OgCard) {
  const t = T[c.theme];
  const shown = [c.kicker, c.title, c.sub, t.city, t.cityKo, t.domain, 'BITE&GO 바이트앤고', ...SVC.map((s) => s.k + s.ko)].join('');
  const [photo, fonts] = await Promise.all([loadPhoto(c.photo), loadFonts(shown)]);
  const s = t.shade;

  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: 'flex', position: 'relative', background: `rgb(${s})`, fontFamily: 'Noto Sans KR', color: '#fff' }}>
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} width={1200} height={630} style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 630, objectFit: 'cover', objectPosition: c.focus || '50% 50%' }} />
        ) : (
          <div style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 630, display: 'flex', background: `radial-gradient(circle at 85% 30%, ${t.accent} 0%, rgba(${s},0) 55%)` }} />
        )}
        {/* left-to-right shade so the words stay readable on any photo */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 630, display: 'flex', background: `linear-gradient(90deg, rgba(${s},0.94) 0%, rgba(${s},0.82) 38%, rgba(${s},0.35) 66%, rgba(${s},0.05) 100%)` }} />
        <div style={{ position: 'absolute', left: 0, bottom: 0, width: 1200, height: 260, display: 'flex', background: `linear-gradient(0deg, rgba(${s},0.75) 0%, rgba(${s},0) 100%)` }} />

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 1200, height: 616, padding: '54px 68px 44px' }}>
          {/* brand row */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={markSrc} width={68} height={68} style={{ borderRadius: 16, boxShadow: '0 6px 18px rgba(0,0,0,0.35)' }} />
            <div style={{ display: 'flex', flexDirection: 'column', marginLeft: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', fontSize: 38, fontWeight: 900, letterSpacing: -0.5, lineHeight: 1 }}>
                <span>BITE</span>
                <span style={{ color: t.accent }}>&amp;</span>
                <span>GO</span>
                <span style={{ marginLeft: 14, fontSize: 20, fontWeight: 900, letterSpacing: 3, padding: '6px 12px', borderRadius: 8, background: t.tag, color: '#fff' }}>{t.city}</span>
              </div>
              <div style={{ display: 'flex', fontSize: 17, fontWeight: 700, opacity: 0.8, marginTop: 6, letterSpacing: 1 }}>바이트앤고 {t.cityKo}</div>
            </div>
          </div>

          {/* headline */}
          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 900 }}>
            <div style={{ display: 'flex', alignItems: 'center', fontSize: 30, fontWeight: 900, color: t.kicker }}>
              <div style={{ display: 'flex', width: 44, height: 6, borderRadius: 3, background: t.bar, marginRight: 14 }} />
              {c.kicker}
            </div>
            <div style={{ display: 'flex', fontSize: c.title.length > 24 ? 62 : c.title.length > 18 ? 72 : 82, fontWeight: 900, lineHeight: 1.02, letterSpacing: -2, marginTop: 14, textShadow: '0 4px 24px rgba(0,0,0,0.35)' }}>{c.title}</div>
            <div style={{ display: 'flex', fontSize: 32, fontWeight: 700, marginTop: 18, opacity: 0.92 }}>{c.sub}</div>
          </div>

          {/* services + domain */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex' }}>
              {SVC.map((v) => (
                <div key={v.k} style={{ display: 'flex', alignItems: 'center', marginRight: 12, padding: '9px 16px 9px 12px', borderRadius: 999, background: 'rgba(255,255,255,0.14)', border: '1.5px solid rgba(255,255,255,0.28)' }}>
                  <div style={{ display: 'flex', width: 14, height: 14, borderRadius: 7, background: v.c, marginRight: 9 }} />
                  <span style={{ fontSize: 21, fontWeight: 900, letterSpacing: 1 }}>{v.k}</span>
                  <span style={{ fontSize: 18, fontWeight: 700, marginLeft: 7, opacity: 0.8 }}>{v.ko}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', fontSize: 24, fontWeight: 900, letterSpacing: 0.5, padding: '10px 18px', borderRadius: 12, background: '#fff', color: `rgb(${s})` }}>{t.domain}</div>
          </div>
        </div>

        {/* brand stripe */}
        <div style={{ position: 'absolute', left: 0, bottom: 0, width: 1200, height: 14, display: 'flex', background: t.bar }} />
      </div>
    ),
    { ...ogSize, fonts: fonts.length ? fonts : undefined },
  );
}
