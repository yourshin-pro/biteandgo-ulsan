'use client';

import Link from 'next/link';
import { useState } from 'react';
import { badgeText, biteCats, bites } from './bites-all';
import { Footer, Header } from './Chrome';
import { bite2, detail2, go2, stay2 } from './copy2';
import { photo } from './i18n';
import { fmt, range, useCur } from './money';
import { bitePhrases, goPhrases, stayPhrases } from './phrases';
import { Listen, PhraseBook, ShowBig, type Say } from './Phrases';
import { askPrice, stayKinds, stays } from './stays';
import { tourCats, tours } from './tours-all';
import { tx } from './tx';
import { useLang } from './useLang';
import { BiteMap, NaverLink } from './BiteMap';
import { goMapCopy } from './naver';

type Kind = 'bite' | 'go' | 'stay';
const list: Record<Kind, string> = { bite: '/bite', go: '/tours', stay: '/stay' };

export default function Detail({ kind, id }: { kind: Kind; id: string }) {
  const [lang, setLang] = useLang();
  const [cur] = useCur();
  const [card, setCard] = useState<Say | null>(null);
  const d = detail2[lang];

  let img = '', title = '', tag = '', sum = '', price = '', priceL = '', status = d.candidate;
  let chips: string[] = [];
  let facts: { k: string; v: string }[] = [];
  let korean: { ko: string; roman?: string; text: string; title: string } | null = null;
  let related: { id: string; img: string; name: string }[] = [];
  let place: { id: string; ko: string; sub: string; pos?: [number, number] } | null = null;
  let program: string[] = [];
  let groups = bitePhrases, pt = bite2[lang].phrasesT, pl = bite2[lang].phrasesL;

  if (kind === 'bite') {
    const x = bites.find((b) => b.id === id)!;
    const c = bite2[lang];
    img = x.img; title = tx(x.name, lang); tag = tx(biteCats[x.cat], lang); sum = tx(x.summary, lang);
    price = range(x.price, cur); priceL = c.priceL;
    chips = x.badges.map((b) => tx(badgeText[b], lang));
    facts = [{ k: '🍽', v: tx(x.dish, lang) }, { k: '📍', v: tx(x.area, lang) }, { k: '💡', v: tx(x.tip, lang) }];
    korean = { ko: x.order.ko, roman: x.order.roman, text: tx(x.order, lang), title };
    place = { id: x.id, ko: x.ko, sub: `${tx(x.dish, lang)} · ${tx(x.area, lang)}` };
    related = bites.filter((b) => b.id !== x.id && b.zone === x.zone).sort((a, b) => Number(b.cat === x.cat) - Number(a.cat === x.cat)).slice(0, 3).map((b) => ({ id: b.id, img: b.img, name: tx(b.name, lang) }));
  } else if (kind === 'go') {
    const x = tours.find((t) => t.id === id)!;
    const c = go2[lang];
    img = x.img; title = tx(x.title, lang); tag = tx(tourCats[x.cat], lang); sum = tx(x.summary, lang);
    price = fmt(x.price, cur); priceL = c.from; status = c.status;
    chips = x.highlights.map((h) => tx(h, lang));
    facts = [{ k: '⏱', v: tx(x.duration, lang) }, { k: '📍', v: tx(x.meet, lang) }, { k: '🗣', v: tx(x.guide, lang) }];
    program = (x.program ?? []).map((p) => tx(p, lang));
    if (x.place) place = { id: x.id, ko: x.place, sub: tx(x.meet, lang), pos: x.pos };
    related = tours.filter((t) => t.id !== x.id && t.cat === x.cat).slice(0, 3).map((t) => ({ id: t.id, img: t.img, name: tx(t.title, lang) }));
    groups = goPhrases; pt = c.phrasesT; pl = c.phrasesL;
  } else {
    const x = stays.find((s) => s.id === id)!;
    const c = stay2[lang];
    img = x.img; title = tx(x.name, lang); tag = tx(stayKinds[x.kind], lang); sum = tx(x.summary, lang);
    price = x.price.amt > 0 ? fmt(x.price.amt, cur) : tx(askPrice, lang); priceL = x.price.amt > 0 ? `${c.from} · ${c.night}` : c.night;
    chips = x.features.map((f) => tx(f, lang));
    facts = [{ k: '📍', v: tx(x.area, lang) }, { k: '🚇', v: tx(x.near, lang) }, { k: '★', v: x.score != null ? `${x.score.toFixed(1)} / 10 · ${d.orig} ${x.rating} (${x.source})` : `${x.rating !== '-' ? x.rating + ' ' : ''}(${x.source})` }];
    korean = { ko: x.name.ko, text: title, title };
    related = stays.filter((s) => s.id !== x.id && s.area.en === x.area.en).slice(0, 3).map((s) => ({ id: s.id, img: s.img, name: tx(s.name, lang) }));
    groups = stayPhrases; pt = c.phrasesT; pl = c.phrasesL;
  }
  const base = kind === 'go' ? '/tours' : list[kind];

  return (
    <>
      <Header lang={lang} setLang={setLang} />
      <main id="top">
        <section className="dt-hero">
          <img src={photo(img, 2000)} alt="" />
          <div>
            <Link className="crumb" href={list[kind]}>{d.back[kind]}</Link>
            <p><span className="status">{status}</span> <span className="status soon">{tag}</span></p>
            <h1>{title}</h1>
          </div>
        </section>
        <section className="band dt-body">
          <div className="dt-main">
            <p className="sum">{sum}</p>
            <ul className="hl">{chips.map((c) => <li key={c}>{c}</li>)}</ul>
            <table className="info-table"><tbody>{facts.map((f) => <tr key={f.k}><th>{f.k}</th><td>{f.v}</td></tr>)}</tbody></table>
            {korean && (
              <div className="order">
                <div>
                  <small>{kind === 'stay' ? '🚕 🏨' : '🗣'}</small>
                  <b lang="ko">“{korean.ko}”</b>
                  {korean.roman && <span>{korean.roman} · {korean.text}</span>}
                </div>
                <div className="acts2">
                  <Listen ko={korean.ko} lang={lang} />
                  <button className="btn ghost" onClick={() => setCard({ ko: korean!.ko, roman: korean!.roman ?? '', text: korean!.text, title: korean!.title })}>{d.show}</button>
                </div>
              </div>
            )}
            {program.length > 0 && <div className="prog"><small>{goMapCopy[lang].program}</small><ol>{program.map((p) => <li key={p}>{p}</li>)}</ol></div>}
            {place && <BiteMap single lang={lang} pins={[{ id: place.id, name: title, sub: place.sub, ko: place.ko, pos: place.pos }]} />}
          </div>
          <aside className="dt-side">
            <small>{priceL}</small>
            <b className="big">{price}</b>
            <p className="note">{d.priceNote}</p>
            <Link className="btn go" href={`${base}?ask=${id}`}>{d.ask}</Link>
            {place && <NaverLink ko={place.ko} lang={lang} />}
          </aside>
        </section>
        <PhraseBook groups={groups} lang={lang} title={pt} lead={pl} />
        {related.length > 0 && (
          <section className="band">
            <h2>{d.related}</h2>
            <div className="cards">
              {related.map((r) => (
                <Link key={r.id} className="card2 ph2" href={`${base}/${r.id}`}>
                  <img src={photo(r.img, 600)} alt="" loading="lazy" />
                  <div><h3>{r.name}</h3></div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer lang={lang} />
      {card && <ShowBig say={card} lang={lang} onClose={() => setCard(null)} />}
    </>
  );
}
