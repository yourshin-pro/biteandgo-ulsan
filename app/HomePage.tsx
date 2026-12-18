'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { areas } from './areas';
import { home2 } from './copy2';
import { tx } from './tx';
import { Footer, Header } from './Chrome';
import { dict, photo, photos } from './i18n';
import { GoAISearch, askGoAI } from './goai/GoAI';
import { useLang } from './useLang';
import { studyCats, type StudyCat } from './study';
import { evAreas, evCopy, evDates, evStatus, homeEvents } from './events';
import { useToday } from './events/useToday';
import './events/events.css';
import { sc } from './shop/copy';
import './shop/shop.css';
import { SvcIcon, Wave, svc, tagline } from './brand';
import './home.css';


// Hero slideshow: Ulsan landmarks (Unsplash photos).
const slides: { img: string; src?: string; name: Record<'en' | 'ko' | 'ja' | 'zh', string> }[] = [
  { img: photos.hero, name: { en: 'Daewangam Park, Dong-gu', ko: '대왕암공원', ja: '大王岩公園', zh: '大王岩公园' } },
  { img: 'photo-1780480773383-508768e0e6c1', name: { en: 'Golden hour bike ride, Ulsan', ko: '노을 지는 울산 자전거길', ja: '夕暮れの蔚山サイクリング', zh: '蔚山黄昏骑行' } },
  { img: 'photo-1722138125260-bd73fc1baca0', name: { en: 'Simni Bamboo Forest', ko: '태화강 십리대숲', ja: '十里竹林', zh: '十里竹林' } },
  { img: 'photo-1767942732486-0e15bd9a5818', name: { en: 'Ganwoljae silver grass, Yeongnam Alps', ko: '영남알프스 간월재 억새', ja: '嶺南アルプス・肝月峠のススキ', zh: '岭南阿尔卑斯肝月岭芒草' } },
  { img: 'photo-1444356751607-31f0fd2714f1', name: { en: 'Ganjeolgot sunrise', ko: '간절곶 해맞이', ja: '艮絶串の日の出', zh: '艮绝串日出' } },
];

// Main service cards, in brand order BITE, GO, STAY, RIDE (Unsplash photos).
const svcCards = [
  { k: 'eat', icon: 'eat' as const, name: 'BITE', href: '/bite', img: 'photo-1761303506087-9788d0a98e87' }, // Korean table spread
  { k: 'tr', icon: 'tour' as const, name: 'GO', href: '/tours', img: 'photo-1568430462989-44163eb1752f' }, // Jangsaengpo whale town
  { k: 'stay', icon: 'stay' as const, name: 'STAY', href: '/stay', img: 'photo-1776876648949-63ccabf63b10' }, // hotel room
  { k: 'ride', icon: 'ride' as const, name: 'RIDE', href: '/ride', img: 'photo-1544011527-fcef363fb7ac' }, // orange Korean taxi
];

// Neighbourhood cards open the matching district of the places-to-visit guide on /local.
const areaSpot: Record<string, string> = { samsan: 'nam', seongnam: 'jung', ilsan: 'dong', jangsaengpo: 'nam', gangdong: 'buk', alps: 'ulju' };
const areaImg: Record<string, string> = {};
const areaNote = {
  en: 'Pick a neighbourhood to jump to the places worth visiting there.',
  ko: '동네를 고르면 그 지역의 가 볼 만한 명소로 바로 이동해요.',
  ja: 'エリアを選ぶと、その地域の見どころへ移動します。',
  zh: '选择一个街区，即可查看那里值得一去的景点。',
};

// Travel mini shop menu (under the study cards): one card per shop section.
const shopCards = [
  { k: 'gift' as const, icon: '🎁', img: 'photo-1659844786614-31ddc78d1840' },
  { k: 'help' as const, icon: '🛍️', img: 'photo-1773903447504-7408156f5502' },
  { k: 'pre' as const, icon: '✈️', img: 'photo-1761198935322-1e8aa8da36cc' },
];

const studyHome = {
  en: { t: 'Learn Korean in Ulsan', d: 'University courses, summer programs and low-cost classes for residents, compared in one place. Tell us your plan and we’ll match you with a school.', cta: 'See all courses' },
  ko: { t: '울산에서 한국어 배우기', d: '대학 어학당, 여름 단기 연수, 체류 외국인 저렴한 수업까지 한곳에서 비교해요. 계획을 알려 주시면 맞는 학교를 찾아 드려요.', cta: '전체 과정 보기' },
  ja: { t: '蔚山で韓国語を学ぶ', d: '大学の語学堂、夏の短期研修、在留外国人向けの低価格クラスをまとめて比較。計画を教えてくだされば合う学校をご紹介します。', cta: 'すべて見る' },
  zh: { t: '在蔚山学韩语', d: '大学语学堂、夏季短期项目和面向在韩居民的平价课程，一页比较。告诉我们你的计划，我们帮你匹配学校。', cta: '查看全部课程' },
};

