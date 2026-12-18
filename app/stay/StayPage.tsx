'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Footer, Header } from '../Chrome';
import { photo } from '../i18n';
import { askPrice, stayKinds, stays, type Stay, type StayKind } from '../stays';
import { areas, stayTypes } from '../areas';
import { stay2 } from '../copy2';
import { fmt, useCur, type Cur } from '../money';
import { stayPhrases } from '../phrases';
import { PhraseBook } from '../Phrases';
import { useLang } from '../useLang';
import '../bite/bite.css';
import type { Lang } from '../i18n';
import { tx as tr } from '../tx';
import { stayCopy } from '../l10n-pages';

const copy = {
  en: {
    kicker: 'STAY · Ulsan stays',
    title: 'Where to sleep in Ulsan',
    lead: '25 hand-picked stays: city hotels in Samsan, sea-view rooms by Ilsan Beach and Daewangam, hot-spring resorts under the Yeongnam Alps, small hotels by Jinha Beach and Ganjeolgot, a hanok and cosy guesthouses and Airbnbs.',
    all: 'All',
    from: 'from',
    night: 'per night',
    book: 'Check rooms',
    area: 'Area',
    near: 'Getting there',
    rating: 'Guest rating',
    note: 'Candidate properties, not partners yet. Prices are the lowest rates shown on Agoda, Trip.com, Yeogi and Airbnb in Dec 2026 and change by date. Ulju-gun stays marked as registered lodging come from the county tourism site; check rates by date.',
    trust: ['Near the river, the sea or KTX', 'Well-reviewed rooms', 'Help in English'],
    form: {
      title: 'Ask about this stay',
      in: 'Check-in',
      out: 'Check-out',
      guests: 'Guests',
      name: 'Your name',
      contact: 'Email or WhatsApp / KakaoTalk ID',
      note: 'Requests (optional)',
      total: 'Estimate',
      nights: 'nights',
      send: 'Send request',
      cancel: 'Close',
      done: 'Request ready',
      doneBody: 'In the live site this goes to the property and our team. In this preview nothing is sent.',
    },
  },
  ko: {
    kicker: 'STAY · 울산 숙소',
    title: '울산, 어디서 잘까?',
    lead: '삼산 시내 호텔, 일산해수욕장·대왕암 오션뷰, 영남알프스 온천 리조트, 아늑한 게스트하우스와 진하·간절곶 해변 호텔, 한옥, 에어비앤비까지 25곳을 골랐어요.',
    all: '전체',
    from: '최저',
    night: '1박',
    book: '객실 문의',
    area: '지역',
    near: '위치',
    rating: '평점',
    note: '제휴 전 후보 숙소입니다. 가격은 2026년 12월 아고다·트립닷컴·여기어때·에어비앤비 최저 표시가이며 날짜별로 달라져요. 울주군 등록 숙소는 울주군 관광 누리집 목록에서 가져왔고 요금은 날짜별로 확인하세요.',
    trust: ['강·바다·KTX 가까운 위치', '평점 좋은 객실', '영어 안내 지원'],
    form: {
      title: '숙소 예약 문의',
      in: '체크인',
      out: '체크아웃',
      guests: '인원',
      name: '이름',
      contact: '이메일 또는 왓츠앱 / 카카오톡 ID',
      note: '요청 사항 (선택)',
      total: '예상 금액',
      nights: '박',
      send: '문의 보내기',
      cancel: '닫기',
      done: '문의가 준비됐어요',
      doneBody: '실제 사이트에서는 숙소와 저희 팀에 전달돼요. 미리보기에서는 아무것도 전송되지 않아요.',
    },
  },
  ja: { ...stayCopy.ja, kicker: 'STAY · 蔚山の宿', title: '蔚山、どこに泊まる?', lead: '三山のシティホテル、日山海水浴場・大王岩のオーシャンビュー、嶺南アルプスの温泉リゾート、居心地のいいゲストハウスと鎮下・艮絶串の海辺のホテル、韓屋、Airbnbまで25軒を厳選。', trust: ['川・海・KTXの近く', '評価の高い客室', '英語でサポート'], note: '提携前の候補施設です。料金は2026年12月にAgoda・Trip.com・Yeogi・Airbnbで表示された最安値で、日付により変わります。蔚州郡の登録宿は郡の観光サイトの一覧から掲載しており、料金は日付ごとにご確認ください。' },
  zh: { ...stayCopy.zh, kicker: 'STAY · 蔚山住宿', title: '在蔚山住哪里?', lead: '精选25家：三山市区酒店、日山海滩和大王岩海景房、岭南阿尔卑斯温泉度假村，镇下·艮绝串海边酒店、韩屋，以及温馨的民宿和爱彼迎。', trust: ['靠近河边、海边或KTX', '好评客房', '英语协助'], note: '以下为合作前的候选住宿。价格为2026年12月Agoda、Trip.com、Yeogi和Airbnb显示的最低价，会随日期变化。蔚州郡登记住宿来自郡旅游官网名单，价格请按日期确认。' },
};

