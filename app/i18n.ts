export type Lang = 'en' | 'ko' | 'ja' | 'zh';
export type Vertical = 'bite' | 'go' | 'stay';

export const langs: { id: Lang; short: string; name: string }[] = [
  { id: 'en', short: 'EN', name: 'English' },
  { id: 'ko', short: '한', name: '한국어' },
  { id: 'ja', short: '日', name: '日本語' },
  { id: 'zh', short: '中', name: '简体中文' },
];

const en = {
  nav: { bite: 'BITE', go: 'GO', stay: 'STAY', ai: 'GO AI', partners: 'For partners', signin: 'Sign in' },
  hero: {
    kicker: 'Ulsan · 울산 · 蔚山',
    title: ['Ulsan,', 'the local way.'],
    lead: 'Watch whales off Jangsaengpo, walk the bamboo forest on the Taehwa River and catch mainland Korea’s first sunrise at Ganjeolgot. Every page is in English, Korean, Japanese and Chinese.',
    tabs: { bite: 'Eat', go: 'Do', stay: 'Stay' },
    placeholder: { bite: 'Eonyang bulgogi, snow crab, night market…', go: 'Whale cruise, Alps hike, petroglyphs…', stay: 'Samsan, Ilsan Beach, KTX Ulsan…' },
    search: 'Go',
  },
  ticker: ['Eonyang bulgogi', 'Daewangam', 'Sipri bamboo forest', 'Whale cruise', 'Jeongja snow crab', 'Ganjeolgot sunrise', 'Yeongnam Alps', 'Night market'],
  tiles: {
    bite: { t: 'BITE', d: 'Local food', n: '44 local spots' },
    go: { t: 'GO', d: 'Tours & tickets', n: '11 tours' },
    stay: { t: 'STAY', d: 'Stays', n: '25 stays' },
  },
  now: { t: 'Right now in Ulsan', more: 'See all' },
  ai: {
    t: 'Not sure? Ask GO AI.',
    d: 'Tell it your taste and your time. It plans with real places in Ulsan.',
    q: 'One day in Ulsan, I love the sea and good beef. Ideas?',
    a: 'Morning walk through the pines to Daewangam, seaweed soup by Ilsan Beach, the whale village at Jangsaengpo after lunch, then Eonyang bulgogi and the lit bamboo forest at night. Want the whale cruise sailing times too?',
    prompts: ['Rainy day in Ulsan', 'Best Eonyang bulgogi', 'Whale-watching cruise'],
    soon: 'Coming soon',
  },
  tips: {
    t: 'Ulsan cheat sheet',
    items: [
      { k: 'Maps', v: 'Use Naver Map or Kakao Map. Google Maps walking and transit directions are limited in Korea.' },
      { k: 'KTX is out of town', v: 'KTX Ulsan Station is 30–40 min from downtown. Take a 5000-series limousine bus (₩3,900) or a taxi.' },
      { k: 'Sights are spread out', v: 'River, coast and mountains are far apart. Plan one area a day, and use taxis for Ganjeolgot and the Alps.' },
      { k: 'Help 24/7', v: 'Call 1330, the Korea Travel Hotline, for help in English, Japanese or Chinese.' },
    ],
  },
  partners: { t: 'Run a restaurant, tour or stay in Ulsan?', d: 'Get a multilingual page, QR menu and bookings from travellers.', cta: 'Become a partner' },
  footer: { tagline: 'AI local travel platform for Ulsan, part of BITE & GO.', about: 'About', help: 'Help', terms: 'Terms', privacy: 'Privacy', photos: 'Photos from Unsplash, for preview only' },
};

type Dict = typeof en;

