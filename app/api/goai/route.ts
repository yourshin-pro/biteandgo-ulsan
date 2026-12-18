// POST /api/goai — GO AI answers. Order of sources:
// 1) BITE & GO's own listings (always searched; matches come back as cards with view / book / buy links),
// 2) a language model through Vercel AI Gateway, when available, writes the answer from those listings,
// 3) web info: Perplexity Sonar through the gateway, or Wikipedia when the gateway can't be used.
import { NextResponse } from 'next/server';
import type { Lang } from '../../i18n';
import { gc } from '../../goai/copy';
import { brief, card, docByKey, search, type Card } from '../../goai/data';

export const maxDuration = 30;

type Turn = { q: string; a: string };
type Web = { title: string; text: string; url: string; sources?: string[] };
type Out = { answer: string; source: 'site' | 'ai' | 'web' | 'none'; cards: Card[]; web?: Web; links: { label: string; url: string }[] };

const okLang = (v: unknown): v is Lang => v === 'en' || v === 'ko' || v === 'ja' || v === 'zh';
const langName: Record<Lang, string> = { en: 'English', ko: 'Korean', ja: 'Japanese', zh: 'Simplified Chinese' };
const GATEWAY = 'https://ai-gateway.vercel.sh/v1/chat/completions';
const SITE_MODEL = process.env.GOAI_MODEL || 'anthropic/claude-haiku-5.5';
const WEB_MODEL = process.env.GOAI_WEB_MODEL || 'perplexity/sonar';

const seoulToday = () => new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10);

// Gateway auth: an API key if one is set, otherwise the deployment's OIDC token.
function gatewayToken(req: Request) {
  return process.env.AI_GATEWAY_API_KEY || req.headers.get('x-vercel-oidc-token') || process.env.VERCEL_OIDC_TOKEN || '';
}

async function chat(token: string, model: string, messages: { role: string; content: string }[], maxTokens: number, ms: number) {
  const r = await fetch(GATEWAY, {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({ model, messages, max_tokens: maxTokens, temperature: 0.3 }),
    signal: AbortSignal.timeout(ms),
  });
  if (!r.ok) throw new Error(`gateway ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const j = await r.json();
  const text: string = j.choices?.[0]?.message?.content ?? '';
  const sources: string[] = j.citations ?? j.choices?.[0]?.message?.annotations?.map((a: { url_citation?: { url: string } }) => a.url_citation?.url).filter(Boolean) ?? [];
  return { text: text.trim(), sources };
}

function webLinks(q: string, lang: Lang) {
  const qq = /ulsan|울산|蔚山/i.test(q) ? q : `${q} ${lang === 'ko' ? '울산' : lang === 'en' ? 'Ulsan' : '蔚山'}`;
  const e = encodeURIComponent(qq);
  return [
    { label: 'Google', url: `https://www.google.com/search?q=${e}` },
    { label: 'NAVER', url: `https://search.naver.com/search.naver?query=${e}` },
    { label: 'Ulsan Tour', url: `https://www.google.com/search?q=${encodeURIComponent(q + ' site:ulsan.go.kr')}` },
  ];
}

async function wikipedia(q: string, lang: Lang): Promise<Web | undefined> {
  const host = `${lang === 'zh' ? 'zh' : lang}.wikipedia.org`;
  const qq = /ulsan|울산|蔚山/i.test(q) ? q : `${q} ${lang === 'ko' ? '울산' : lang === 'en' ? 'Ulsan' : '蔚山'}`;
  const u = `https://${host}/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(qq)}&gsrlimit=1&prop=extracts|info&exintro=1&explaintext=1&exsentences=4&inprop=url&format=json&formatversion=2${lang === 'zh' ? '&variant=zh-cn' : ''}`;
  try {
    const r = await fetch(u, { headers: { 'user-agent': 'BITE-and-GO-GOAI/1.0 (https://biteandgo.kr)' }, signal: AbortSignal.timeout(5000) });
    if (!r.ok) return;
    const p = (await r.json())?.query?.pages?.[0];
    if (!p?.extract) return;
    return { title: p.title, text: String(p.extract).slice(0, 700), url: p.fullurl ?? `https://${host}/wiki/${encodeURIComponent(p.title)}` };
  } catch { return; }
}

function parseJson(s: string): { answer?: string; ids?: string[]; web?: boolean } | null {
  const m = s.match(/\{[\s\S]*\}/);
  if (!m) return null;
  try { return JSON.parse(m[0]); } catch { return null; }
}

