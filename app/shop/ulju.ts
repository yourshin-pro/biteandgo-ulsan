// Ulju-gun local specialties, 5-day markets and farm/brewery visits, shown on /shop as info (nothing for sale here).
// Source: Ulju-gun tourism site, 음식·숙박·쇼핑 > 쇼핑 (전통시장, 특산물) and 6차산업 인증 농가, checked 18 Dec 2026.
// Wording is our own. Private mobile numbers from the county list are left out on purpose.
import type { Lang } from '../i18n';
import type { T4 } from '../tx';

const L = (en: string, ko: string, ja: string, zh: string): T4 => ({ en, ko, ja, zh });

export const ULJU_SHOP_SRC = 'https://www.ulju.ulsan.kr/tour/foodStay/shopping/22';
export const ULJU_MARKET_SRC = 'https://www.ulju.ulsan.kr/tour/foodStay/shopping/21';
export const ULJU_FARM_SRC = 'https://www.ulju.ulsan.kr/tour/foodStay/food/6';

export type Specialty = { icon: string; ko: string; name: T4; d: T4; when?: T4 };

export const specialties: Specialty[] = [
  { icon: '🍐', ko: '울주배', name: L('Ulju pears', '울주배', '蔚州の梨', '蔚州梨'),
    d: L('Big, juicy Korean pears that keep for months and are exported to the US and Southeast Asia. The classic Ulsan gift.', '크고 아삭하며 저장성이 뛰어나 미국·동남아로 수출되는 배. 울산 대표 선물.', '大きくてみずみずしく日持ちのよい梨。米国・東南アジアへ輸出。蔚山定番の贈り物。', '个大多汁、耐储存，出口美国和东南亚，是蔚山经典伴手礼。'),
    when: L('Sep–Nov fresh; boxes all winter', '9~11월 햇배, 겨울 내내 선물 상자', '9〜11月が旬、冬の間は贈答箱', '9–11月新梨，整个冬季有礼盒') },
  { icon: '🍊', ko: '울주단감', name: L('Ulju sweet persimmons', '울주단감', '蔚州の甘柿', '蔚州甜柿'),
    d: L('Firm, crunchy persimmons grown with organic compost. Eat them like an apple.', '유기질 퇴비로 키운 단단하고 달콤한 단감. 사과처럼 깎아 먹어요.', '有機堆肥で育てた硬くて甘い柿。リンゴのようにむいて。', '用有机肥种植的脆甜柿子，像苹果一样削皮吃。'),
    when: L('Oct–Nov', '10~11월', '10〜11月', '10–11月') },
  { icon: '🍎', ko: '가지산사과', name: L('Gajisan apples', '가지산 사과', '加智山リンゴ', '加智山苹果'),
    d: L('Mountain apples from the valleys of Sangbuk-myeon, below the Yeongnam Alps.', '영남알프스 아래 상북면 골짜기에서 자란 산골 사과.', '嶺南アルプスのふもと、上北面の谷で育つリンゴ。', '产自岭南阿尔卑斯山下上北面山谷的苹果。'),
    when: L('Autumn', '가을', '秋', '秋季') },
  { icon: '🥝', ko: '울주참다래', name: L('Ulju kiwifruit', '울주참다래', '蔚州キウイ', '蔚州猕猴桃'),
    d: L('Sweet, fragrant kiwis rich in lutein.', '맛과 향이 좋고 루테인이 풍부한 참다래.', '味と香りがよく、ルテインが豊富なキウイ。', '香甜浓郁、富含叶黄素的猕猴桃。') },
  { icon: '🍅', ko: '울주완숙토마토·방울토마토', name: L('Vine-ripened and cherry tomatoes', '완숙토마토·방울토마토', '完熟トマト・ミニトマト', '熟番茄·小番茄'),
    d: L('Grown in a mild, sunny climate with water from Gajisan.', '일조량 많고 따뜻한 기후, 가지산 맑은 물로 키운 토마토.', '日照が多く温暖な気候と加智山の清水で育つトマト。', '在温暖多日照的气候下用加智山清水种植。') },
  { icon: '🌊', ko: '서생미역', name: L('Seosaeng seaweed (miyeok)', '서생미역', '西生ワカメ', '西生海带'),
    d: L('Chewy East Sea seaweed, the base of birthday seaweed soup. Light and easy to pack.', '오돌오돌 쫄깃한 동해 미역. 생일 미역국 재료로, 가볍고 챙기기 쉬워요.', 'こりこりした東海のワカメ。誕生日のワカメスープに。軽くて持ち帰りやすい。', '口感爽脆的东海海带，生日海带汤的食材，轻便好带。') },
  { icon: '🍚', ko: '언양 우렁이쌀·봉계 황우쌀', name: L('Eonyang snail-farmed rice & Bonggye rice', '언양 우렁이쌀·봉계 황우쌀', '彦陽タニシ農法米・鳳溪米', '彦阳田螺米·凤溪米'),
    d: L('Rice grown with water snails or rice-bran weeding instead of herbicide.', '제초제 대신 우렁이나 쌀겨로 잡초를 잡아 키운 친환경 쌀.', '除草剤の代わりにタニシや米ぬかで雑草を抑えた環境にやさしい米。', '用田螺或米糠除草代替农药种植的环保大米。') },
  { icon: '🥬', ko: '울주미나리·부추', name: L('Water parsley and chives', '미나리·부추', 'セリ・ニラ', '水芹·韭菜'),
    d: L('Spring minari grown in clear groundwater by the Namcheon stream; eaten raw with grilled pork in spring.', '남천 맑은 지하수로 키운 미나리. 봄엔 삼겹살과 함께 생으로 먹어요.', '南川の清らかな地下水で育つセリ。春はサムギョプサルと生で。', '用南川清澈地下水种植的水芹，春天配五花肉生吃。'),
    when: L('Minari: Feb–Apr', '미나리 2~4월', 'セリ2〜4月', '水芹2–4月') },
  { icon: '🍶', ko: '울주 전통 막걸리', name: L('Ulju makgeolli', '울주 전통 막걸리', '蔚州の伝統マッコリ', '蔚州传统米酒'),
    d: L('Boksoondoga sparkling makgeolli (served at the 2012 Nuclear Security Summit), plus Ungchon, Gajisan and Namchang Onggijonggi brews.', '2012 핵안보정상회의 건배주였던 복순도가 손막걸리와 웅촌명주, 가지산 막걸리, 남창옹기종기 막걸리.', '2012年核安保サミットの乾杯酒になった福順都家のほか、熊村・加智山・南倉の地酒。', '2012年核安全峰会祝酒用的福顺都家手工米酒，以及熊村、加智山、南仓的米酒。') },
  { icon: '🌿', ko: '오가피·천마·상황버섯·알로에', name: L('Herbal goods', '오가피·천마·상황버섯·알로에', '漢方系の特産品', '药材类特产'),
    d: L('Siberian ginseng, gastrodia root, sanghwang mushroom and aloe from local growers. Check customs rules at home before you pack.', '지역 농가의 가시오가피, 천마, 상황버섯, 알로에. 가져가기 전 자국 반입 규정을 확인하세요.', '地元農家のエゾウコギ、天麻、メシマコブ、アロエ。持ち帰る前に自国の持込規定を確認。', '本地农户的刺五加、天麻、桑黄和芦荟，带回国前请确认海关规定。') },
  { icon: '🌸', ko: '서생으뜸난', name: L('Seosaeng orchids', '서생 으뜸난', '西生の蘭', '西生兰花'),
    d: L('Long-lasting orchids from the sunny Seosaeng coast, a common Korean gift for openings and promotions.', '햇볕 좋은 서생 해안에서 키운 꽃이 오래가는 난. 개업·승진 선물로 많이 해요.', '日当たりのよい西生の海岸で育つ花持ちのよい蘭。開店・昇進祝いの定番。', '阳光充足的西生海岸种植的兰花，花期长，常作开业升职贺礼。') },
];