export default function StayPage() {
  const [lang, setLang] = useLang();
  const [kind, setKind] = useState<StayKind | 'all'>('all');
  const [open, setOpen] = useState<Stay | null>(null);
  const [area, setArea] = useState<string>('all');
  const [cur] = useCur();
  const c = { ...copy[lang], ...stay2[lang], all: copy[lang].all };
  const a = areas.find((x) => x.id === area);
  const shown = stays.filter((x) => (kind === 'all' || x.kind === kind) && (!a || x.area.en.includes(a.match)));
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const s = stays.find((x) => x.id === q.get('ask'));
    if (s) setOpen(s);
    const h = window.location.hash.replace('#area-', '');
    if (areas.some((x) => x.id === h)) setArea(h);
  }, []);

  return (
    <>
      <Header lang={lang} setLang={setLang} />
      <main id="top">
        <section className="tour-hero">
          <img src={photo('photo-1659844813400-cfafd13c2141', 2000)} alt="" />
          <div>
            <p className="kicker">{c.kicker}</p>
            <h1>{c.title}</h1>
            <p className="lead">{c.lead}</p>
            <ul className="trust">{c.trust.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </section>

        <section className="band" id="areas">
          <h2>{c.areasT}</h2>
          <p className="note">{c.areasL}</p>
          <div className="cards">
            {areas.map((x) => (
              <button key={x.id} id={`area-${x.id}`} className="card2 ph2 area-pick" aria-pressed={area === x.id} onClick={() => { setArea(area === x.id ? 'all' : x.id); document.getElementById('list')?.scrollIntoView({ behavior: 'smooth' }); }}>
                <img src={photo(x.img, 600)} alt="" loading="lazy" />
                <div>
                  <h3>{x.icon} {tr(x.name, lang)}</h3>
                  <p><b>{tr(x.style, lang)}</b></p>
                  <p>{tr(x.good, lang)}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="band" id="list">
          <div className="row-head">
            <div className="seg" role="group" aria-label="Type">
              {(['all', 'hotel', 'resort', 'home'] as (StayKind | 'all')[]).map((k) => (
                <button key={k} aria-pressed={kind === k} onClick={() => setKind(k)}>
                  {k === 'all' ? c.all : tr(stayKinds[k], lang)}
                </button>
              ))}
            </div>
          </div>
          <div className="seg pgroups" role="group" aria-label="Area">
            <button aria-pressed={area === 'all'} onClick={() => setArea('all')}>{stay2[lang].all}</button>
            {areas.map((x) => <button key={x.id} aria-pressed={area === x.id} onClick={() => setArea(x.id)}>{tr(x.name, lang)}</button>)}
          </div>
          <p className="note stay-note" style={{ marginTop: 12 }}>{c.note}</p>
          {shown.length === 0 && <p className="note">{c.none}</p>}

          <div className="tours">
            {shown.map((x) => (
              <article key={x.id} id={x.id} className="tour">
                <div className="ph">
                  <img src={photo(x.img, 900)} alt={tr(x.name, lang)} loading="lazy" />
                  <span className="tag">{tr(stayKinds[x.kind], lang)}</span>
                </div>
                <div className="tb">
                  <h2><Link href={`/stay/${x.id}`}>{tr(x.name, lang)}</Link></h2>
                  <p className="sum">{tr(x.summary, lang)}</p>
                  <ul className="hl">{x.features.map((h) => <li key={h.en}>{tr(h, lang)}</li>)}</ul>
                  <dl>
                    <div><dt>{c.area}</dt><dd>{tr(x.area, lang)}</dd></div>
                    <div><dt>{c.near}</dt><dd>{tr(x.near, lang)}</dd></div>
                    <div><dt>{c.rating}</dt><dd>{x.score != null ? <>★ {x.score.toFixed(1)} / 10 </> : null}<small className="src">{x.rating !== '-' ? `${x.rating} · ` : ''}{x.source}</small></dd></div>
                  </dl>
                  <div className="buy">
                    <p>{x.price.amt > 0 ? <><small>{c.from}</small> <b>{fmt(x.price.amt, cur)}</b> <small>{c.night}</small></> : <b>{tr(askPrice, lang)}</b>}<br /><Link className="more-link" href={`/stay/${x.id}`}>{c.details} →</Link></p>
                    <button className="btn go" onClick={() => setOpen(x)}>{c.book}</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="band">
          <h2>{c.typesT}</h2>
          <p className="note">{c.typesL}</p>
          <div className="cards">
            {stayTypes.map((x) => (
              <div key={x.id} className="card2">
                <h3>{tr(x.name, lang)}</h3>
                <p>{tr(x.d, lang)}</p>
                <p><span className={`status${x.now ? '' : ' soon'}`}>{x.now ? c.now : c.soon}</span></p>
              </div>
            ))}
          </div>
        </section>

        <PhraseBook groups={stayPhrases} lang={lang} title={c.phrasesT} lead={c.phrasesL} />
      </main>
      <Footer lang={lang} />
      {open && <Inquiry stay={open} lang={lang} cur={cur} onClose={() => setOpen(null)} />}
    </>
  );
}

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

function Inquiry({ stay, lang, cur, onClose }: { stay: Stay; lang: Lang; cur: Cur; onClose: () => void }) {
  const f = copy[lang].form;
  const ref = useRef<HTMLDialogElement>(null);
  const today = new Date();
  const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  const [checkIn, setIn] = useState(iso(today));
  const [checkOut, setOut] = useState(iso(tomorrow));
  const [guests, setGuests] = useState(2);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  const [y1, m1, d1] = checkIn.split('-').map(Number);
  const [y2, m2, d2] = checkOut.split('-').map(Number);
  const nights = Math.max(1, Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000) || 1);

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
            <img src={photo(stay.img, 400)} alt="" />
            <div>
              <p className="area">{f.title}</p>
              <h2 id="inq-t">{tr(stay.name, lang)}</h2>
            </div>
          </div>
          <div className="two">
            <label>{f.in}<input type="date" required min={iso(today)} value={checkIn} onChange={(e) => setIn(e.target.value)} /></label>
            <label>{f.out}<input type="date" required min={checkIn} value={checkOut} onChange={(e) => setOut(e.target.value)} /></label>
          </div>
          <label>{f.guests}<input type="number" min={1} max={8} value={guests} onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))} /></label>
          <label>{f.name}<input required autoComplete="name" /></label>
          <label>{f.contact}<input required /></label>
          <label>{f.note}<textarea rows={3} /></label>
          <p className="total">{f.total} · {nights} {f.nights} <b>{stay.price.amt > 0 ? `${fmt(stay.price.amt * nights, cur)}~` : tr(askPrice, lang)}</b></p>
          <div className="acts">
            <button type="button" className="btn ghost" onClick={() => ref.current?.close()}>{f.cancel}</button>
            <button className="btn go" type="submit">{f.send}</button>
          </div>
        </form>
      )}
    </dialog>
  );
}
