// ULSAN GO (Dec 2026): tours, tickets and experiences in Ulsan that BITE & GO plans to sell through local operators.
// Researched from the city and district tourism pages and public listings; copy is our own. Not partners yet,
// so prices are rough estimates until contracts are signed.
import type { T4 } from './tx';

type S = [string, string, string, string]; // en, ko, ja, zh
const L = (a: S): T4 => ({ en: a[0], ko: a[1], ja: a[2], zh: a[3] });

export type TourCat = 'day' | 'water' | 'night' | 'pass' | 'class' | 'wellness';
export type TourArea = 'jung' | 'nam' | 'dong' | 'buk' | 'ulju' | 'multi';
export type TourX = {
  id: string; cat: TourCat; area: TourArea; img: string; price: number;
  title: T4; summary: T4; highlights: T4[]; duration: T4; meet: T4; guide: T4;
  program?: T4[]; place?: string; pos?: [number, number];
};

export const tourCats: Record<TourCat, T4> = {
  day: L(['Day tours', '일일 투어', '日帰りツアー', '一日游']),
  water: L(['On the water', '바다·강 체험', '海・川の体験', '海上·河上']),
  night: L(['Night views', '야경 투어', '夜景ツアー', '夜景游']),
  pass: L(['Passes & tickets', '입장권·패스', '入場券・パス', '门票·通票']),
  class: L(['Classes & experiences', '클래스·체험', 'クラス・体験', '课程·体验']),
  wellness: L(['Spa & wellness', '온천·웰니스', '温泉・ウェルネス', '温泉·养生']),
};

export const tourAreas: { id: TourArea; name: T4 }[] = [
  { id: 'nam', name: L(['Nam-gu & Jangsaengpo', '남구·장생포', '南区・長生浦', '南区·长生浦']) },
  { id: 'jung', name: L(['Jung-gu & Taehwa River', '중구·태화강', '中区・太和江', '中区·太和江']) },
  { id: 'dong', name: L(['Dong-gu coast', '동구 해안', '東区の海岸', '东区海岸']) },
  { id: 'ulju', name: L(['Ulju-gun', '울주군', '蔚州郡', '蔚州郡']) },
  { id: 'multi', name: L(['Pickup & multi-stop', '픽업·여러 지역', '送迎・複数エリア', '接送·多地']) },
];

const t = (
  id: string, cat: TourCat, area: TourArea, img: string, price: number,
  title: S, summary: S, highlights: S[], program: S[], duration: S, meet: S, place: string | undefined, guide: S, pos?: [number, number],
): TourX => ({
  id, cat, area, img: `photo-${img}`, price, place, pos,
  title: L(title), summary: L(summary), highlights: highlights.map(L), program: program.map(L),
  duration: L(duration), meet: L(meet), guide: L(guide),
});

const SELF: S = ['Self-guided (ticket only)', '자유 이용 (입장권)', 'フリー利用（入場券）', '自由使用（门票）'];
const EN_KO: S = ['English · Korean', '영어 · 한국어', '英語・韓国語', '英语 · 韩语'];
const KO_AUDIO: S = ['Korean, with an English info sheet from us', '한국어 해설 (BITE & GO 영문 안내지 제공)', '韓国語の解説（BITE & GOの英語案内付き）', '韩语讲解（附BITE & GO英文说明）'];

