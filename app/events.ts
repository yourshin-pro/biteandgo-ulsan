// Ulsan festivals and events (checked 18 Dec 2026), from the district tourism sites Shin listed
// (Jung-gu, Nam-gu, Dong-gu, Buk-gu, Ulju-gun) plus local news for this winter's dates. The wording is our own.
// Photos are Unsplash mood images of Ulsan places, not event photos.
import type { Lang } from './i18n';
import type { T4 } from './tx';

export type EvArea = 'jung' | 'nam' | 'dong' | 'buk' | 'ulju';
export type UlsanEvent = {
  id: string;
  area: EvArea;
  start: string; // YYYY-MM-DD
  end: string;
  img: string;
  icon: string;
  title: T4;
  place: T4;
  ko?: string; // Naver Map search
  hours?: T4;
  sum: T4;
  prog: T4[];
  src: string; // where the dates come from
  site?: string;
  tip?: T4;
};

const L = (a: [string, string, string, string]): T4 => ({ en: a[0], ko: a[1], ja: a[2], zh: a[3] });

export const evAreas: Record<EvArea, T4> = {
  jung: L(['Jung-gu · Old town & Taehwa River', '중구 · 원도심·태화강', '中区・旧市街・太和江', '中区 · 老城区·太和江']),
  nam: L(['Nam-gu · Samsan & Jangsaengpo', '남구 · 삼산·장생포', '南区・三山・長生浦', '南区 · 三山·长生浦']),
  dong: L(['Dong-gu · Daewangam & Ilsan', '동구 · 대왕암·일산', '東区・大王岩・日山', '东区 · 大王岩·日山']),
  buk: L(['Buk-gu · Gangdong & Hogye', '북구 · 강동·호계', '北区・江東・虎渓', '北区 · 江东·虎溪']),
  ulju: L(['Ulju-gun · Ganjeolgot & Alps', '울주군 · 간절곶·영남알프스', '蔚州郡・艮絶串・アルプス', '蔚州郡 · 艮绝串·阿尔卑斯']),
};

