// ULSAN BITE 30 (Dec 2026): real Ulsan places, picked from the district tourism sites (Jung-gu, Nam-gu, Dong-gu, Buk-gu
// "맛집" lists) and long-running local favourites in travel guides. Candidates only, not partners.
// Prices are rough per-person estimates for the signature order; check the menu on the day.
import type { T4 } from './tx';

type S = [string, string, string, string]; // en, ko, ja, zh
const L = (a: S): T4 => ({ en: a[0], ko: a[1], ja: a[2], zh: a[3] });

export type BiteCat = 'soup' | 'noodle' | 'bbq' | 'sea' | 'hansik' | 'street' | 'global' | 'cafe' | 'veg';
export type Zone = 'nam' | 'jung' | 'dong' | 'buk' | 'ulju';
export type Badge = 'michelin' | 'locals' | 'solo' | 'veg' | 'market' | 'night' | 'heritage';
export type Phrase = { ko: string; roman: string; en: string; ja?: string; zh?: string };

export type Bite = {
  id: string; cat: BiteCat; zone: Zone; img: string;
  name: T4; ko: string; area: T4; dish: T4; summary: T4; tip: T4;
  badges: Badge[]; band: 1 | 2 | 3; price: [number, number]; order: Phrase;
};

export const biteCats: Record<BiteCat, T4> = {
  soup: L(['Soups & stews', '국밥·탕', 'スープ・鍋', '汤·炖菜']),
  noodle: L(['Noodles & dumplings', '면·만두', '麺・餃子', '面·饺子']),
  bbq: L(['Meat & BBQ', '고기', '肉・焼肉', '肉·烤肉']),
  sea: L(['Seafood & markets', '해산물·시장', '海鮮・市場', '海鲜·市场']),
  hansik: L(['Korean set meals', '한식 밥상', '韓定食', '韩式套餐']),
  street: L(['Street food & night market', '길거리·야시장', '屋台・夜市', '街头小吃·夜市']),
  global: L(['World flavours', '세계 음식', '各国料理', '各国料理']),
  cafe: L(['Cafés & bakeries', '카페·베이커리', 'カフェ・ベーカリー', '咖啡·面包']),
  veg: L(['Vegan', '비건', 'ヴィーガン', '纯素']),
};

export const badgeText: Record<Badge, T4> = {
  michelin: L(['Guide pick', '가이드 추천', 'ガイド推薦', '指南推荐']),
  locals: L(["Locals' pick", '현지인 단골', '地元の常連店', '本地人常去']),
  solo: L(['Solo-friendly', '혼밥 OK', '一人でもOK', '一人用餐OK']),
  veg: L(['Vegan', '비건', 'ヴィーガン', '纯素']),
  market: L(['Market food', '시장 음식', '市場グルメ', '市场美食']),
  night: L(['Open late', '밤에 가기 좋음', '夜遅くまで', '营业到很晚']),
  heritage: L(['Old-school', '노포', '老舗', '老字号']),
};

export const zones: { id: Zone; name: T4 }[] = [
  { id: 'nam', name: L(['Nam-gu: Samsan, Dal-dong & Jangsaengpo', '남구: 삼산·달동·장생포', '南区：三山・達洞・長生浦', '南区：三山·达洞·长生浦']) },
  { id: 'jung', name: L(['Jung-gu: Seongnam-dong & Taehwa River', '중구: 성남동·태화강', '中区：城南洞・太和江', '中区：城南洞·太和江']) },
  { id: 'dong', name: L(['Dong-gu: Ilsan Beach & Bangeojin', '동구: 일산해수욕장·방어진', '東区：日山海水浴場・方魚津', '东区：日山海水浴场·方鱼津']) },
  { id: 'buk', name: L(['Buk-gu: Jeongja & Gangdong coast', '북구: 정자·강동 해안', '北区：亭子・江東海岸', '北区：亭子·江东海岸']) },
  { id: 'ulju', name: L(['Ulju-gun: Eonyang & around', '울주군: 언양·범서', '蔚州郡：彦陽・凡西', '蔚州郡：彦阳·凡西']) },
];

type O = [string, string, string, string, string]; // ko, roman, en, ja, zh
const m = (
  id: string, zone: Zone, cat: BiteCat, img: string, band: 1 | 2 | 3, price: [number, number], badges: Badge[],
  name: S, ko: string, area: S, dish: S, summary: S, tip: S, order: O,
): Bite => ({
  id, zone, cat, img: `photo-${img}`, band, price, badges,
  name: L(name), ko, area: L(area), dish: L(dish), summary: L(summary), tip: L(tip),
  order: { ko: order[0], roman: order[1], en: order[2], ja: order[3], zh: order[4] },
});

const TWO: S = ['Grills are usually ordered for two or more people.', '고기는 보통 2인분부터 주문해요.', '焼き物は通常2人前から注文します。', '烤肉一般两人份起点。'];
const QUEUE: S = ['Expect a queue at peak times. Put your name on the waiting list and look around nearby.', '피크 시간엔 줄이 있어요. 대기 명단에 이름을 올리고 근처를 둘러보세요.', 'ピーク時は行列。順番待ちリストに名前を書いて近くを散策しましょう。', '高峰时段要排队，先登记等位再去附近逛逛。'];
const MARKET: S = ['Point and ask the price first. Many stalls prefer cash.', '손으로 가리키고 가격부터 물어보세요. 현금을 선호하는 가게가 많아요.', '指さしてまず値段を聞きましょう。現金のみの店も多いです。', '先指着问价格，很多摊位更喜欢现金。'];
const WEIGHT: S = ['Seafood is priced by weight and changes daily. Ask the price per kg before they weigh it.', '해산물은 무게로 값을 매기고 매일 달라요. 달기 전에 kg당 가격을 먼저 물어보세요.', '海鮮は量り売りで毎日値段が変わります。量る前にkg単価を確認。', '海鲜按重量计价且每天不同，称重前先问每公斤价格。'];
const BREAK: S = ['Many places close for a break between lunch and dinner (around 3–5 pm).', '점심과 저녁 사이(대략 15~17시)에 브레이크 타임이 있는 곳이 많아요.', '昼と夜の間(15〜17時頃)は休憩時間の店が多いです。', '很多店午晚餐之间(约15–17点)休息。'];
const LATE: S = ['Busiest after 8 pm on weekends. Go early for a table.', '주말 저녁 8시 이후 가장 붐벼요. 일찍 가면 자리 잡기 쉬워요.', '週末20時以降が一番混みます。早めに行くと席を取りやすいです。', '周末晚上8点后最忙，早点去更容易有座。'];