export const tours: TourX[] = [
  t('whale-cruise', 'water', 'nam', '1568430328012-21ed450453ea', 20000,
    ['Jangsaengpo whale-watching cruise', '장생포 고래바다여행선', '長生浦クジラ観察クルーズ', '长生浦观鲸游船'],
    ['Sail out from Korea’s old whaling port to look for dolphins and minke whales in the East Sea. Common dolphins appear in large pods on lucky days.', '옛 포경항 장생포에서 출항해 동해의 돌고래와 밍크고래를 찾아요. 운 좋은 날엔 참돌고래 떼를 만나요.', 'かつての捕鯨港・長生浦から出航し、東海のイルカやミンククジラを探します。運が良ければ大群に出会えます。', '从昔日捕鲸港长生浦出海，寻找东海的海豚和小须鲸，运气好能遇到大群海豚。'],
    [['Dolphin pods in season', '시즌엔 돌고래 떼', 'シーズンはイルカの群れ', '季节性海豚群'], ['Live commentary on board', '선상 해설', '船上解説', '船上讲解'], ['Pairs with the Whale Museum', '고래박물관과 함께', 'クジラ博物館とセットで', '可与鲸鱼博物馆搭配']],
    [['Check in at the Jangsaengpo pier ticket office', '장생포 선착장 매표소 체크인', '長生浦船着場の窓口で受付', '长生浦码头售票处登记'], ['About 3 hours at sea', '약 3시간 바다 탐사', '約3時間の航海', '约3小时海上'], ['Back at the pier, walk to the Whale Village', '선착장 복귀 후 고래문화마을로', '船着場に戻りクジラ文化村へ', '返回码头后步行去鲸鱼文化村']],
    ['About 3 hours', '약 3시간', '約3時間', '约3小时'],
    ['Jangsaengpo cruise pier', '장생포 고래바다여행선 선착장', '長生浦クルーズ船着場', '长生浦游船码头'], '장생포 고래바다여행선 (남구 장생포고래로)', KO_AUDIO, [35.4925, 129.3875]),
  t('jangsaengpo-combo', 'pass', 'nam', '1769080788401-c96c0e97f189', 12000,
    ['Jangsaengpo whale town combo ticket', '장생포 고래문화특구 통합 입장권', '長生浦クジラ文化特区セット券', '长生浦鲸鱼文化特区联票'],
    ['One ticket for the Whale Museum, the Whale Eco-Experience Hall with dolphins, the 1960s Whale Culture Village and the monorail.', '고래박물관, 돌고래가 있는 고래생태체험관, 1960년대 고래문화마을, 모노레일을 한 번에.', 'クジラ博物館、イルカのいる生態体験館、1960年代のクジラ文化村、モノレールをまとめて。', '一张票游鲸鱼博物馆、有海豚的生态体验馆、60年代鲸鱼文化村和单轨列车。'],
    [['Dolphins in the eco hall', '생태체험관 돌고래', '体験館のイルカ', '体验馆海豚'], ['Retro village photo spots', '레트로 마을 포토존', 'レトロな村のフォトスポット', '复古村拍照点'], ['Monorail views of the port', '모노레일에서 보는 항구', 'モノレールから港の眺め', '单轨列车看港口']],
    [['Start at the Whale Museum', '고래박물관에서 시작', 'クジラ博物館からスタート', '从鲸鱼博物馆出发'], ['Eco-Experience Hall', '고래생태체험관', 'クジラ生態体験館', '鲸鱼生态体验馆'], ['Monorail up to the Whale Village', '모노레일 타고 고래문화마을', 'モノレールでクジラ文化村へ', '乘单轨列车到鲸鱼文化村']],
    ['Half day', '반나절', '半日', '半天'],
    ['Whale Museum, Jangsaengpo', '장생포 고래박물관', '長生浦クジラ博物館', '长生浦鲸鱼博物馆'], '장생포고래박물관 (남구 장생포고래로 244)', SELF, [35.4935, 129.3860]),
  t('city-tour-bus', 'day', 'multi', '1548083200-1cad008a530d', 10000,
    ['Ulsan City Tour bus', '울산시티투어 버스', '蔚山シティツアーバス', '蔚山城市观光巴士'],
    ['The city’s own tour buses run themed loops (coast, Taehwa River, industry, night) from Taehwagang and KTX Ulsan stations. Cheap, easy and planned around the big sights.', '울산시가 운영하는 시티투어. 태화강역·KTX울산역에서 해안, 태화강, 산업, 야경 등 테마 코스로 출발해요. 저렴하고 편해요.', '市が運営するシティツアー。太和江駅・KTX蔚山駅から海岸、太和江、産業、夜景などのテーマコースで出発。', '由市政府运营，从太和江站和KTX蔚山站出发，有海岸、太和江、产业、夜景等主题路线，便宜省心。'],
    [['Daewangam, Taehwa River or the shipyards', '대왕암·태화강·조선소 코스', '大王岩・太和江・造船所コース', '大王岩·太和江·造船厂路线'], ['Commentary on board', '차내 해설', '車内解説', '车上讲解'], ['We book the right course for your day', 'BITE & GO가 일정에 맞는 코스 예약', 'BITE & GOが日程に合うコースを予約', 'BITE & GO帮你预订合适路线']],
    [['Meet at Taehwagang Station or KTX Ulsan', '태화강역 또는 KTX울산역 집결', '太和江駅またはKTX蔚山駅に集合', '在太和江站或KTX蔚山站集合'], ['3–4 stops with time at each', '3~4곳 정차, 장소별 자유 시간', '3〜4か所に停車、各所で自由時間', '停3–4个点，每处有自由时间'], ['Drop-off at the start point', '출발지로 복귀', '出発地へ戻る', '返回出发地']],
    ['About 4–7 hours by course', '코스별 약 4~7시간', 'コースにより約4〜7時間', '视路线约4–7小时'],
    ['Taehwagang Station or KTX Ulsan Station', '태화강역 또는 KTX울산역', '太和江駅またはKTX蔚山駅', '太和江站或KTX蔚山站'], '울산 태화강역', KO_AUDIO, [35.5390, 129.3530]),
  t('alps-ganwoljae-hike', 'day', 'ulju', '1767942732486-0e15bd9a5818', 59000,
    ['Yeongnam Alps silver-grass hike (Ganwoljae)', '영남알프스 간월재 억새 트레킹', '嶺南アルプス・肝月峠ススキトレッキング', '岭南阿尔卑斯肝月岭芒草徒步'],
    ['A guided day on the ridge everyone photographs in autumn: silver grass to the horizon, then Eonyang bulgogi on the way back.', '가을이면 모두가 사진 찍는 능선을 가이드와 함께. 끝없는 억새밭을 걷고, 돌아오는 길에 언양불고기.', '秋に誰もが写真を撮る稜線をガイドと。果てしないススキ野原を歩き、帰りに彦陽プルコギ。', '跟向导走秋天人人拍照的山脊，一望无际的银色芒草，回程吃彦阳烤肉。'],
    [['Transport from Samsan or KTX Ulsan', '삼산·KTX울산역 출발 차량', '三山・KTX蔚山駅から送迎', '三山或KTX蔚山站接送'], ['Easy-to-moderate route', '초중급 코스', '初中級コース', '初中级路线'], ['Bulgogi lunch stop (pay on site)', '불고기 점심 (현장 결제)', 'プルコギ昼食（現地払い）', '烤肉午餐（现场付费）']],
    [['Pickup and drive to the Alps welcome centre', '픽업 후 영남알프스 웰컴센터 이동', '送迎、アルプスのウェルカムセンターへ', '接送前往阿尔卑斯游客中心'], ['Hike up to Ganwoljae pass', '간월재까지 산행', '肝月峠まで登山', '徒步到肝月岭'], ['Descend, bulgogi in Eonyang, drop-off', '하산 후 언양 불고기, 귀가', '下山、彦陽でプルコギ、解散', '下山后彦阳吃烤肉，送回']],
    ['About 8 hours', '약 8시간', '約8時間', '约8小时'],
    ['Pickup in Samsan or at KTX Ulsan Station', '삼산 또는 KTX울산역 픽업', '三山またはKTX蔚山駅で送迎', '三山或KTX蔚山站接'], undefined, EN_KO),
  t('petroglyph-eonyang-day', 'day', 'multi', '1659844786614-31ddc78d1840', 69000,
    ['UNESCO petroglyphs & Eonyang day', '반구천 암각화 & 언양 하루 여행', '世界遺産の岩刻画と彦陽の一日', '世界遗产岩画与彦阳一日游'],
    ['See the 7,000-year-old whale carvings of the Bangucheon valley with a guide who explains them, then lunch in the bulgogi town and the old Eonyang fortress walls.', '7천 년 전 고래 그림이 새겨진 반구천 암각화를 해설과 함께 보고, 불고기 마을 점심과 언양읍성까지.', '7千年前のクジラが刻まれた盤亀川の岩刻画を解説付きで。昼は彦陽プルコギ、彦陽邑城も。', '跟讲解员看盘龟川7000年前的鲸鱼岩画，午餐吃彦阳烤肉，再看彦阳邑城。'],
    [['Ulsan Petroglyph Museum', '울산암각화박물관', '蔚山岩刻画博物館', '蔚山岩画博物馆'], ['Daegok-ri & Cheonjeon-ri carvings', '대곡리·천전리 암각화', '大谷里・川前里の岩刻画', '大谷里·川前里岩画'], ['Bulgogi lunch in Eonyang', '언양 불고기 점심', '彦陽でプルコギ昼食', '彦阳烤肉午餐']],
    [['Pickup', '픽업', '送迎', '接送'], ['Museum and the valley trail', '박물관과 암각화 탐방로', '博物館と岩刻画の遊歩道', '博物馆与岩画步道'], ['Lunch, Eonyang fortress, drop-off', '점심, 언양읍성, 귀가', '昼食、彦陽邑城、解散', '午餐、彦阳邑城、送回']],
    ['About 7 hours', '약 7시간', '約7時間', '约7小时'],
    ['Pickup in Samsan or at KTX Ulsan Station', '삼산 또는 KTX울산역 픽업', '三山またはKTX蔚山駅で送迎', '三山或KTX蔚山站接'], '반구천의 암각화', EN_KO),
  t('east-coast-day', 'day', 'multi', '1602227019790-94cf15ae215e', 55000,
    ['East coast day: Daewangam, Seulldo & Jeongja', '동해안 하루: 대왕암·슬도·정자항', '東海岸の一日：大王岩・瑟島・亭子港', '东海岸一日：大王岩·瑟岛·亭子港'],
    ['Ulsan’s rocky coast in one day with a driver: the pine forest and suspension bridge at Daewangam, Seulldo’s lighthouse, and the whale lighthouses and crab street at Jeongja.', '드라이버와 함께 울산 바위 해안을 하루에. 대왕암 송림과 출렁다리, 슬도 등대, 정자항 고래등대와 대게거리.', 'ドライバーと蔚山の岩の海岸を一日で。大王岩の松林と吊り橋、瑟島の灯台、亭子港のクジラ灯台とカニ通り。', '与司机一天游遍蔚山礁石海岸：大王岩松林和吊桥、瑟岛灯塔、亭子港鲸鱼灯塔和蟹街。'],
    [['Daewangam suspension bridge', '대왕암 출렁다리', '大王岩の吊り橋', '大王岩吊桥'], ['Gangdong lava columns', '강동 주상절리', '江東の柱状節理', '江东柱状节理'], ['Crab lunch option', '대게 점심 선택', 'カニ昼食オプション', '可选雪蟹午餐']],
    [['Pickup in Samsan', '삼산 픽업', '三山で送迎', '三山接'], ['Daewangam Park and Ilsan Beach', '대왕암공원·일산해수욕장', '大王岩公園・日山海水浴場', '大王岩公园·日山海滩'], ['Seulldo, Jujeon, Gangdong, Jeongja Port', '슬도, 주전, 강동, 정자항', '瑟島、朱田、江東、亭子港', '瑟岛、朱田、江东、亭子港']],
    ['About 7 hours', '약 7시간', '約7時間', '约7小时'],
    ['Pickup in Samsan', '삼산 픽업', '三山で送迎', '三山接'], '대왕암공원', EN_KO),
  t('industry-night-view', 'night', 'multi', '1761411926330-2c50890a155d', 29000,
    ['Industrial night lights tour', '울산공단 야경 투어', '蔚山工業団地の夜景ツアー', '蔚山工业区夜景游'],
    ['Ulsan’s petrochemical plants light up like a sci-fi city after dark. Visit the Ulsan Bridge Observatory and Jangsaengpo for the best views.', '밤이 되면 석유화학단지가 SF 도시처럼 빛나요. 울산대교 전망대와 장생포 포인트에서 가장 멋지게 봐요.', '夜になると石油化学団地がSF都市のように輝きます。蔚山大橋展望台と長生浦から一番の眺めを。', '夜晚石化工业区像科幻城市般闪耀，在蔚山大桥观景台和长生浦欣赏最佳景色。'],
    [['Ulsan Bridge Observatory', '울산대교 전망대', '蔚山大橋展望台', '蔚山大桥观景台'], ['Plant lights from Jangsaengpo', '장생포에서 보는 공단 불빛', '長生浦から見る工場夜景', '长生浦看工厂灯光'], ['Photo tips from the guide', '가이드의 사진 팁', 'ガイドの写真のコツ', '向导拍照技巧']],
    [['Evening pickup in Samsan', '저녁 삼산 픽업', '夕方三山で送迎', '傍晚三山接'], ['Observatory (closed Mondays)', '전망대 (월요일 휴무)', '展望台（月曜休み）', '观景台（周一闭馆）'], ['Jangsaengpo night viewpoint, drop-off', '장생포 야경 포인트, 귀가', '長生浦の夜景ポイント、解散', '长生浦夜景点，送回']],
    ['About 3 hours', '약 3시간', '約3時間', '约3小时'],
    ['Pickup in Samsan', '삼산 픽업', '三山で送迎', '三山接'], '울산대교전망대', EN_KO),
  t('taehwa-sup', 'water', 'jung', '1716903037038-250dc9442bc6', 40000,
    ['Stand-up paddle on the Taehwa River', '태화강 SUP 패들보드 체험', '太和江SUPパドルボード体験', '太和江桨板体验'],
    ['A beginner SUP lesson on the calm river beside the National Garden, one of the leisure picks on Nam-gu’s tourism site.', '국가정원 옆 잔잔한 강에서 즐기는 초보 SUP 강습. 남구 관광 누리집이 추천하는 레저 체험이에요.', '国家庭園そばの穏やかな川で初心者SUPレッスン。南区観光サイトおすすめのレジャー。', '在国家庭园旁平静河面上的初学者桨板课，南区旅游网推荐的休闲项目。'],
    [['Board, paddle and life vest', '보드·패들·구명조끼 포함', 'ボード・パドル・ライフジャケット込み', '含桨板、桨和救生衣'], ['Small group with an instructor', '강사와 소규모 진행', 'インストラクターと少人数', '教练带小团'], ['Warm months only', '따뜻한 계절에만 운영', '暖かい季節のみ', '仅温暖季节开放']],
    [['Safety briefing on land', '지상 안전 교육', '陸上で安全説明', '陆上安全讲解'], ['Paddle practice', '패들 연습', 'パドル練習', '划桨练习'], ['Free paddle along the garden', '정원 따라 자유 패들', '庭園沿いを自由に', '沿庭园自由划行']],
    ['About 2 hours', '약 2시간', '約2時間', '约2小时'],
    ['Taehwa River leisure dock', '태화강 수상레저 선착장', '太和江の水上レジャー乗り場', '太和江水上休闲码头'], undefined, EN_KO),
  t('onggi-class', 'class', 'ulju', '1604922849831-da62a9fe70be', 15000,
    ['Onggi pottery class', '외고산 옹기 만들기 체험', 'オンギ（甕）作り体験', '瓮器制作体验'],
    ['Shape a small earthenware pot with a craftsman in Korea’s largest onggi village, then tour the museum and kilns.', '국내 최대 옹기마을에서 장인과 함께 작은 옹기를 빚고, 박물관과 가마도 둘러봐요.', '韓国最大のオンギ村で職人と小さな甕を作り、博物館と窯も見学。', '在韩国最大的瓮器村跟匠人做小瓮，再参观博物馆和窑炉。'],
    [['Hands-on with a master potter', '장인과 직접 만들기', '職人と手作り', '跟匠人亲手做'], ['Ship your piece home (extra)', '완성품 배송 (추가 비용)', '作品の配送（別料金）', '作品可寄送（另付费）'], ['Next to Namchang Station', '남창역 바로 옆', '南倉駅のすぐそば', '紧邻南仓站']],
    [['Arrive at the village experience centre', '옹기마을 체험장 도착', '村の体験場に到着', '到达瓮器村体验场'], ['Class (about 1 hour)', '체험 (약 1시간)', '体験（約1時間）', '体验（约1小时）'], ['Onggi Museum and village walk', '옹기박물관과 마을 산책', 'オンギ博物館と村の散策', '瓮器博物馆与村落散步']],
    ['About 2 hours', '약 2시간', '約2時間', '约2小时'],
    ['Oegosan Onggi Village', '외고산옹기마을', '外古山オンギ村', '外古山瓮器村'], '외고산옹기마을 (울주군 온양읍 외고산3길 36)', KO_AUDIO, [35.4310, 129.2770]),
  t('alps-hot-spring', 'wellness', 'ulju', '1631049421450-348ccd7f8949', 10000,
    ['Alps hot-spring bath day pass', '영남알프스 온천 이용권', '嶺南アルプス温泉の入浴券', '岭南阿尔卑斯温泉入浴券'],
    ['Soak tired legs after a hike in the Alps hot-spring village at Deungeok, a short drive from Ganwoljae.', '간월재 산행 후 가까운 등억 알프스온천 마을에서 피로를 풀어요.', '肝月峠の登山後、近くの登億アルプス温泉村で疲れを癒して。', '肝月岭徒步后，在附近的登亿阿尔卑斯温泉村泡汤解乏。'],
    [['Natural hot-spring water', '천연 온천수', '天然温泉', '天然温泉水'], ['Easy add-on to the Alps hike', '알프스 산행과 함께', 'アルプス登山とセットで', '可搭配阿尔卑斯徒步'], ['Towels on site', '수건 현장 제공', 'タオルは現地で', '现场提供毛巾']],
    [['Show your voucher at the front desk', '프런트에서 이용권 제시', 'フロントで券を提示', '前台出示券'], ['Bath and sauna', '목욕과 사우나', '入浴とサウナ', '泡澡与桑拿'], ['Rest area', '휴게 공간', '休憩スペース', '休息区']],
    ['About 2 hours', '약 2시간', '約2時間', '约2小时'],
    ['Alps hot-spring village, Sangbuk-myeon', '상북면 알프스온천 마을', '上北面アルプス温泉村', '上北面阿尔卑斯温泉村'], '울주 등억 알프스온천', SELF, [35.5500, 129.0580]),
  t('ganjeolgot-sunrise', 'day', 'ulju', '1444356751607-31f0fd2714f1', 29000,
    ['Ganjeolgot sunrise run', '간절곶 해돋이 투어', '艮絶串の日の出ツアー', '艮绝串日出游'],
    ['Early pickup to catch the mainland’s first sunrise at Ganjeolgot, coffee by the lighthouse and a stop at Jinha Beach on the way back.', '새벽에 출발해 간절곶에서 육지의 첫 해돋이를 보고, 등대 옆 커피, 돌아오는 길에 진하해수욕장까지.', '早朝出発で艮絶串の本土初の日の出を見て、灯台のそばでコーヒー、帰りに鎮下海水浴場へ。', '清晨出发到艮绝串看本土第一缕日出，在灯塔旁喝咖啡，回程顺游镇下海水浴场。'],
    [['No early-bus stress', '이른 버스 걱정 없이', '早朝バスの心配なし', '不用担心早班车'], ['Giant postbox photo', '대형 우체통 사진', '巨大ポストで写真', '巨型邮筒拍照'], ['Back by late morning', '늦은 오전 복귀', '昼前に戻る', '上午晚些时候返回']],
    [['Pickup about 1 hour before sunrise', '해 뜨기 약 1시간 전 픽업', '日の出の約1時間前に送迎', '日出前约1小时接'], ['Sunrise at the cape', '간절곶 해돋이', '岬で日の出', '海角看日出'], ['Jinha Beach and Myeongseondo, drop-off', '진하해수욕장·명선도, 귀가', '鎮下海水浴場・明仙島、解散', '镇下海滩·明仙岛，送回']],
    ['About 4 hours', '약 4시간', '約4時間', '约4小时'],
    ['Pickup in Samsan', '삼산 픽업', '三山で送迎', '三山接'], '간절곶', EN_KO),
];