export const events: UlsanEvent[] = [
  {
    id: 'seongnam-snow-festival', area: 'jung', start: '2026-12-24', end: '2026-12-27', icon: '❄️',
    img: 'photo-1788571040091-9dc5c8ee6384',
    title: L(['20th Seongnam-dong Snow Flower Festival', '제20회 성남동 눈꽃축제', '第20回 城南洞 雪の花祭り', '第20届城南洞雪花节']),
    place: L(['Jeolmeumui-geori (Youth Street), Seongnam-dong, Jung-gu', '중구 성남동 젊음의거리 일원', '中区 城南洞 若者通り一帯', '中区城南洞青春街一带']),
    ko: '성남동 젊음의거리',
    hours: L(['24–25 Dec 15:00–22:00 · 26 Dec 15:00–21:00 · 27 Dec until 18:00', '12/24~25 15:00~22:00 · 12/26 15:00~21:00 · 12/27 18:00까지', '12/24〜25 15:00〜22:00・12/26 15:00〜21:00・12/27 18:00まで', '12/24–25 15:00–22:00 · 12/26 15:00–21:00 · 12/27 至18:00']),
    sum: L(['Ulsan rarely sees snow, so the old downtown makes its own: snow machines and a forest of Christmas trees fill the youth street for four days over Christmas. Entry is free.',
      '눈이 귀한 울산 원도심에 인공눈이 내려요. 크리스마스 나흘 동안 젊음의거리가 눈과 트리 숲으로 바뀌고, 입장은 무료예요.',
      '雪がめったに降らない蔚山の旧市街に人工雪が舞います。クリスマスの4日間、若者通りが雪とツリーの森に。入場無料。',
      '很少下雪的蔚山老城区会飘人工雪。圣诞节期间四天，青春街变成雪和圣诞树的森林，免费入场。']),
    prog: [
      L(['Opening ceremony Thu 24 Dec, 17:00', '12/24(목) 17:00 개막식', '12/24（木）17:00 開幕式', '12/24（周四）17:00 开幕式']),
      L(['Christmas choir contest, parade and a winter bubble show', '크리스마스 합창 대회, 퍼레이드, 겨울 버블쇼', 'クリスマス合唱大会、パレード、冬のバブルショー', '圣诞合唱比赛、游行和冬季泡泡秀']),
      L(['Snowman making for kids (24–26 Dec 15:00–20:00, 27 Dec until 18:00)', '어린이 눈사람 만들기 (12/24~26 15:00~20:00, 12/27 18:00까지)', '子ども雪だるま作り（12/24〜26 15:00〜20:00、12/27 18:00まで）', '儿童堆雪人（12/24–26 15:00–20:00，12/27 至18:00）']),
      L(['Food market and flea market', '먹거리 장터와 프리마켓', 'グルメ市場とフリーマーケット', '美食集市和跳蚤市场']),
    ],
    tip: L(['Parking is tight. Take a bus or taxi to Seongnam-dong, or try the Culture Street public car park.', '주차가 붐벼요. 버스나 택시로 오거나 문화의거리 공영주차장을 이용하세요.', '駐車場は混みます。バスかタクシーで来るか、文化の通り公営駐車場をご利用ください。', '停车紧张，建议乘公交或出租车，或使用文化街公共停车场。']),
    src: 'https://www.ftimes.kr/news/articleView.html?idxno=41729',
    site: 'https://www.junggu.ulsan.kr/tour/index.ulsan?menuCd=DOM_000002204006000000',
  },
  {
    id: 'jangsaengpo-snow', area: 'nam', start: '2026-12-12', end: '2026-12-27', icon: '🌨️',
    img: 'photo-1568430462989-44163eb1752f',
    title: L(['Snowing Jangsaengpo Old Village', '눈 내리는 장생포 옛마을', '雪の降る長生浦の昔の村', '飘雪的长生浦旧村']),
    place: L(['Jangsaengpo Old Village alley, Whale Culture Village, Nam-gu', '남구 장생포 고래문화마을 옛마을 골목', '南区 長生浦クジラ文化村 昔の村の路地', '南区长生浦鲸鱼文化村旧村小巷']),
    ko: '장생포 고래문화마을',
    hours: L(['Weekends & Christmas only (12–13, 19–20, 25–27 Dec), snow at 14:00 and 16:00 for about 20 min', '주말·성탄절만 (12/12~13, 19~20, 25~27), 14:00·16:00 약 20분씩 눈', '週末とクリスマスのみ（12/12〜13、19〜20、25〜27）、14:00と16:00に約20分', '仅周末和圣诞（12/12–13、19–20、25–27），14:00和16:00各下雪约20分钟']),
    sum: L(['Artificial snow falls twice a day over the 1970s-style whaling-village street, so you can take white-Christmas photos in a city that almost never gets snow.',
      '1970년대 포경마을을 재현한 골목에 하루 두 번 인공눈이 내려요. 눈이 거의 안 오는 울산에서 화이트 크리스마스 사진을 찍을 수 있어요.',
      '1970年代の捕鯨村を再現した路地に1日2回人工雪が降り、雪の少ない蔚山でホワイトクリスマスの写真が撮れます。',
      '再现1970年代捕鲸村的小巷每天两次飘人工雪，在几乎不下雪的蔚山也能拍白色圣诞照。']),
    prog: [
      L(['Snow shows at 14:00 and 16:00', '14:00, 16:00 인공눈 연출', '14:00・16:00 人工雪の演出', '14:00、16:00 人工降雪']),
      L(['Combine with the Whale Museum and the monorail next door', '바로 옆 고래박물관·모노레일과 함께 둘러보기', '隣のクジラ博物館やモノレールと一緒に', '可顺便参观旁边的鲸鱼博物馆和单轨列车']),
    ],
    tip: L(['The street gets slippery; wear shoes with grip.', '눈 내린 바닥이 미끄러우니 미끄럼 방지 신발을 신으세요.', '雪で路面が滑りやすいので、滑りにくい靴で。', '雪后地面湿滑，请穿防滑鞋。']),
    src: 'https://www.tournews21.com/news/articleView.html?idxno=150244',
  },
  {
    id: 'taehwagang-light', area: 'jung', start: '2026-12-15', end: '2026-12-20', icon: '🎋',
    img: 'photo-1722138125260-bd73fc1baca0',
    title: L(['“Ulsan, Flowing with Light” bamboo projection show', '울산, 빛으로 흐르다 (대숲 미디어쇼)', '「蔚山、光で流れる」竹林プロジェクション', '“蔚山，随光流淌”竹林投影秀']),
    place: L(['Nabi Plaza, Taehwagang National Garden', '태화강 국가정원 나비마당', '太和江国家庭園 ナビ広場', '太和江国家庭园蝴蝶广场']),
    ko: '태화강국가정원 나비마당',
    hours: L(['Daily 18:00–22:00, a 6-scene show every 20 min', '매일 18:00~22:00, 6개 장면을 20분마다 반복', '毎日18:00〜22:00、6場面を20分ごとに上映', '每天18:00–22:00，6个场景每20分钟循环']),
    sum: L(['The bamboo forest by the Taehwa River becomes a screen: a six-scene light and media show plays on the bamboo every 20 minutes.',
      '태화강 십리대숲이 스크린이 돼요. 대나무 위로 6개 장면의 빛 미디어쇼가 20분마다 펼쳐져요.',
      '太和江の十里竹林がスクリーンに。竹の上で6場面の光のメディアショーが20分ごとに上映されます。',
      '太和江十里竹林变成银幕，竹林上每20分钟播放6个场景的灯光媒体秀。']),
    prog: [
      L(['Bamboo projection show, 6 scenes', '대숲 프로젝션 쇼 6개 장면', '竹林プロジェクションショー6場面', '竹林投影秀6个场景']),
      L(['Evening walk through the Simni bamboo forest', '십리대숲 야간 산책', '十里竹林の夜の散歩', '十里竹林夜间散步']),
    ],
    src: 'http://www.surprisenews.kr/news/articleView.html?idxno=734115',
  },
  {
    id: 'grand-park-new-year', area: 'nam', start: '2026-12-31', end: '2026-12-31', icon: '🔔',
    img: 'photo-1591086634364-4fab6528f8dd',
    title: L(['New Year’s Eve at Ulsan Grand Park', '울산대공원 송년 제야 행사', '蔚山大公園 年越しイベント', '蔚山大公园跨年活动']),
    place: L(['East Plaza, Ulsan Grand Park, Nam-gu', '남구 울산대공원 동문 광장 일원', '南区 蔚山大公園 東門広場一帯', '南区蔚山大公园东门广场一带']),
    ko: '울산대공원 동문',
    hours: L(['Thu 31 Dec from 20:00 to midnight', '12/31(목) 20:00부터 자정까지', '12/31（木）20:00〜深夜0時', '12/31（周四）20:00至午夜']),
    sum: L(['The city’s countdown: a year-end concert, a multimedia show and the ringing of the Ulsan Bell at midnight.',
      '울산의 새해 카운트다운이에요. 송년 음악회와 멀티미디어 공연이 열리고, 자정에 울산대종을 울려요.',
      '蔚山のカウントダウン。年末コンサートやマルチメディア公演、深夜0時に蔚山大鐘を鳴らします。',
      '蔚山的跨年倒计时：年终音乐会、多媒体演出，午夜敲响蔚山大钟。']),
    prog: [
      L(['Year-end concert', '송년 음악회', '年末コンサート', '年终音乐会']),
      L(['Ulsan Bell ringing at midnight', '자정 울산대종 타종', '深夜0時の蔚山大鐘の打鐘', '午夜敲响蔚山大钟']),
      L(['Multimedia performance', '멀티미디어 공연', 'マルチメディア公演', '多媒体演出']),
    ],
    src: 'http://www.surprisenews.kr/news/articleView.html?idxno=734115',
  },
  {
    id: 'ganjeolgot-night-lights', area: 'ulju', start: '2026-12-11', end: '2027-01-17', icon: '☁️',
    img: 'photo-1444356751607-31f0fd2714f1',
    title: L(['Ganjeolgot winter night-light exhibition', '간절곶 겨울 야간경관전시', '艮絶串 冬の夜間ライト展示', '艮绝串冬季夜间灯光展']),
    place: L(['Ganjeolgot Park, Seosaeng-myeon, Ulju-gun', '울주군 서생면 간절곶공원', '蔚州郡 西生面 艮絶串公園', '蔚州郡西生面艮绝串公园']),
    ko: '간절곶공원',
    hours: L(['Evenings after sunset', '해 진 뒤 저녁', '日没後の夜', '日落后的夜晚']),
    sum: L(['Cloud-themed light art fills the grassy cape after dark, running through the New Year sunrise festival until mid-January. Free to walk around.',
      '구름을 주제로 한 빛 작품이 해 진 뒤 간절곶 잔디 언덕을 채워요. 해맞이 축제를 지나 1월 중순까지 이어지고, 자유롭게 둘러볼 수 있어요.',
      '雲をテーマにした光のアートが、日没後の艮絶串の芝生の丘を彩ります。初日の出祭りをはさんで1月中旬まで。自由に見て回れます。',
      '以云为主题的灯光艺术在日落后点亮艮绝串草坡，跨过迎日出节一直持续到1月中旬，可自由参观。']),
    prog: [
      L(['Cloud and light installations on the cape', '곶 위 구름·빛 설치 작품', '岬の上の雲と光のインスタレーション', '海角上的云与光装置']),
      L(['Night walk past the lighthouse and giant postbox', '등대·대형 우체통 야간 산책', '灯台と巨大ポストの夜散歩', '经过灯塔和巨型邮筒的夜间散步']),
    ],
    tip: L(['The cape is windy and cold at night. Pair it with dinner at the straw-fire eel shops on the coast road.', '밤 바닷바람이 세고 추워요. 해안길 짚불곰장어집 저녁과 묶어 보세요.', '夜は海風が強く寒いです。海岸道路の藁焼きヌタウナギの夕食と組み合わせて。', '夜里海风大很冷，可以和海岸路上的稻草烤盲鳗晚餐一起安排。']),
    src: 'https://www.instagram.com/p/DgpEsCREjS9/',
    site: 'https://www.ulju.ulsan.kr/tour/dashboard',
  },
  {
    id: 'ganjeolgot-sunrise', area: 'ulju', start: '2026-12-31', end: '2027-01-01', icon: '🌅',
    img: 'photo-1444356751607-31f0fd2714f1',
    title: L(['2027 Ganjeolgot Sunrise Festival', '2027 간절곶 해맞이 축제', '2027 艮絶串 初日の出祭り', '2027艮绝串迎日出节']),
    place: L(['Ganjeolgot, Seosaeng-myeon, Ulju-gun', '울주군 서생면 간절곶 일원', '蔚州郡 西生面 艮絶串一帯', '蔚州郡西生面艮绝串一带']),
    ko: '간절곶',
    hours: L(['31 Dec 18:00 – 1 Jan 08:00 · sunrise about 07:31', '12/31 18:00 ~ 1/1 08:00 · 일출 약 07:31', '12/31 18:00〜1/1 08:00・日の出 約7:31', '12/31 18:00 – 1/1 08:00 · 日出约07:31']),
    sum: L(['Ganjeolgot is one of the first places on the Korean mainland to see the New Year sun. A big drone show and fireworks open the night, and free tteokguk (rice-cake soup) warms you up at dawn. Free entry.',
      '한반도 육지에서 가장 먼저 해가 뜨는 곳 중 하나예요. 대형 드론쇼와 불꽃쇼로 밤을 열고, 새벽엔 떡국을 나눠 줘요. 입장 무료.',
      '韓国本土で最も早く初日の出が見られる場所のひとつ。大型ドローンショーと花火で夜が始まり、明け方にはトックを無料で配ります。入場無料。',
      '艮绝串是韩国本土最早看到新年日出的地方之一。大型无人机秀和烟花点亮夜晚，清晨免费发年糕汤。免费入场。']),
    prog: [
      L(['Drone show and fireworks', '대형 드론쇼·불꽃쇼', '大型ドローンショーと花火', '大型无人机秀和烟花']),
      L(['Year-end concert and a sunrise performance', '송년 음악회와 해맞이 공연', '年越しコンサートと日の出公演', '跨年音乐会和日出演出']),
      L(['Free tteokguk, warming tents and activity booths', '떡국 나눔, 몸 녹이는 텐트, 체험 부스', 'トックのふるまい、暖房テント、体験ブース', '免费年糕汤、取暖帐篷和体验摊位']),
    ],
    tip: L(['About 130,000 people came last year and parking is very limited. Free shuttles ran from Onyang and other stops in past years; check 052-980-2236 for this year’s routes.', '지난해 약 13만 명이 찾았고 주차가 매우 부족해요. 예년엔 온양 등에서 무료 셔틀이 다녔어요. 올해 노선은 052-980-2236에 확인하세요.', '昨年は約13万人が訪れ、駐車場はごくわずか。例年は温陽などから無料シャトルが運行。今年の路線は052-980-2236へ。', '去年约13万人到访，停车位非常有限。往年有从温阳等地出发的免费班车，今年路线请咨询052-980-2236。']),
    src: 'https://www.segye.com/newsView/20261203512090',
  },
  {
    id: 'soeburi-festival', area: 'buk', start: '2027-05-07', end: '2027-05-09', icon: '🔥',
    img: 'photo-1784794606614-ab45814c707e',
    title: L(['Ulsan Soeburi (Iron Smelting) Festival', '울산쇠부리축제', '蔚山スェブリ（製鉄）祭り', '蔚山炼铁节']),
    place: L(['Dalcheon Iron Mine and Buk-gu Office plaza', '달천철장·북구청 광장', '達川鉄場・北区庁広場', '达川铁场和北区厅广场']),
    ko: '달천철장',
    hours: L(['Fri 7 – Sun 9 May 2027 (second weekend of May every year)', '2027.5.7(금)~5.9(일) (매년 5월 둘째 주 금~일)', '2027年5/7（金）〜5/9（日）（毎年5月第2週の金〜日）', '2027年5/7（周五）–5/9（周日）（每年5月第二个周五至周日）']),
    sum: L(['Ulsan’s iron industry started at the Dalcheon mine. The festival re-enacts traditional iron smelting with fire, drums and folk games.',
      '울산 쇠 산업이 시작된 달천철장에서 전통 쇠부리(제철) 과정을 불과 장단, 놀이로 재현해요.',
      '蔚山の鉄産業が始まった達川鉄場で、伝統的な製鉄を火と太鼓、民俗遊びで再現します。',
      '在蔚山铁产业起源地达川铁场，用火焰、鼓乐和民俗游戏重现传统炼铁。']),
    prog: [
      L(['Soeburi folk game re-enactment', '쇠부리 놀이 재연', 'スェブリ遊びの再現', '炼铁民俗游戏重现']),
      L(['Traditional smelting demonstration', '전통 제철 시연', '伝統製鉄の実演', '传统炼铁演示']),
    ],
    src: 'https://www.bukgu.ulsan.kr/lay1/S1T199C198/contents.do',
    site: 'https://www.instagram.com/bukgu_soeburi/',
  },
];