const BULGOGI: O = ['언양불고기 2인분 주세요', 'eonyang bulgogi i-inbun juseyo', 'Eonyang bulgogi for two, please', '彦陽プルコギを2人前ください', '请给我两人份彦阳烤肉'];
const BEEF: O = ['한우 모둠 2인분 주세요', 'hanu modum i-inbun juseyo', 'Assorted Korean beef for two, please', '韓牛の盛り合わせを2人前ください', '请给我两人份韩牛拼盘'];
const PORK: O = ['삼겹살 2인분 주세요', 'samgyeopsal i-inbun juseyo', 'Pork belly for two, please', 'サムギョプサルを2人前ください', '请给我两人份五花肉'];
const REC: O = ['추천 메뉴가 뭐예요?', 'chucheon menyu-ga mwoyeyo?', 'What do you recommend?', 'おすすめは何ですか？', '有什么推荐的？'];
const HOWMUCH: O = ['이거 얼마예요?', 'igeo eolmayeyo?', 'How much is this?', 'これはいくらですか？', '这个多少钱？'];
const SUSHI: O = ['오늘의 초밥 세트 주세요', 'oneurui chobap seteu juseyo', "Today's sushi set, please", '本日の寿司セットをください', '请给我今日寿司套餐'];
const COFFEE: O = ['아메리카노 한 잔 주세요', 'amerikano han jan juseyo', 'One Americano, please', 'アメリカーノを一杯ください', '请给我一杯美式咖啡'];

