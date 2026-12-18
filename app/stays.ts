// ULSAN STAY 20 (Dec 2026): real Ulsan properties BITE & GO plans to approach for direct contracts. Not partners yet.
// Checked on Trip.com, Yeogi (여기어때), Airbnb and the Carmore hotel comparison (which pulls OTA rates incl. Agoda/Booking).
// Agoda's own pages did not load for us, so its prices are not quoted separately.
// Prices are the lowest nightly rates shown for 19–20 Dec 2026 (or the latest date shown) and change by date. Stored in KRW.
// Ratings are converted to a 10-point scale; the original rating and source are shown next to it.
type Txt = { en: string; ko: string; ja?: string; zh?: string };
const t = (en: string, ko: string, ja: string, zh: string): Txt => ({ en, ko, ja, zh });

export type StayKind = 'hotel' | 'resort' | 'home';

export type Stay = {
  id: string; kind: StayKind; img: string; name: Txt; area: Txt; near: Txt; summary: Txt; features: Txt[];
  price: { amt: number; cur: 'KRW' | 'USD' };
  score?: number; rating: string; source: string; usd?: number;
};

export const stayKinds: Record<StayKind, Txt> = {
  hotel: t('Hotels', '호텔', 'ホテル', '酒店'),
  resort: t('Spa & resort stays', '온천·리조트', '温泉・リゾート', '温泉·度假'),
  home: t('Guesthouses & Airbnb', '게스트하우스·에어비앤비', 'ゲストハウス・Airbnb', '民宿·爱彼迎'),
};

const F = {
  pool: t('Indoor pool', '실내 수영장', '屋内プール', '室内泳池'),
  parking: t('Free parking', '무료 주차', '無料駐車場', '免费停车'),
  breakfast: t('Breakfast', '조식', '朝食', '早餐'),
  sauna: t('Sauna', '사우나', 'サウナ', '桑拿'),
  ocean: t('Ocean view', '오션뷰', 'オーシャンビュー', '海景'),
  beach: t('Walk to the beach', '해변 도보권', 'ビーチまで徒歩', '步行到海滩'),
  shop: t('Shopping street', '쇼핑가', 'ショッピング街', '购物街'),
  spa: t('Hot-spring water', '온천수', '温泉', '温泉水'),
  hottub: t('In-room hot tub', '객실 스파', '客室スパ', '客房按摩浴缸'),
  gym: t('Fitness centre', '피트니스', 'フィットネス', '健身房'),
  kitchen: t('Kitchen', '주방', 'キッチン', '厨房'),
  whole: t('Whole place to yourself', '독채', '一棟貸し', '整套独享'),
  pet: t('Pet-friendly', '반려동물 동반', 'ペット可', '可带宠物'),
  river: t('Near Taehwa River', '태화강 근처', '太和江の近く', '靠近太和江'),
  ktx: t('Near KTX Ulsan', 'KTX 울산역 근처', 'KTX蔚山駅の近く', '靠近KTX蔚山站'),
  hike: t('Alps hiking base', '영남알프스 산행 거점', '嶺南アルプス登山拠点', '岭南阿尔卑斯登山据点'),
  hanok: t('Hanok style', '한옥 감성', '韓屋スタイル', '韩屋风格'),
  family: t('Fits families', '가족 여행', 'ファミリー向け', '适合家庭'),
};

const SAMSAN = t('Samsan-dong, Nam-gu', '남구 삼산동', '南区・三山洞', '南区·三山洞');
const CARMORE = 'Carmore (OTA rates)';