// STUDY cards under the neighbourhoods: one card per course type, each opens /study filtered.
const studyCards: { k: StudyCat; icon: string; img: string; d: Record<'en' | 'ko' | 'ja' | 'zh', string> }[] = [
  { k: 'uni', icon: '🎓', img: 'photo-1777731476530-bd4e64645d16', d: { en: 'University of Ulsan · from ₩560,000 a term', ko: '울산대 어학당 · 학기당 56만 원부터', ja: '蔚山大学 · 1学期56万ウォン〜', zh: '蔚山大学 · 每学期56万韩元起' } },
  { k: 'short', icon: '☀️', img: 'photo-1625640776489-4186592c6f00', d: { en: 'Two-week summer courses with culture trips', ko: '문화 체험이 함께하는 2주 여름 과정', ja: '文化体験つき2週間の夏期講座', zh: '含文化体验的两周夏季课程' } },
  { k: 'kiip', icon: '🏛️', img: 'photo-1541829070764-84a7d30dd3f3', d: { en: 'Government course at 9 centres · ₩100,000 a level', ko: '9개 기관 정부 과정 · 단계당 10만 원', ja: '9機関の政府課程 · 1段階10万ウォン', zh: '9家机构的政府课程 · 每级10万韩元' } },
  { k: 'community', icon: '🤝', img: 'photo-1629642621587-9947ce328799', d: { en: 'Evening and family classes near you', ko: '가까운 야간반·가족센터 수업', ja: '近くの夜間・家族センター教室', zh: '附近的夜间班和家庭中心课程' } },
];

const areaAll = { en: 'See all of LOCAL', ko: 'LOCAL 전체 보기', ja: 'LOCALをすべて見る', zh: '查看全部 LOCAL' };