export const bites: Bite[] = [
  // ── Nam-gu ──
  m('hamyangjip', 'nam', 'hansik', '1590301157890-4810ed352733', 2, [13000, 35000], ['heritage', 'locals'],
    ['Hamyangjip', '함양집', '咸陽家(ハミャンジプ)', '咸阳家'], '함양집 (남구 중앙로208번길 12)',
    ['Sinjeong-dong, Nam-gu', '남구 신정동', '南区・新亭洞', '南区·新亭洞'],
    ['Yukhoe bibimbap and raw-beef mulhoe', '육회비빔밥·한우물회', 'ユッケビビンバ・韓牛ムルフェ', '生拌牛肉拌饭·韩牛冷汤'],
    ['An old-school Ulsan institution for bibimbap topped with fresh raw beef, plus smoky grilled bulgogi and a cold raw-beef soup in summer.', '육회를 올린 비빔밥으로 오래 사랑받은 울산 노포. 불향 나는 석쇠불고기와 여름 한우물회도 유명해요.', '新鮮なユッケをのせたビビンバで長く愛される蔚山の老舗。炭火プルコギや夏の韓牛ムルフェも人気。', '以生拌牛肉拌饭闻名的蔚山老店，炭烤烤肉和夏季韩牛冷汤也很受欢迎。'],
    ['Open 11:00–21:00 with a break 16:00–17:00.', '11:00~21:00 영업, 16:00~17:00 브레이크 타임.', '11:00〜21:00、16:00〜17:00は休憩。', '11:00–21:00营业，16:00–17:00休息。'],
    ['육회비빔밥 하나 주세요', 'yukhoe bibimbap hana juseyo', 'One raw-beef bibimbap, please', 'ユッケビビンバを一つください', '请给我一份生拌牛肉拌饭']),
  m('gyeongbokgung-samsan', 'nam', 'bbq', '1709433421859-2ecb831b6eb3', 3, [35000, 70000], ['locals'],
    ['Gyeongbokgung (Samsan)', '경복궁 삼산점', '景福宮 三山店', '景福宫 三山店'], '경복궁 (남구 산업로 595)',
    ['Samsan-dong, Nam-gu', '남구 삼산동', '南区・三山洞', '南区·三山洞'],
    ['Marinated beef galbi and Korean set course', '양념갈비·한정식', '味付けカルビ・韓定食', '调味牛排骨·韩定食'],
    ['A big, polished galbi house in the Samsan hotel district. Good for a family dinner or your one splurge night.', '삼산 호텔 거리의 큼직하고 깔끔한 갈비집. 가족 식사나 한 번쯤 근사한 저녁에 좋아요.', '三山のホテル街にある広くきれいなカルビ店。家族の食事やちょっと贅沢な夜に。', '位于三山酒店区的大型排骨馆，适合家庭聚餐或犒劳自己。'],
    BREAK, BEEF),
  m('sangsikdang', 'nam', 'bbq', '1772498181580-068f0744ad17', 3, [30000, 60000], ['locals', 'night'],
    ['Sangsikdang', '상식당', 'サンシクタン', '上食堂'], '상식당 (남구 달삼로 41, 2층)',
    ['Dal-dong, Nam-gu', '남구 달동', '南区・達洞', '南区·达洞'],
    ['Korean beef cuts grilled at the table', '한우 특수부위 구이', '韓牛の希少部位焼き', '韩牛特殊部位烤肉'],
    ['On Nam-gu’s own restaurant list: well-marbled hanwoo cuts grilled for you, in a modern upstairs room.', '남구청 맛집 목록에 오른 집. 2층 모던한 공간에서 마블링 좋은 한우를 구워줘요.', '南区の推薦店リストに載る店。2階のモダンな空間で霜降り韓牛を焼いてくれます。', '入选南区美食名单。二楼现代风空间，店员帮你烤雪花韩牛。'],
    TWO, BEEF),
  m('eonyang-bulgogi-samsan', 'nam', 'bbq', '1773903447504-7408156f5502', 2, [20000, 35000], ['locals'],
    ['Ulsan Eonyang Bulgogi (Samsan)', '울산언양불고기', '蔚山彦陽プルコギ', '蔚山彦阳烤肉'], '울산언양불고기 (남구 월평로 205)',
    ['Samsan-dong, Nam-gu', '남구 삼산동', '南区・三山洞', '南区·三山洞'],
    ['Eonyang-style grilled bulgogi', '언양식 석쇠불고기', '彦陽式網焼きプルコギ', '彦阳式炭烤烤肉'],
    ['Ulsan’s signature thin beef patties grilled over charcoal, in town so you don’t have to drive to Eonyang.', '울산 대표 음식 언양불고기를 시내에서. 언양까지 가지 않아도 숯불 석쇠 맛을 볼 수 있어요.', '蔚山名物の彦陽プルコギを市内で。彦陽まで行かずに炭火の網焼きを味わえます。', '在市区就能吃到蔚山招牌彦阳烤肉，不必专程去彦阳。'],
    TWO, BULGOGI),
  m('mijin-gopchang', 'nam', 'bbq', '1759150595639-d128196ab6b3', 2, [18000, 30000], ['locals', 'night'],
    ['Mijin Dol-gopchang', '미진돌곱창', 'ミジン石コプチャン', '美真石烤牛肠'], '미진돌곱창 (남구 남산로26번길 10)',
    ['Mugeo-dong, Nam-gu', '남구 무거동', '南区・無去洞', '南区·无去洞'],
    ['Beef tripe grilled on a stone plate', '돌판 소곱창', '石板焼きの牛ホルモン', '石板烤牛小肠'],
    ['A Nam-gu favourite for chewy, crispy beef gopchang on a hot stone, finished with fried rice in the same pan.', '남구청이 꼽은 곱창집. 뜨거운 돌판에 쫄깃바삭한 소곱창, 마무리는 볶음밥.', '南区推薦のコプチャン店。熱い石板で牛ホルモンを焼き、締めはポックンパ。', '南区推荐的牛肠店，热石板上烤得外脆里嫩，最后炒饭收尾。'],
    TWO, ['소곱창 2인분 주세요', 'so-gopchang i-inbun juseyo', 'Beef tripe for two, please', '牛コプチャンを2人前ください', '请给我两人份牛小肠']),
  m('brother-gogi', 'nam', 'bbq', '1780082755456-3a72460270ea', 2, [16000, 28000], ['locals', 'night'],
    ['Brother Gogijip', '부라더고깃집', 'ブラザー焼肉店', '兄弟烤肉店'], '부라더고깃집 (남구 달삼로 57)',
    ['Dal-dong, Nam-gu', '남구 달동', '南区・達洞', '南区·达洞'],
    ['Thick pork cuts over charcoal', '숯불 돼지고기', '炭火の豚焼肉', '炭火烤猪肉'],
    ['A lively Dal-dong pork BBQ spot from the Nam-gu restaurant list. Staff grill thick cuts for you.', '남구청 맛집 목록의 달동 돼지고기집. 두툼한 고기를 직원이 구워줘요.', '南区の推薦リストにある達洞の豚焼肉店。厚切り肉をスタッフが焼いてくれます。', '南区美食名单上的达洞烤猪肉店，店员帮你烤厚切肉。'],
    TWO, PORK),
  m('74-jokbal', 'nam', 'bbq', '1709433420612-8cad609df914', 2, [30000, 45000], ['locals', 'night'],
    ['74 Jokbal', '74족발', '74チョッパル', '74猪蹄'], '74족발 (남구 돋질로 324)',
    ['Samsan-dong, Nam-gu', '남구 삼산동', '南区・三山洞', '南区·三山洞'],
    ['Braised pig’s trotters, sliced', '족발', 'チョッパル(豚足)', '酱猪蹄'],
    ['Soft, glossy braised trotters sliced to share with a beer. A Nam-gu list pick that also does takeaway.', '야들야들 윤기 나는 족발을 맥주와 나눠 먹기 좋아요. 남구청 추천, 포장도 돼요.', 'つやつやで柔らかい豚足をビールと一緒に。南区推薦、テイクアウトも可能。', '软糯油亮的猪蹄配啤酒正好。南区推荐，可外带。'],
    LATE, ['족발 소자 하나 주세요', 'jokbal soja hana juseyo', 'One small jokbal, please', 'チョッパルの小を一つください', '请给我一份小份猪蹄']),
  m('bujohwa-soop', 'nam', 'global', '1771384552858-feb0574f958d', 2, [18000, 40000], ['solo'],
    ['Bujohwa Soop', '부조화숲', 'プジョファスプ', '不协调森林'], '부조화숲 (남구 남부순환도로627번길 7)',
    ['Sinjeong-dong, Nam-gu', '남구 신정동', '南区・新亭洞', '南区·新亭洞'],
    ['Gnocchi and steak', '뇨끼·스테이크', 'ニョッキ・ステーキ', '意式团子·牛排'],
    ['A cosy Western bistro on Nam-gu’s list for when you want a break from Korean food: gnocchi, steak, wine.', '한식이 잠시 쉬고 싶을 때 좋은 남구청 추천 양식 비스트로. 뇨끼, 스테이크, 와인.', '韓国料理を一休みしたい時に。南区推薦の洋食ビストロでニョッキやステーキを。', '想换换口味时的好选择：南区推荐的西餐小馆，意式团子、牛排和葡萄酒。'],
    BREAK, REC),
  m('sushi-sendong', 'nam', 'sea', '1532347231146-80afc9e3df2b', 2, [15000, 30000], ['solo'],
    ['Sushi Sendong', '스시센동', '寿司センドン', '寿司鲜丼'], '스시센동 (남구 신정로37번길 31-1)',
    ['Dal-dong, Nam-gu', '남구 달동', '南区・達洞', '南区·达洞'],
    ['Sushi and kaisendon (seafood rice bowl)', '초밥·카이센동', '寿司・海鮮丼', '寿司·海鲜盖饭'],
    ['Generous seafood rice bowls and sushi sets at fair prices. Counter seats make it easy to eat alone.', '푸짐한 카이센동과 초밥 세트를 합리적인 가격에. 바 좌석이라 혼밥도 편해요.', 'ボリュームたっぷりの海鮮丼と寿司セットを手頃な値段で。カウンター席で一人でも気軽。', '分量足的海鲜盖饭和寿司套餐，价格实在，吧台座位一个人也方便。'],
    BREAK, ['카이센동 하나 주세요', 'kaisendong hana juseyo', 'One kaisendon, please', '海鮮丼を一つください', '请给我一份海鲜盖饭']),
  m('sushi-kaiki', 'nam', 'sea', '1496116218417-1a781b1c416c', 3, [60000, 120000], ['solo'],
    ['Sushi Kaiki', '스시카이키', '寿司カイキ', '寿司海喜'], '스시카이키 (남구 삼산동)',
    ['Samsan-dong, Nam-gu', '남구 삼산동', '南区・三山洞', '南区·三山洞'],
    ['Omakase sushi', '오마카세 초밥', 'おまかせ寿司', '主厨发办寿司'],
    ['Set-time omakase sittings at a quiet counter. One of Ulsan’s best-known sushi counters; book ahead.', '정해진 회차로 운영하는 조용한 오마카세 카운터. 울산에서 이름난 스시집이라 예약이 필수예요.', '時間制のおまかせカウンター。蔚山で知られた寿司店なので予約必須。', '按场次营业的安静主厨发办吧台，蔚山知名寿司店，务必预约。'],
    ['Seatings at fixed times (lunch and dinner). Reserve a day or more ahead.', '점심·저녁 정해진 시간에 시작해요. 하루 이상 미리 예약하세요.', '昼・夜とも決まった時間に開始。前日までに予約を。', '午晚餐固定时间开席，请至少提前一天预约。'],
    SUSHI),
  m('ox-smoke-grill', 'nam', 'global', '1767974758964-511146fb186a', 2, [15000, 35000], ['solo'],
    ['Ox Smoke & Grill', '옥스스모크앤그릴', 'オックス・スモーク&グリル', 'OX烟熏烧烤'], '옥스스모크앤그릴 (남구 달동)',
    ['Dal-dong, Nam-gu', '남구 달동', '南区・達洞', '南区·达洞'],
    ['Texas-style smoked BBQ and burgers', '텍사스식 바비큐·수제버거', 'テキサス風BBQ・バーガー', '德州烟熏烧烤·汉堡'],
    ['Brisket, ribs and handmade burgers. An easy pick if someone in your group wants familiar food.', '브리스킷, 립, 수제버거. 일행 중 익숙한 음식이 당기는 사람이 있을 때 좋아요.', 'ブリスケット、リブ、手作りバーガー。慣れた味が欲しい時に。', '牛胸肉、排骨和手工汉堡，同行有人想吃熟悉口味时很合适。'],
    ['Open daily 11:00–22:00.', '매일 11:00~22:00 영업.', '毎日11:00〜22:00。', '每天11:00–22:00营业。'], REC),
  m('namaskar-samsan', 'nam', 'global', '1548592806-482f9b023d51', 2, [13000, 25000], ['solo', 'veg'],
    ['Namaskar (Samsan)', '나마스까르 삼산점', 'ナマスカール 三山店', '纳玛斯卡 三山店'], '나마스까르 (남구 삼산동)',
    ['Samsan-dong, Nam-gu', '남구 삼산동', '南区・三山洞', '南区·三山洞'],
    ['Indian curries and naan', '인도 커리·난', 'インドカレー・ナン', '印度咖喱·馕'],
    ['Long-running Indian restaurant with plenty of vegetable curries, handy for vegetarian travellers.', '오래된 인도 음식점. 채소 커리가 많아 채식 여행자에게 편해요.', '老舗のインド料理店。野菜カレーが多くベジタリアンにも便利。', '老牌印度餐厅，蔬菜咖喱多，素食旅客也方便。'],
    BREAK, ['채소 커리랑 난 주세요', 'chaeso keori-rang nan juseyo', 'Vegetable curry and naan, please', '野菜カレーとナンをください', '请给我蔬菜咖喱和馕']),
  m('daehan-sanghoe', 'nam', 'bbq', '1548150914-c9f19106dbf6', 3, [35000, 70000], ['night'],
    ['Daehan Sanghoe (Samsan)', '대한상회 삼산점', '大韓商会 三山店', '大韩商会 三山店'], '대한상회 (남구 달삼로 35)',
    ['Samsan-dong, Nam-gu', '남구 삼산동', '南区・三山洞', '南区·三山洞'],
    ['Premium hanwoo with wine', '프리미엄 한우·와인', 'プレミアム韓牛・ワイン', '高级韩牛·葡萄酒'],
    ['High-grade Korean beef grilled at the table, open until 5 am, so it works after a late arrival too.', '좋은 등급 한우를 테이블에서 구워 먹는 집. 새벽 5시까지 열어 늦게 도착해도 좋아요.', '高等級の韓牛を卓上で。朝5時まで営業で遅い到着でも安心。', '桌边烤高级韩牛，营业到凌晨5点，晚到也能吃。'],
    TWO, BEEF),
  m('bon-yeowoo', 'nam', 'noodle', '1569718212165-3a8278d5f624', 1, [9000, 15000], ['solo'],
    ['Bon Yeowoo & Bon Jung', '본여우&본정', 'ボンヨウ&ボンジョン', '本狐狸&本亭'], '본여우 (남구 왕생로120번길 5)',
    ['Dal-dong, Nam-gu', '남구 달동', '南区・達洞', '南区·达洞'],
    ['Udon, cold soba and tonkatsu', '우동·냉소바·돈가스', 'うどん・冷やしそば・とんかつ', '乌冬·冷荞麦面·炸猪排'],
    ['A quick, tidy lunch spot near Wangsaeng-ro. Good noodles at small prices. Closed Sundays.', '왕생로 근처에서 빠르고 깔끔한 점심. 착한 가격의 면 요리, 일요일 휴무.', '王生路近くの手早くきれいなランチ店。手頃な麺料理、日曜定休。', '王生路附近干净快捷的午餐店，面食实惠，周日休息。'],
    ['Mon–Sat 11:30–20:00.', '월~토 11:30~20:00.', '月〜土 11:30〜20:00。', '周一至周六11:30–20:00。'],
    ['냉소바 하나 주세요', 'naeng-soba hana juseyo', 'One cold soba, please', '冷やしそばを一つください', '请给我一份冷荞麦面']),
  m('mymy-chicken', 'nam', 'street', '1702737940586-e0045bc9491e', 2, [20000, 28000], ['night', 'locals'],
    ['My My Chicken (Ulsan Univ.)', '마이마이치킨 울산대점', 'マイマイチキン 蔚山大店', 'MyMy炸鸡 蔚山大学店'], '마이마이치킨 (남구 대학로64번길 8)',
    ['Mugeo-dong (university street), Nam-gu', '남구 무거동 대학가', '南区・無去洞(大学街)', '南区·无去洞大学街'],
    ['Chimaek: fried chicken and beer', '치맥 (치킨+맥주)', 'チメク(チキン+ビール)', '炸鸡配啤酒'],
    ['Crunchy Korean fried chicken in the Ulsan University student area, with cheese chicken as the house hit.', '울산대 대학가의 바삭한 치킨집. 치즈치킨이 대표 메뉴예요.', '蔚山大学の学生街のサクサクチキン。チーズチキンが看板。', '蔚山大学学生街的脆皮炸鸡，招牌是芝士炸鸡。'],
    LATE, ['반반 치킨이랑 맥주 주세요', 'banban chikin-irang maekju juseyo', 'Half-and-half chicken and a beer, please', 'ハーフ&ハーフチキンとビールをください', '请给我半半炸鸡和啤酒']),
  m('ulsan-fish-market', 'nam', 'sea', '1703925155035-fd10b9c19b24', 2, [20000, 50000], ['market', 'locals'],
    ['Ulsan Agricultural & Fish Market', '울산농수산물도매시장', '蔚山農水産物卸売市場', '蔚山农水产品批发市场'], '울산농수산물도매시장 (남구 삼산로 324)',
    ['Samsan-dong, Nam-gu', '남구 삼산동', '南区・三山洞', '南区·三山洞'],
    ['Pick-your-own sashimi', '직접 고르는 활어회', '自分で選ぶ刺身', '自选生鱼片'],
    ['Choose live fish downstairs and have it sliced, then eat upstairs. The freshest seafood deal in the city.', '1층에서 활어를 고르면 회를 떠 주고, 위층 식당에서 먹어요. 시내에서 가장 신선하고 알뜰한 해산물.', '1階で活魚を選んで捌いてもらい、上の食堂で食べます。市内で一番新鮮でお得な海鮮。', '在一楼挑活鱼现切，到楼上餐厅吃，市区最新鲜划算的海鲜。'],
    WEIGHT, HOWMUCH),
  m('beongae-market', 'nam', 'street', '1771233265903-ca7761e71fc2', 1, [3000, 12000], ['market', 'heritage'],
    ['Ulsan Beongae Market', '울산 번개시장', '蔚山ポンゲ市場', '蔚山闪电市场'], '번개시장 (남구 신선로184번길 46-1)',
    ['Sinjeong-dong, Nam-gu', '남구 신정동', '南区・新亭洞', '南区·新亭洞'],
    ['Early-morning market snacks', '새벽시장 길거리 음식', '朝市の屋台グルメ', '早市小吃'],
    ['A “lightning” dawn market along the Taehwa River where farmers sell from 4 am; grab hotteok, fish cakes and kimbap.', '태화강변 새벽에 반짝 열리는 시장. 새벽 4시부터 농민들이 물건을 팔고, 호떡·어묵·김밥을 즐겨요.', '太和江沿いで夜明けに開く「稲妻」市場。朝4時から農家が店を出し、ホットクやおでんを。', '太和江边的“闪电”早市，凌晨4点农民就开卖，可以吃糖饼、鱼糕和紫菜包饭。'],
    ['Best from about 5 to 9 am. Mostly gone by late morning.', '새벽 5시~오전 9시쯤이 가장 활발해요. 늦은 오전이면 대부분 닫아요.', '朝5〜9時頃が一番にぎやか。昼前にはほとんど閉まります。', '早上5点到9点最热闹，上午晚些时候大多收摊。'],
    HOWMUCH),
  m('whale-halmae', 'nam', 'sea', '1618371381118-8a4a04744eb3', 3, [40000, 80000], ['heritage'],
    ['Gorae Gogi Wonjo Halmaejip', '고래고기 원조할매집', '鯨肉元祖ハルメ家', '鲸鱼肉元祖奶奶家'], '고래고기 원조할매집 (남구 장생포)',
    ['Jangsaengpo, Nam-gu', '남구 장생포', '南区・長生浦', '南区·长生浦'],
    ['Whale meat platter (Jangsaengpo tradition)', '고래고기 모둠', '鯨肉の盛り合わせ', '鲸鱼肉拼盘'],
    ['Jangsaengpo was Korea’s whaling port, and a few old houses still serve whale meat from legal bycatch. A local tradition, not for everyone.', '장생포는 옛 포경항이라 지금도 합법 혼획 고래고기를 내는 노포가 있어요. 지역 전통이지만 호불호가 갈려요.', '長生浦はかつての捕鯨港で、今も合法の混獲鯨肉を出す老舗があります。好みが分かれる郷土の味。', '长生浦曾是韩国捕鲸港，至今仍有老店供应合法混获的鲸鱼肉，属地方传统，口味因人而异。'],
    ['Prices are high and vary. Ask for a small platter first.', '가격이 높고 그때그때 달라요. 작은 접시부터 물어보세요.', '値段は高めで変動します。まず小皿を頼んでみて。', '价格较高且浮动，先问小份。'],
    ['고래고기 작은 거 하나 주세요', 'goraegogi jageun geo hana juseyo', 'One small whale-meat plate, please', '鯨肉の小皿を一つください', '请给我一小份鲸鱼肉']),
  // ── Jung-gu ──
  m('keungaegi-night-market', 'jung', 'street', '1761530439353-eed2b5718f9d', 1, [3000, 13000], ['night', 'market'],
    ['Ulsan Keungaegi Youth Night Market', '울산큰애기 청년야시장', '蔚山クナギ青年夜市', '蔚山大姑娘青年夜市'], '울산큰애기야시장 (중구 시계탑거리 23)',
    ['Seongnam-dong, Jung-gu', '중구 성남동', '中区・城南洞', '中区·城南洞'],
    ['Beef torch sushi, skewers, kebabs, egg bread', '소고기불초밥·꼬치·케밥·계란빵', '牛炙り寿司・串焼き・ケバブ・卵パン', '炙烤牛肉寿司·串烧·烤肉卷·鸡蛋糕'],
    ['Jung-gu’s youth-run night market in the old downtown: about a dozen stalls from beef torch sushi (₩8,000) to Turkish ice cream.', '원도심 성남동의 청년 야시장. 소고기불초밥(8,000원)부터 터키 아이스크림까지 열 곳 남짓의 매대.', '旧市街・城南洞の青年夜市。牛炙り寿司(8,000ウォン)からトルコアイスまで十数軒。', '老城区城南洞的青年夜市，十来个摊位，从炙烤牛肉寿司(8,000韩元)到土耳其冰淇淋。'],
    ['Evenings only; check the Jung-gu site for the season’s days.', '저녁에만 열려요. 운영 요일은 중구청 누리집에서 확인하세요.', '夜のみ営業。開催曜日は中区のサイトで確認を。', '仅晚上营业，具体日期请查看中区官网。'],
    HOWMUCH),
  m('jungang-market-eel', 'jung', 'sea', '1698462297918-79ae9314e062', 2, [15000, 30000], ['market', 'heritage', 'locals'],
    ['Ulsan Central Market: eel alley', '울산중앙전통시장 곰장어골목', '蔚山中央市場 ヌタウナギ横丁', '蔚山中央市场 盲鳗胡同'], '울산중앙전통시장 (중구 성남동)',
    ['Seongnam-dong, Jung-gu', '중구 성남동', '中区・城南洞', '中区·城南洞'],
    ['Spicy grilled hagfish (gomjangeo) and market snacks', '곰장어구이·시장 간식', 'コムジャンオ焼き・市場のおやつ', '辣烤盲鳗·市场小吃'],
    ['The old downtown market, best known for its row of gomjangeo grills. Wander for kalguksu and fried snacks too.', '곰장어 구이집이 줄지은 원도심 전통시장. 칼국수와 튀김 같은 시장 간식도 둘러보세요.', 'ヌタウナギ焼きの店が並ぶ旧市街の市場。カルグクスや揚げ物も。', '以烤盲鳗一条街出名的老城区市场，也可以逛吃刀削面和炸物。'],
    MARKET, ['곰장어 소금구이 하나 주세요', 'gomjangeo sogeum-gui hana juseyo', 'One salt-grilled hagfish, please', 'コムジャンオの塩焼きを一つください', '请给我一份盐烤盲鳗']),
  m('bongchu-jjimdak', 'jung', 'hansik', '1635363638580-c2809d049eee', 2, [25000, 35000], ['locals'],
    ['Bongchu Jjimdak (Taehwa)', '봉추찜닭 태화점', 'ポンチュチムタク 太和店', '凤雏焖鸡 太和店'], '봉추찜닭 (중구 태화동)',
    ['Taehwa-dong, Jung-gu', '중구 태화동', '中区・太和洞', '中区·太和洞'],
    ['Andong-style braised chicken', '안동찜닭', '安東チムタク', '安东焖鸡'],
    ['Sweet-and-spicy braised chicken with glass noodles for sharing, near the National Garden.', '당면이 들어간 달콤짭짤한 찜닭을 나눠 먹어요. 태화강 국가정원 근처.', '春雨入りの甘辛チムタクをシェア。太和江国家庭園の近く。', '加粉丝的甜辣焖鸡，适合分享，靠近太和江国家庭园。'],
    ['Ask for “less spicy” (덜 맵게) if you are not used to chilli.', '매운 걸 잘 못 먹으면 “덜 맵게”라고 말하세요.', '辛いのが苦手なら「トル メプケ(控えめに)」と。', '怕辣就说“덜 맵게”(少辣)。'],
    ['찜닭 중자 덜 맵게 주세요', 'jjimdak jungja deol maepge juseyo', 'Medium jjimdak, less spicy, please', 'チムタクの中、辛さ控えめでください', '请给我中份焖鸡，少辣']),
  // ── Dong-gu ──
  m('obok-miyeok', 'dong', 'soup', '1609501676725-7186f017a4b7', 1, [12000, 20000], ['solo', 'locals'],
    ['Obok Miyeok (Ilsan)', '오복미역 울산일산점', 'オボクミヨク 日山店', '五福海带汤 日山店'], '오복미역 (동구 보성길 25)',
    ['Ilsan-dong, Dong-gu', '동구 일산동', '東区・日山洞', '东区·日山洞'],
    ['Seaweed soup with seafood or beef', '전복·소고기 미역국', 'アワビ・牛肉のわかめスープ', '鲍鱼·牛肉海带汤'],
    ['Dong-gu’s pick for a warming bowl of miyeok-guk near Ilsan Beach. Ulsan’s coast is famous for its seaweed.', '일산해수욕장 근처, 동구청이 꼽은 미역국집. 울산 바다는 미역으로 유명해요.', '日山海水浴場近く、東区推薦のわかめスープ店。蔚山の海はわかめで有名。', '东区推荐的海带汤店，靠近日山海水浴场。蔚山海岸以海带闻名。'],
    ['A gentle, healthy breakfast or lunch before Daewangam.', '대왕암 가기 전 속 편한 아침·점심으로 좋아요.', '大王岩へ行く前のやさしい朝食・昼食に。', '去大王岩前的清淡早餐或午餐。'],
    ['전복 미역국 하나 주세요', 'jeonbok miyeokguk hana juseyo', 'One abalone seaweed soup, please', 'アワビわかめスープを一つください', '请给我一份鲍鱼海带汤']),
  m('dodam-soban', 'dong', 'hansik', '1744870132190-5c02d3f8d9f9', 2, [15000, 25000], ['solo'],
    ['Dodam Soban', '도담소반', 'トダムソバン', '道谈小盘'], '도담소반 (동구 일산진4길 19, 3층)',
    ['Ilsan-dong, Dong-gu', '동구 일산동', '東区・日山洞', '东区·日山洞'],
    ['Neat Korean set trays', '정갈한 한상 차림', '端正な韓定食トレー', '精致韩式套餐'],
    ['A calm upstairs room near the beach serving tidy single-person Korean trays. On Dong-gu’s restaurant list.', '해변 근처 3층의 차분한 공간. 1인 한상 차림이 정갈해요. 동구청 맛집 목록.', 'ビーチ近く3階の落ち着いた店。一人用の韓定食が丁寧。東区推薦。', '海边附近三楼的安静餐厅，一人份韩式套餐很精致，东区推荐。'],
    BREAK, REC),
  m('kkot-dwaeji', 'dong', 'bbq', '1677029969065-c9f4003a9ad5', 2, [15000, 25000], ['locals', 'night'],
    ['Kkot Dwaeji', '꽃돼지', 'コッテジ', '花猪'], '꽃돼지 (동구 월봉7길 32)',
    ['Hwajeong-dong, Dong-gu', '동구 화정동', '東区・華亭洞', '东区·华亭洞'],
    ['Charcoal pork BBQ', '숯불 돼지구이', '炭火豚焼肉', '炭火烤猪肉'],
    ['A neighbourhood pork grill where shipyard workers unwind after shifts. Honest prices, big portions.', '조선소 사람들이 퇴근 후 찾는 동네 돼지고기집. 가격 착하고 양 넉넉해요.', '造船所で働く人が仕事帰りに寄る町の豚焼肉店。手頃で量たっぷり。', '造船厂工人下班后常去的街坊烤肉店，价格实在、分量足。'],
    TWO, PORK),
  m('ori-gungdengi', 'dong', 'bbq', '1708388064672-6536507fdf6e', 2, [20000, 30000], ['locals'],
    ['Ori Gungdengi', '오리궁뎅이', 'オリクンデンイ', '鸭屁股'], '오리궁뎅이 (동구 동해안로 600, 2층)',
    ['Jujeon-dong, Dong-gu', '동구 주전동', '東区・朱田洞', '东区·朱田洞'],
    ['Grilled and smoked duck', '오리구이·훈제오리', '鴨焼き・燻製鴨', '烤鸭·烟熏鸭'],
    ['Duck grilled at the table with sea views on the Jujeon pebble-beach road. A good lunch on a coastal drive.', '주전 몽돌해변 길에서 바다를 보며 먹는 오리구이. 해안 드라이브 중 점심으로 좋아요.', '朱田の小石海岸沿いで海を見ながら鴨焼き。海岸ドライブのランチに。', '在朱田卵石海岸边看海吃烤鸭，海岸自驾途中的午餐好去处。'],
    TWO, ['오리 주물럭 2인분 주세요', 'ori jumulleok i-inbun juseyo', 'Seasoned duck for two, please', '鴨のチュムルロクを2人前ください', '请给我两人份调味鸭肉']),
  m('haesong-chobap', 'dong', 'sea', '1611519685019-46269a13fe91', 2, [15000, 30000], ['solo'],
    ['Haesong Chobap', '해송초밥', 'ヘソン寿司', '海松寿司'], '해송초밥 (동구 해수욕장1길 4)',
    ['Ilsan Beach, Dong-gu', '동구 일산해수욕장', '東区・日山海水浴場', '东区·日山海水浴场'],
    ['Sushi sets by the beach', '해변 앞 초밥 세트', 'ビーチ前の寿司セット', '海边寿司套餐'],
    ['A few steps from Ilsan Beach: fresh, simple sushi sets that make an easy lunch with the walk to Daewangam.', '일산해수욕장에서 몇 걸음. 신선하고 깔끔한 초밥 세트로 대왕암 산책과 묶기 좋아요.', '日山海水浴場からすぐ。新鮮でシンプルな寿司セット、大王岩散歩とセットで。', '离日山海水浴场几步路，新鲜简单的寿司套餐，适合配合大王岩散步。'],
    BREAK, SUSHI),
  // ── Buk-gu ──
  m('jeongja-crab', 'buk', 'sea', '1790681524132-8f9e2f0000d3', 3, [50000, 120000], ['market', 'locals'],
    ['Jeongja Port crab street', '정자항 대게거리', '亭子港 ズワイガニ通り', '亭子港 雪蟹街'], '정자항 대게직판장 (북구 정자동)',
    ['Jeongja Port, Buk-gu', '북구 정자항', '北区・亭子港', '北区·亭子港'],
    ['Steamed snow crab, then crab-butter fried rice', '대게찜·게딱지 볶음밥', 'ズワイガニ蒸し・カニみそチャーハン', '清蒸雪蟹·蟹黄炒饭'],
    ['Pick a crab from the tanks along the port, have it steamed upstairs, and finish with rice fried in the shell. Winter to spring is peak.', '항구를 따라 늘어선 수조에서 대게를 고르면 쪄 주고, 마무리는 게딱지 볶음밥. 겨울~봄이 제철.', '港沿いの水槽でカニを選んで蒸してもらい、締めは甲羅チャーハン。冬〜春が旬。', '在港口的水槽挑蟹现蒸，最后用蟹壳炒饭收尾，冬到春最当季。'],
    WEIGHT, HOWMUCH),
  // ── Ulju-gun ──
  m('eonyang-giwajip', 'ulju', 'bbq', '1632558610168-8377309e34c7', 2, [22000, 35000], ['heritage', 'locals'],
    ['Eonyang Giwajip Bulgogi', '언양기와집불고기', '彦陽瓦屋プルコギ', '彦阳瓦房烤肉'], '언양기와집불고기 (울주군 언양읍 헌양길 86)',
    ['Eonyang-eup, Ulju-gun', '울주군 언양읍', '蔚州郡・彦陽邑', '蔚州郡·彦阳邑'],
    ['Eonyang bulgogi in a tiled-roof house', '기와집 언양불고기', '瓦屋で食べる彦陽プルコギ', '瓦房里的彦阳烤肉'],
    ['In the Eonyang Bulgogi Street zone: thin, sweet-savoury beef patties grilled over charcoal on a wire rack. Pair with cold naengmyeon.', '언양불고기 특구의 기와집. 얇게 다진 소고기를 석쇠에 숯불로 구워요. 물냉면과 함께.', '彦陽プルコギ特区の瓦屋。薄い牛肉を網で炭火焼き。冷麺と一緒に。', '位于彦阳烤肉特区的瓦房店，薄牛肉饼在铁网上炭烤，配冷面。'],
    QUEUE, BULGOGI),
  m('eonyang-bulgogi-eupseong', 'ulju', 'bbq', '1773903447504-7408156f5502', 2, [22000, 35000], ['heritage'],
    ['Eonyang Bulgogi (Eupseong-ro)', '언양불고기 읍성로', '彦陽プルコギ 邑城路', '彦阳烤肉 邑城路'], '언양불고기 (울주군 언양읍 읍성로 104)',
    ['Eonyang-eup, Ulju-gun', '울주군 언양읍', '蔚州郡・彦陽邑', '蔚州郡·彦阳邑'],
    ['Charcoal bulgogi and naengmyeon', '석쇠불고기·냉면', '網焼きプルコギ・冷麺', '炭烤烤肉·冷面'],
    ['Another long-running grill on the old town wall road. Easy to combine with Yeongnam Alps or the Bangucheon petroglyphs.', '언양읍성 길의 오래된 불고기집. 영남알프스나 반구천 암각화와 함께 묶기 좋아요.', '彦陽邑城の道にある老舗。嶺南アルプスや盤亀川岩刻画と組み合わせて。', '彦阳邑城路上的老字号烤肉店，可与岭南阿尔卑斯或盘龟川岩画一起安排。'],
    ['Open daily from 10:30 to 21:00.', '매일 10:30~21:00 영업.', '毎日10:30〜21:00。', '每天10:30–21:00营业。'], BULGOGI),
  m('soban-bysoo', 'ulju', 'cafe', '1761198935322-1e8aa8da36cc', 2, [14000, 22000], ['solo', 'veg'],
    ['Soban & By Soo', '소반앤바이수', 'ソバン&バイス', '小盘&BySoo'], '소반앤바이수 (울주군 범서읍 구영리)',
    ['Guyeong-ri, Beomseo-eup, Ulju-gun', '울주군 범서읍 구영리', '蔚州郡・凡西邑', '蔚州郡·凡西邑'],
    ['Homemade rice bowls and café', '집밥 솥밥·카페', '手作り釜飯・カフェ', '家常锅饭·咖啡馆'],
    ['Home-style hot-pot rice (including hijiki rice) and a café corner. Gentle food, light on spice. Closed Mondays.', '톳밥 같은 솥밥과 카페를 함께 하는 집밥 식당. 맵지 않고 순한 맛. 월요일 휴무.', 'ひじき釜飯など家庭的な料理とカフェ。辛くなくやさしい味。月曜定休。', '羊栖菜锅饭等家常菜兼咖啡馆，口味清淡不辣，周一休息。'],
    ['Tue–Sun 11:00–21:00.', '화~일 11:00~21:00.', '火〜日 11:00〜21:00。', '周二至周日11:00–21:00。'], COFFEE),
];

