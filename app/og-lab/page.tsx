import { cands } from './cands';
export const metadata = { title: '링크 카드 사진 후보', robots: { index: false, follow: false } };
const names: Record<string, string> = { home: '홈', bite: 'BITE 맛집', tours: 'GO 투어', stay: 'STAY 숙소', ride: 'RIDE 교통', local: 'LOCAL 명소', events: '축제', study: 'STUDY 한국어', shop: 'SHOP' };
export default function Lab() {
  const groups: { key: string; items: typeof cands }[] = [];
  for (const c of cands) { const key = c.theme + ' ' + c.card; let g = groups.find(x => x.key === key); if (!g) groups.push(g = { key, items: [] }); g.items.push(c); }
  return (
    <main style={{ padding: 16, background: '#111', color: '#fff', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: 20 }}>링크 카드 사진 후보 (A = 지금 쓰는 사진)</h1>
      {groups.map(g => {
        const [theme, card] = g.key.split(' ');
        return (
          <section key={g.key} style={{ marginTop: 22 }}>
            <h2 style={{ fontSize: 16, margin: '0 0 8px' }}>{theme === 'busan' ? '부산' : '울산'} · {names[card]}</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 10 }}>
              {g.items.map((c, i) => (
                <figure key={c.k} style={{ margin: 0 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/og-lab/img/${c.k}.png`} alt={c.label} width={1200} height={630} style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 6 }} />
                  <figcaption style={{ fontSize: 13, marginTop: 4 }}><b>{'ABCD'[i]}</b> {c.label}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}
