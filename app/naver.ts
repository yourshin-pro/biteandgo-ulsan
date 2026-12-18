// Naver Map helpers. Link search needs no key; the embedded map uses the public Client ID only
// (NEXT_PUBLIC_NAVER_MAP_CLIENT_ID, NCP Maps "Dynamic Map"). Never put the client secret in client code.
import type { Lang } from './i18n';

export const naverKey = process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID || '';

/** Naver Map search link built from a Korean name like "할매국밥 (동구 범일동)". */
export function naverSearch(ko: string) {
  const [name, rest = ''] = ko.split(/\s*\(/);
  const p = rest.replace(/\).*/, '').split(',')[0].trim().split(/\s+/).filter(Boolean);
  const where = p.find((w) => /[동면읍리]$/.test(w) && !/\d/.test(w)) ?? p.find((w) => /[구군]$/.test(w)) ?? (p[0] && !/\d/.test(p[0]) ? p[0] : '');
  return 'https://map.naver.com/p/search/' + encodeURIComponent(['울산', where, name.replace(/^울산\s+/, '').trim()].filter(Boolean).join(' '));
}

export const mapCopy: Record<Lang, { open: string; title: string; lead: string; fail: string; loading: string; details: string }> = {
  en: { open: 'Open in Naver Map', title: 'See them on the map', lead: 'Pins follow the area and food filters. Tap a pin, then open Naver Map for directions.', fail: 'The map could not load right now. Every place still has a Naver Map button.', loading: 'Loading map…', details: 'Details' },
  ko: { open: '네이버 지도에서 보기', title: '지도로 보기', lead: '지역·음식 필터에 맞춰 핀이 바뀌어요. 핀을 누르고 네이버 지도에서 길찾기를 하세요.', fail: '지금은 지도를 불러오지 못했어요. 각 맛집의 네이버 지도 버튼은 그대로 쓸 수 있어요.', loading: '지도 불러오는 중…', details: '자세히' },
  ja: { open: 'NAVER地図で見る', title: '地図で見る', lead: 'エリアと料理の絞り込みに合わせてピンが変わります。ピンをタップしてNAVER地図でルート検索を。', fail: '現在地図を読み込めません。各店のNAVER地図ボタンはご利用いただけます。', loading: '地図を読み込み中…', details: '詳しく' },
  zh: { open: '在NAVER地图中查看', title: '在地图上查看', lead: '图钉会随区域和美食筛选变化。点图钉后可在NAVER地图中导航。', fail: '地图暂时无法加载。每家店的NAVER地图按钮仍可使用。', loading: '地图加载中…', details: '详情' },
};

type GoMap = { title: string; lead: string; program: string; allAreas: string; areaL: string; count: (n: number, a: number) => string; n: (n: number) => string; none: string };
export const goMapCopy: Record<Lang, GoMap> = {
  en: { title: 'Meeting points on the map', lead: 'Pins show where each tour or ticket starts. Pickup and multi-stop tours have no pin.', program: 'Programme', allAreas: 'All areas', areaL: 'Area', count: (n, a) => `${n} tours & tickets in ${a} areas`, n: (n) => `${n}`, none: 'Nothing here yet. Try another filter.' },
  ko: { title: '만나는 곳 지도', lead: '핀은 투어·입장권의 시작 장소예요. 픽업·여러 지역을 도는 투어는 핀이 없어요.', program: '프로그램', allAreas: '전체 지역', areaL: '지역', count: (n, a) => `${a}개 지역 · 투어·입장권 ${n}개`, n: (n) => `${n}개`, none: '조건에 맞는 투어가 없어요. 다른 필터를 눌러 보세요.' },
  ja: { title: '集合場所マップ', lead: 'ピンはツアーや入場券の開始場所です。送迎・複数エリアのツアーにはピンがありません。', program: 'プログラム', allAreas: '全エリア', areaL: 'エリア', count: (n, a) => `${a}エリア・ツアーと入場券${n}件`, n: (n) => `${n}件`, none: '該当するツアーがありません。別の条件をお試しください。' },
  zh: { title: '集合地点地图', lead: '图钉为各项目的起点。接送或多地行程没有图钉。', program: '行程', allAreas: '全部区域', areaL: '区域', count: (n, a) => `${a}个区域 · ${n}个项目`, n: (n) => `${n}个`, none: '暂无符合条件的项目，请换个筛选。' },
};
