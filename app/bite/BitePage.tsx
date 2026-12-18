'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Footer, Header } from '../Chrome';
import { photo } from '../i18n';
import { badgeText, biteCats, bites, courses, zones, type Bite, type BiteCat, type Zone } from '../bites-all';
import { bite2 } from '../copy2';
import { range, useCur } from '../money';
import { bitePhrases } from '../phrases';
import { Listen, PhraseBook, ShowBig, type Say } from '../Phrases';
import { useLang } from '../useLang';
import type { Lang } from '../i18n';
import { tx as tr } from '../tx';
import './bite.css';
import { BiteMap, NaverLink } from '../BiteMap';
import { mapCopy } from '../naver';
import { biteCopy } from '../l10n-pages';

const copy = {
  en: {
    kicker: 'BITE · Eat like a local',
    title: 'Where Ulsan actually eats',
    lead: 'Eonyang bulgogi off the grill, raw fish at Bangeojin, snow crab in Jeongja and street food at the night market. 30 Ulsan favourites chosen for travellers, with the Korean you need to order.',
    trust: ['Long-time locals’ favourites', 'Order cards in Korean', 'Solo-friendly spots marked'],
    all: 'All',
    area: 'Area',
    price: 'Price / person',
    tip: 'Local tip',
    howTo: 'How to order',
    show: 'Show to staff',
    ask: 'Ask / reserve',
    signature: 'Order this',
    note: 'Pre-partnership candidates, not partners yet. Price bands are approximate per person: ₩ under ₩15,000 · ₩₩ ₩15,000–40,000 · ₩₩₩ over ₩40,000.',
    phrasesT: 'Six phrases that work everywhere',
    phrasesL: 'Tap a card to show it big on your phone.',
    coursesT: 'Food courses',
    coursesL: 'Spots that sit close together, so you can eat your way through a neighbourhood.',
    showClose: 'Close',
    showHint: 'Please show this screen to the staff',
    form: {
      title: 'Ask about a table',
      date: 'Date',
      time: 'Time',
      party: 'People',
      name: 'Your name',
      contact: 'Email or WhatsApp / KakaoTalk ID',
      note: 'Allergies or diet (optional)',
      send: 'Send request',
      cancel: 'Close',
      done: 'Request ready',
      doneBody: 'In the live site our team checks with the restaurant and replies in English. In this preview nothing is sent.',
    },
  },
  ko: {
    kicker: 'BITE · 현지인처럼 먹기',
    title: '울산 사람들이 진짜 가는 맛집',
    lead: '석쇠에 구운 언양불고기, 방어진 회, 정자 대게, 야시장 길거리 음식까지. 외국인 여행자를 위해 고른 울산 맛집 30곳과 주문할 때 필요한 한국어를 담았어요.',
    trust: ['울산 사람들 단골집', '한국어 주문 카드', '혼밥 가능한 곳 표시'],
    all: '전체',
    area: '지역',
    price: '1인 가격대',
    tip: '현지 팁',
    howTo: '이렇게 주문하세요',
    show: '직원에게 보여주기',
    ask: '문의 / 예약',
    signature: '대표 메뉴',
    note: '제휴 전 후보 맛집입니다. 가격대는 1인 기준 대략치예요: ₩ 15,000원 미만 · ₩₩ 15,000~40,000원 · ₩₩₩ 40,000원 이상.',
    phrasesT: '어디서나 통하는 한마디 6개',
    phrasesL: '카드를 누르면 휴대폰에 크게 보여줘요.',
    coursesT: '먹방 코스',
    coursesL: '가까이 모여 있는 맛집끼리 묶어 동네 하나를 맛으로 돌아보세요.',
    showClose: '닫기',
    showHint: '직원에게 이 화면을 보여주세요',
    form: {
      title: '자리 문의',
      date: '날짜',
      time: '시간',
      party: '인원',
      name: '이름',
      contact: '이메일 또는 왓츠앱 / 카카오톡 ID',
      note: '알레르기·식단 (선택)',
      send: '문의 보내기',
      cancel: '닫기',
      done: '문의가 준비됐어요',
      doneBody: '실제 사이트에서는 저희 팀이 식당에 확인하고 영어로 답해 드려요. 미리보기에서는 아무것도 전송되지 않아요.',
    },
  },
  ...biteCopy,
};

const byId = Object.fromEntries(bites.map((b) => [b.id, b]));