const ko: Dict = {
  nav: { bite: 'BITE', go: 'GO', stay: 'STAY', ai: 'GO AI', partners: '파트너 센터', signin: '로그인' },
  hero: {
    kicker: 'Ulsan · 울산 · 蔚山',
    title: ['울산을,', '현지인처럼.'],
    lead: '장생포 앞바다에서 고래를 보고, 태화강 십리대숲을 걷고, 간절곶에서 육지 첫 해돋이를 맞아요. 모든 페이지를 영어·일본어·중국어로도 볼 수 있어요.',
    tabs: { bite: '먹기', go: '놀기', stay: '자기' },
    placeholder: { bite: '언양불고기, 대게, 야시장…', go: '고래바다여행선, 영남알프스, 암각화…', stay: '삼산, 일산해수욕장, KTX울산역…' },
    search: '찾기',
  },
  ticker: ['언양불고기', '대왕암', '십리대숲', '고래바다여행선', '정자항 대게', '간절곶 해돋이', '영남알프스', '큰애기 야시장'],
  tiles: {
    bite: { t: 'BITE', d: '현지 맛집', n: '맛집 44곳' },
    go: { t: 'GO', d: '투어·입장권', n: '투어 11개' },
    stay: { t: 'STAY', d: '숙소', n: '숙소 25곳' },
  },
  now: { t: '지금 울산에서', more: '전체 보기' },
  ai: {
    t: '고민될 땐 GO AI에게.',
    d: '취향과 시간만 말하면 울산의 실제 장소로 일정을 짜 줘요.',
    q: '울산에 하루, 바다랑 맛있는 고기 좋아해요. 추천해 줘요!',
    a: '아침엔 송림 따라 대왕암 산책, 일산해수욕장 앞 미역국, 점심 후엔 장생포 고래마을, 저녁엔 언양불고기 먹고 불 켜진 십리대숲까지. 고래바다여행선 운항 시간도 알려 드릴까요?',
    prompts: ['비 오는 날 울산', '언양불고기 맛집', '고래바다여행선'],
    soon: '곧 오픈',
  },
  tips: {
    t: '울산 여행 꿀팁',
    items: [
      { k: '지도', v: '네이버지도나 카카오맵을 쓰세요. 구글 지도는 한국에서 길찾기가 제한적이에요.' },
      { k: 'KTX역은 시외곽', v: 'KTX울산역은 시내에서 30~40분. 5000번대 리무진(3,900원)이나 택시를 타세요.' },
      { k: '명소가 넓게 퍼져 있어요', v: '강, 바다, 산이 멀리 떨어져 있어요. 하루 한 지역씩, 간절곶·영남알프스는 택시가 편해요.' },
      { k: '24시간 도움', v: '관광통역안내 1330에 전화하면 영어·일본어·중국어로 도와줘요.' },
    ],
  },
  partners: { t: '울산에서 식당, 투어, 숙소를 운영하시나요?', d: '다국어 페이지와 QR 메뉴판을 만들고, 외국인 여행자 예약 문의를 받아요.', cta: '파트너 신청' },
  footer: { tagline: '울산 AI 로컬 여행 플랫폼 · BITE & GO', about: '회사 소개', help: '고객센터', terms: '이용약관', privacy: '개인정보처리방침', photos: '사진: Unsplash (미리보기용)' },
};

const ja: Dict = {
  nav: { bite: 'BITE', go: 'GO', stay: 'STAY', ai: 'GO AI', partners: 'パートナー', signin: 'ログイン' },
  hero: {
    kicker: 'Ulsan · 울산 · 蔚山',
    title: ['蔚山を、', '地元流に。'],
    lead: '長生浦の沖でクジラを見て、太和江の十里竹林を歩き、艮絶串で本土一番の日の出を迎える。すべてのページを日本語・英語・中国語で読めます。',
    tabs: { bite: '食べる', go: '遊ぶ', stay: '泊まる' },
    placeholder: { bite: '彦陽プルコギ、ズワイガニ、夜市…', go: 'クジラ観察船、アルプス、岩刻画…', stay: '三山、日山海水浴場、KTX蔚山駅…' },
    search: '検索',
  },
  ticker: ['彦陽プルコギ', '大王岩', '十里竹林', 'クジラ観察船', '亭子港のカニ', '艮絶串の日の出', '嶺南アルプス', '夜市'],
  tiles: {
    bite: { t: 'BITE', d: '地元グルメ', n: '44軒' },
    go: { t: 'GO', d: 'ツアー・入場券', n: '11件' },
    stay: { t: 'STAY', d: '宿泊', n: '25軒' },
  },
  now: { t: 'いまの蔚山', more: 'すべて見る' },
  ai: {
    t: '迷ったらGO AIへ。',
    d: '好みと時間を伝えれば、蔚山の実在の場所でプランを作ります。',
    q: '蔚山に1日だけ。海とおいしい牛肉が好きです。おすすめは?',
    a: '朝は松林を抜けて大王岩へ、日山海水浴場でわかめスープ、午後は長生浦のクジラ村、夜は彦陽プルコギとライトアップされた十里竹林。クジラ観察船の運航時間もお調べしましょうか?',
    prompts: ['雨の日の蔚山', '彦陽プルコギの名店', 'クジラ観察クルーズ'],
    soon: '近日公開',
  },
  tips: {
    t: '蔚山旅のヒント',
    items: [
      { k: '地図', v: 'NAVER地図かカカオマップを。Googleマップは韓国ではルート案内が限定的です。' },
      { k: 'KTX駅は郊外', v: 'KTX蔚山駅は市内から30〜40分。5000番台のリムジン(3,900ウォン)かタクシーで。' },
      { k: '名所は広範囲', v: '川・海・山が離れています。1日1エリアで、艮絶串やアルプスはタクシーが便利。' },
      { k: '24時間サポート', v: '観光案内1330に電話すれば英語・日本語・中国語で対応します。' },
    ],
  },
  partners: { t: '蔚山で飲食店・ツアー・宿を運営していますか?', d: '多言語ページ、QRメニュー、旅行者からの予約をまとめて。', cta: 'パートナー登録' },
  footer: { tagline: '蔚山のAIローカル旅行プラットフォーム・BITE & GO', about: '会社概要', help: 'ヘルプ', terms: '利用規約', privacy: 'プライバシー', photos: '写真:Unsplash(プレビュー用)' },
};