export type Market = { ko: string; name: T4; addr: string; days?: T4; note: T4 };
const D27 = L('Market days: 2nd & 7th (2, 7, 12, 17, 22, 27)', '장날: 2·7일 (2, 7, 12, 17, 22, 27일)', '市の日：2と7のつく日', '赶集日：逢2、7日');

export const markets: Market[] = [
  { ko: '언양시장 · 언양공설시장 · 언양종합상가시장', name: L('Eonyang markets', '언양시장 (3곳)', '彦陽市場（3か所）', '彦阳市场（3处）'), addr: '울산 울주군 언양읍 장터1길 12-1 일원', days: D27,
    note: L('Three markets side by side by the Namcheon stream: produce, beef, snacks and the gomtang shops. Parking by the river, rest area and toilets.', '남천 옆에 붙어 있는 시장 3곳. 농산물, 한우, 간식, 곰탕집. 강변 주차장·쉼터·화장실.', '南川沿いに並ぶ3つの市場。農産物、韓牛、軽食、コムタン店。川沿いの駐車場・休憩所・トイレ。', '南川边相连的三个市场：农产品、韩牛、小吃和牛骨汤店，有河边停车场、休息区和厕所。') },
  { ko: '남창옹기종기시장', name: L('Namchang Onggijonggi Market', '남창옹기종기시장', '南倉オンギジョンギ市場', '南仓瓮器市场'), addr: '울산 울주군 온양읍 남창장터길 24',
    days: L('Market days: 3rd & 8th (3, 8, 13, 18, 23, 28)', '장날: 3·8일 (3, 8, 13, 18, 23, 28일)', '市の日：3と8のつく日', '赶集日：逢3、8日'),
    note: L('By Namchang Station on the Donghae Line, one stop from Oegosan Onggi Village. Has its own makgeolli.', '동해선 남창역 앞, 외고산 옹기마을 바로 옆. 시장 이름을 딴 막걸리도 있어요.', '東海線・南倉駅前、外古山オンギ村のすぐ隣。市場の名を冠したマッコリも。', '东海线南仓站前，紧邻外古山瓮器村，还有以市场命名的米酒。') },
  { ko: '덕신1차시장 · 덕신2차시장', name: L('Deoksin markets', '덕신시장 (1·2차)', '徳新市場', '德新市场'), addr: '울산 울주군 온산읍 신온7길 69 일원',
    days: L('Market days: 5th & 10th (5, 10, 15, 20, 25, 30)', '장날: 5·10일 (5, 10, 15, 20, 25, 30일)', '市の日：5と10のつく日', '赶集日：逢5、10日'),
    note: L('Two neighbouring markets in Onsan-eup, on the way to Jinha. Parking tower.', '진하 가는 길 온산읍의 시장 2곳. 주차타워 이용 가능.', '鎮下へ向かう途中、温山邑の2つの市場。立体駐車場あり。', '去镇下路上温山邑的两个市场，有立体停车场。') },
  { ko: '덕하시장', name: L('Deokha Market', '덕하시장', '徳下市場', '德下市场'), addr: '울산 울주군 청량읍 상남리 578', days: D27,
    note: L('A small market near Deokha Station, close to downtown.', '덕하역 근처 작은 시장, 시내와 가까워요.', '徳下駅近くの小さな市場、市内に近い。', '德下站附近的小市场，离市区近。') },
  { ko: '봉계시장', name: L('Bonggye Market', '봉계시장', '鳳溪市場', '凤溪市场'), addr: '울산 울주군 두동면 계명3길 9',
    note: L('In the middle of the Bonggye charcoal-beef village.', '봉계 숯불 한우마을 한가운데.', '鳳溪の炭火韓牛村の真ん中。', '在凤溪炭火韩牛村中心。') },
  { ko: '곡천시장', name: L('Gokcheon Market', '곡천시장', '谷川市場', '谷川市场'), addr: '울산 울주군 웅촌면 곡천동문길 24',
    note: L('A neighbourhood market in Ungchon-myeon, home of Ungchon makgeolli.', '웅촌 막걸리의 고장 웅촌면의 동네 시장.', '熊村マッコリの里、熊村面の市場。', '熊村米酒产地熊村面的社区市场。') },
];