const zoneCopy: Record<Lang, { allAreas: string; areaL: string; count: (n: number, z: number) => string; n: (n: number) => string; none: string }> = {
  en: { allAreas: 'All areas', areaL: 'Area', count: (n, z) => `${n} places in ${z} areas`, n: (n) => `${n} places`, none: 'Nothing here yet. Try another filter.' },
  ko: { allAreas: '전체 지역', areaL: '지역', count: (n, z) => `${z}개 지역 · 추천 맛집 ${n}곳`, n: (n) => `${n}곳`, none: '조건에 맞는 곳이 없어요. 다른 필터를 눌러 보세요.' },
  ja: { allAreas: '全エリア', areaL: 'エリア', count: (n, z) => `${z}エリア・おすすめ${n}軒`, n: (n) => `${n}軒`, none: '該当するお店がありません。別の条件をお試しください。' },
  zh: { allAreas: '全部区域', areaL: '区域', count: (n, z) => `${z}个区域 · 推荐餐厅${n}家`, n: (n) => `${n}家`, none: '暂无符合条件的餐厅，请换个筛选。' },
};

export default function BitePage() {
  const [lang, setLang] = useLang();
  const [cat, setCat] = useState<BiteCat | 'all'>('all');
  const [zone, setZone] = useState<Zone | 'all'>('all');
  const [ask, setAsk] = useState<Bite | null>(null);
  const [card, setCard] = useState<Say | null>(null);
  const [cur] = useCur();
  const c = copy[lang];
  const c2 = bite2[lang];
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('ask');
    const b = bites.find((x) => x.id === id);
    if (b) setAsk(b);
  }, []);
  const shown = bites.filter((x) => (cat === 'all' || x.cat === cat) && (zone === 'all' || x.zone === zone));
  const groups = zones.map((z) => ({ z, list: shown.filter((x) => x.zone === z.id) })).filter((g) => g.list.length);
  const z4 = zoneCopy[lang];
  const pick = (k: Zone | 'all') => {
    setZone(k);
    document.getElementById('bite-list')?.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
  };

  return (
    <>
      <Header lang={lang} setLang={setLang} />
      <main id="top">
        <section className="tour-hero">
          <img src={photo('photo-1761303506087-9788d0a98e87', 2000)} alt="" />
          <div>
            <p className="kicker">{c.kicker}</p>
            <h1>{c.title}</h1>
            <p className="lead">{c.lead}</p>
            <ul className="trust">{c.trust.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </section>

        <PhraseBook groups={bitePhrases} lang={lang} title={c2.phrasesT} lead={c2.phrasesL} />

        <section className="band">
          <p className="kicker bite-count">{z4.count(bites.length, zones.length)}</p>
          <div className="row-head bite-filters" id="bite-list">
            <div className="seg zone-seg" role="group" aria-label={z4.areaL}>
              {(['all', ...zones.map((z) => z.id)] as (Zone | 'all')[]).map((k) => (
                <button key={k} aria-pressed={zone === k} onClick={() => pick(k)}>
                  {k === 'all' ? z4.allAreas : tr(zones.find((z) => z.id === k)!.name, lang)}
                </button>
              ))}
            </div>
            <div className="seg" role="group" aria-label="Food type">
              {(['all', ...Object.keys(biteCats)] as (BiteCat | 'all')[]).map((k) => (
                <button key={k} aria-pressed={cat === k} onClick={() => setCat(k)}>
                  {k === 'all' ? c.all : tr(biteCats[k], lang)}
                </button>
              ))}
            </div>
          </div>
          <p className="note stay-note">{c2.priceNote}</p>
          {groups.length === 0 && <p className="note">{z4.none}</p>}
          {shown.length > 0 && (
            <div className="map-head">
              <h2>{mapCopy[lang].title}</h2>
              <p className="note">{mapCopy[lang].lead}</p>
              <BiteMap lang={lang} pins={shown.map((x) => ({ id: x.id, name: tr(x.name, lang), sub: `${tr(x.dish, lang)} · ${tr(x.area, lang)}`, ko: x.ko }))} />
            </div>
          )}

          {groups.map(({ z, list }) => (
            <div key={z.id} className="zone-group" id={`zone-${z.id}`}>
              <h2 className="zone-h">{tr(z.name, lang)} <small>{z4.n(list.length)}</small></h2>
              <div className="tours">
                {list.map((x) => (
              <article key={x.id} id={x.id} className="tour">
                <div className="ph">
                  <img src={photo(x.img, 900)} alt={tr(x.dish, lang)} loading="lazy" />
                  <span className="tag">{tr(biteCats[x.cat], lang)}</span>
                </div>
                <div className="tb">
                  <h2><Link href={`/bite/${x.id}`}>{tr(x.name, lang)}</Link></h2>
                  <p className="dish"><small>{c.signature}</small> {tr(x.dish, lang)}</p>
                  <p className="sum">{tr(x.summary, lang)}</p>
                  <ul className="hl badges">
                    {x.badges.map((b) => <li key={b} className={`b-${b}`}>{tr(badgeText[b], lang)}</li>)}
                  </ul>
                  <dl>
                    <div><dt>{c.area}</dt><dd>{tr(x.area, lang)}</dd></div>
                    <div><dt>{c.price}</dt><dd>{range(x.price, cur)}</dd></div>
                    <div><dt>{c.tip}</dt><dd className="tipv">{tr(x.tip, lang)}</dd></div>
                  </dl>
                  <div className="order">
                    <div>
                      <small>{c.howTo}</small>
                      <b lang="ko">“{x.order.ko}”</b>
                      <span>{x.order.roman} · {tr(x.order, lang)}</span>
                    </div>
                    <div className="acts2">
                      <Listen ko={x.order.ko} lang={lang} />
                      <button className="btn ghost" onClick={() => setCard({ ko: x.order.ko, roman: x.order.roman, text: tr(x.order, lang), title: tr(x.name, lang) })}>{c.show}</button>
                    </div>
                  </div>
                  <div className="buy">
                    <p lang="ko" className="koname">{x.ko}<br /><Link className="more-link" href={`/bite/${x.id}`}>{c2.details} →</Link><NaverLink ko={x.ko} lang={lang} className="naver-link" /></p>
                    <button className="btn go" onClick={() => setAsk(x)}>{c.ask}</button>
                  </div>
                </div>
              </article>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="band">
          <h2>{c.coursesT}</h2>
          <p className="note">{c.coursesL}</p>
          <div className="courses">
            {courses.map((k) => (
              <article key={k.id} className="course">
                <div className="course-ph">
                  {k.stops.map((s) => <img key={s} src={photo(byId[s].img, 400)} alt="" loading="lazy" />)}
                </div>
                <div className="course-b">
                  <h3>{tr(k.title, lang)}</h3>
                  <p className="note">{tr(k.time, lang)}</p>
                  <ol>
                    {k.stops.map((s) => <li key={s}><a href={`#${s}`} onClick={() => { setCat('all'); setZone('all'); }}>{tr(byId[s].name, lang)}</a></li>)}
                  </ol>
                  {k.tour && k.tourLabel && <Link className="btn go" href={k.tour}>{tr(k.tourLabel, lang)}</Link>}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer lang={lang} />
      {ask && <Inquiry bite={ask} lang={lang} onClose={() => setAsk(null)} />}
      {card && <ShowBig say={card} lang={lang} onClose={() => setCard(null)} />}
    </>
  );
}

function useModal() {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);
  return ref;
}

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

function Inquiry({ bite, lang, onClose }: { bite: Bite; lang: Lang; onClose: () => void }) {
  const f = copy[lang].form;
  const ref = useModal();
  const today = new Date();
  const [sent, setSent] = useState(false);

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
            <img src={photo(bite.img, 400)} alt="" />
            <div>
              <p className="area">{f.title}</p>
              <h2 id="inq-t">{tr(bite.name, lang)}</h2>
            </div>
          </div>
          <div className="two">
            <label>{f.date}<input type="date" required min={iso(today)} defaultValue={iso(today)} /></label>
            <label>{f.time}<input type="time" required defaultValue="18:30" /></label>
          </div>
          <label>{f.party}<input type="number" min={1} max={12} defaultValue={2} /></label>
          <label>{f.name}<input required autoComplete="name" /></label>
          <label>{f.contact}<input required /></label>
          <label>{f.note}<textarea rows={2} /></label>
          <div className="acts">
            <button type="button" className="btn ghost" onClick={() => ref.current?.close()}>{f.cancel}</button>
            <button className="btn go" type="submit">{f.send}</button>
          </div>
        </form>
      )}
    </dialog>
  );
}
