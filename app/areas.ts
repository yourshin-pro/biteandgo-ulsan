// Where to base yourself in Ulsan: neighbourhoods by travel style. Used on HOME and STAY.
// `match` is a substring of a stay's English area name.
import type { T4 } from './tx';

export type Area = { id: string; icon: string; img: string; name: T4; style: T4; good: T4; match: string };

export const areas: Area[] = [
  { id: 'samsan', icon: '🛍', img: 'photo-1768006377747-b22e5e36bf45', match: 'Samsan',
    name: { en: 'Samsan', ko: '삼산', ja: '三山', zh: '三山' },
    style: { en: 'Hotels, shopping, nightlife', ko: '호텔·쇼핑·밤 문화', ja: 'ホテル・ショッピング・ナイトライフ', zh: '酒店·购物·夜生活' },
    good: { en: 'Ulsan’s hotel district: department stores, the bus terminal, the fish market and late food all around.', ko: '울산 호텔가. 백화점, 버스터미널, 수산시장, 늦게까지 여는 식당이 다 가까워요.', ja: '蔚山のホテル街。デパート、バスターミナル、水産市場、深夜まで開く店が近い。', zh: '蔚山酒店区：百货公司、客运站、水产市场和深夜餐厅都在附近。' } },
  { id: 'seongnam', icon: '🎋', img: 'photo-1722138125260-bd73fc1baca0', match: 'Jung-gu',
    name: { en: 'Seongnam & Taehwa River', ko: '성남동·태화강', ja: '城南洞・太和江', zh: '城南洞·太和江' },
    style: { en: 'Old downtown, river walks', ko: '원도심·강변 산책', ja: '旧市街・川辺の散歩', zh: '老城区·河边散步' },
    good: { en: 'Walk to the National Garden, the bamboo forest, Culture Street and the night market.', ko: '국가정원, 십리대숲, 문화의거리, 야시장까지 걸어서 가요.', ja: '国家庭園、十里竹林、文化の通り、夜市まで徒歩。', zh: '步行可到国家庭园、十里竹林、文化街和夜市。' } },
  { id: 'ilsan', icon: '🌊', img: 'photo-1602227019790-94cf15ae215e', match: 'Dong-gu',
    name: { en: 'Ilsan Beach & Daewangam', ko: '일산해수욕장·대왕암', ja: '日山海水浴場・大王岩', zh: '日山海滩·大王岩' },
    style: { en: 'Sea views, coastal walks', ko: '오션뷰·해안 산책', ja: 'オーシャンビュー・海岸散歩', zh: '海景·海岸散步' },
    good: { en: 'Wake up by the sea, walk the pine forest to Daewangam and eat fresh fish at Bangeojin.', ko: '바다 앞에서 눈 뜨고, 송림 따라 대왕암까지 걷고, 방어진에서 회 한 접시.', ja: '海辺で目覚め、松林を大王岩まで歩き、方魚津で新鮮な刺身を。', zh: '在海边醒来，穿过松林走到大王岩，再去方鱼津吃生鱼片。' } },
  { id: 'jangsaengpo', icon: '🐋', img: 'photo-1568430462989-44163eb1752f', match: 'Jangsaengpo',
    name: { en: 'Jangsaengpo', ko: '장생포', ja: '長生浦', zh: '长生浦' },
    style: { en: 'Whale town, families', ko: '고래마을·가족 여행', ja: 'クジラの町・家族旅行', zh: '鲸鱼小镇·家庭游' },
    good: { en: 'Whale Museum, dolphins, the monorail and the whale-watching cruise, all within a short walk.', ko: '고래박물관, 돌고래, 모노레일, 고래바다여행선이 모두 걸어서 가까워요.', ja: 'クジラ博物館、イルカ、モノレール、クジラ観察船がすべて徒歩圏。', zh: '鲸鱼博物馆、海豚、单轨列车和观鲸游船都在步行范围。' } },
  { id: 'gangdong', icon: '🦀', img: 'photo-1738154841237-93c18eb3e673', match: 'Buk-gu',
    name: { en: 'Gangdong & Jeongja', ko: '강동·정자', ja: '江東・亭子', zh: '江东·亭子' },
    style: { en: 'Quiet coast, crab dinners', ko: '한적한 해안·대게', ja: '静かな海岸・カニ', zh: '安静海岸·雪蟹' },
    good: { en: 'Pebble beaches, lava columns and the crab street at Jeongja Port.', ko: '몽돌해변, 주상절리, 정자항 대게거리.', ja: '小石の浜、柱状節理、亭子港のカニ通り。', zh: '鹅卵石海滩、柱状节理和亭子港雪蟹街。' } },
  { id: 'alps', icon: '⛰', img: 'photo-1767942732486-0e15bd9a5818', match: 'Ulju-gun',
    name: { en: 'Eonyang & Yeongnam Alps', ko: '언양·영남알프스', ja: '彦陽・嶺南アルプス', zh: '彦阳·岭南阿尔卑斯' },
    style: { en: 'Hiking, hot springs, KTX', ko: '산행·온천·KTX', ja: '登山・温泉・KTX', zh: '徒步·温泉·KTX' },
    good: { en: 'Hot-spring hotels at the foot of the Alps, bulgogi town and the KTX station nearby.', ko: '영남알프스 자락의 온천 호텔, 불고기 마을, 가까운 KTX역.', ja: 'アルプスのふもとの温泉ホテル、プルコギの町、近くのKTX駅。', zh: '阿尔卑斯山脚的温泉酒店、烤肉小镇和附近的KTX站。' } },
  { id: 'jinha', icon: '🌅', img: 'photo-1715549950648-2fdf9f134b2d', match: 'Ulju coast',
    name: { en: 'Jinha Beach & Ganjeolgot', ko: '진하해수욕장·간절곶', ja: '鎮下海水浴場・艮絶串', zh: '镇下海水浴场·艮绝串' },
    style: { en: 'Sunrise coast, surfing', ko: '해돋이 해안·서핑', ja: '日の出の海岸・サーフィン', zh: '日出海岸·冲浪' },
    good: { en: 'Small hotels by the sand, first sunrise at Ganjeolgot and raw fish at Gangyang.', ko: '해변 앞 작은 호텔, 간절곶 해돋이, 강양 회단지.', ja: '砂浜前の小さなホテル、艮絶串の日の出、江陽の刺身。', zh: '海边小酒店、艮绝串日出和江阳生鱼片。' } },
];

