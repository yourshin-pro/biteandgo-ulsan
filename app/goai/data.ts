// GO AI site index: every listing on BITE & GO turned into one searchable record, so answers can point
// to real pages and start the booking / purchase flows that already exist. Server side only.
import type { Lang } from '../i18n';
import { photo } from '../i18n';
import { tx, type T4 } from '../tx';
import { biteCats, bites, zones } from '../bites-all';
import { stayKinds, stays } from '../stays';
import { tourAreas, tourCats, tours } from '../tours-all';
import { spotAreas, spots } from '../spots-all';
import { rideCats, rides } from '../rides';
import { studies, studyAreas, studyCats } from '../study';
import { evAreas, events } from '../events';

export type Kind = 'bite' | 'stay' | 'tour' | 'spot' | 'event' | 'ride' | 'shop' | 'pass' | 'study';
export type ActKind = 'ask' | 'reserve' | 'buy' | 'call';

type Doc = {
  key: string; // kind:id, unique
  kind: Kind;
  title: T4;
  sub: T4;
  blurb: T4;
  img: string;
  href: string;
  price?: number;
  priceTo?: number;
  act?: { kind: ActKind; href: string };
  start?: string; end?: string; // events
  title4: string; // lower-cased titles in all languages
  text: string; // lower-cased searchable text in all languages
};

export type Card = {
  key: string; kind: Kind; title: string; sub: string; blurb: string; img: string; href: string;
  price?: number; priceTo?: number; act?: { kind: ActKind; href: string };
};

const LANGS: Lang[] = ['en', 'ko', 'ja', 'zh'];
const all = (...ts: (T4 | undefined)[]) => ts.filter(Boolean).flatMap((t) => LANGS.map((l) => tx(t!, l))).join(' ');
const t4 = (en: string, ko: string, ja?: string, zh?: string): T4 => ({ en, ko, ja: ja ?? en, zh: zh ?? en });
const img = (id: string) => (id.startsWith('http') ? id : photo(id, 500));
const cut = (t: T4, n = 140): T4 => Object.fromEntries(LANGS.map((l) => {
  const s = tx(t, l);
  return [l, s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s];
})) as T4;

function mk(d: Omit<Doc, 'key' | 'title4' | 'text'> & { id: string; extra?: string }): Doc {
  const { id, extra, ...rest } = d;
  return {
    ...rest,
    key: `${d.kind}:${id}`,
    title4: norm(all(d.title)),
    text: norm(`${all(d.title, d.sub, d.blurb)} ${extra ?? ''}`),
  };
}

