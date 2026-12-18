'use client';

// GO AI search box (home hero) and its answer panel. Other parts of the page can open it with
// window.dispatchEvent(new CustomEvent('goai:ask', { detail: 'question' })).
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { Lang } from '../i18n';
import { fmt, useCur } from '../money';
import { gc } from './copy';
import type { Card } from './data';
import './goai.css';

type Web = { title: string; text: string; url: string; sources?: string[] };
type Ans = { answer: string; source: 'site' | 'ai' | 'web' | 'none'; cards: Card[]; web?: Web; links: { label: string; url: string }[] };
type Turn = { q: string; a?: Ans; err?: boolean };

export const askGoAI = (q: string) => window.dispatchEvent(new CustomEvent('goai:ask', { detail: q }));

export function GoAISearch({ lang }: { lang: Lang }) {
  const c = gc[lang];
  const [q, setQ] = useState('');
  const [turns, setTurns] = useState<Turn[]>([]);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const langRef = useRef(lang);
  langRef.current = lang;
  const turnsRef = useRef(turns);
  turnsRef.current = turns;

  async function ask(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    setOpen(true); setBusy(true); setQ('');
    const history = turnsRef.current.filter((t) => t.a).slice(-3).map((t) => ({ q: t.q, a: t.a!.answer }));
    setTurns((ts) => [...ts, { q: question }]);
    try {
      const r = await fetch('/api/goai', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ q: question, lang: langRef.current, history }) });
      if (!r.ok) throw new Error(String(r.status));
      const a: Ans = await r.json();
      setTurns((ts) => ts.map((t, i) => (i === ts.length - 1 ? { ...t, a } : t)));
    } catch {
      setTurns((ts) => ts.map((t, i) => (i === ts.length - 1 ? { ...t, err: true } : t)));
    } finally { setBusy(false); }
  }
  const askRef = useRef(ask);
  askRef.current = ask;

  useEffect(() => {
    const on = (e: Event) => {
      const text = String((e as CustomEvent).detail ?? '').trim();
      if (text) askRef.current(text); else setOpen(true);
    };
    window.addEventListener('goai:ask', on);
    // Deep link: /?ai=question
    const p = new URLSearchParams(window.location.search).get('ai');
    if (p) askRef.current(p);
    return () => window.removeEventListener('goai:ask', on);
  }, []);

  return (
    <>
      <form className="h-search gai-form" onSubmit={(e) => { e.preventDefault(); ask(q); }}>
        <div className="h-field">
          <span className="gai-badge" aria-hidden="true">✨ {c.label}</span>
          <input type="search" enterKeyHint="search" aria-label={c.label} placeholder={c.ph} value={q} onChange={(e) => setQ(e.target.value)} maxLength={300} />
          <button className="btn go" type="submit" disabled={busy}>{c.send} →</button>
        </div>
        <div className="gai-chips">
          {c.prompts.slice(0, 4).map((p) => <button type="button" key={p} onClick={() => ask(p)}>{p}</button>)}
        </div>
      </form>
      {open && <Panel lang={lang} turns={turns} busy={busy} onAsk={ask} onClose={() => setOpen(false)} onReset={() => setTurns([])} />}
    </>
  );
}

function Panel({ lang, turns, busy, onAsk, onClose, onReset }: { lang: Lang; turns: Turn[]; busy: boolean; onAsk: (q: string) => void; onClose: () => void; onReset: () => void }) {
  const c = gc[lang];
  const [cur] = useCur();
  const [q, setQ] = useState('');
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [turns.length, busy]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    const o = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = o; };
  }, [onClose]);

  const price = (x: Card) => (x.price == null ? null : x.price === 0 ? c.free : x.priceTo && x.priceTo !== x.price ? `${fmt(x.price, cur)} – ${fmt(x.priceTo, cur).replace('≈ ', '')}` : fmt(x.price, cur));

  return (
    <div className="gai-back" role="dialog" aria-modal="true" aria-label={c.label} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="gai-panel">
        <header>
          <b>✨ {c.label}</b>
          <span>
            {turns.length > 0 && <button type="button" className="gai-link" onClick={onReset}>{c.again}</button>}
            <button type="button" className="gai-x" onClick={onClose} aria-label={c.close}>×</button>
          </span>
        </header>
        <div className="gai-body">
          {turns.length === 0 && (
            <div className="gai-empty">
              <p>{c.try}</p>
              <div className="gai-chips">{c.prompts.map((p) => <button type="button" key={p} onClick={() => onAsk(p)}>{p}</button>)}</div>
            </div>
          )}
          {turns.map((t, i) => (
            <div key={i} className="gai-turn">
              <p className="gai-me">{t.q}</p>
              {t.err && <p className="gai-bot err">{c.err}</p>}
              {!t.a && !t.err && <p className="gai-bot wait">{c.thinking}</p>}
              {t.a && (
                <div className="gai-bot">
                  <small className="gai-src">{t.a.source === 'ai' ? `✨ ${c.ai}` : t.a.source === 'web' ? `🌐 ${c.web}` : `📍 ${c.site}`}</small>
                  <p>{t.a.answer}</p>
                  {t.a.cards.length > 0 && (
                    <div className="gai-cards">
                      {t.a.cards.map((x) => (
                        <article key={x.key} className="gai-card">
                          <Link href={x.href} onClick={onClose} className="gai-img">
                            <img src={x.img} alt="" loading="lazy" />
                            <i>{c.kinds[x.kind]}</i>
                          </Link>
                          <div>
                            <Link href={x.href} onClick={onClose}><b>{x.title}</b></Link>
                            <small>{x.sub}</small>
                            {price(x) && <em>{price(x)}</em>}
                            <span className="gai-acts">
                              <Link className="btn ghost" href={x.href} onClick={onClose}>{c.view}</Link>
                              {x.act && (x.act.kind === 'call'
                                ? <a className="btn go" href={x.act.href}>📞 {c.act.call}</a>
                                : <Link className="btn go" href={x.act.href} onClick={onClose}>{c.act[x.act.kind]}</Link>)}
                            </span>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                  {t.a.web && (
                    <div className="gai-web">
                      <small>🌐 {c.web}</small>
                      <p>{t.a.web.text}</p>
                      <a href={t.a.web.url} target="_blank" rel="noopener noreferrer">{t.a.web.title} ↗</a>
                      {t.a.web.sources && t.a.web.sources.length > 1 && (
                        <span className="gai-srcs">{t.a.web.sources.map((s) => { try { return <a key={s} href={s} target="_blank" rel="noopener noreferrer">{new URL(s).hostname.replace(/^www\./, '')}</a>; } catch { return null; } })}</span>
                      )}
                    </div>
                  )}
                  <div className="gai-links">
                    <small>{c.webLinks}:</small>
                    {t.a.links.map((l) => <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>)}
                  </div>
                </div>
              )}
            </div>
          ))}
          <div ref={end} />
        </div>
        <form className="gai-foot" onSubmit={(e) => { e.preventDefault(); onAsk(q); setQ(''); }}>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={c.follow} aria-label={c.follow} maxLength={300} enterKeyHint="send" />
          <button className="btn go" type="submit" disabled={busy || !q.trim()}>{c.send}</button>
        </form>
        <p className="gai-note">{c.note}</p>
      </div>
    </div>
  );
}
