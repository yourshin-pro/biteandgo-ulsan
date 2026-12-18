'use client';

import Link from 'next/link';
import { Footer, Header } from '../Chrome';
import { photo } from '../i18n';
import { tx } from '../tx';
import { useLang } from '../useLang';
import { NaverLink } from '../BiteMap';
import { evAreas, evCopy, evDates, evStatus, events } from '../events';
import { useToday } from './useToday';
import '../tours.css';
import './events.css';

export default function EventDetail({ id }: { id: string }) {
  const [lang, setLang] = useLang();
  const c = evCopy[lang];
  const today = useToday();
  const i = events.findIndex((x) => x.id === id);
  const e = events[i];
  const s = evStatus(e, today);
  const prev = events[(i - 1 + events.length) % events.length];
  const next = events[(i + 1) % events.length];
  const more = events.filter((x) => x.id !== e.id && evStatus(x, today) !== 'past').slice(0, 4);
  return (
    <>
      <Header lang={lang} setLang={setLang} />
      <main id="top">
        <section className="tour-hero">
          <img src={photo(e.img, 2000)} alt="" />
          <div>
            <p className="kicker"><Link href="/events" style={{ color: 'inherit' }}>{c.kicker}</Link> · {tx(evAreas[e.area], lang)}</p>
            <h1>{e.icon} {tx(e.title, lang)}</h1>
            <p className="lead">{tx(e.sum, lang)}</p>
            <p><span className={`ev-st ${s} inline`}>{c.st[s]}</span> <b>{evDates(e, lang)}</b></p>
          </div>
        </section>
        <section className="band ev-detail">
          <dl className="ev-facts">
            <div><dt>{c.when}</dt><dd>{evDates(e, lang)}</dd></div>
            {e.hours && <div><dt>{c.hours}</dt><dd>{tx(e.hours, lang)}</dd></div>}
            <div><dt>{c.where}</dt><dd>{tx(e.place, lang)}</dd></div>
          </dl>
          <div className="prog ev-prog">
            <small>{c.prog}</small>
            <ol>{e.prog.map((p, k) => <li key={k}>{tx(p, lang)}</li>)}</ol>
          </div>
          {e.tip && <p className="note">💡 {tx(e.tip, lang)}</p>}
          <div className="ev-actions">
            {e.ko && <NaverLink ko={e.ko} lang={lang} className="btn go" />}
            {e.site && <a className="btn ghost" href={e.site} target="_blank" rel="noopener noreferrer">{c.site} ↗</a>}
            <a className="btn ghost" href={e.src} target="_blank" rel="noopener noreferrer">{c.source} ↗</a>
          </div>
          <nav className="ev-pager" aria-label={c.more}>
            <Link href={`/events/${prev.id}`}>← {c.prev}<b>{tx(prev.title, lang)}</b></Link>
            <Link href="/events" className="ev-all">{c.back}</Link>
            <Link href={`/events/${next.id}`} className="nx">{c.next} →<b>{tx(next.title, lang)}</b></Link>
          </nav>
          <h2 className="ev-more-t">{c.more}</h2>
          <div className="h-areas ev-mini">
            {more.map((x) => (
              <Link key={x.id} className="h-area" href={`/events/${x.id}`}>
                <img src={photo(x.img, 600)} alt="" loading="lazy" />
                <b>{x.icon} {tx(x.title, lang)}</b>
                <span>{evDates(x, lang)}</span>
              </Link>
            ))}
          </div>
          <p className="note ev-note">{c.note}</p>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