const zh: Dict = {
  nav: { bite: 'BITE', go: 'GO', stay: 'STAY', ai: 'GO AI', partners: '合作商家', signin: '登录' },
  hero: {
    kicker: 'Ulsan · 울산 · 蔚山',
    title: ['蔚山,', '像本地人一样玩。'],
    lead: '在长生浦海上看鲸鱼，走太和江十里竹林，在艮绝串迎接韩国本土第一缕日出。每个页面都有中文、英文和日文版。',
    tabs: { bite: '吃', go: '玩', stay: '住' },
    placeholder: { bite: '彦阳烤肉、雪蟹、夜市…', go: '观鲸游船、阿尔卑斯、岩画…', stay: '三山、日山海滩、KTX蔚山站…' },
    search: '搜索',
  },
  ticker: ['彦阳烤肉', '大王岩', '十里竹林', '观鲸游船', '亭子港雪蟹', '艮绝串日出', '岭南阿尔卑斯', '夜市'],
  tiles: {
    bite: { t: 'BITE', d: '本地美食', n: '44家' },
    go: { t: 'GO', d: '行程·门票', n: '11项' },
    stay: { t: 'STAY', d: '住宿', n: '25家' },
  },
  now: { t: '现在的蔚山', more: '查看全部' },
  ai: {
    t: '拿不定主意?问GO AI。',
    d: '说出你的喜好和时间，它会用蔚山真实的地点帮你规划。',
    q: '在蔚山只有一天，喜欢大海和好吃的牛肉，有什么推荐?',
    a: '早上穿过松林走到大王岩，在日山海滩喝海带汤，午后去长生浦鲸鱼村，晚上吃彦阳烤肉再去看亮灯的十里竹林。要帮你查观鲸游船的开船时间吗?',
    prompts: ['下雨天的蔚山', '彦阳烤肉推荐', '观鲸游船'],
    soon: '即将推出',
  },
  tips: {
    t: '蔚山旅行小贴士',
    items: [
      { k: '地图', v: '请用NAVER地图或KakaoMap，谷歌地图在韩国导航功能有限。' },
      { k: 'KTX站在郊外', v: 'KTX蔚山站离市区30–40分钟，可乘5000路系列机场巴士(3,900韩元)或打车。' },
      { k: '景点分散', v: '河、海、山相距较远，一天一个区域，艮绝串和阿尔卑斯建议打车。' },
      { k: '24小时帮助', v: '拨打1330旅游热线，可用英语、日语、中文咨询。' },
    ],
  },
  partners: { t: '在蔚山经营餐厅、旅游项目或住宿?', d: '多语言页面、二维码菜单和游客预订，一站搞定。', cta: '成为合作商家' },
  footer: { tagline: '蔚山AI本地旅行平台 · BITE & GO', about: '关于我们', help: '帮助', terms: '条款', privacy: '隐私', photos: '图片来自Unsplash，仅供预览' },
};

export const dict: Record<Lang, Dict> = { en, ko, ja, zh };

// Free Unsplash photos (unsplash.com license), used as mood images for the preview.
export const photo = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

export const photos = {
  hero: 'photo-1602227019790-94cf15ae215e',
  bite: 'photo-1761303506087-9788d0a98e87',
  go: 'photo-1568430462989-44163eb1752f',
  stay: 'photo-1776876648949-63ccabf63b10',
  ai: 'photo-1638591751482-1a7d27fcea15',
};