// BITE & GO Originals: our own short, small-group products, still being planned (no supply contract or cost check yet).
export type Original = { id: string; icon: string; title: T4; summary: T4; length: T4; price: number };
export const originals: Original[] = [
  { id: 'bamboo-night-walk', icon: '🎋', price: 19900,
    title: L(['Bamboo Forest Night Walk', '십리대숲 나이트 워크', '十里竹林ナイトウォーク', '十里竹林夜间漫步']),
    summary: L(['Walk the lit Eunhasu-gil with a local, then street food at the night market.', '현지인과 은하수길을 걷고 야시장에서 길거리 음식.', '地元の人と銀河水の道を歩き、夜市で屋台グルメ。', '跟本地人走银河水路，再去夜市吃小吃。']),
    length: L(['2 hours', '2시간', '2時間', '2小时']) },
  { id: 'bulgogi-class', icon: '🥩', price: 49900,
    title: L(['Cook Eonyang Bulgogi', '언양불고기 쿠킹 클래스', '彦陽プルコギ料理教室', '彦阳烤肉烹饪课']),
    summary: L(['Make Ulsan’s signature grilled beef with a local cook and eat it together.', '현지 요리사와 울산 대표 음식 언양불고기를 만들어 함께 먹어요.', '地元の料理人と蔚山名物のプルコギを作って一緒に食べます。', '和本地厨师一起做蔚山招牌烤肉并共享。']),
    length: L(['2–3 hours', '2~3시간', '2〜3時間', '2–3小时']) },
  { id: 'river-run', icon: '🏃', price: 19900,
    title: L(['Taehwa River Morning Run', '태화강 모닝 런', '太和江モーニングラン', '太和江晨跑']),
    summary: L(['Run the garden paths with local runners, then coffee.', '현지 러너와 정원 길을 달리고 커피 한잔.', '地元ランナーと庭園の道を走り、そのあとコーヒー。', '和本地跑者沿庭园跑步，再喝咖啡。']),
    length: L(['5–10 km · coffee after', '5~10km · 러닝 후 커피', '5〜10km・ラン後にコーヒー', '5–10公里 · 跑后咖啡']) },
  { id: 'crab-port', icon: '🦀', price: 79900,
    title: L(['Jeongja Crab & Coast', '정자항 대게 & 해안', '亭子港カニ&海岸', '亭子港雪蟹与海岸']),
    summary: L(['Pick your crab with a local who knows the prices, then walk to the whale lighthouses.', '시세를 아는 현지인과 대게를 고르고 고래등대까지 산책.', '相場を知る地元の人とカニを選び、クジラ灯台まで散歩。', '跟懂行情的本地人挑蟹，再散步到鲸鱼灯塔。']),
    length: L(['3 hours', '3시간', '3時間', '3小时']) },
];