// Festivals that come back every year. Months are from the district tourism pages; exact 2027 dates aren't out yet.
export type Annual = { id: string; area: EvArea; month: number; icon: string; title: T4; place: T4; d: T4; src: string };
export const annual: Annual[] = [
  { id: 'ulju-daeboreum', area: 'ulju', month: 2, icon: '🌕', src: 'https://www.ulju.ulsan.kr/tour/travel/travel/6',
    title: L(['Ulju Full Moon Festival', '울주 달맞이 축제', '蔚州 月迎え祭り', '蔚州迎月节']), place: L(['Ulju-gun (venue announced each year)', '울주군 (장소는 매년 공지)', '蔚州郡（会場は毎年告知）', '蔚州郡（地点每年公布）']),
    d: L(['On Jeongwol Daeboreum, the first full moon of the lunar year: a moon-house bonfire, wishes and folk games.', '음력 1월 15일 정월대보름. 달집태우기, 소원 빌기, 민속놀이.', '旧暦1月15日の小正月。タルチプ焼き、願い事、民俗遊び。', '农历正月十五元宵：烧月亮屋篝火、许愿和民俗游戏。']) },
  { id: 'jakcheonjeong-cherry', area: 'ulju', month: 4, icon: '🌸', src: 'https://www.ulju.ulsan.kr/tour/dashboard',
    title: L(['Jakcheonjeong Cherry Blossom Festival', '울주 작천정 벚꽃축제', '酌川亭 桜祭り', '酌川亭樱花节']), place: L(['Jakgwaecheon stream, Samnam-eup', '삼남읍 작괘천 일원', '三南邑 酌掛川一帯', '三南邑酌挂川一带']),
    d: L(['Late March to early April: a long cherry tunnel along the rocky stream that flows down from the Alps.', '3월 말~4월 초, 영남알프스에서 내려오는 작괘천을 따라 길게 이어지는 벚꽃 터널.', '3月末〜4月初め、アルプスから流れる酌掛川沿いに長く続く桜のトンネル。', '3月底到4月初，沿着从阿尔卑斯流下的酌挂川延伸的长长樱花隧道。']) },
  { id: 'daeunsan-azalea', area: 'ulju', month: 4, icon: '🌺', src: 'https://www.ulju.ulsan.kr/tour/travel/travel/6/71',
    title: L(['Daeunsan Royal Azalea Festival', '대운산 철쭉제', '大雲山 ツツジ祭り', '大云山杜鹃节']), place: L(['Daeunsan, Onyang-eup', '온양읍 대운산', '温陽邑 大雲山', '温阳邑大云山']),
    d: L(['Pink royal azaleas cover the ridge in late April. A gentle hike near Oegosan Onggi Village.', '4월 말 능선을 덮는 분홍 철쭉. 외고산 옹기마을 근처 가벼운 산행.', '4月末に稜線を覆うピンクのツツジ。外古山オンギ村近くの軽い登山。', '4月底粉色杜鹃铺满山脊，外古山瓮器村附近的轻松徒步。']) },
  { id: 'onggi-festival', area: 'ulju', month: 5, icon: '🏺', src: 'https://www.ulju.ulsan.kr/tour/travel/travel/6/69',
    title: L(['Ulsan Onggi Festival', '울산옹기축제', '蔚山オンギ祭り', '蔚山瓮器节']), place: L(['Oegosan Onggi Village, Onyang-eup', '온양읍 외고산 옹기마을', '温陽邑 外古山オンギ村', '温阳邑外古山瓮器村']),
    d: L(['Make your own pot, watch master potters at the kilns and shop the jar village. Family-friendly.', '직접 옹기를 빚고, 장인의 가마를 구경하고, 옹기 장터를 둘러봐요. 가족 나들이에 좋아요.', '自分でオンギを作り、職人の窯を見学し、甕の市場をのぞいて。家族向け。', '亲手做瓮器、参观匠人窑炉、逛瓮器市集，适合全家。']) },
  { id: 'mountain-film-festival', area: 'ulju', month: 9, icon: '🎬', src: 'https://www.ulju.ulsan.kr/tour/travel/travel/6/73',
    title: L(['Ulsan Ulju Mountain Film Festival', '울산울주세계산악영화제', '蔚山蔚州世界山岳映画祭', '蔚山蔚州世界山岳电影节']), place: L(['Yeongnam Alps Welcome Center, Sangbuk-myeon', '상북면 영남알프스 복합웰컴센터', '上北面 嶺南アルプス複合ウェルカムセンター', '上北面岭南阿尔卑斯综合游客中心']),
    d: L(['Korea’s international mountain film festival, with outdoor screenings at the foot of the Alps. Usually late September into October.', '국내 유일의 국제 산악영화제. 영남알프스 자락 야외 상영. 보통 9월 말~10월.', '韓国唯一の国際山岳映画祭。アルプスのふもとで野外上映。例年9月末〜10月。', '韩国唯一的国际山岳电影节，在阿尔卑斯山脚露天放映，通常9月底到10月。']) },
  { id: 'bulgogi-festival', area: 'ulju', month: 10, icon: '🥩', src: 'https://www.ulju.ulsan.kr/tour/travel/travel/6/72',
    title: L(['Eonyang–Bonggye Hanwoo Bulgogi Festival', '언양·봉계 한우불고기 축제', '彦陽・鳳溪 韓牛プルコギ祭り', '彦阳·凤溪韩牛烤肉节']), place: L(['Eonyang and Bonggye', '언양·봉계 일원', '彦陽・鳳溪一帯', '彦阳·凤溪一带']),
    d: L(['The bulgogi towns celebrate their beef with grills, discounts and stage shows. A good weekend to eat your way through Eonyang.', '불고기 마을이 여는 한우 축제. 구이, 할인 판매, 공연. 언양을 먹으며 돌아보기 좋은 주말이에요.', 'プルコギの町の韓牛祭り。焼肉、割引販売、ステージ。彦陽を食べ歩く週末に。', '烤肉小镇的韩牛节：烤肉、优惠和舞台演出，适合周末边吃边逛彦阳。']) },
  { id: 'gunggeorang-cherry', area: 'nam', month: 4, icon: '🌸', src: 'http://www.ulsannamgu.go.kr/tour/board/tourFestival2/152798/view.do',
    title: L(['Gunggeorang Cherry Blossom Festival', '궁거랑 벚꽃 한마당', '宮ゴラン桜祭り', '宫巨朗樱花节']), place: L(['Mugeocheon stream, Samho-dong', '무거천 (삼호동)', '無去川（三湖洞）', '无去川（三湖洞）']),
    d: L(['About 400 cherry trees along 2.5 km of stream, paper lanterns on the water, a concert and food stalls.', '2.5km 하천길 벚나무 약 400그루, 물 위 한지 등, 음악회와 먹거리.', '2.5kmの川沿いに桜約400本、水上の韓紙灯籠、コンサートと屋台。', '2.5公里河道约400棵樱树、水上韩纸灯、音乐会和小吃。']) },
  { id: 'jazz-festival', area: 'jung', month: 5, icon: '🎷', src: 'https://www.junggu.ulsan.kr/tour/index.ulsan?menuCd=DOM_000002204005000000',
    title: L(['Taehwagang International Jazz Festival', '태화강 국제재즈음악제', '太和江国際ジャズ音楽祭', '太和江国际爵士音乐节']), place: L(['Taehwagang National Garden outdoor stage', '태화강 국가정원 야외공연장', '太和江国家庭園 野外ステージ', '太和江国家庭园户外舞台']),
    d: L(['Two evenings of Korean and international jazz on the lawn, during the spring flower festival.', '봄꽃축제 기간, 잔디밭에서 이틀 저녁 국내외 재즈 공연.', '春の花祭りの期間、芝生で2晩の国内外ジャズ。', '春花节期间，在草坪上两晚的国内外爵士演出。']) },
  { id: 'rose-festival', area: 'nam', month: 5, icon: '🌹', src: 'http://www.ulsanrosefestival.com/',
    title: L(['Ulsan Rose Festival', '울산대공원 장미축제', '蔚山大公園 バラ祭り', '蔚山大公园玫瑰节']), place: L(['Rose garden, Ulsan Grand Park', '울산대공원 장미원', '蔚山大公園 バラ園', '蔚山大公园玫瑰园']),
    d: L(['Night-lit rose garden with concerts. One of Ulsan’s busiest festivals.', '조명이 켜진 장미원과 공연. 울산에서 가장 붐비는 축제 중 하나.', 'ライトアップされたバラ園と公演。蔚山屈指の人気祭り。', '灯光下的玫瑰园和演出，蔚山人气最旺的节庆之一。']) },
  { id: 'soeburi', area: 'buk', month: 5, icon: '🔥', src: 'https://www.bukgu.ulsan.kr/lay1/S1T199C198/contents.do',
    title: L(['Ulsan Soeburi Festival', '울산쇠부리축제', '蔚山スェブリ祭り', '蔚山炼铁节']), place: L(['Dalcheon Iron Mine', '달천철장', '達川鉄場', '达川铁场']),
    d: L(['Second weekend of May. 2027: 7–9 May.', '매년 5월 둘째 주 주말. 2027년은 5.7~5.9.', '毎年5月第2週末。2027年は5/7〜5/9。', '每年5月第二个周末，2027年为5/7–5/9。']) },
  { id: 'madohee', area: 'jung', month: 6, icon: '🪢', src: 'https://www.junggu.ulsan.kr/tour/index.ulsan?menuCd=DOM_000002204004000000',
    title: L(['Taehwagang Madohee Festival', '태화강 마두희 축제', '太和江 マドゥヒ祭り', '太和江马头戏节']), place: L(['Culture Street and the Taehwa riverside', '문화의거리·태화강변', '文化の通り・太和江辺', '文化街和太和江畔']),
    d: L(['Three days around Dano: a giant tug-of-war through the old town, a street dance parade and ssireum wrestling.', '단오 무렵 사흘간 원도심 큰줄당기기, 거리행진 춤경연, 씨름대회.', '端午の頃の3日間、旧市街の大綱引き、パレードダンス大会、シルム大会。', '端午前后三天：老城区拔大绳、街头舞蹈游行和摔跤比赛。']) },
  { id: 'hydrangea', area: 'nam', month: 6, icon: '💠', src: 'http://www.ulsannamgu.go.kr/tour/board/tourFestival2/152795/view.do',
    title: L(['Jangsaengpo Hydrangea Festival', '장생포 수국 페스티벌', '長生浦 アジサイ祭り', '长生浦绣球花节']), place: L(['Multicolour Hydrangea Garden, Jangsaengpo', '장생포 오색수국정원', '長生浦 五色アジサイ庭園', '长生浦五色绣球花园']),
    d: L(['A hillside of hydrangeas above the whale village, with photo zones and a concert.', '고래마을 위 언덕 가득한 수국, 포토존과 음악회.', 'クジラ村の上の丘一面のアジサイ、フォトゾーンとコンサート。', '鲸鱼村上方山坡开满绣球花，有拍照区和音乐会。']) },
  { id: 'shipbuilding-sea', area: 'dong', month: 7, icon: '🚢', src: 'https://www.donggu.ulsan.kr/tour/tourBBS/CE/list.do',
    title: L(['Ulsan Shipbuilding & Sea Festival', '울산조선해양축제', '蔚山造船海洋祭り', '蔚山造船海洋节']), place: L(['Ilsan Beach, Dong-gu', '동구 일산해수욕장', '東区 日山海水浴場', '东区日山海水浴场']),
    d: L(['Late July on the beach: build-a-boat races, water parties and concerts. 2026 opened on 24 July.', '7월 말 해변에서 배 만들기 경주, 물놀이 파티, 공연. 2026년은 7.24 개막.', '7月末のビーチで手作り船レース、水かけパーティー、公演。2026年は7/24開幕。', '7月底在海滩举行自制船比赛、泼水派对和演出，2026年7/24开幕。']) },
  { id: 'horror', area: 'nam', month: 8, icon: '👻', src: 'http://www.ulsannamgu.go.kr/tour/board/tourFestival2/152796/view.do',
    title: L(['Jangsaengpo Horror Festival', '장생포 호러페스티벌', '長生浦 ホラーフェスティバル', '长生浦恐怖节']), place: L(['Jangsaengpo Old Village at night', '밤의 장생포 옛마을', '夜の長生浦 昔の村', '夜晚的长生浦旧村']),
    d: L(['A haunted-village night walk in the August heat, with shows and photo zones.', '8월 한여름 밤, 옛마을 공포 체험과 공연, 포토존.', '8月の真夏の夜、昔の村で恐怖体験と公演、フォトゾーン。', '8月盛夏夜晚，旧村恐怖体验、演出和拍照区。']) },
  { id: 'coffee', area: 'jung', month: 10, icon: '☕', src: 'https://www.junggu.ulsan.kr/tour/index.ulsan?menuCd=DOM_000002204003000000',
    title: L(['Seongnam-dong Coffee Festival', '성남동 커피페스티벌', '城南洞コーヒーフェスティバル', '城南洞咖啡节']), place: L(['Culture Street, Jung-gu', '중구 문화의거리', '中区 文化の通り', '中区文化街']),
    d: L(['Latte-art and brewing contests, tastings and roasting classes along Culture Street. Free.', '라테아트·브루잉 대회, 시음, 로스팅 체험. 무료.', 'ラテアート・ブリューイング大会、試飲、焙煎体験。無料。', '拉花和冲煮比赛、试饮和烘焙体验，免费。']) },
  { id: 'whale-festival', area: 'nam', month: 10, icon: '🐋', src: 'http://www.ulsanwhale.com/',
    title: L(['Ulsan Whale Festival', '울산고래축제', '蔚山クジラ祭り', '蔚山鲸鱼节']), place: L(['Jangsaengpo Whale Culture Special Zone', '장생포 고래문화특구', '長生浦クジラ文化特区', '长生浦鲸鱼文化特区']),
    d: L(['Ulsan’s signature festival, 30 years old in 2026: whale parades, a mass choir and fireworks.', '2026년 30회를 맞은 울산 대표 축제. 고래 퍼레이드, 대합창, 불꽃쇼.', '2026年で30回目の蔚山を代表する祭り。クジラパレード、大合唱、花火。', '2026年迎来第30届的蔚山代表节庆：鲸鱼游行、大合唱和烟花。']) },
  { id: 'muryong-arts', area: 'buk', month: 10, icon: '🎭', src: 'https://www.bukgu.ulsan.kr/lay1/S1T199C198/contents.do',
    title: L(['Muryong Art Festival', '무룡예술제', '舞龍芸術祭', '舞龙艺术节']), place: L(['Buk-gu Culture & Arts Center', '북구문화예술회관', '北区文化芸術会館', '北区文化艺术会馆']),
    d: L(['Invited stage productions from around Korea. Planned for October 2027.', '전국 우수 공연 초청 무대. 2027년 10월 예정.', '全国の優秀公演を招いた舞台。2027年10月予定。', '邀请全国优秀剧目的舞台，计划2027年10月。']) },
  { id: 'snow-flower', area: 'jung', month: 12, icon: '❄️', src: 'https://www.junggu.ulsan.kr/tour/index.ulsan?menuCd=DOM_000002204006000000',
    title: L(['Seongnam-dong Snow Flower Festival', '성남동 눈꽃축제', '城南洞 雪の花祭り', '城南洞雪花节']), place: L(['Youth Street, Seongnam-dong', '성남동 젊음의거리', '城南洞 若者通り', '城南洞青春街']),
    d: L(['Snow machines and Christmas trees in the old town at Christmas.', '크리스마스 무렵 원도심에 인공눈과 트리 숲.', 'クリスマスの頃、旧市街に人工雪とツリーの森。', '圣诞前后老城区的人工雪和圣诞树林。']) },
];

