'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Footer, Header } from '../Chrome';
import { photo } from '../i18n';
import { originals, tourAreas, tourCats, tours, type TourArea, type TourCat, type TourX as Tour } from '../tours-all';
import { BiteMap, NaverLink } from '../BiteMap';
import { goMapCopy } from '../naver';
import '../bite/bite.css';
import { go2 } from '../copy2';
import { fmt, useCur } from '../money';
import { goPhrases } from '../phrases';
import { PhraseBook } from '../Phrases';
import { useLang } from '../useLang';
import type { Lang } from '../i18n';
import { tx as tr } from '../tx';
import { toursCopy } from '../l10n-pages';

const copy = {
  en: {
    kicker: 'GO · Local tours',
    title: 'Tours run by people who live here',
    lead: 'Every tour below is contracted directly between BITE & GO and a local operator in Ulsan. No resellers, one point of contact, help in your language.',
    all: 'All',
    from: 'from',
    perAdult: 'per adult',
    book: 'Check availability',
    duration: 'Duration',
    meet: 'Meeting point',
    guide: 'Language',
    sample: 'Prices are placeholders until partner contracts are final.',
    trust: ['Direct local partners', 'Reply within 24 hours', 'Free changes up to 48 hours before'],
    form: {
      title: 'Request this tour',
      date: 'Date',
      adults: 'Adults',
      kids: 'Children',
      name: 'Your name',
      contact: 'Email or WhatsApp / KakaoTalk ID',
      note: 'Anything we should know? (optional)',
      total: 'Estimated total',
      send: 'Send request',
      cancel: 'Close',
      done: 'Request ready',
      doneBody: 'In the live site this goes straight to the partner and our team. In this preview nothing is sent.',
    },
  },
  ko: {
    kicker: 'GO · 현지 투어',
    title: '울산 사람이 직접 운영하는 투어',
    lead: '아래 투어는 모두 BITE & GO가 울산 현지 업체와 직접 계약한 상품이에요. 중간 판매처 없이, 한 곳에서 내 언어로 안내받으세요.',
    all: '전체',
    from: '최저',
    perAdult: '성인 1인',
    book: '예약 가능 여부 확인',
    duration: '소요 시간',
    meet: '만나는 곳',
    guide: '안내 언어',
    sample: '가격은 파트너 계약 전까지 예시입니다.',
    trust: ['현지 업체 직접 계약', '24시간 내 답변', '48시간 전까지 무료 변경'],
    form: {
      title: '투어 예약 문의',
      date: '날짜',
      adults: '성인',
      kids: '아동',
      name: '이름',
      contact: '이메일 또는 왓츠앱 / 카카오톡 ID',
      note: '요청 사항 (선택)',
      total: '예상 금액',
      send: '문의 보내기',
      cancel: '닫기',
      done: '문의가 준비됐어요',
      doneBody: '실제 사이트에서는 파트너와 저희 팀에 바로 전달돼요. 미리보기에서는 아무것도 전송되지 않아요.',
    },
  },
  ...toursCopy,
};

