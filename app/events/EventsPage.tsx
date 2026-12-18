'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Footer, Header } from '../Chrome';
import { photo } from '../i18n';
import { tx } from '../tx';
import { useLang } from '../useLang';
import { NaverLink } from '../BiteMap';
import { annual, evAreas, evCopy, evDates, evStatus, events, monthName, type EvArea, type EvStatus } from '../events';
import { useToday } from './useToday';
import '../tours.css';
import './events.css';

const areaOrder: EvArea[] = ['jung', 'nam', 'dong', 'buk', 'ulju'];

export default function EventsPage() {
  const [lang, setLang] = useLang();
  const c = evCopy[lang];
  const today = useToday();
  const [st, setSt] = useState<EvStatus | 'any'>('any');
  const [area, setArea] = useState<EvArea | 'all'>('all');
  const rank: Record<EvStatus, number> = { on: 0, soon: 1, past: 2 };
  const shown = events
    .filter((e) => (st === 'any' || evStatus(e, today) === st) && (area === 'all' || e.area === area))
    .sort((a, b) => rank[evStatus(a, today)] - rank[evStatus(b, today)]);
  return (
    <>
      <Header lang={lang} setLang={setLang} />
      <main id="top">
        <section className="tour-hero">
          <img src={photo('photo-1611410873756-63d72ad1b732', 2000)} alt="" />
          <div>
            <p className="kicker">{c.kicker}</p>
            <h1>{c.title}</h1>
            <p className="lead">{c.lead}</p>
          </div>
        </section>
        <section className="band" id="events">
          <div className="seg pgroups" role="group" aria-label={c.when}>
            {(['any', 'on', 'soon', 'past'] as const).map((k) => (
              <button key={k} aria-pressed={st === k} onClick={() => setSt(k)}>{c.st[k]}</button>
            ))}
          </div>
          <div className="chips" role="group" aria-label={c.where}>
            <button aria-pressed={area === 'all'} onClick={() => setArea('all')}>{c.areaAll}</button>
            {areaOrder.map((a) => (
              <button key={a} aria-pressed={area === a} onClick={() => setArea(a)}>{tx(evAreas[a], lang)}</button>
            ))}
          </div>
          <p className="note" style={{ marginTop: 12 }}>{c.count(shown.length)}</p>
          {shown.length === 0 && <p className="note">{c.none}</p>}
          <div className="ev-grid">
            {shown.map((e) => {
              const s = evStatus(e, today);
              return (
                <article key={e.id} id={e.id} className={`ev-card ${s}`}>
                  <Link href={`/events/${e.id}`} className="ev-ph">
                    <img src={photo(e.img, 700)} alt="" loading="lazy" />
                    <span className={`ev-st ${s}`}>{c.st[s]}</span>
                    <span className="ev-date">{evDates(e, lang)}</span>
                  </Link>
                  <div className="ev-body">
                    <p className="ev-area">{e.icon} {tx(evAreas[e.area], lang)}</p>
                    <h2><Link href={`/events/${e.id}`}>{tx(e.title, lang)}</Link></h2>
                    <p className="ev-sum">{tx(e.sum, lang)}</p>
                    <dl>
                      <div><dt>{c.where}</dt><dd>{tx(e.place, lang)}</dd></div>
                      {e.hours && <div><dt>{c.hours}</dt><dd>{tx(e.hours, lang)}</dd></div>}
                    </dl>
                    <div className="ev-actions">
                      <Link className="btn go" href={`/events/${e.id}`}>{c.details} →</Link>
                      {e.ko && <NaverLink ko={e.ko} lang={lang} className="naver-link" />}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        <section className="band" id="every-year">
          <h2>{c.yearT}</h2>
          <p className="note">{c.yearL}</p>
          <div className="ev-year">
            {annual.filter((x) => area === 'all' || x.area === area).sort((a, b) => a.month - b.month).map((x) => (
              <a key={x.id} className="ev-yr" href={x.src} target="_blank" rel="noopener noreferrer">
                <span className="m">{monthName[lang](x.month)}</span>
                <b>{x.icon} {tx(x.title, lang)}</b>
                <small>{tx(evAreas[x.area], lang).split(' · ')[0]} · {tx(x.place, lang)}</small>
                <p>{tx(x.d, lang)}</p>
              </a>
            ))}
          </div>
          <p className="note ev-note">{c.note}</p>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
