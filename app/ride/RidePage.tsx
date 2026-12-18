'use client';

import { useState } from 'react';
import { Footer, Header } from '../Chrome';
import { ride } from '../copy3';
import { photo } from '../i18n';
import { ridePhrases, taxiCards } from '../phrases';
import { Listen, PhraseBook, ShowBig, type Say } from '../Phrases';
import { tx } from '../tx';
import { useLang } from '../useLang';
import { NaverLink } from '../BiteMap';
import { rideCats, rideCopy, rides, type RideCat } from '../rides';
import '../bite/bite.css';

export default function RidePage() {
  const [lang, setLang] = useLang();
  const [card, setCard] = useState<Say | null>(null);
  const c = ride[lang];
  const r = rideCopy[lang];
  const [cat, setCat] = useState<RideCat | 'all'>('all');
  const shown = rides.filter((x) => cat === 'all' || x.cat === cat);
  return (
    <>
      <Header lang={lang} setLang={setLang} />
      <main id="top">
        <section className="tour-hero">
          <img src={photo('photo-1761411926330-2c50890a155d', 2000)} alt="" />
          <div>
            <p className="kicker">{c.kicker}</p>
            <h1>{c.title}</h1>
            <p className="lead">{c.lead}</p>
          </div>
        </section>
        <section className="band" id="ways">
          <h2>{r.title}</h2>
          <p className="note">{r.lead}</p>
          <div className="seg pgroups" role="group" aria-label="Type">
            <button aria-pressed={cat === 'all'} onClick={() => setCat('all')}>{r.all}</button>
            {(Object.keys(rideCats) as RideCat[]).map((k) => <button key={k} aria-pressed={cat === k} onClick={() => setCat(k)}>{tx(rideCats[k], lang)}</button>)}
          </div>
          <p className="note stay-note" style={{ marginTop: 12 }}>{r.count(shown.length)} · {r.note}</p>
          <div className="tours">
            {shown.map((x) => (
              <article key={x.id} id={x.id} className="tour">
                <div className="ph">
                  <img src={photo(x.img, 900)} alt={tx(x.name, lang)} loading="lazy" />
                  <span className="tag">{x.icon} {tx(rideCats[x.cat], lang)}</span>
                </div>
                <div className="tb">
                  <h2>{tx(x.name, lang)}</h2>
                  <p className="sum">{tx(x.sum, lang)}</p>
                  <div className="prog">
                    <small>{r.steps}</small>
                    <ol>{x.steps.map((p) => <li key={p.en}>{tx(p, lang)}</li>)}</ol>
                  </div>
                  <dl>
                    <div><dt>{r.board}</dt><dd>{tx(x.board, lang)}{x.place && <> <NaverLink ko={x.place} lang={lang} className="naver-link" /></>}</dd></div>
                    <div><dt>{r.fare}</dt><dd>{tx(x.fare, lang)}</dd></div>
                    <div><dt>{r.hours}</dt><dd>{tx(x.hours, lang)}</dd></div>
                  </dl>
                  {x.tip && <p className="note">💡 {tx(x.tip, lang)}</p>}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="band" id="taxi">
          <h2>{c.taxiT}</h2>
          <p className="note">{c.taxiL}</p>
          <div className="cards">
            {taxiCards.map((x) => (
              <div key={x.id} className="card2 taxi">
                <small>{tx(x.name, lang)}</small>
                <b lang="ko">{x.ko}</b>
                <p lang="ko">“{x.say}”</p>
                <p>{x.roman}</p>
                {x.note && <p>⚠️ {tx(x.note, lang)}</p>}
                <div className="row">
                  <Listen ko={x.say} lang={lang} />
                  <button className="btn go" onClick={() => setCard({ ko: x.say, roman: x.roman, text: tx(x.name, lang), title: x.ko })}>{c.show}</button>
                </div>
              </div>
            ))}
          </div>
        </section>
        <PhraseBook groups={ridePhrases} lang={lang} title={c.phrasesT} lead={c.phrasesL} />
        <section className="band">
          <h2>{c.svcT}</h2>
          <p className="note">{c.svcL}</p>
          <div className="cards">
            {c.svc.map((s) => (
              <div key={s.t} className="card2"><span className="ic">{s.icon}</span><h3>{s.t}</h3><p>{s.d}</p><p><span className="status soon">{c.soon}</span></p></div>
            ))}
          </div>
        </section>
      </main>
      <Footer lang={lang} />
      {card && <ShowBig say={card} lang={lang} onClose={() => setCard(null)} />}
    </>
  );
}