export async function POST(req: Request) {
  let body: { q?: unknown; lang?: unknown; history?: unknown };
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'bad json' }, { status: 400 }); }
  const q = typeof body.q === 'string' ? body.q.trim().slice(0, 300) : '';
  const lang: Lang = okLang(body.lang) ? body.lang : 'en';
  if (!q) return NextResponse.json({ error: 'empty' }, { status: 400 });
  const history: Turn[] = Array.isArray(body.history)
    ? (body.history as Turn[]).filter((t) => t && typeof t.q === 'string' && typeof t.a === 'string').slice(-3).map((t) => ({ q: t.q.slice(0, 300), a: t.a.slice(0, 600) }))
    : [];
  const c = gc[lang];
  const today = seoulToday();

  // Follow-ups like "cheaper ones?" search better with the previous question attached.
  const ctxQ = history.length ? `${history[history.length - 1].q} ${q}` : q;
  const own = search(q, today, 8);
  const res = own.top.length ? own : search(ctxQ, today, 8);
  const links = webLinks(q, lang);
  const token = gatewayToken(req);

  // 2) Language model writes the answer from our listings, and says when the web is needed.
  if (token) {
    try {
      const list = res.top.map((x) => brief(x.d, lang)).join('\n') || '(no matching listings)';
      const sys = `You are GO AI, the travel assistant of BITE & GO, an Ulsan (South Korea) travel site for foreign visitors. Today is ${today} (Korea time).
Answer in ${langName[lang]}. Be warm, concrete and short (at most 110 words, plain text, no markdown headings, no links).
Use the BITE & GO listings below first; they are the site's own pages. Recommend only listings that truly fit the question, and mention that the person can open the card to book or buy when the listing allows it.
If the listings don't answer the question (general facts, weather, opening times not listed, other cities, etc.), say briefly what the site has and set "web" to true.
Reply with JSON only: {"answer": string, "ids": [listing keys in brackets, best first, max 6], "web": boolean}.

LISTINGS:
${list}`;
      const msgs = [{ role: 'system', content: sys }, ...history.flatMap((t) => [{ role: 'user', content: t.q }, { role: 'assistant', content: JSON.stringify({ answer: t.a }) }]), { role: 'user', content: q }];
      const r = await chat(token, SITE_MODEL, msgs, 600, 15000);
      const j = parseJson(r.text);
      if (j?.answer) {
        const ids = (j.ids ?? []).filter((k) => typeof k === 'string').map((k) => k.replace(/^\[|\]$/g, ''));
        const cards = ids.map((k) => docByKey(k)).filter((d): d is NonNullable<typeof d> => !!d).slice(0, 6).map((d) => card(d, lang));
        const out: Out = { answer: j.answer, source: 'ai', cards, links };
        if (j.web || !cards.length) {
          try {
            const w = await chat(token, WEB_MODEL, [
              { role: 'system', content: `You help travellers in Ulsan, South Korea. Today is ${today}. Answer in ${langName[lang]} in at most 90 words, plain text, no markdown.` },
              { role: 'user', content: q },
            ], 400, 15000);
            if (w.text) out.web = { title: c.web, text: w.text.replace(/\[\d+\]/g, ''), url: w.sources[0] ?? links[0].url, sources: w.sources.slice(0, 3) };
          } catch (e) { console.error('goai web', String(e)); }
        }
        return NextResponse.json(out);
      }
    } catch (e) {
      console.error('goai model', String(e)); // falls through to the no-model answer
    }
  }

  // No model: answer from our listings, and from Wikipedia when they don't fit.
  const cards = res.top.slice(0, 6).map((x) => card(x.d, lang));
  if (own.strong) {
    const counts: Record<string, number> = {};
    for (const x of cards) counts[c.kinds[x.kind]] = (counts[c.kinds[x.kind]] ?? 0) + 1;
    const parts = Object.entries(counts).map(([k, n]) => `${k} ${n}`).join(' · ');
    return NextResponse.json({ answer: c.found(cards.length, parts), source: 'site', cards, links } satisfies Out);
  }
  const wiki = await wikipedia(q, lang);
  if (wiki) return NextResponse.json({ answer: c.wiki, source: 'web', cards: res.top.filter((x) => x.hits > 0).slice(0, 4).map((x) => card(x.d, lang)), web: wiki, links } satisfies Out);
  if (cards.length) {
    const parts = [...new Set(cards.map((x) => c.kinds[x.kind]))].join(' · ');
    return NextResponse.json({ answer: c.found(cards.length, parts), source: 'site', cards, links } satisfies Out);
  }
  return NextResponse.json({ answer: c.none, source: 'none', cards: [], links } satisfies Out);
}
