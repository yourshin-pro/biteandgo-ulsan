// GO AI text in the four site languages (shared by the search box, answer panel and API).
import type { Lang } from '../i18n';
import type { ActKind, Kind } from './data';

type C = {
  label: string; ph: string; send: string; close: string; thinking: string; again: string; err: string;
  follow: string; view: string; act: Record<ActKind, string>; kinds: Record<Kind, string>;
  site: string; web: string; ai: string; webLinks: string; try: string; prompts: string[];
  found: (n: number, parts: string) => string; none: string; wiki: string; free: string; note: string;
};

export const gc: Record<Lang, C> = {
  en: {
    label: 'GO AI', ph: 'Ask GO AI: bulgogi in Eonyang, hotel in Samsan, how to get to Daewangam…', send: 'Ask', close: 'Close', thinking: 'GO AI is looking…', again: 'New question', err: 'Something went wrong. Please try again.',
    follow: 'Ask a follow-up…', view: 'View', act: { ask: 'Ask / reserve', reserve: 'Request booking', buy: 'Buy now', call: 'Call' },
    kinds: { bite: 'BITE', stay: 'STAY', tour: 'GO', spot: 'LOCAL', event: 'EVENT', ride: 'RIDE', shop: 'SHOP', pass: 'METRO PASS', study: 'STUDY' },
    site: 'From BITE & GO', web: 'From the web', ai: 'GO AI', webLinks: 'Search the web', try: 'Try asking',
    prompts: ['Best Eonyang bulgogi?', 'Hotel near Ilsan Beach', 'KTX station to downtown', 'Whale-watching cruise', 'Bamboo forest at night', 'Snow crab in Jeongja'],
    found: (n, parts) => `I found ${n} match${n > 1 ? 'es' : ''} on BITE & GO (${parts}). Open a card to see details, or book and buy right here.`,
    none: 'BITE & GO doesn’t have a page about that yet. Try the web links below.',
    wiki: 'Nothing on BITE & GO fits exactly, so here is what Wikipedia says:', free: 'Free', note: 'GO AI can make mistakes. Check times and prices before you go.',
  },
  ko: {
    label: 'GO AI', ph: 'GO AI에게 물어보세요: 언양불고기, 삼산 호텔, 대왕암 가는 법…', send: '묻기', close: '닫기', thinking: 'GO AI가 찾는 중…', again: '새 질문', err: '문제가 생겼어요. 다시 시도해 주세요.',
    follow: '이어서 물어보기…', view: '보기', act: { ask: '문의 / 예약', reserve: '예약 요청', buy: '바로 구매', call: '전화' },
    kinds: { bite: 'BITE', stay: 'STAY', tour: 'GO', spot: 'LOCAL', event: '축제', ride: 'RIDE', shop: 'SHOP', pass: '지하철 패스', study: 'STUDY' },
    site: 'BITE & GO에서 찾음', web: '웹에서 찾음', ai: 'GO AI', webLinks: '웹에서 더 찾기', try: '이렇게 물어보세요',
    prompts: ['언양불고기 맛집 어디?', '일산해수욕장 근처 숙소', 'KTX울산역에서 시내 가는 법', '고래바다여행선', '십리대숲 야경', '정자항 대게'],
    found: (n, parts) => `BITE & GO에서 ${n}개를 찾았어요 (${parts}). 카드를 눌러 자세히 보거나 바로 예약·구매할 수 있어요.`,
    none: '아직 BITE & GO에 그 정보가 없어요. 아래 링크로 웹에서 찾아보세요.',
    wiki: 'BITE & GO에 딱 맞는 정보가 없어서 위키백과 내용을 가져왔어요:', free: '무료', note: 'GO AI도 틀릴 수 있어요. 시간과 가격은 가기 전에 확인하세요.',
  },
  ja: {
    label: 'GO AI', ph: 'GO AIに質問：彦陽プルコギ、三山のホテル、大王岩への行き方…', send: '質問', close: '閉じる', thinking: 'GO AIが探しています…', again: '新しい質問', err: 'エラーが発生しました。もう一度お試しください。',
    follow: '続けて質問…', view: '詳細', act: { ask: '問い合わせ・予約', reserve: '予約リクエスト', buy: '今すぐ購入', call: '電話' },
    kinds: { bite: 'BITE', stay: 'STAY', tour: 'GO', spot: 'LOCAL', event: 'イベント', ride: 'RIDE', shop: 'SHOP', pass: '地下鉄パス', study: 'STUDY' },
    site: 'BITE & GOより', web: 'ウェブより', ai: 'GO AI', webLinks: 'ウェブで探す', try: 'こんな質問ができます',
    prompts: ['彦陽プルコギのおすすめは?', '日山海水浴場近くの宿', 'KTX蔚山駅から市内へ', 'クジラ観察クルーズ', '夜の十里竹林', '亭子港のズワイガニ'],
    found: (n, parts) => `BITE & GOで${n}件見つかりました(${parts})。カードを開いて詳細を見たり、そのまま予約・購入できます。`,
    none: 'BITE & GOにはまだその情報がありません。下のリンクからウェブで探してください。',
    wiki: 'BITE & GOにぴったりの情報がないため、Wikipediaの内容です:', free: '無料', note: 'GO AIは間違えることがあります。時間と料金は事前に確認してください。',
  },
  zh: {
    label: 'GO AI', ph: '问问GO AI：彦阳烤肉、三山酒店、怎么去大王岩…', send: '提问', close: '关闭', thinking: 'GO AI正在查找…', again: '新问题', err: '出错了，请再试一次。',
    follow: '继续提问…', view: '查看', act: { ask: '咨询 / 预订', reserve: '申请预订', buy: '立即购买', call: '电话' },
    kinds: { bite: 'BITE', stay: 'STAY', tour: 'GO', spot: 'LOCAL', event: '活动', ride: 'RIDE', shop: 'SHOP', pass: '地铁通票', study: 'STUDY' },
    site: '来自BITE & GO', web: '来自网络', ai: 'GO AI', webLinks: '在网上搜索', try: '可以这样问',
    prompts: ['彦阳烤肉哪家好?', '日山海滩附近住宿', 'KTX蔚山站到市区', '观鲸游船', '十里竹林夜景', '亭子港雪蟹'],
    found: (n, parts) => `在BITE & GO上找到${n}个结果（${parts}）。点开卡片查看详情，或直接预订、购买。`,
    none: 'BITE & GO上还没有相关信息。请通过下面的链接在网上搜索。',
    wiki: 'BITE & GO上没有完全匹配的信息，以下来自维基百科：', free: '免费', note: 'GO AI可能出错。出发前请确认时间和价格。',
  },
};
