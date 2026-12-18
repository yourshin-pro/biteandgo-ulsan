// Link preview cards (KakaoTalk, LINE, iMessage, X, Facebook), 1200x630, v2 "travel postcard".
// Airmail-striped frame, a bright full-bleed photo, a retro "Greetings from BUSAN" headline, a handwritten
// Korean line on tape, a postage stamp + postmark and a boarding pass. Each route's opengraph-image.tsx calls
// ogCard() with its own photo and words. Rendered at build time on Vercel: the photo and Google Fonts subsets
// (Anton, Pacifico, Jua, Noto Sans KR) are fetched then. If a fetch fails the card still renders.
import { ImageResponse } from 'next/og';

export type OgTheme = 'busan' | 'ulsan';
export type OgCard = {
  theme: OgTheme;
  photo: string; // Unsplash id ("photo-...") or a full https URL to a JPEG/PNG
  script: string; // handwritten English line above the city name, e.g. 'Greetings from'
  hook: string; // Korean line on the tape label, e.g. '이번 주말, 부산 어때?'
  gate: string; // boarding pass gate = the section, e.g. 'BITE'
  dest?: string; // boarding pass destination line under the airport code
  focus?: string; // CSS object-position for the photo, e.g. '70% 50%'
};

export const ogSize = { width: 1200, height: 630 };

const T = {
  busan: {
    city: 'BUSAN', cityKo: '부산', code: 'PUS', domain: 'biteandgo.kr',
    a: '#FF6B57', b: '#19B6B2', ink: '#232323', tape: '#FF6B57', shadow: '#FF6B57',
  },
  ulsan: {
    city: 'ULSAN', cityKo: '울산', code: 'USN', domain: 'ulsan.biteandgo.kr',
    a: '#FF8A4C', b: '#0B2A3A', ink: '#0B2A3A', tape: '#FF8A4C', shadow: '#FF8A4C',
  },
};