export default function HomePage() {
  const [lang, setLang] = useLang();
  const t = dict[lang];
  const h2 = home2[lang];
  const sv = svc[lang];
  const ec = evCopy[lang];
  const today = useToday();
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setSlide((n) => (n + 1) % slides.length), 3000);
    return () => clearInterval(id);
  }, []);


  return (
    <>
      <Header lang={lang} setLang={setLang} />
      <main id="top" className="home">
        <section className="h-hero">
          {slides.map((x, i) => (
            <img key={x.img} src={x.src ?? photo(x.img, 2000)} alt="" className={i === slide ? 'on' : ''} loading={i === 0 ? 'eager' : 'lazy'} />
          ))}
          <div className="h-dots">
            <span>{slides[slide].name[lang]}</span>
            {slides.map((x, i) => (
              <button key={x.img} aria-label={x.name[lang]} aria-pressed={i === slide} onClick={() => setSlide(i)} />
            ))}
          </div>
          <div className="h-copy">
            <p className="h-tag">{tagline}</p>
            <h1>{t.hero.title[0]}<br /><em>{t.hero.title[1]}</em></h1>
            <p className="h-lead">{t.hero.lead}</p>
            <GoAISearch lang={lang} />
          </div>
        </section>

        <Wave className="h-wave" />

        <section className="h-band h-svc-band">
          <nav className="h-svc" aria-label={h2.quickT}>
            {svcCards.map((c) => (
              <Link key={c.k} href={c.href} className={c.k}>
                <img src={photo(c.img, 700)} alt="" loading="lazy" />
                <div>
                  <span className="ic"><SvcIcon k={c.icon} size={26} /></span>
                  <b>{c.name}</b>
                  <span>{sv[c.icon][1]}</span>
                </div>
              </Link>
            ))}
          </nav>
          <div className="h-more">
            <span>{sv.more}</span>
            <Link href="/bite#phrases">🗣 {h2.quick.phrases}</Link>
            <Link href="/local">🧳 {h2.quick.local}</Link>
            <Link href="/study">📚 STUDY</Link>
            <a href="#top" onClick={(e) => { e.preventDefault(); askGoAI(''); }}>✨ {h2.quick.ai}</a>
            <Link href="/help">💬 {h2.quick.help}</Link>
          </div>
        </section>

        <section className="h-band h-events">
          <h2>
            <Link href="/events" style={{ color: 'inherit', textDecoration: 'none' }}>
              {ec.homeT}{' '}
              <span style={{ fontSize: '.6em', fontWeight: 700, color: 'var(--coral, #FF6B57)', whiteSpace: 'nowrap', verticalAlign: 'middle' }}>{ec.all} →</span>
            </Link>
          </h2>
          <p className="note" style={{ marginTop: -12 }}>{ec.homeNote}</p>
          <div className="h-areas">
            {homeEvents(today).map((e) => {
              const st = evStatus(e, today);
              return (
                <Link key={e.id} className="h-area" href={`/events/${e.id}`}>
                  <img src={photo(e.img, 600)} alt="" loading="lazy" />
                  <i className={`ev-pill ${st}`}>{ec.st[st]}</i>
                  <b>{e.icon} {tx(e.title, lang)}</b>
                  <span>{evDates(e, lang)} · {tx(evAreas[e.area], lang).split(' · ')[0]}</span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="h-band">
          <h2>
            <Link href="/local" scroll style={{ color: 'inherit', textDecoration: 'none' }}>
              {h2.areasT}{' '}
              <span style={{ fontSize: '.6em', fontWeight: 700, color: 'var(--coral, #FF6B57)', whiteSpace: 'nowrap', verticalAlign: 'middle' }}>{areaAll[lang]} →</span>
            </Link>
          </h2>
          <p className="note" style={{ marginTop: -12 }}>{areaNote[lang]}</p>
          <div className="h-areas">
            {areas.map((a) => (
              <Link key={a.id} className="h-area" href={`/local#area-${areaSpot[a.id] ?? 'jung'}`}>
                <img src={photo(areaImg[a.id] ?? a.img, 600)} alt="" loading="lazy" />
                <b>{a.icon} {tx(a.name, lang)}</b>
                <span>{tx(a.style, lang)}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="h-band" id="study">
          <h2>
            <Link href="/study" style={{ color: 'inherit', textDecoration: 'none' }}>
              {studyHome[lang].t}{' '}
              <span style={{ fontSize: '.6em', fontWeight: 700, color: 'var(--coral, #FF6B57)', whiteSpace: 'nowrap', verticalAlign: 'middle' }}>{studyHome[lang].cta} →</span>
            </Link>
          </h2>
          <p className="note" style={{ marginTop: -12 }}>{studyHome[lang].d}</p>
          <div className="h-areas">
            {studyCards.map((x) => (
              <Link key={x.k} className="h-area" href={`/study?cat=${x.k}#list`}>
                <img src={photo(x.img, 600)} alt="" loading="lazy" />
                <b>{x.icon} {tx(studyCats[x.k], lang)}</b>
                <span>{x.d[lang]}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="h-band h-shop" id="shop">
          <h2>
            <Link href="/shop" style={{ color: 'inherit', textDecoration: 'none' }}>
              {sc[lang].homeT}{' '}
              <span style={{ fontSize: '.6em', fontWeight: 700, color: 'var(--coral, #FF6B57)', whiteSpace: 'nowrap', verticalAlign: 'middle' }}>{sc[lang].homeAll} →</span>
            </Link>
          </h2>
          <p className="note" style={{ marginTop: -12 }}>{sc[lang].homeNote}</p>
          <div className="h-areas">
            {shopCards.map((x) => (
              <Link key={x.k} className="h-area" href={`/shop#${x.k}`}>
                <img src={photo(x.img, 600)} alt="" loading="lazy" />
                <b>{x.icon} {sc[lang].tabs[x.k].t}</b>
                <span>{sc[lang].tabs[x.k].d}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="h-band h-ai" id="ai">
          <div>
            <p className="h-kick">✨ GO AI</p>
            <h2>{t.ai.t}</h2>
            <p>{t.ai.d}</p>
            <div className="h-prompts">{t.ai.prompts.map((p) => <button type="button" key={p} onClick={() => askGoAI(p)}>{p}</button>)}</div>
          </div>
          <div className="h-chat">
            <img src={photo(photos.ai, 1200)} alt="" loading="lazy" />
            <p className="me">{t.ai.q}</p>
            <p className="bot"><b>GO AI</b>{t.ai.a}</p>
          </div>
        </section>

        <section className="h-band">
          <h2>{t.tips.t}</h2>
          <ul className="h-tips">
            {t.tips.items.map((x, i) => (
              <li key={x.k}><span>0{i + 1}</span><b>{x.k}</b><p>{x.v}</p></li>
            ))}
          </ul>
        </section>

        <section className="h-band" id="partners">
          <div className="h-partner">
            <div>
              <p className="h-kick">BITE &amp; GO PARTNERS</p>
              <h2>{t.partners.t}</h2>
              <p>{t.partners.d}</p>
            </div>
            <Link className="btn go" href="/partners">{t.partners.cta}</Link>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