export default function ToursPage() {
  const [lang, setLang] = useLang();
  const [cat, setCat] = useState<TourCat | 'all'>('all');
  const [area, setArea] = useState<TourArea | 'all'>('all');
  const [open, setOpen] = useState<Tour | null>(null);
  const [cur] = useCur();
  const c = { ...copy[lang], ...go2[lang] };
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('ask');
    const t = tours.find((x) => x.id === id);
    if (t) setOpen(t);
  }, []);
  const shown = tours.filter((x) => (cat === 'all' || x.cat === cat) && (area === 'all' || x.area === area));
  const g = goMapCopy[lang];
  const groups = tourAreas.map((a) => ({ a, list: shown.filter((x) => x.area === a.id) })).filter((x) => x.list.length);

  return (
    <>
      <Header lang={lang} setLang={setLang} />
      <main id="top">
        <section className="tour-hero">
          <img src={photo('photo-1568430462989-44163eb1752f', 2000)} alt="" />
          <div>
            <p className="kicker">{c.kicker}</p>
            <h1>{c.title}</h1>
            <p className="lead">{c.lead}</p>
            <ul className="trust">{c.trust.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </section>

        <section className="band">
          <p className="kicker bite-count">{g.count(tours.length, tourAreas.length)}</p>
          <div className="row-head bite-filters" id="tour-list">
            <div className="seg zone-seg" role="group" aria-label={g.areaL}>
              {(['all', ...tourAreas.map((a) => a.id)] as (TourArea | 'all')[]).map((k) => (
                <button key={k} aria-pressed={area === k} onClick={() => setArea(k)}>
                  {k === 'all' ? g.allAreas : tr(tourAreas.find((a) => a.id === k)!.name, lang)}
                </button>
              ))}
            </div>
            <div className="seg" role="group" aria-label="Category">
              {(['all', ...Object.keys(tourCats)] as (TourCat | 'all')[]).map((k) => (
                <button key={k} aria-pressed={cat === k} onClick={() => setCat(k)}>
                  {k === 'all' ? c.all : tr(tourCats[k], lang)}
                </button>
              ))}
            </div>
          </div>
          <p className="note stay-note">{c.sample}</p>
          {shown.length === 0 && <p className="note">{g.none}</p>}
          {shown.some((x) => x.pos) && (
            <div className="map-head">
              <h2>{g.title}</h2>
              <p className="note">{g.lead}</p>
              <BiteMap lang={lang} pins={shown.filter((x) => x.pos).map((x) => ({ id: x.id, name: tr(x.title, lang), sub: tr(x.meet, lang), ko: x.place ?? '', pos: x.pos, href: `/tours/${x.id}` }))} />
            </div>
          )}

          {groups.map(({ a, list }) => (
            <div key={a.id} className="zone-group" id={`area-${a.id}`}>
              <h2 className="zone-h">{tr(a.name, lang)} <small>{g.n(list.length)}</small></h2>
              <div className="tours">
                {list.map((x) => (
              <article key={x.id} id={x.id} className="tour">
                <div className="ph">
                  <img src={photo(x.img, 900)} alt={tr(x.title, lang)} loading="lazy" />
                  <span className="tag">{tr(tourCats[x.cat], lang)}</span>
                </div>
                <div className="tb">
                  <p><span className="status">{c.status}</span></p>
                  <h2><Link href={`/tours/${x.id}`}>{tr(x.title, lang)}</Link></h2>
                  <p className="sum">{tr(x.summary, lang)}</p>
                  <ul className="hl">{x.highlights.map((h) => <li key={h.en}>{tr(h, lang)}</li>)}</ul>
                  {x.program && (
                    <div className="prog">
                      <small>{g.program}</small>
                      <ol>{x.program.map((p) => <li key={p.en}>{tr(p, lang)}</li>)}</ol>
                    </div>
                  )}
                  <dl>
                    <div><dt>{c.duration}</dt><dd>{tr(x.duration, lang)}</dd></div>
                    <div><dt>{c.meet}</dt><dd>{tr(x.meet, lang)}{x.place && <> <NaverLink ko={x.place} lang={lang} className="naver-link" /></>}</dd></div>
                    <div><dt>{c.guide}</dt><dd>{tr(x.guide, lang)}</dd></div>
                  </dl>
                  <div className="buy">
                    <p><small>{c.from}</small> <b>{fmt(x.price, cur)}</b> <small>{c.perAdult}</small><br /><Link className="more-link" href={`/tours/${x.id}`}>{c.details} →</Link></p>
                    <button className="btn go" onClick={() => setOpen(x)}>{c.book}</button>
                  </div>
                </div>
              </article>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="band" id="originals">
          <h2>{c.originalsT}</h2>
          <p className="note">{c.originalsL}</p>
          <div className="cards">
            {originals.map((o) => (
              <div key={o.id} className="card2">
                <span className="ic">{o.icon}</span>
                <h3>{tr(o.title, lang)}</h3>
                <p>{tr(o.summary, lang)}</p>
                <p>{tr(o.length, lang)}</p>
                <p><small>{c.planned}</small> <span className="price">{fmt(o.price, cur)}</span></p>
              </div>
            ))}
          </div>
        </section>

        <PhraseBook groups={goPhrases} lang={lang} title={c.phrasesT} lead={c.phrasesL} />
      </main>
      <Footer lang={lang} />
      {open && <Inquiry tour={open} lang={lang} cur={cur} onClose={() => setOpen(null)} />}
    </>
  );
}

function Inquiry({ tour, lang, cur, onClose }: { tour: Tour; lang: Lang; cur: import('../money').Cur; onClose: () => void }) {
  const f = copy[lang].form;
  const ref = useRef<HTMLDialogElement>(null);
  const [adults, setAdults] = useState(2);
  const [kids, setKids] = useState(0);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  const total = tour.price * adults + Math.round(tour.price * 0.7) * kids;
  const today = new Date();
  const min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  return (
    <dialog ref={ref} className="inq" onClose={onClose} aria-labelledby="inq-t">
      {sent ? (
        <div className="inq-done">
          <h2 id="inq-t">{f.done}</h2>
          <p>{f.doneBody}</p>
          <button className="btn go" onClick={() => ref.current?.close()}>{f.cancel}</button>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <div className="inq-head">
            <img src={photo(tour.img, 400)} alt="" />
            <div>
              <p className="area">{f.title}</p>
              <h2 id="inq-t">{tr(tour.title, lang)}</h2>
            </div>
          </div>
          <label>{f.date}<input type="date" required min={min} /></label>
          <div className="two">
            <label>{f.adults}<input type="number" min={1} max={20} value={adults} onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))} /></label>
            <label>{f.kids}<input type="number" min={0} max={20} value={kids} onChange={(e) => setKids(Math.max(0, Number(e.target.value) || 0))} /></label>
          </div>
          <label>{f.name}<input required autoComplete="name" /></label>
          <label>{f.contact}<input required /></label>
          <label>{f.note}<textarea rows={3} /></label>
          <p className="total">{f.total} <b>{fmt(total, cur)}</b></p>
          <div className="acts">
            <button type="button" className="btn ghost" onClick={() => ref.current?.close()}>{f.cancel}</button>
            <button className="btn go" type="submit">{f.send}</button>
          </div>
        </form>
      )}
    </dialog>
  );
}