export const stayTypes: { id: string; now: boolean; name: T4; d: T4 }[] = [
  { id: 'hotel', now: true, name: { en: 'Hotel', ko: '호텔', ja: 'ホテル', zh: '酒店' }, d: { en: 'Tourist & business hotels', ko: '관광호텔·비즈니스호텔', ja: '観光・ビジネスホテル', zh: '观光及商务酒店' } },
  { id: 'motel', now: false, name: { en: 'Budget motel', ko: '가성비 모텔', ja: '格安モーテル', zh: '平价汽车旅馆' }, d: { en: 'Clean rooms near stations and terminals', ko: '역·터미널 근처 깔끔한 객실', ja: '駅・ターミナル近くの清潔な客室', zh: '车站和客运站附近的干净房间' } },
  { id: 'hostel', now: true, name: { en: 'Hostel', ko: '호스텔', ja: 'ホステル', zh: '青年旅舍' }, d: { en: 'Backpackers & solo travellers', ko: '배낭여행·1인 여행', ja: 'バックパッカー・一人旅', zh: '背包客·独自旅行' } },
  { id: 'residence', now: false, name: { en: 'Residence', ko: '레지던스', ja: 'レジデンス', zh: '公寓式酒店' }, d: { en: 'Licensed serviced apartments', ko: '합법 등록 생활숙박시설', ja: '登録済みのサービスアパート', zh: '合法登记的服务式公寓' } },
  { id: 'local-home', now: true, name: { en: 'Local home', ko: '도시민박', ja: '民泊', zh: '民宿' }, d: { en: 'Registered homestays for foreign guests', ko: '외국인관광 도시민박업', ja: '外国人観光向け登録民泊', zh: '登记的外国游客民宿' } },
  { id: 'special', now: true, name: { en: 'Special stay', ko: '스페셜 스테이', ja: 'スペシャルステイ', zh: '特色住宿' }, d: { en: 'Pensions, resorts, hanok', ko: '펜션·리조트·한옥', ja: 'ペンション・リゾート・韓屋', zh: '民宿·度假村·韩屋' } },
];