export type EvStatus = 'on' | 'soon' | 'past';
export const evStatus = (e: UlsanEvent, today: string): EvStatus => (today > e.end ? 'past' : today < e.start ? 'soon' : 'on');

// Shown on the home page: current and upcoming festivals, on-now first.
export const homeEvents = (today: string) =>
  events
    .filter((e) => evStatus(e, today) !== 'past')
    .sort((a, b) => (evStatus(a, today) === 'on' ? 0 : 1) - (evStatus(b, today) === 'on' ? 0 : 1) || a.start.localeCompare(b.start))
    .slice(0, 8);

const mdays: Record<Lang, (m: number, d: number) => string> = {
  en: (m, d) => `${d} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1]}`,
  ko: (m, d) => `${m}.${d}`,
  ja: (m, d) => `${m}/${d}`,
  zh: (m, d) => `${m}/${d}`,
};
export const monthName: Record<Lang, (m: number) => string> = {
  en: (m) => ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1],
  ko: (m) => `${m}월`,
  ja: (m) => `${m}月`,
  zh: (m) => `${m}月`,
};
export function evDates(e: UlsanEvent, lang: Lang) {
  const p = (s: string) => s.split('-').map(Number);
  const [y1, m1, d1] = p(e.start);
  const [y2, m2, d2] = p(e.end);
  const a = mdays[lang](m1, d1);
  if (e.start === e.end) return `${a}, ${y1}`.replace(/^(\d+\.\d+), (\d+)$/, '$2.$1');
  const b = mdays[lang](m2, d2);
  const y = y1 === y2 ? '' : ` (${y2})`;
  return `${a} – ${b}${y}`;
}