// App icon "B" (seagull over the bridge at sunset), same art as app/brand.tsx Mark().
const MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF6B57"/><stop offset="1" stop-color="#FFB38A"/></linearGradient><clipPath id="c"><rect width="64" height="64" rx="14"/></clipPath></defs><g clip-path="url(#c)"><rect width="64" height="64" fill="url(#s)"/><circle cx="32" cy="42" r="13" fill="#FFE3B8"/><rect y="42" width="64" height="22" fill="#19B6B2"/><g stroke="#232323" fill="none" stroke-linecap="round"><path d="M19 42V28M45 42V28" stroke-width="2.6"/><path d="M3 40Q11 38 19 28.5Q32 42 45 28.5Q53 38 61 40" stroke-width="2"/><path d="M0 42.5H64" stroke-width="2.8"/></g><path d="M18 49H26M38 49H48M27 55H37" stroke="#fff" stroke-opacity=".55" stroke-width="1.8" stroke-linecap="round"/><g transform="translate(32,17) scale(0.14)"><path d="M18-4C50-78 118-104 170-88C120-70 78-36 40 14Z" fill="#E9EEF0"/><path d="M132-96C150-98 162-94 170-88C155-84 142-78 128-70Z" fill="#232323"/><path d="M-40 14L-78 36L-70 22L-84 22L-38 4Z" fill="#E9EEF0"/><ellipse cx="0" cy="8" rx="52" ry="24" fill="#fff"/><circle cx="44" cy="-8" r="22" fill="#fff"/><path d="M62-12L92-4L62 4Z" fill="#FFB020"/><circle cx="50" cy="-13" r="5" fill="#232323"/><path d="M-6 2C-46-70-120-92-176-58C-120-56-72-28-34 22Z" fill="#fff"/><path d="M-140-80C-156-74-168-66-176-58C-160-58-146-56-132-52Z" fill="#232323"/></g></g></svg>`;
const svgSrc = (s: string) => `data:image/svg+xml;base64,${Buffer.from(s).toString('base64')}`;
const markSrc = svgSrc(MARK);
const plane = (c: string) => svgSrc(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="${c}" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" transform="rotate(90 12 12)"/></svg>`);
// postmark cancel lines (wavy)
const waves = svgSrc(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 60"><g fill="none" stroke="#fff" stroke-width="3" stroke-opacity=".85" stroke-linecap="round"><path d="M2 10q10-8 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0"/><path d="M2 30q10-8 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0"/><path d="M2 50q10-8 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0"/></g></svg>`);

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

type Font = { name: string; data: ArrayBuffer; weight: 400 | 700 | 900; style: 'normal' };
async function loadFont(family: string, weight: 400 | 700 | 900, text: string): Promise<Font | null> {
  try {
    const q = family.replace(/ /g, '+') + (weight === 400 ? '' : `:wght@${weight}`);
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${q}&text=${encodeURIComponent(text)}`)).text();
    const url = css.match(/src:\s*url\(([^)]+)\)/)?.[1];
    if (!url) return null;
    const r = await fetch(url);
    return r.ok ? { name: family, data: await r.arrayBuffer(), weight, style: 'normal' } : null;
  } catch {
    return null;
  }
}

const BAR = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 1, 2, 4, 1, 2, 1, 3, 1, 1, 2, 1, 4, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1];

export async function ogCard(c: OgCard) {
  const t = T[c.theme];
  const dest = c.dest || `${t.city[0]}${t.city.slice(1).toLowerCase()}, Korea`;
  const latin = `${c.script}${t.city}${t.code}${dest}${t.domain}BOARDINGPASSFROMTOGATESEATANYWHEREWINDOWBITE&GOKOREA2026${c.gate}0123456789·`;
  const [photo, anton, pacifico, jua, noto] = await Promise.all([
    loadPhoto(c.photo),
    loadFont('Anton', 400, t.city + t.code + 'ANY'),
    loadFont('Pacifico', 400, c.script),
    loadFont('Jua', 400, c.hook + t.cityKo + '바이트앤고'),
    loadFont('Noto Sans KR', 900, latin + t.cityKo + '바이트앤고'),
  ]);
  const fonts = [anton, pacifico, jua, noto].filter(Boolean) as Font[];
  const sans = 'Noto Sans KR';
  const label = { display: 'flex', fontSize: 13, fontWeight: 900, letterSpacing: 2, color: '#9AA3A8' } as const;

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200, height: 630, display: 'flex', position: 'relative', fontFamily: sans, color: '#fff',
          // airmail envelope edge
          backgroundImage: `repeating-linear-gradient(45deg, ${t.a} 0px, ${t.a} 26px, #FFFFFF 26px, #FFFFFF 40px, ${t.b} 40px, ${t.b} 66px, #FFFFFF 66px, #FFFFFF 80px)`,
        }}
      >
        <div style={{ position: 'absolute', top: 14, left: 14, width: 1172, height: 602, display: 'flex', borderRadius: 14, overflow: 'hidden', background: t.ink }}>
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} width={1172} height={602} style={{ position: 'absolute', top: 0, left: 0, width: 1172, height: 602, objectFit: 'cover', objectPosition: c.focus || '50% 50%' }} />
          ) : (
            <div style={{ position: 'absolute', top: 0, left: 0, width: 1172, height: 602, display: 'flex', background: `linear-gradient(160deg, ${t.a} 0%, #FFB547 45%, ${t.b} 100%)` }} />
          )}
          {/* soft light so the photo stays bright but the words read */}
          <div style={{ position: 'absolute', top: 0, left: 0, width: 1172, height: 602, display: 'flex', background: 'linear-gradient(100deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.28) 38%, rgba(0,0,0,0) 62%)' }} />
          <div style={{ position: 'absolute', left: 0, bottom: 0, width: 1172, height: 200, display: 'flex', background: 'linear-gradient(0deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 100%)' }} />

          {/* headline: Greetings from BUSAN */}
          <div style={{ position: 'absolute', left: 50, top: 30, display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontFamily: 'Pacifico', fontSize: 50, lineHeight: 1.2, marginLeft: 6, textShadow: '0 3px 14px rgba(0,0,0,0.45)', transform: 'rotate(-4deg)' }}>{c.script}</div>
            <div style={{ display: 'flex', fontFamily: 'Anton', fontSize: 196, lineHeight: 1, letterSpacing: 6, marginTop: -4, textShadow: `7px 7px 0 ${t.shadow}, 14px 14px 0 rgba(0,0,0,0.28)` }}>{t.city}</div>
            <div style={{ display: 'flex', marginTop: 18, marginLeft: 4 }}>
              <div style={{ display: 'flex', fontFamily: 'Jua', fontSize: 38, color: '#fff', background: t.tape, padding: '8px 22px 6px', borderRadius: 4, transform: 'rotate(-2deg)', boxShadow: '0 6px 16px rgba(0,0,0,0.3)' }}>{c.hook}</div>
            </div>
          </div>

          {/* brand */}
          <div style={{ position: 'absolute', left: 44, bottom: 36, display: 'flex', alignItems: 'center', padding: '8px 18px 8px 8px', borderRadius: 999, background: 'rgba(255,255,255,0.95)', color: t.ink, boxShadow: '0 6px 18px rgba(0,0,0,0.25)' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={markSrc} width={46} height={46} style={{ borderRadius: 12 }} />
            <div style={{ display: 'flex', fontSize: 26, fontWeight: 900, marginLeft: 12, letterSpacing: -0.5 }}>
              <span>BITE</span><span style={{ color: t.a }}>&amp;</span><span>GO</span>
            </div>
            <div style={{ display: 'flex', fontSize: 20, fontWeight: 900, marginLeft: 14, color: '#6B7378' }}>{t.domain}</div>
          </div>

          {/* postage stamp + postmark */}
          <div style={{ position: 'absolute', right: 52, top: 34, display: 'flex', flexDirection: 'column', alignItems: 'center', width: 124, padding: 8, background: '#FFFDF7', border: '4px dashed #E6DCC8', transform: 'rotate(6deg)', boxShadow: '0 8px 20px rgba(0,0,0,0.3)' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={markSrc} width={100} height={100} style={{ borderRadius: 6 }} />
            <div style={{ display: 'flex', fontSize: 14, fontWeight: 900, letterSpacing: 3, color: t.ink, marginTop: 6 }}>KOREA</div>
          </div>
          <div style={{ position: 'absolute', right: 172, top: 128, display: 'flex', alignItems: 'center', transform: 'rotate(-12deg)' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={waves} width={120} height={46} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: 104, height: 104, borderRadius: 52, border: '3px solid rgba(255,255,255,0.9)', marginLeft: -6 }}>
              <div style={{ display: 'flex', fontSize: 13, fontWeight: 900, letterSpacing: 2 }}>BITE&amp;GO</div>
              <div style={{ display: 'flex', fontSize: 22, fontWeight: 900, lineHeight: 1.1 }}>{t.code}</div>
              <div style={{ display: 'flex', fontSize: 12, fontWeight: 900, letterSpacing: 1 }}>2026</div>
            </div>
          </div>

          {/* boarding pass */}
          <div style={{ position: 'absolute', right: 46, bottom: 40, width: 452, display: 'flex', flexDirection: 'column', background: '#fff', borderRadius: 16, color: t.ink, transform: 'rotate(-4deg)', boxShadow: '0 14px 34px rgba(0,0,0,0.4)', overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: t.a, color: '#fff', padding: '9px 20px' }}>
              <div style={{ display: 'flex', fontSize: 16, fontWeight: 900, letterSpacing: 3 }}>BOARDING PASS</div>
              <div style={{ display: 'flex', fontSize: 16, fontWeight: 900, letterSpacing: 1 }}>BITE&amp;GO</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 22px 6px' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={label}>FROM</div>
                <div style={{ display: 'flex', fontFamily: 'Anton', fontSize: 46, lineHeight: 1.05, color: '#B9C0C4' }}>ANY</div>
                <div style={{ display: 'flex', fontSize: 13, fontWeight: 900, color: '#9AA3A8' }}>ANYWHERE</div>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={plane(t.a)} width={44} height={44} />
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                <div style={label}>TO</div>
                <div style={{ display: 'flex', fontFamily: 'Anton', fontSize: 46, lineHeight: 1.05 }}>{t.code}</div>
                <div style={{ display: 'flex', fontSize: 13, fontWeight: 900 }}>{dest}</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '8px 22px 14px', borderTop: '2px dashed #E3E6E8', marginTop: 6 }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={label}>GATE</div>
                <div style={{ display: 'flex', fontSize: 24, fontWeight: 900, color: t.a }}>{c.gate}</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={label}>SEAT</div>
                <div style={{ display: 'flex', fontSize: 24, fontWeight: 900 }}>WINDOW</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', height: 40 }}>
                {BAR.map((w, i) => (
                  <div key={i} style={{ display: 'flex', width: w * 2, height: 40, marginLeft: 2, background: i % 2 ? '#fff' : t.ink }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: fonts.length ? fonts : undefined },
  );
}
