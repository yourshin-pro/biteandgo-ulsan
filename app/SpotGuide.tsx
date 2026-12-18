'use client';

// Places worth visiting (Ulsan district tourism lists), shown on the LOCAL page: mood filter, area jump, map, area-grouped cards.
import { useState } from 'react';
import type { Lang } from './i18n';
import { photo } from './i18n';
import { ShowBig, type Say } from './Phrases';
import { tx } from './tx';
import { BiteMap, NaverLink, type Pin } from './BiteMap';
import { moods, spotAreas, spotCopy, vbLink, type Mood } from './spots-all';
import { spots } from './spots-all';
import './spots.css';

const ordered = spotAreas.flatMap((a) => spots.filter((s) => s.area === a.id));
const num = new Map(ordered.map((s, i) => [s.id, i + 1]));
const short = (ko: string) => ko.replace(/\s*\(.*$/, '');

export function SpotGuide({ lang }: { lang: Lang }) {
  const [mood, setMood] = useState<Mood | 'all'>('all');
  const [card, setCard] = useState<Say | null>(null);
  const c = spotCopy[lang];
  const shown = ordered.filter((s) => mood === 'all' || s.moods.includes(mood));
  const pins: Pin[] = shown.map((s) => ({ id: s.id, name: `${num.get(s.id)}. ${tx(s.name, lang)}`, sub: tx(spotAreas.find((a) => a.id === s.area)!.name, lang), ko: s.ko, pos: s.pos, href: `#${s.id}` }));
  const free = spots.filter((s) => s.free).length;
  return (
    <section className="band sp-band" id="spots">
      <p className="kicker sp-kicker">{c.kicker}</p>
      <h2>{c.title}</h2>
      <p className="note sp-lead">{c.lead} <b>{c.stats(spots.length, spotAreas.length, free)}</b></p>
      <div className="sp-bar">
        <div>
          <small>{c.moodL}</small>
          <div className="seg sp-moods" role="group" aria-label={c.moodL}>
            <button aria-pressed={mood === 'all'} onClick={() => setMood('all')}>{c.all}</button>
            {(Object.keys(moods) as Mood[]).map((m) => <button key={m} aria-pressed={mood === m} onClick={() => setMood(m)}>{tx(moods[m], lang)}</button>)}
          </div>
        </div>
        <nav aria-label={c.jump} className="sp-jump">
          <small>{c.jump}</small>
          <div>
            {spotAreas.map((a, i) => {
              const n = shown.filter((s) => s.area === a.id).length;
              return <a key={a.id} href={`#area-${a.id}`} aria-disabled={!n}><i>{i + 1}</i>{tx(a.name, lang)} <span>{n}</span></a>;
            })}
          </div>
        </nav>
      </div>

      <div className="sp-map">
        <div>
          <h2>{c.mapT}</h2>
          <p className="note">{c.mapL}</p>
        </div>
        <BiteMap pins={pins} lang={lang} />
      </div>

      {spotAreas.map((a, i) => {
        const list = shown.filter((s) => s.area === a.id);
        return (
          <section key={a.id} id={`area-${a.id}`} className="sp-area">
            <header>
              <span className="sp-no">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h2>{tx(a.name, lang)} <small>{c.count(list.length)}</small></h2>
                <p>{tx(a.sub, lang)}</p>
              </div>
            </header>
            {!list.length ? <p className="note">{c.none}</p> : (
              <div className="sp-grid">
                {list.map((s) => (
                  <article key={s.id} id={s.id} className="sp-card">
                    <div className="sp-ph">
                      <img src={photo(s.img, 900)} alt="" loading="lazy" />
                      <span className="sp-pin">{num.get(s.id)}</span>
                      {s.free && <span className="sp-free">{c.free}</span>}
                    </div>
                    <div className="sp-body">
                      <p className="sp-moodtags">{s.moods.map((m) => <span key={m} className={`m-${m}`}>{tx(moods[m], lang)}</span>)}</p>
                      <h3>{tx(s.name, lang)}{lang !== 'ko' && <small lang="ko">{short(s.ko)}</small>}</h3>
                      <p className="sp-line">{tx(s.line, lang)}</p>
                      <p className="sp-about">{tx(s.about, lang)}</p>
                      <dl className="sp-info">
                        <div><dt>{'\u{1F558}'} {c.hours}</dt><dd>{tx(s.hours, lang)}</dd></div>
                        {s.closed && <div><dt>{'⛔'} {c.closed}</dt><dd>{tx(s.closed, lang)}</dd></div>}
                        <div><dt>{'\u{1F39F}'} {c.fee}</dt><dd>{tx(s.fee, lang)}</dd></div>
                        <div><dt>{'\u{1F4CD}'} {c.addr}</dt><dd lang="ko">{s.addr}</dd></div>
                        {s.how && <div><dt>{'\u{1F687}'} {c.how}</dt><dd>{tx(s.how, lang)}</dd></div>}
                        {s.phone && <div><dt>{'☎'} {c.phone}</dt><dd><a href={`tel:${s.phone}`}>{s.phone}</a></dd></div>}
                      </dl>
                      {s.tip && <p className="sp-tip">{'\u{1F4A1}'} {tx(s.tip, lang)}</p>}
                      <div className="sp-acts">
                        <NaverLink ko={s.ko} lang={lang} className="btn go" />
                        <button className="btn ghost" onClick={() => setCard({ ko: `여기로 가 주세요. ${s.addr}`, roman: '', text: c.taxiNote, title: short(s.ko) })}>{'\u{1F695}'} {c.taxi}</button>
                        <a className="sp-src" href={vbLink(s.vb)} target="_blank" rel="noopener">{c.more} {'↗'}</a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        );
      })}
      <p className="note sp-source">{c.source}</p>
      {card && <ShowBig say={card} lang={lang} onClose={() => setCard(null)} />}
    </section>
  );
}