type EvCopy = {
  kicker: string; title: string; lead: string; homeT: string; homeNote: string; all: string;
  st: Record<EvStatus | 'any', string>; areaAll: string; count: (n: number) => string;
  when: string; hours: string; where: string; prog: string; details: string; source: string; site: string;
  back: string; prev: string; next: string; more: string; note: string; none: string; tip: string;
  yearT: string; yearL: string;
};
export const evCopy: Record<Lang, EvCopy> = {
  en: { kicker: 'Festivals & events', title: 'What’s on in Ulsan', lead: 'Snow in the old town, a light show in the bamboo forest and the first sunrise of 2027 at Ganjeolgot, plus the festivals that come back every year.', homeT: 'Right now in Ulsan', homeNote: 'Festivals and events on now or starting soon. Tap one for times, the place and how to get there.', all: 'All festivals & events', st: { any: 'All', on: 'On now', soon: 'Coming up', past: 'Finished' }, areaAll: 'All areas', count: (n) => `${n} festivals & events`, when: 'Dates', hours: 'Hours', where: 'Where', prog: 'What’s on', details: 'Details', source: 'Source', site: 'Official page', back: 'All festivals & events', prev: 'Previous', next: 'Next', more: 'More festivals', note: 'Dates come from the Jung-gu, Nam-gu, Dong-gu, Buk-gu and Ulju-gun tourism sites and local news, and can change. Check before you go. Photos are mood images.', none: 'Nothing here right now. Try another filter.', tip: 'Tip', yearT: 'Every year in Ulsan', yearL: 'Festivals that return each year, by month. Exact 2027 dates are added when the districts announce them.' },
  ko: { kicker: '축제 · 행사', title: '지금 울산에서 열리는 축제', lead: '원도심에 내리는 눈, 십리대숲 빛 쇼, 간절곶의 2027년 첫 해돋이까지. 매년 돌아오는 울산 축제도 함께 모았어요.', homeT: '지금 울산에서', homeNote: '지금 열리고 있거나 곧 시작하는 축제·행사예요. 누르면 시간, 장소, 가는 길을 볼 수 있어요.', all: '축제·행사 전체 보기', st: { any: '전체', on: '진행 중', soon: '곧 시작', past: '종료' }, areaAll: '전체 지역', count: (n) => `축제·행사 ${n}개`, when: '기간', hours: '시간', where: '장소', prog: '프로그램', details: '자세히 보기', source: '출처', site: '공식 페이지', back: '축제·행사 전체', prev: '이전', next: '다음', more: '다른 축제', note: '일정은 중구·남구·동구·북구·울주군 관광 사이트와 지역 언론을 바탕으로 했고 바뀔 수 있어요. 가기 전에 확인하세요. 사진은 분위기 이미지예요.', none: '조건에 맞는 축제가 없어요. 다른 필터를 눌러 보세요.', tip: '팁', yearT: '매년 열리는 울산 축제', yearL: '해마다 돌아오는 축제를 달별로 모았어요. 2027년 정확한 날짜는 구·군이 발표하면 추가할게요.' },
  ja: { kicker: '祭り・イベント', title: '今の蔚山のお祭り', lead: '旧市街に降る雪、十里竹林の光のショー、艮絶串の2027年初日の出。毎年開かれる蔚山の祭りもまとめました。', homeT: '今の蔚山', homeNote: '開催中・まもなく始まる祭りとイベントです。タップすると時間、場所、行き方が見られます。', all: '祭り・イベントをすべて見る', st: { any: 'すべて', on: '開催中', soon: 'まもなく', past: '終了' }, areaAll: '全エリア', count: (n) => `祭り・イベント ${n}件`, when: '期間', hours: '時間', where: '場所', prog: 'プログラム', details: '詳しく見る', source: '出典', site: '公式ページ', back: '祭り・イベント一覧', prev: '前へ', next: '次へ', more: 'ほかの祭り', note: '日程は中区・南区・東区・北区・蔚州郡の観光サイトと地元報道に基づき、変更される場合があります。お出かけ前にご確認ください。写真はイメージです。', none: '該当する祭りがありません。別の条件をお試しください。', tip: 'ヒント', yearT: '毎年の蔚山の祭り', yearL: '毎年開かれる祭りを月別にまとめました。2027年の正確な日程は発表され次第追加します。' },
  zh: { kicker: '节庆 · 活动', title: '蔚山正在举办的节庆', lead: '老城区的人工雪、十里竹林灯光秀、艮绝串2027年第一缕日出，还有每年举办的蔚山节庆。', homeT: '此刻的蔚山', homeNote: '正在举办或即将开始的节庆活动。点开可查看时间、地点和交通。', all: '查看全部节庆活动', st: { any: '全部', on: '进行中', soon: '即将开始', past: '已结束' }, areaAll: '全部区域', count: (n) => `${n}个节庆活动`, when: '日期', hours: '时间', where: '地点', prog: '活动内容', details: '查看详情', source: '来源', site: '官方页面', back: '全部节庆活动', prev: '上一个', next: '下一个', more: '更多节庆', note: '日期依据中区、南区、东区、北区、蔚州郡旅游网站和当地新闻整理，可能变动，出发前请确认。图片为氛围图。', none: '暂无符合条件的活动，请换个筛选。', tip: '提示', yearT: '蔚山每年的节庆', yearL: '按月份整理每年举办的节庆，2027年具体日期公布后补充。' },
};
