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

const studyHome = {
  en: { t: 'Learn Korean in Ulsan', d: 'University courses, summer programs and free classes for residents, compared in one place. Tell us your plan and we’ll match you with a school.', cta: 'See Korean courses' },
  ko: { t: '울산에서 한국어 배우기', d: '대학 어학당, 여름 단기 연수, 체류 외국인 무료 수업까지 한곳에서 비교해요. 계획을 알려 주시면 맞는 학교를 찾아 드려요.', cta: '한국어 과정 보기' },
  ja: { t: '蔚山で韓国語を学ぶ', d: '大学の語学堂、夏の短期研修、在留外国人向けの無料クラスをまとめて比較。計画を教えてくだされば合う学校をご紹介します。', cta: '韓国語コースを見る' },
  zh: { t: '在蔚山学韩语', d: '大学语学堂、夏季短期项目和面向在韩居民的免费课程，一页比较。告诉我们你的计划，我们帮你匹配学校。', cta: '查看韩语课程' },
};

const areaAll = { en: 'See all of LOCAL', ko: 'LOCAL 전체 보기', ja: 'LOCALをすべて見る', zh: '查看全部 LOCAL' };

export default function HomePage() {
  const [lang, setLang] = useLang();
  const t = dict[lang];
  const h2 = home2[lang];
  const sv = svc[lang];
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

        <section className="h-band" id="study">
          <div className="h-partner h-study">
            <div>
              <p className="h-kick">📚 STUDY</p>
              <h2>{studyHome[lang].t}</h2>
              <p>{studyHome[lang].d}</p>
            </div>
            <Link className="btn go" href="/study">{studyHome[lang].cta}</Link>
          </div>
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