export function norm(s: string) {
  return s.normalize('NFKC').toLowerCase().replace(/[’'`´]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

const zoneName = Object.fromEntries(zones.map((z) => [z.id, z.name]));
const tourAreaName = Object.fromEntries(tourAreas.map((a) => [a.id, a.name]));
const spotAreaName = Object.fromEntries(spotAreas.map((a) => [a.id, a.name]));

const kindWord: Record<Kind, string> = {
  bite: 'food restaurant eat 맛집 음식 식당 グルメ レストラン 美食 餐厅',
  stay: 'stay hotel hostel motel accommodation 숙소 호텔 모텔 ホテル 宿 酒店 住宿',
  tour: 'tour ticket activity 투어 체험 입장권 ツアー 体験 旅游 门票',
  spot: 'sight attraction place visit 명소 관광지 観光 名所 景点',
  event: 'festival event 축제 행사 イベント 祭り 节日 活动',
  ride: 'transport getting around 교통 이동 交通',
  study: 'study learn korean language school course class 한국어 어학당 어학연수 공부 수업 韓国語 語学堂 留学 韩语 语学堂 留学 学习',
  shop: 'shop gift souvenir 쇼핑 선물 기념품 お土産 ギフト 礼物 纪念品',
  pass: 'metro subway pass ticket 지하철 패스 정기권 地下鉄 パス 地铁 通票',
};

function build(): Doc[] {
  const out: Doc[] = [];
  for (const b of bites) out.push(mk({
    kind: 'bite', id: b.id, title: b.name, sub: t4(`${tx(biteCats[b.cat], 'en')} · ${tx(zoneName[b.zone], 'en')}`, `${tx(biteCats[b.cat], 'ko')} · ${tx(zoneName[b.zone], 'ko')}`, `${tx(biteCats[b.cat], 'ja')} · ${tx(zoneName[b.zone], 'ja')}`, `${tx(biteCats[b.cat], 'zh')} · ${tx(zoneName[b.zone], 'zh')}`),
    blurb: cut(b.summary), img: img(b.img), href: `/bite/${b.id}`, price: b.price[0], priceTo: b.price[1],
    act: { kind: 'ask', href: `/bite?ask=${b.id}` },
    extra: `${all(b.dish, b.area, b.tip)} ${b.ko} ${b.badges.join(' ')} ${kindWord.bite}`,
  }));
  for (const s of stays) out.push(mk({
    kind: 'stay', id: s.id, title: s.name, sub: t4(`${tx(stayKinds[s.kind], 'en')} · ${tx(s.area, 'en')}`, `${tx(stayKinds[s.kind], 'ko')} · ${tx(s.area, 'ko')}`, `${tx(stayKinds[s.kind], 'ja')} · ${tx(s.area, 'ja')}`, `${tx(stayKinds[s.kind], 'zh')} · ${tx(s.area, 'zh')}`),
    blurb: cut(s.summary), img: img(s.img), href: `/stay/${s.id}`, price: s.price.amt ? (s.price.cur === 'KRW' ? s.price.amt : Math.round(s.price.amt * 1320)) : undefined,
    act: { kind: 'reserve', href: `/stay?ask=${s.id}` },
    extra: `${all(s.near, ...s.features)} ${s.kind} ${kindWord.stay}`,
  }));
  for (const x of tours) out.push(mk({
    kind: 'tour', id: x.id, title: x.title,
    sub: t4(`${tx(tourCats[x.cat], 'en')} · ${tx(tourAreaName[x.area], 'en')}`, `${tx(tourCats[x.cat], 'ko')} · ${tx(tourAreaName[x.area], 'ko')}`, `${tx(tourCats[x.cat], 'ja')} · ${tx(tourAreaName[x.area], 'ja')}`, `${tx(tourCats[x.cat], 'zh')} · ${tx(tourAreaName[x.area], 'zh')}`),
    blurb: cut(x.summary), img: img(x.img), href: `/tours/${x.id}`, price: x.price,
    act: { kind: 'reserve', href: `/tours?ask=${x.id}` },
    extra: `${all(...x.highlights, x.duration, x.meet, ...(x.program ?? []))} ${x.place ?? ''} ${kindWord.tour}`,
  }));
  for (const s of spots) out.push(mk({
    kind: 'spot', id: s.id, title: s.name, sub: spotAreaName[s.area] ?? s.name,
    blurb: cut(s.line), img: img(s.img), href: `/local#${s.id}`,
    extra: `${all(s.about, s.hours, s.fee, s.how, s.tip)} ${s.ko} ${s.addr} ${s.moods.join(' ')} ${s.free ? 'free 무료' : ''} ${kindWord.spot}`,
  }));
  for (const r of rides) out.push(mk({
    kind: 'ride', id: r.id, title: r.name, sub: rideCats[r.cat], blurb: cut(r.sum), img: img(r.img), href: `/ride#${r.id}`,
    extra: `${all(r.board, r.fare, r.hours, r.tip, ...r.steps)} ${r.place ?? ''} ${r.cat} ${kindWord.ride}`,
  }));
  for (const e of events) out.push(mk({
    kind: 'event', id: e.id, title: e.title, sub: evAreas[e.area], blurb: cut(e.sum), img: img(e.img), href: `/events/${e.id}`,
    start: e.start, end: e.end,
    extra: `${all(e.place, e.hours, ...e.prog, e.tip)} ${e.ko ?? ''} ${kindWord.event}`,
  }));
  for (const x of studies) out.push(mk({
    kind: 'study', id: x.id, title: x.name,
    sub: t4(`${tx(studyCats[x.cat], 'en')} · ${tx(studyAreas[x.area], 'en')}`, `${tx(studyCats[x.cat], 'ko')} · ${tx(studyAreas[x.area], 'ko')}`, `${tx(studyCats[x.cat], 'ja')} · ${tx(studyAreas[x.area], 'ja')}`, `${tx(studyCats[x.cat], 'zh')} · ${tx(studyAreas[x.area], 'zh')}`),
    blurb: cut(x.sum), img: img(x.img), href: `/study#${x.id}`, price: x.feeKrw,
    act: { kind: 'ask', href: `/study?ask=${x.id}` },
    extra: `${all(x.who, x.length, x.fee)} ${x.ko} ${x.addr} ${x.cat} ${kindWord.study}`,
  }));
  return out;
}

let cache: Doc[] | null = null;
export const docs = () => (cache ??= build());

// Words that say which kind of page the person wants.
const intents: Record<Kind, string[]> = {
  bite: ['food', 'eat', 'restaurant', 'lunch', 'dinner', 'breakfast', 'brunch', 'cafe', 'coffee', 'dessert', 'vegan', 'vegetarian', 'seafood', 'gukbap', 'bulgogi', 'crab', 'bbq', 'noodle', 'hungry', '맛집', '먹', '음식', '식당', '점심', '저녁', '아침', '카페', '디저트', '비건', '국밥', '밀면', '회', '고기', 'グルメ', '食べ', 'レストラン', 'ランチ', 'ディナー', 'カフェ', '料理', '美食', '吃', '餐厅', '午餐', '晚餐', '咖啡', '小吃'],
  stay: ['stay', 'hotel', 'hostel', 'motel', 'sleep', 'room', 'accommodation', 'lodging', 'guesthouse', '숙소', '호텔', '모텔', '게스트하우스', '숙박', '잘 곳', '방', 'ホテル', '宿', '泊', 'ゲストハウス', '酒店', '住宿', '旅馆', '民宿', '住'],
  tour: ['tour', 'yacht', 'cruise', 'activity', 'ticket', 'experience', 'class', 'spa', 'day trip', '투어', '요트', '크루즈', '체험', '입장권', '클래스', '스파', 'ツアー', 'ヨット', 'クルーズ', '体験', 'チケット', '旅游', '游艇', '体验', '门票', '一日游'],
  spot: ['see', 'visit', 'sight', 'attraction', 'view', 'beach', 'temple', 'park', 'museum', 'walk', 'market', '명소', '관광', '구경', '볼거리', '가볼', '해변', '사찰', '절', '공원', '박물관', '시장', '산책', '観光', '名所', '見どころ', 'ビーチ', '寺', '公園', '市場', '景点', '观光', '海滩', '寺庙', '公园', '市场'],
  event: ['festival', 'event', 'show', 'concert', 'christmas', 'fireworks', 'drone', 'light', '축제', '행사', '공연', '크리스마스', '불꽃', '드론', '빛', 'イベント', '祭', 'フェス', 'クリスマス', '花火', '节', '活动', '演出', '圣诞', '烟花'],
  ride: ['taxi', 'bus', 'airport', 'train', 'ktx', 'transport', 'get to', 'how to go', 'getting around', 'tmoney', 't-money', '택시', '버스', '공항', '기차', '교통', '가는 법', '가는법', '티머니', 'タクシー', 'バス', '空港', '電車', '交通', '行き方', '出租车', '巴士', '公交', '机场', '火车', '怎么去'],
  shop: ['gift', 'souvenir', 'shop', 'buy', 'shopping', 'esim', 'sim', 'snack', 'cosmetic', '선물', '기념품', '쇼핑', '구매', '유심', '이심', '과자', '화장품', 'お土産', 'ギフト', '買', 'ショッピング', 'コスメ', '礼物', '纪念品', '购物', '买', '化妆品'],
  study: ['study', 'learn korean', 'korean class', 'korean course', 'language school', 'language course', 'topik', 'kiip', '한국어', '어학당', '어학연수', '한국어 공부', '한국어 수업', '사회통합', '韓国語', '語学堂', '語学留学', '韩语', '语学堂', '语言学校', '学韩语'],
  pass: ['metro', 'subway', 'pass', '지하철', '도시철도', '패스', '정기권', '1일권', '3일권', '地下鉄', 'パス', '一日券', '地铁', '通票', '日票'],
};

// Too common to help ranking.
const stop = new Set(['ulsan', 'busan', 'the', 'a', 'an', 'in', 'on', 'at', 'to', 'for', 'of', 'and', 'or', 'is', 'are', 'i', 'me', 'my', 'we', 'you', 'can', 'do', 'where', 'what', 'which', 'how', 'best', 'good', 'near', 'nearby', 'some', 'any', 'please', 'recommend', 'suggest', 'find', 'show', 'want', 'need', 'with', 'busan', 'korea', 'it', 'there', 'place', 'places', 'go',
  '부산', '울산', '추천', '추천해줘', '알려줘', '어디', '좋은', '곳', '있어', '있나요', '해줘', '주세요', '근처', '좀', '어떤', '뭐', '가고', '싶어',
  '釜山', '蔚山', 'おすすめ', 'どこ', '教えて', '近く', '推荐', '哪里', '附近', '请', '什么', '好']);

const cjk = /[\p{Script=Hangul}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u;
const josa = /(에서|으로|에게|까지|부터|이랑|하고|이나|은|는|이|가|을|를|에|의|도|로|와|과|랑)$/;

function terms(q: string) {
  const words = norm(q).split(' ').filter((w) => w && !stop.has(w));
  const full: string[] = [];
  const grams: string[] = [];
  for (let w of words) {
    if (cjk.test(w)) {
      if (/\p{Script=Hangul}/u.test(w) && w.length > 2) w = w.replace(josa, '');
      if (stop.has(w)) continue;
      full.push(w);
      if (w.length > 2) for (let i = 0; i < w.length - 1; i++) grams.push(w.slice(i, i + 2));
    } else if (w.length > 1) {
      full.push(w);
      if (w.length > 4 && w.endsWith('s')) full.push(w.slice(0, -1));
    }
  }
  return { full: [...new Set(full)], grams: [...new Set(grams)] };
}

export function wantedKinds(q: string): Kind[] {
  const s = ` ${q.normalize('NFKC').toLowerCase()} `;
  return (Object.keys(intents) as Kind[]).filter((k) => intents[k].some((w) => (cjk.test(w) ? s.includes(w) : new RegExp(`\\b${w}`).test(s))));
}

export function search(q: string, today: string, limit = 8) {
  const { full, grams } = terms(q);
  const want = wantedKinds(q);
  const scored: { d: Doc; s: number; hits: number }[] = [];
  for (const d of docs()) {
    let s = 0, hits = 0;
    for (const w of full) {
      if (d.title4.includes(w)) { s += 6; hits++; }
      else if (d.text.includes(w)) { s += 3; hits++; }
    }
    for (const g of grams) {
      if (d.title4.includes(g)) s += 1.5;
      else if (d.text.includes(g)) s += 0.6;
    }
    if (want.length) s = want.includes(d.kind) ? s * 1.4 + (hits ? 3 : 1) : s * 0.5;
    if (d.kind === 'event' && d.end && d.end < today) s *= 0.3; // finished events
    if (s > 0.9) scored.push({ d, s, hits });
  }
  scored.sort((a, b) => b.s - a.s);
  // Keep the list varied: at most 4 of one kind unless that kind was asked for.
  const per: Record<string, number> = {};
  const top: typeof scored = [];
  for (const x of scored) {
    const cap = want.includes(x.d.kind) ? limit : 4;
    if ((per[x.d.kind] ?? 0) >= cap) continue;
    per[x.d.kind] = (per[x.d.kind] ?? 0) + 1;
    top.push(x);
    if (top.length >= limit) break;
  }
  return { top, want, strong: top.length > 0 && top[0].hits > 0 && top[0].s >= 6 };
}

export function card(d: Doc, lang: Lang): Card {
  return { key: d.key, kind: d.kind, title: tx(d.title, lang), sub: tx(d.sub, lang), blurb: tx(d.blurb, lang), img: d.img, href: d.href, price: d.price, priceTo: d.priceTo, act: d.act };
}

export const docByKey = (key: string) => docs().find((d) => d.key === key);

// Short text about a record, for the language model.
export function brief(d: Doc, lang: Lang) {
  const price = d.price ? ` | ₩${d.price.toLocaleString('en')}${d.priceTo ? '–' + d.priceTo.toLocaleString('en') : ''}` : '';
  const when = d.start ? ` | ${d.start}~${d.end}` : '';
  const act = d.act ? ` | can ${d.act.kind} on site` : '';
  return `[${d.key}] ${tx(d.title, lang)} (${tx(d.title, 'en')}) | ${tx(d.sub, lang)} | ${tx(d.blurb, lang)}${price}${when}${act}`;
}