export type Course = { id: string; title: T4; time: T4; stops: string[]; tour?: string; tourLabel?: T4 };

export const courses: Course[] = [
  { id: 'samsan-night', title: L(['Samsan night out', '삼산 밤 코스', '三山ナイトコース', '三山夜游美食']), time: L(['Evening · about 3 hours', '저녁 · 약 3시간', '夕方〜夜・約3時間', '傍晚·约3小时']), stops: ['eonyang-bulgogi-samsan', '74-jokbal', 'ulsan-fish-market'] },
  { id: 'old-town', title: L(['Old downtown food walk', '원도심 먹방 산책', '旧市街グルメ散歩', '老城区美食散步']), time: L(['Late afternoon to night', '늦은 오후~밤', '夕方〜夜', '傍晚到夜晚']), stops: ['jungang-market-eel', 'keungaegi-night-market', 'bongchu-jjimdak'] },
  { id: 'east-coast', title: L(['East coast day', '동해안 하루 코스', '東海岸の一日', '东海岸一日游']), time: L(['Full day by taxi or bus', '택시·버스로 하루', 'タクシーかバスで一日', '乘出租车或公交一日']), stops: ['obok-miyeok', 'haesong-chobap', 'jeongja-crab'], tour: '/tours', tourLabel: L(['See GO tours', 'GO 투어 보기', 'GOツアーを見る', '查看GO行程']) },
  { id: 'eonyang', title: L(['Eonyang & the Alps', '언양 · 영남알프스', '彦陽・嶺南アルプス', '彦阳·岭南阿尔卑斯']), time: L(['Half day', '반나절', '半日', '半天']), stops: ['eonyang-giwajip', 'eonyang-bulgogi-eupseong', 'soban-bysoo'] },
];