export type Farm = { ko: string; name: T4; area: T4; what: T4 };
export const farms: Farm[] = [
  { ko: '복순도가', name: L('Boksoondoga brewery', '복순도가', '福順都家', '福顺都家'), area: L('Sangbuk-myeon', '상북면', '上北面', '上北面'),
    what: L('Sparkling makgeolli brewery with tours and tastings.', '탄산 손막걸리 양조장, 견학·시음 체험.', '発泡マッコリの醸造所、見学・試飲。', '起泡米酒酒厂，可参观试饮。') },
  { ko: '소월당', name: L('Sowoldang', '소월당', '素月堂', '素月堂'), area: L('Duseo-myeon', '두서면', '斗西面', '斗西面'),
    what: L('Pear bread, yanggaeng jelly and a tea-ceremony class.', '배빵, 양갱, 차와 다도 체험.', '梨パン、羊羹、茶道体験。', '梨面包、羊羹和茶道体验。') },
  { ko: '다개떡방', name: L('Dagae Tteokbang', '다개떡방', 'ダゲ餅房', '多开糕坊'), area: L('Eonyang-eup', '언양읍', '彦陽邑', '彦阳邑'),
    what: L('Rice cakes and hangwa sweets, with a making class.', '떡과 한과, 만들기 체험.', '餅と韓菓、手作り体験。', '年糕和韩果，可体验制作。') },
  { ko: '㈜언양전통식품', name: L('Eonyang Traditional Foods', '언양전통식품', '彦陽伝統食品', '彦阳传统食品'), area: L('Samdong-myeon', '삼동면', '三同面', '三同面'),
    what: L('Meju, soy and chilli pastes and fruit syrups; jang-making class.', '메주, 된장·고추장, 청. 장 담그기 체험.', '味噌玉、味噌・コチュジャン、果実シロップ。ジャン作り体験。', '酱曲、大酱辣酱和果汁糖浆，可体验做酱。') },
  { ko: '미니농원', name: L('Mini Farm', '미니농원', 'ミニ農園', '迷你农园'), area: L('Samnam-eup', '삼남읍', '三南邑', '三南邑'),
    what: L('Pear juice, fruit juices and mulberry syrup; farm visit.', '배즙, 과일주스, 오디청. 농장 체험.', '梨ジュース、果汁、桑の実シロップ。農園体験。', '梨汁、果汁和桑葚糖浆，可农场体验。') },
  { ko: '환희목장', name: L('Hwanhui Dairy Farm', '환희목장', '歓喜牧場', '欢喜牧场'), area: L('Samdong-myeon', '삼동면', '三同面', '三同面'),
    what: L('Dairy farm visit for families.', '가족 목장 체험.', '家族向け牧場体験。', '适合家庭的牧场体验。') },
];