export const stays: Stay[] = [
  { id: 'lotte-hotel-ulsan', kind: 'hotel', img: 'photo-1631049035182-249067d7618e',
    name: t('Lotte Hotel Ulsan', '롯데호텔 울산', 'ロッテホテル蔚山', '乐天酒店蔚山'), area: SAMSAN,
    near: t('In the Samsan hotel and shopping district, next to Lotte Department Store', '삼산 호텔·쇼핑가, 롯데백화점 옆', '三山のホテル・ショッピング街、ロッテ百貨店の隣', '三山酒店购物区，乐天百货旁'),
    summary: t('Ulsan’s classic five-star: 200 rooms, an indoor pool and health club, and the city’s busiest streets at the door.', '울산 대표 5성급. 객실 200개, 실내 수영장과 헬스클럽, 문만 나서면 가장 번화한 거리.', '蔚山を代表する5つ星。200室、屋内プールとヘルスクラブ、目の前が一番の繁華街。', '蔚山经典五星酒店：200间客房、室内泳池和健身俱乐部，出门就是最热闹的街区。'),
    features: [F.pool, F.parking, F.shop], price: { amt: 159500, cur: 'KRW' }, score: 9.0, rating: '4.5 / 5 (948)', source: CARMORE },
  { id: 'lotte-city-ulsan', kind: 'hotel', img: 'photo-1631049421450-348ccd7f8949',
    name: t('Lotte City Hotel Ulsan', '롯데시티호텔 울산', 'ロッテシティホテル蔚山', '乐天城市酒店蔚山'), area: SAMSAN,
    near: t('Samsan-ro 204, a short walk to bus stops and shops', '삼산로 204, 버스정류장·쇼핑가 도보', '三山路204、バス停と店まで徒歩', '三山路204号，步行可到公交站和商场'),
    summary: t('Smart, good-value business hotel with 350 rooms. The best-reviewed price-to-quality pick in Samsan.', '객실 350개의 깔끔한 비즈니스호텔. 삼산에서 가성비 평이 가장 좋은 곳.', '350室のきれいなビジネスホテル。三山でコスパ評価が最も高い宿。', '350间客房的整洁商务酒店，三山性价比口碑最好。'),
    features: [F.gym, F.shop, F.breakfast], price: { amt: 76780, cur: 'KRW' }, score: 9.2, rating: '4.6 / 5 (1,050)', source: CARMORE },
  { id: 'shilla-stay-ulsan', kind: 'hotel', img: 'photo-1639678349557-ffe5bed73ce7',
    name: t('Shilla Stay Ulsan', '신라스테이 울산', '新羅ステイ蔚山', '新罗舒泰蔚山'), area: SAMSAN,
    near: t('Samsan-ro 200, opposite the department stores', '삼산로 200, 백화점 맞은편', '三山路200、デパートの向かい', '三山路200号，百货公司对面'),
    summary: t('Reliable, modern rooms from the Shilla group (335 rooms), with a good buffet breakfast.', '신라 계열의 믿을 만한 모던 객실 335개, 조식 뷔페 평이 좋아요.', '新羅グループの信頼できるモダンな335室。朝食ビュッフェも好評。', '新罗集团旗下，335间现代客房，自助早餐口碑好。'),
    features: [F.gym, F.breakfast, F.shop], price: { amt: 81717, cur: 'KRW' }, score: 9.0, rating: '4.5 / 5 (1,004)', source: CARMORE },
  { id: 'staz-hotel-ulsan', kind: 'hotel', img: 'photo-1555854877-bab0e564b8d5',
    name: t('Staz Hotel Ulsan', '스타즈호텔 울산', 'スタズホテル蔚山', '斯塔兹酒店蔚山'), area: t('Samsan-dong area, Nam-gu', '남구 삼산동 일대', '南区・三山洞周辺', '南区·三山洞一带'),
    near: t('Namjung-ro 65, near the Samsan nightlife streets', '남중로 65, 삼산 번화가 근처', '南中路65、三山の繁華街の近く', '南中路65号，靠近三山热闹街区'),
    summary: t('A three-star business hotel with friendly prices and strong reviews on Trip.com.', '합리적인 가격에 트립닷컴 평점이 좋은 3성급 비즈니스호텔.', '手頃な価格でTrip.comの評価が高い3つ星ビジネスホテル。', '价格亲民、Trip.com评分很高的三星商务酒店。'),
    features: [F.parking, F.shop], price: { amt: 51766, cur: 'KRW' }, score: 8.6, rating: '8.6 / 10 (517)', source: 'Trip.com' },
  { id: 'hotel-cheese-samsan', kind: 'hotel', img: 'photo-1709805619372-40de3f158e83',
    name: t('Hotel Cheese Samsan', '호텔 치즈 삼산', 'ホテルチーズ三山', '芝士酒店三山'), area: SAMSAN,
    near: t('In the Samsan entertainment streets', '삼산 번화가 안', '三山の繁華街の中', '位于三山热闹街区'),
    summary: t('A small design hotel that welcomes pets, handy for late nights in Samsan.', '반려동물 동반이 되는 작은 디자인 호텔. 삼산에서 늦게까지 놀기 편해요.', 'ペット同伴OKの小さなデザインホテル。三山で夜遅くまで遊ぶのに便利。', '可携带宠物的小型设计酒店，方便在三山玩到很晚。'),
    features: [F.pet, F.shop], price: { amt: 0, cur: 'KRW' }, rating: '-', source: CARMORE },
  { id: 'brown-dot-jangsaengpo', kind: 'hotel', img: 'photo-1765423587693-afd93c579a2d',
    name: t('Brown Dot Hotel Ulsan Jangsaengpo', '브라운도트 호텔 울산 장생포', 'ブラウンドットホテル蔚山長生浦', '布朗多特酒店蔚山长生浦'), area: t('Jangsaengpo, Nam-gu', '남구 장생포', '南区・長生浦', '南区·长生浦'),
    near: t('Walk to the Whale Museum and Culture Warehouse', '고래박물관·문화창고 도보권', 'クジラ博物館・文化倉庫まで徒歩', '步行可到鲸鱼博物馆和文化仓库'),
    summary: t('A simple, modern chain hotel for staying right in whale town and catching the sunset at the port.', '고래마을 안에서 묵으며 항구 노을까지 보기 좋은 깔끔한 체인 호텔.', 'クジラ村に泊まって港の夕焼けまで楽しめる、シンプルなチェーンホテル。', '住在鲸鱼村里、能看港口日落的简洁连锁酒店。'),
    features: [F.parking], price: { amt: 0, cur: 'KRW' }, rating: '-', source: 'Trip.com' },
  { id: 'hotel-riverside', kind: 'hotel', img: 'photo-1549638441-b787d2e11f14',
    name: t('Hotel Riverside', '호텔 리버사이드', 'ホテル リバーサイド', '河畔酒店'), area: t('Seongnam-dong, Jung-gu', '중구 성남동', '中区・城南洞', '中区·城南洞'),
    near: t('Jeolmeumui-geori 20, by the river and the night market', '젊음의거리 20, 태화강과 야시장 근처', '若者通り20、太和江と夜市の近く', '青春街20号，靠近太和江和夜市'),
    summary: t('A 144-room hotel in the old downtown: walk to Culture Street, the night market and the riverside.', '원도심의 144실 호텔. 문화의거리, 야시장, 강변까지 걸어서 가요.', '旧市街の144室のホテル。文化の通り、夜市、川辺まで徒歩。', '老城区144间客房的酒店，步行可到文化街、夜市和河边。'),
    features: [F.river, F.parking], price: { amt: 59253, cur: 'KRW' }, score: 9.2, rating: '4.6 / 5 (712)', source: CARMORE },
  { id: 'not-standard-jane', kind: 'home', img: 'photo-1784686439459-68bba6282d95',
    name: t('Not Standard Jane (vintage private stay)', '낫스탠다드 제인 (빈티지 독채)', 'ノットスタンダード・ジェーン（一棟貸し）', 'Not Standard Jane（复古独栋）'), area: t('Near Hamwollu, Jung-gu', '중구 함월루 근처', '中区・咸月楼の近く', '中区·咸月楼附近'),
    near: t('About 5 min by car to Taehwa River; paid parking about ₩10,000/day', '태화강 차로 약 5분, 유료 주차 하루 약 1만 원', '太和江まで車で約5分、有料駐車1日約1万ウォン', '开车约5分钟到太和江，付费停车约1万韩元/天'),
    summary: t('A cosy vintage-style flat on one floor, rated 9.7 on Yeogi. Pets welcome, with an optional photo-shoot package.', '한 층을 통째로 쓰는 빈티지 무드 독채, 여기어때 9.7점. 반려동물 OK, 스냅 촬영 패키지도 있어요.', 'ワンフロア貸切のヴィンテージ一棟。Yeogi評価9.7、ペット可、撮影パッケージも。', '整层独享的复古风民宿，Yeogi评分9.7，可带宠物，还有拍照套餐。'),
    features: [F.whole, F.pet, F.river], price: { amt: 0, cur: 'KRW' }, score: 9.7, rating: '9.7 / 10 (1)', source: 'Yeogi' },
  { id: 'hyundai-lahan-ulsan', kind: 'hotel', img: 'photo-1631049035182-249067d7618e',
    name: t('Hotel Hyundai by Lahan Ulsan', '호텔현대 바이 라한 울산', 'ホテル現代 by ラハン蔚山', '现代酒店 by 拉韩 蔚山'), area: t('Ilsan-dong area, Dong-gu', '동구 일산동 일대', '東区・日山洞周辺', '东区·日山洞一带'),
    near: t('Bangeojin Sunhwan-doro 875, near Daewangam Park', '방어진순환도로 875, 대왕암공원 근처', '方魚津循環道路875、大王岩公園の近く', '方鱼津循环路875号，靠近大王岩公园'),
    summary: t('The big hotel of the east coast (272 rooms) with an indoor pool, hot tub and sauna. The base for Daewangam and Ilsan Beach.', '동구의 대표 호텔(272실). 실내 수영장, 스파, 사우나. 대왕암·일산해수욕장 여행 거점.', '東区を代表するホテル（272室）。屋内プール、スパ、サウナ。大王岩・日山海水浴場の拠点。', '东区代表酒店（272间），有室内泳池、按摩池和桑拿，是游大王岩和日山海滩的据点。'),
    features: [F.pool, F.sauna, F.parking], price: { amt: 96700, cur: 'KRW' }, score: 9.2, rating: '4.6 / 5 (763)', source: CARMORE },
  { id: 'tanibay-hotel', kind: 'hotel', img: 'photo-1639678349557-ffe5bed73ce7',
    name: t('Tanibay Hotel', '타니베이 호텔', 'タニベイホテル', '塔尼湾酒店'), area: t('Ilsan Beach, Dong-gu', '동구 일산해수욕장', '東区・日山海水浴場', '东区·日山海水浴场'),
    near: t('Haesuyokjang 5-gil 43, about 15 min walk to Daewangam', '해수욕장5길 43, 대왕암까지 도보 약 15분', '海水浴場5キル43、大王岩まで徒歩約15分', '海水浴场5街43号，步行约15分钟到大王岩'),
    summary: t('Four-star rooms with private balconies right on Ilsan Beach. The highest-rated hotel in Ulsan on Carmore.', '일산해수욕장 바로 앞, 개별 발코니가 있는 4성급. 카모아 울산 호텔 중 평점 최고.', '日山海水浴場の目の前、専用バルコニー付きの4つ星。蔚山のホテルで最高評価。', '紧邻日山海水浴场、带独立阳台的四星酒店，蔚山评分最高的酒店。'),
    features: [F.ocean, F.beach, F.parking], price: { amt: 177557, cur: 'KRW' }, score: 9.4, rating: '4.7 / 5 (229)', source: CARMORE },
  { id: 'ilsan-fusion-hanok', kind: 'home', img: 'photo-1604922849831-da62a9fe70be',
    name: t('Fusion hanok near Ilsan Beach (Airbnb)', '일산해수욕장 근처 퓨전 한옥 (에어비앤비)', '日山海水浴場近くのフュージョン韓屋（Airbnb）', '日山海滩附近融合韩屋（爱彼迎）'), area: t('Ilsan-dong, Dong-gu', '동구 일산동', '東区・日山洞', '东区·日山洞'),
    near: t('A short walk to Ilsan Beach and Daewangam Park', '일산해수욕장·대왕암공원 도보권', '日山海水浴場・大王岩公園まで徒歩圏', '步行可到日山海水浴场和大王岩公园'),
    summary: t('A whole hanok-style house with a 4.97 rating from 154 Airbnb reviews. Great for a slow seaside stay.', '에어비앤비 후기 154개, 평점 4.97의 한옥풍 독채. 바닷가에서 느긋하게 머물기 좋아요.', 'Airbnbレビュー154件、評価4.97の韓屋風一棟。海辺でのんびり。', '爱彼迎154条评价、4.97分的韩屋风整栋，适合海边慢住。'),
    features: [F.hanok, F.whole, F.beach], price: { amt: 0, cur: 'KRW' }, score: 9.9, rating: '4.97 / 5 (154)', source: 'Airbnb' },
  { id: 'bangeojin-grand-gem', kind: 'hotel', img: 'photo-1711059985570-4c32ed12a12c',
    name: t('Grand Gem Bangeojin', '방어진 그랜드젬', '方魚津グランドジェム', '方鱼津Grand Gem'), area: t('Bangeojin, Dong-gu', '동구 방어진', '東区・方魚津', '东区·方鱼津'),
    near: t('By Bangeojin port and Seulldo island', '방어진항·슬도 근처', '方魚津港・瑟島の近く', '靠近方鱼津港和瑟岛'),
    summary: t('A budget-friendly stay with parking at the fishing port, for fresh sashimi dinners and sunset at Seulldo.', '어항 앞 주차 가능한 실속 숙소. 싱싱한 회 저녁과 슬도 노을 보기 좋아요.', '漁港前の駐車場付き手頃な宿。新鮮な刺身と瑟島の夕日に。', '渔港前可停车的实惠住宿，适合吃生鱼片晚餐、看瑟岛日落。'),
    features: [F.parking, F.ocean], price: { amt: 0, cur: 'KRW' }, rating: '-', source: CARMORE },
  { id: 'mercure-ambassador-ulsan', kind: 'hotel', img: 'photo-1765423587693-afd93c579a2d',
    name: t('Mercure Ambassador Ulsan', '머큐어 앰배서더 울산', 'メルキュール・アンバサダー蔚山', '美居大使蔚山酒店'), area: t('Gangdong coast, Buk-gu', '북구 강동 해안', '北区・江東海岸', '北区·江东海岸'),
    near: t('Gangdong Sanha 2-ro 7, by Jeongja and the pebble beaches', '강동산하2로 7, 정자항·몽돌해변 근처', '江東山下2路7、亭子港・小石海岸の近く', '江东山下2路7号，靠近亭子港和鹅卵石海滩'),
    summary: t('Sea-view rooms with a full spa and sauna on the quiet northern coast; 131 rooms, free parking.', '한적한 북쪽 해안의 오션뷰 객실 131개, 스파·사우나, 무료 주차.', '静かな北の海岸のオーシャンビュー131室、スパ・サウナ、無料駐車場。', '安静北部海岸的131间海景房，设SPA和桑拿，免费停车。'),
    features: [F.ocean, F.sauna, F.parking], price: { amt: 108300, cur: 'KRW' }, score: 9.0, rating: '4.5 / 5 (475)', source: CARMORE },
  { id: 'hound-hotel-ulsan', kind: 'hotel', img: 'photo-1709805619372-40de3f158e83',
    name: t('Hound Hotel Ulsan', '하운드호텔 울산', 'ハウンドホテル蔚山', '猎犬酒店蔚山'), area: t('Ulsan city', '울산 시내', '蔚山市内', '蔚山市区'),
    near: t('Check the exact branch on the booking page', '정확한 지점 위치는 예약 페이지에서 확인', '支店の場所は予約ページで確認', '具体分店位置请在预订页面确认'),
    summary: t('A newer Korean mid-range chain with clean, compact rooms, listed among Trip.com’s Ulsan picks.', '깔끔하고 아담한 객실의 국내 중저가 체인. 트립닷컴 울산 추천 목록에 있어요.', '清潔でコンパクトな客室の韓国の中価格チェーン。Trip.comの蔚山おすすめに掲載。', '客房干净紧凑的韩国中档连锁，列入Trip.com蔚山推荐。'),
    features: [F.parking], price: { amt: 0, cur: 'KRW' }, rating: '-', source: 'Trip.com' },
  { id: 'hotel-force-ktx', kind: 'hotel', img: 'photo-1555854877-bab0e564b8d5',
    name: t('Hotel Force (KTX Ulsan Station)', '호텔포스 (KTX 울산역)', 'ホテルフォース（KTX蔚山駅）', 'Force酒店（KTX蔚山站）'), area: t('KTX Ulsan Station, Ulju-gun', '울주군 KTX 울산역', '蔚州郡・KTX蔚山駅', '蔚州郡·KTX蔚山站'),
    near: t('Near KTX Ulsan Station, good for an early train or the Alps', 'KTX 울산역 근처. 이른 기차나 영남알프스 일정에 좋아요', 'KTX蔚山駅の近く。早朝の列車やアルプス観光に', '靠近KTX蔚山站，适合早班车或去阿尔卑斯'),
    summary: t('A practical station hotel with parking for travellers arriving by KTX or heading to Eonyang.', 'KTX로 도착하거나 언양으로 가는 여행자를 위한 실용적인 역세권 호텔, 주차 가능.', 'KTXで到着する人や彦陽へ向かう人向けの実用的な駅近ホテル、駐車場あり。', '为乘KTX抵达或前往彦阳旅客准备的实用站前酒店，可停车。'),
    features: [F.ktx, F.parking], price: { amt: 0, cur: 'KRW' }, rating: '-', source: CARMORE },
  { id: 'hotel-meokja-alps', kind: 'resort', img: 'photo-1631049421450-348ccd7f8949',
    name: t('Hotel Meokja.com Alps', '호텔먹자닷컴 알프스점', 'ホテルモクチャドットコム アルプス店', '吃货酒店 阿尔卑斯店'), area: t('Alps hot springs, Ulju-gun', '울주군 알프스온천', '蔚州郡・アルプス温泉', '蔚州郡·阿尔卑斯温泉'),
    near: t('Alps Oncheon 1-gil 1, at the foot of the Yeongnam Alps', '알프스온천1길 1, 영남알프스 자락', 'アルプス温泉1キル1、嶺南アルプスのふもと', '阿尔卑斯温泉1街1号，岭南阿尔卑斯山脚'),
    summary: t('35 rooms with in-room hot tubs, an indoor pool and free breakfast. The top-rated stay on Carmore (4.8).', '객실 스파가 있는 35실, 실내 수영장, 무료 조식. 카모아 평점 4.8로 최상위.', '客室スパ付き35室、屋内プール、無料朝食。Carmore評価4.8で最上位。', '35间带按摩浴缸的客房、室内泳池、免费早餐，Carmore评分4.8居首。'),
    features: [F.hottub, F.pool, F.breakfast, F.hike], price: { amt: 69336, cur: 'KRW' }, score: 9.6, rating: '4.8 / 5 (50)', source: CARMORE },
  { id: 'hotel-ganwoljae', kind: 'resort', img: 'photo-1784686439459-68bba6282d95',
    name: t('Hotel Ganwoljae', '호텔 간월재', 'ホテル肝月峠', '肝月岭酒店'), area: t('Alps hot springs, Ulju-gun', '울주군 알프스온천', '蔚州郡・アルプス温泉', '蔚州郡·阿尔卑斯温泉'),
    near: t('Alps Oncheon 5-gil 39, Sangbuk-myeon', '상북면 알프스온천5길 39', '上北面アルプス温泉5キル39', '上北面阿尔卑斯温泉5街39号'),
    summary: t('A small 27-room hot-spring hotel with a Korean breakfast, made for hikers heading to Ganwoljae.', '간월재 산행객을 위한 27실 온천 호텔, 한식 조식.', '肝月峠へ向かう登山客向けの27室の温泉ホテル、韓国式朝食。', '专为前往肝月岭登山客设计的27间温泉酒店，提供韩式早餐。'),
    features: [F.spa, F.hike, F.parking], price: { amt: 119432, cur: 'KRW' }, score: 9.2, rating: '4.6 / 5 (109)', source: CARMORE },
  { id: 'daldong-cozy-house', kind: 'home', img: 'photo-1549638441-b787d2e11f14',
    name: t('Cozy house in Dal-dong (Airbnb)', '달동 아늑한 집 (에어비앤비)', '達洞の居心地いい家（Airbnb）', '达洞温馨小屋（爱彼迎）'), area: t('Dal-dong, Nam-gu', '남구 달동', '南区・達洞', '南区·达洞'),
    near: t('Walk to the Samsan and Dal-dong shopping streets', '삼산·달동 쇼핑가 도보권', '三山・達洞の繁華街まで徒歩', '步行可到三山和达洞购物街'),
    summary: t('A small whole house rated 4.99 from 144 reviews. Local living with downtown on your doorstep.', '후기 144개, 평점 4.99의 작은 독채. 시내 바로 옆에서 현지인처럼 지내요.', 'レビュー144件、評価4.99の小さな一棟。市内すぐそばで地元暮らし。', '144条评价、4.99分的小独栋，紧邻市区，像本地人一样生活。'),
    features: [F.whole, F.kitchen, F.shop], price: { amt: 0, cur: 'KRW' }, score: 10, rating: '4.99 / 5 (144)', source: 'Airbnb' },
  { id: 'samsan-duplex-house', kind: 'home', img: 'photo-1639678349557-ffe5bed73ce7',
    name: t('Duplex house for 10, Samsan (Airbnb)', '삼산동 10인 복층 하우스 (에어비앤비)', '三山洞10人用メゾネット（Airbnb）', '三山洞10人复式屋（爱彼迎）'), area: SAMSAN,
    near: t('In Samsan, near the department stores', '삼산동 백화점 근처', '三山洞のデパートの近く', '三山洞百货公司附近'),
    summary: t('A two-floor house for big groups and families, rated 4.93 from 147 reviews.', '대가족·단체 여행에 맞는 복층 하우스, 후기 147개 평점 4.93.', '大人数・家族向けのメゾネット。レビュー147件、評価4.93。', '适合大家庭和团体的复式房，147条评价4.93分。'),
    features: [F.whole, F.family, F.kitchen], price: { amt: 0, cur: 'KRW' }, score: 9.9, rating: '4.93 / 5 (147)', source: 'Airbnb' },
  { id: 'dalbit-eunhasu-guesthouse', kind: 'home', img: 'photo-1711059985570-4c32ed12a12c',
    name: t('Dalbit Eunhasu Guesthouse', '울산 달빛은하수 게스트하우스', '月光銀河ゲストハウス', '月光银河民宿'), area: t('Nam-gu, near Ulsan Citizens’ Park', '남구, 울산대공원 근처', '南区・蔚山大公園の近く', '南区·蔚山大公园附近'),
    near: t('About 8 min by car from the park; public parking nearby', '공원에서 차로 약 8분, 근처 공영주차장', '公園から車で約8分、近くに公営駐車場', '距公园车程约8分钟，附近有公共停车场'),
    summary: t('A stylish small guesthouse with a friendly host, rated 9.4 from 61 Yeogi reviews. Good value for solo travellers.', '친절한 호스트의 감성 게스트하우스, 여기어때 후기 61개 평점 9.4. 1인 여행자에게 가성비가 좋아요.', '親切なホストのおしゃれなゲストハウス。Yeogiレビュー61件で評価9.4、一人旅にお得。', '主人热情的小清新民宿，Yeogi 61条评价9.4分，独自旅行超值。'),
    features: [F.parking], price: { amt: 0, cur: 'KRW' }, score: 9.4, rating: '9.4 / 10 (61)', source: 'Yeogi' },
];

// Shown when a stay's price could not be read from the booking sites (price.amt 0).
export const askPrice: Txt = t('Rates by date', '날짜별 요금', '日付で変動', '按日期报价');