export const uljuCopy: Record<Lang, { jump: string; t: string; lead: string; specT: string; mktT: string; mktL: string; farmT: string; farmL: string; when: string; src: string; map: string }> = {
  en: { jump: 'Ulju specialties & markets', t: 'Ulju-gun specialties, 5-day markets & farm visits', lead: 'What Ulju is known for, where locals buy it and which farms you can visit. Information only: nothing here is sold through BITE & GO.', specT: 'Local specialties', mktT: 'Traditional 5-day markets', mktL: 'Korean country markets open on fixed days of the month. Go in the morning on a market day.', farmT: 'Farms & breweries you can visit', farmL: 'Certified “6th-industry” farms that grow, make and host visitors. Call ahead to book.', when: 'Season', src: 'From the Ulju-gun tourism site, checked Dec 2026.', map: 'Naver Map' },
  ko: { jump: '울주 특산물·전통시장', t: '울주군 특산물 · 오일장 · 농가 체험', lead: '울주가 자랑하는 특산물, 현지인이 장 보는 시장, 직접 가 볼 수 있는 농가를 모았어요. 안내용 정보이며 BITE & GO에서 판매하지 않아요.', specT: '울주 특산물', mktT: '전통시장 오일장', mktL: '정해진 날짜에 서는 시골 오일장이에요. 장날 오전에 가면 가장 활기차요.', farmT: '체험할 수 있는 농가·양조장', farmL: '직접 키우고 만들고 체험까지 하는 6차산업 인증 농가예요. 미리 전화로 예약하세요.', when: '제철', src: '울주군 관광 누리집, 2026년 12월 확인.', map: '네이버 지도' },
  ja: { jump: '蔚州の特産・市場', t: '蔚州郡の特産品・五日市・農家体験', lead: '蔚州の自慢の特産品、地元の人が買い物する市場、訪問できる農家をまとめました。情報のみで、BITE & GOでは販売していません。', specT: '蔚州の特産品', mktT: '伝統の五日市', mktL: '月の決まった日に立つ田舎の市場です。市の日の午前中が一番にぎやか。', farmT: '体験できる農家・醸造所', farmL: '栽培・加工・体験まで行う「6次産業」認証農家。事前に電話で予約を。', when: '旬', src: '蔚州郡観光サイトより、2026年12月確認。', map: 'NAVER地図' },
  zh: { jump: '蔚州特产·市场', t: '蔚州郡特产 · 五日集 · 农家体验', lead: '蔚州引以为傲的特产、本地人买菜的市场和可以参观的农家。仅为信息，BITE & GO不销售这些商品。', specT: '蔚州特产', mktT: '传统五日集', mktL: '在每月固定日期开市的乡村集市，赶集日上午最热闹。', farmT: '可体验的农家和酒厂', farmL: '集种植、加工和体验于一体的“六次产业”认证农家，请提前电话预约。', when: '当季', src: '来自蔚州郡旅游官网，2026年12月核对。', map: 'NAVER地图' },
};
