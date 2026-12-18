// ULSAN SPOTS (Dec 2026): 30 places worth visiting, shown on the LOCAL page.
// Picked from the tourism pages of Jung-gu, Nam-gu, Dong-gu and Buk-gu (their 9경/12경 lists and attraction lists),
// plus five Ulju-gun icons every visitor asks about. Copy is our own; photos are mood images; pins are approximate.
// Hours and fees can change, so cards say "check on site" when a fee was not confirmed.
import type { T4 } from './tx';

type S = [string, string, string, string]; // en, ko, ja, zh
const L = (a: S): T4 => ({ en: a[0], ko: a[1], ja: a[2], zh: a[3] });

export type SpotArea = 'jung' | 'nam' | 'dong' | 'buk' | 'ulju';
export type Mood = 'view' | 'walk' | 'art' | 'history' | 'market' | 'calm';

export type Spot = {
  id: string; area: SpotArea; moods: Mood[]; img: string; free: boolean;
  name: T4; ko: string; line: T4; about: T4;
  hours: T4; closed?: T4; fee: T4; addr: string; how?: T4; tip?: T4;
  phone?: string; pos?: [number, number]; vb: string; // vb = official tourism page used as the source
};

const SRC: Record<SpotArea, string> = {
  jung: 'https://www.junggu.ulsan.kr/tour/index.ulsan?menuCd=DOM_000002203000000000',
  nam: 'https://www.ulsannamgu.go.kr/tour/contents/travelGuide/tourSights.do',
  dong: 'https://www.donggu.ulsan.kr/tour/tourBBS/SA/list.do',
  buk: 'https://www.bukgu.ulsan.kr/lay1/S1T199C1978/contents.do',
  ulju: 'https://www.ulju.ulsan.kr',
};

export const spotAreas: { id: SpotArea; name: T4; sub: T4 }[] = [
  { id: 'jung', name: L(['Jung-gu: Taehwa River & old downtown', '중구: 태화강 · 원도심', '中区：太和江・旧市街', '中区：太和江 · 老城区']),
    sub: L(['The National Garden, the bamboo forest and the old streets of Seongnam-dong. Flat and walkable.', '국가정원과 십리대숲, 성남동 옛 골목. 평지라 걷기 좋아요.', '国家庭園と十里竹林、城南洞の古い路地。平坦で歩きやすい。', '国家庭园、十里竹林和城南洞老街，地势平坦适合步行。']) },
  { id: 'nam', name: L(['Nam-gu: Jangsaengpo & Samsan', '남구: 장생포 · 삼산', '南区：長生浦・三山', '南区：长生浦 · 三山']),
    sub: L(['Whale town, big city parks, a museum and the shopping streets around the hotels.', '고래마을, 큰 도심 공원, 박물관, 호텔가 주변 쇼핑 거리.', 'クジラの町、大きな公園、博物館、ホテル街周辺の繁華街。', '鲸鱼小镇、城市大公园、博物馆和酒店周边的购物街。']) },
  { id: 'dong', name: L(['Dong-gu: Daewangam coast', '동구: 대왕암 해안', '東区：大王岩の海岸', '东区：大王岩海岸']),
    sub: L(['Pine forest, sea rocks, lighthouses and a beach, all linked by one coastal walk.', '송림, 바위섬, 등대, 해변이 해안 산책로 하나로 이어져요.', '松林、岩礁、灯台、ビーチが一本の海岸遊歩道でつながります。', '松林、礁石、灯塔和海滩，由一条海岸步道串起。']) },
  { id: 'buk', name: L(['Buk-gu: Gangdong coast', '북구: 강동 해안', '北区：江東海岸', '北区：江东海岸']),
    sub: L(['Pebble beaches, lava columns and whale lighthouses on the quieter northern coast.', '몽돌해변, 주상절리, 고래등대가 있는 한적한 북쪽 해안.', '小石の浜、柱状節理、クジラ灯台のある静かな北の海岸。', '鹅卵石海滩、柱状节理和鲸鱼灯塔，北部海岸更清静。']) },
  { id: 'ulju', name: L(['Ulju-gun: Alps, petroglyphs & sunrise cape', '울주군: 영남알프스 · 암각화 · 간절곶', '蔚州郡：アルプス・岩刻画・艮絶串', '蔚州郡：阿尔卑斯 · 岩画 · 艮绝串']),
    sub: L(['Big days out: mountain ridges, a UNESCO rock-art valley and Korea’s first mainland sunrise. Best by car or taxi.', '하루 일정용 명소. 산 능선, 유네스코 암각화, 육지에서 가장 먼저 뜨는 해. 차나 택시가 편해요.', '一日がかりの名所。山の稜線、ユネスコ岩刻画、本土で最初の日の出。車かタクシーが便利。', '适合一日游：山脊、联合国教科文组织岩画和本土最早的日出，开车或打车更方便。']) },
];

export const moods: Record<Mood, T4> = {
  view: L(['Views & night', '전망 · 야경', '眺望・夜景', '景观 · 夜景']),
  walk: L(['Walks & nature', '산책 · 자연', '散歩・自然', '散步 · 自然']),
  art: L(['Art & culture', '예술 · 문화', 'アート・文化', '艺术 · 文化']),
  history: L(['History', '역사', '歴史', '历史']),
  calm: L(['Quiet & healing', '힐링 · 쉼', '癒し・静けさ', '疗愈 · 安静']),
  market: L(['Streets & shopping', '거리 · 쇼핑', '街歩き・買い物', '街区 · 购物']),
};

const OPEN: S = ['Open-air, no set hours', '야외 공간 (상시 개방)', '屋外スペース（常時開放）', '户外空间（全天开放）'];
const FREE: S = ['Free', '무료', '無料', '免费'];
const CHECK: S = ['Check on site', '현장 확인', '現地で確認', '请现场确认'];
const MON: S = ['Mondays (and 1 Jan)', '매주 월요일 (1월 1일)', '毎週月曜（1月1日）', '每周一（1月1日）'];
const DAY: S = ['About 9 am – 6 pm', '대략 09:00~18:00', '概ね9:00〜18:00', '约9:00–18:00'];
const CAR: S = ['Easiest by taxi or car; buses are infrequent', '택시나 자가용이 편해요 (버스 배차 긺)', 'タクシーか車が便利（バスは本数少なめ）', '建议打车或自驾（公交班次少）'];

const s = (
  id: string, area: SpotArea, moods: Mood[], img: string, free: boolean,
  name: S, ko: string, line: S, about: S, hours: S, fee: S, addr: string, pos: [number, number],
  more: { closed?: S; how?: S; tip?: S; phone?: string } = {},
): Spot => ({
  id, area, moods, img: `photo-${img}`, free, vb: SRC[area], ko, addr, pos,
  name: L(name), line: L(line), about: L(about), hours: L(hours), fee: L(fee),
  closed: more.closed && L(more.closed), how: more.how && L(more.how), tip: more.tip && L(more.tip), phone: more.phone,
});

export const spots: Spot[] = [
  // ── Jung-gu ──
  s('taehwagang-garden', 'jung', ['walk', 'calm'], '1696534375967-d14c87272132', true,
    ['Taehwagang National Garden', '태화강 국가정원', '太和江国家庭園', '太和江国家庭园'], '태화강국가정원 (중구 태화동)',
    ['Korea’s second national garden, on a river that was once polluted and is now full of fish and birds.', '한때 오염됐던 강이 되살아나 물고기와 새가 돌아온, 우리나라 두 번째 국가정원.', 'かつて汚染された川がよみがえり、魚と鳥が戻った韓国2番目の国家庭園。', '曾被污染的河流重获新生，鱼鸟回归，韩国第二座国家庭园。'],
    ['Flower fields change with the seasons along both banks, linked by bridges and bike paths. Ulsan’s turnaround from industrial river to green heart is the city’s proudest story.', '강 양쪽에 계절마다 바뀌는 꽃밭이 펼쳐지고 다리와 자전거길로 이어져요. 공업도시의 강이 초록 심장으로 바뀐 울산의 자랑.', '両岸に季節ごとの花畑が広がり、橋と自転車道でつながります。工業都市の川が緑の中心に変わった蔚山の誇り。', '两岸四季花田，由桥梁和自行车道相连，是蔚山从工业河流变为绿色心脏的骄傲故事。'],
    OPEN, FREE, '울산 중구 태화강국가정원길 154', [35.5487, 129.2967],
    { how: ['City buses to “Taehwagang National Garden”; about 15 min by taxi from Samsan', '시내버스 “태화강국가정원” 하차, 삼산에서 택시 약 15분', '市内バス「太和江国家庭園」下車、三山からタクシー約15分', '乘市内公交到“太和江国家庭园”，从三山打车约15分钟'] }),
  s('sipri-bamboo', 'jung', ['walk', 'view', 'calm'], '1722138125260-bd73fc1baca0', true,
    ['Sipri Bamboo Forest & Eunhasu-gil', '십리대숲 · 은하수길', '十里竹林・銀河水の道', '十里竹林 · 银河水路'], '십리대숲 (중구 태화동)',
    ['A 4 km bamboo grove on the riverbank that glows with lights after dark.', '강변을 따라 4km 이어지는 대숲, 밤이면 조명이 켜지는 은하수길.', '川沿いに4km続く竹林。夜はライトアップされる銀河水の道。', '沿河绵延4公里的竹林，夜晚灯光点亮如银河。'],
    ['Walk the shady bamboo path by day, then come back at night for the Eunhasu-gil light tunnel. In summer evenings, thousands of white egrets and, in autumn, crows gather here.', '낮엔 그늘진 대숲길을, 밤엔 은하수길 조명 터널을 걸어 보세요. 계절마다 백로와 떼까마귀가 모여드는 곳이에요.', '昼は日陰の竹林を、夜は銀河水の道の光のトンネルを。季節ごとにサギやミヤマガラスが集まります。', '白天走竹林荫道，晚上来看银河水路灯光隧道。不同季节会有白鹭和成群乌鸦聚集。'],
    OPEN, FREE, '울산 중구 태화동 십리대숲', [35.5530, 129.3040],
    { tip: ['Night lights usually run from sunset to about 11 pm.', '야간 조명은 보통 해 질 무렵부터 밤 11시경까지예요.', '夜間照明は通常日没から23時頃まで。', '夜间灯光通常从日落持续到晚上11点左右。'] }),
  s('taehwaru', 'jung', ['history', 'view'], '1784794606614-ab45814c707e', true,
    ['Taehwaru Pavilion', '태화루', '太和楼', '太和楼'], '태화루 (중구 태화동)',
    ['A rebuilt Silla-era pavilion high over the Taehwa River.', '태화강을 굽어보는, 신라 시대 누각을 되살린 태화루.', '太和江を見下ろす、新羅時代の楼閣を再建した太和楼。', '俯瞰太和江、重建的新罗时代楼阁。'],
    ['One of the great riverside pavilions of the south, rebuilt in 2014. Climb up for a breezy view across the river towards the bamboo forest.', '영남의 이름난 누각 중 하나로 2014년에 복원됐어요. 올라가면 강 건너 대숲까지 시원하게 보여요.', '嶺南の名高い楼閣の一つで2014年に復元。上ると川越しに竹林まで見渡せます。', '岭南著名楼阁之一，2014年复原，登楼可远眺对岸竹林。'],
    DAY, FREE, '울산 중구 태화로 300', [35.5530, 129.3125]),
  s('culture-street', 'jung', ['art', 'market'], '1788571040091-9dc5c8ee6384', true,
    ['Culture Street (Seongnam-dong)', '문화의거리 (성남동)', '文化の通り（城南洞）', '文化街（城南洞）'], '문화의거리 (중구 성남동)',
    ['Galleries, murals and small cafés in Ulsan’s old downtown.', '울산 원도심의 갤러리, 벽화, 작은 카페 골목.', '蔚山旧市街のギャラリー、壁画、小さなカフェの路地。', '蔚山老城区的画廊、壁画和小咖啡馆街巷。'],
    ['Young artists and makers keep this old street alive with studios and pop-ups. Pair it with the Keungaegi night market a few blocks away.', '젊은 작가들의 작업실과 팝업이 옛 거리에 활기를 더해요. 가까운 큰애기 야시장과 함께 둘러보세요.', '若いアーティストの工房やポップアップが古い通りを彩ります。近くのクナギ夜市とセットで。', '年轻艺术家的工作室和快闪店为老街注入活力，可与附近的大姑娘夜市一起逛。'],
    OPEN, FREE, '울산 중구 문화의거리', [35.5555, 129.3195]),
  s('donheon', 'jung', ['history', 'calm'], '1784794606614-ab45814c707e', true,
    ['Ulsan Dongheon & Naea', '울산 동헌과 내아', '蔚山東軒と内衙', '蔚山东轩与内衙'], '울산동헌 (중구 북정동)',
    ['The Joseon-era magistrate’s office, a quiet courtyard in the middle of downtown.', '조선 시대 울산 관아. 도심 한가운데 조용한 마당.', '朝鮮時代の官庁。都心の真ん中にある静かな中庭。', '朝鲜时代的官衙，市中心里的安静庭院。'],
    ['Old tiled halls under big trees, a short walk from Culture Street. A calm stop between food and shopping.', '큰 나무 아래 옛 기와 건물. 문화의거리에서 걸어서 금방이라 쉬어 가기 좋아요.', '大木の下の瓦屋根の建物。文化の通りから歩いてすぐの一休みスポット。', '大树下的古瓦房，离文化街步行很近，适合歇脚。'],
    DAY, FREE, '울산 중구 북정동 1', [35.5565, 129.3160]),
  s('ipwhasan-forest', 'jung', ['walk', 'calm'], '1665476430959-9b7b191be797', true,
    ['Ipwhasan Forest Recreation Area', '입화산 참살이숲', '立火山チャムサリの森', '立火山养生林'], '입화산 자연휴양림 (중구 다운동)',
    ['A city forest with easy trails, cabins and campsites.', '쉬운 숲길과 숲속 숙소, 야영장이 있는 도심 휴양림.', 'やさしい森の道、コテージ、キャンプ場がある都市の休養林。', '有平缓步道、林间小屋和营地的城市森林。'],
    ['Jung-gu’s nature recreation forest: shaded walking loops, a children’s forest and bookable cabins, 15 minutes from downtown.', '중구의 자연휴양림. 그늘진 산책 순환로, 유아숲, 예약제 숲속의 집이 있어요. 시내에서 15분.', '中区の自然休養林。日陰の周回路、子どもの森、予約制のコテージ。市内から15分。', '中区自然休养林，有林荫环路、儿童森林和可预约小屋，离市区15分钟。'],
    OPEN, FREE, '울산 중구 다운동 입화산', [35.5640, 129.2700]),
  // ── Nam-gu ──
  s('jangsaengpo-whale-village', 'nam', ['history', 'art'], '1568430462989-44163eb1752f', false,
    ['Jangsaengpo Whale Culture Special Zone', '장생포 고래문화특구', '長生浦クジラ文化特区', '长生浦鲸鱼文化特区'], '장생포고래박물관 (남구 장생포고래로 244)',
    ['Korea’s old whaling port, now a whale museum, eco-centre with dolphins and a recreated 1960s village.', '옛 포경 항구가 고래박물관, 돌고래가 있는 생태체험관, 1960년대 마을로 바뀐 곳.', 'かつての捕鯨港が、クジラ博物館、イルカのいる生態体験館、1960年代の村に。', '昔日捕鲸港，如今有鲸鱼博物馆、有海豚的生态体验馆和重现的60年代村落。'],
    ['Start at the Whale Museum, walk through the Whale Culture Village with its old shops and school, and see the hydrangea garden in early summer.', '고래박물관에서 시작해 옛 가게와 학교가 있는 고래문화마을을 걷고, 초여름엔 오색수국정원도 보세요.', 'クジラ博物館から始め、昔の店や学校のあるクジラ文化村を歩き、初夏はアジサイ庭園も。', '从鲸鱼博物馆出发，漫步有老商店和学校的鲸鱼文化村，初夏还能看绣球花园。'],
    DAY, ['Separate small fees per venue (about ₩2,000–5,000)', '시설별 소액 입장료 (약 2,000~5,000원)', '施設ごとに少額の入場料（約2,000〜5,000ウォン）', '各场馆分别收少量门票（约2,000–5,000韩元）'], '울산 남구 장생포고래로 244', [35.4935, 129.3860],
    { closed: MON }),
  s('jangsaengpo-monorail', 'nam', ['view'], '1618371381061-d7d875a2e432', false,
    ['Jangsaengpo Monorail', '장생포 모노레일', '長生浦モノレール', '长生浦单轨列车'], '장생포 모노레일 (남구 장생포동)',
    ['A slow sky ride over the whale village with views of the harbour and industrial port.', '고래마을 위를 천천히 도는 모노레일. 항구와 공단 풍경이 한눈에.', 'クジラ村の上をゆっくり回るモノレール。港と工業港の眺め。', '在鲸鱼村上方缓缓绕行，港口与工业港尽收眼底。'],
    ['Nam-gu’s newest ride links the whale museum area with the village hill. Good with kids and on rainy days.', '고래박물관 일대와 마을 언덕을 잇는 남구의 새 명물. 아이와 함께, 비 오는 날에도 좋아요.', 'クジラ博物館周辺と村の丘を結ぶ南区の新名物。子連れや雨の日にも。', '连接鲸鱼博物馆一带与村落山丘的南区新地标，适合亲子和雨天。'],
    DAY, CHECK, '울산 남구 장생포고래로 일원', [35.4950, 129.3870], { closed: MON }),
  s('jangsaengpo-warehouse', 'nam', ['art', 'view'], '1761411926330-2c50890a155d', true,
    ['Jangsaengpo Culture Warehouse', '장생포문화창고', '長生浦文化倉庫', '长生浦文化仓库'], '장생포문화창고 (남구 장생포동)',
    ['A former frozen-fish warehouse turned arts centre, with a rooftop for sunset over the port.', '옛 냉동창고를 고친 복합문화공간. 옥상에서 항구 너머 노을이 멋져요.', '元冷凍倉庫を改装した複合文化空間。屋上から港の夕焼け。', '旧冷冻仓库改造的文化空间，屋顶可看港口日落。'],
    ['Exhibitions, a library-café and performance halls. The sunset from here is one of Nam-gu’s nine views.', '전시, 도서관 카페, 공연장이 있어요. 이곳의 저녁노을은 울남9경 중 하나예요.', '展示、図書館カフェ、公演ホール。ここの夕焼けは蔚南九景の一つ。', '有展览、图书馆咖啡和演出厅，这里的晚霞是蔚南九景之一。'],
    ['About 10 am – 7 pm', '대략 10:00~19:00', '概ね10:00〜19:00', '约10:00–19:00'], FREE, '울산 남구 장생포고래로 1', [35.4985, 129.3870], { closed: MON }),
  s('seonam-lake', 'nam', ['walk', 'calm'], '1716902923352-11089dea540e', true,
    ['Seonam Lake Park', '선암호수공원', '仙岩湖水公園', '仙岩湖水公园'], '선암호수공원 (남구 선암동)',
    ['A lakeside loop with tiny chapels, a temple and flower beds in every season.', '아담한 성당·교회·사찰과 사계절 꽃밭이 있는 호숫가 산책로.', '小さな聖堂・教会・寺と四季の花壇がある湖畔の散歩道。', '湖边环路，有迷你教堂、寺庙和四季花坛。'],
    ['A 5 km loop around the reservoir. Look for the tiny church, chapel and temple side by side. Cherry blossoms in spring, tulips too.', '저수지를 도는 5km 길. 작은 교회·성당·절이 나란히 있어요. 봄엔 벚꽃과 튤립.', '貯水池を巡る5kmの道。小さな教会・聖堂・寺が並びます。春は桜とチューリップ。', '环绕水库的5公里步道，小教堂、天主堂和寺庙并排而立，春有樱花和郁金香。'],
    OPEN, FREE, '울산 남구 선암호수길 104', [35.5160, 129.3130]),
  s('ulsan-grand-park', 'nam', ['walk', 'calm'], '1591086634364-4fab6528f8dd', true,
    ['Ulsan Grand Park', '울산대공원', '蔚山大公園', '蔚山大公园'], '울산대공원 (남구 대공원로 94)',
    ['One of Korea’s largest city parks: rose garden, zoo, forest trails and big lawns.', '국내 최대급 도심 공원. 장미원, 동물원, 숲길, 넓은 잔디밭.', '韓国最大級の都市公園。バラ園、動物園、森の道、広い芝生。', '韩国最大的城市公园之一：玫瑰园、动物园、林间步道和大草坪。'],
    ['Donated by SK, the park is huge, so pick a gate: the East Gate for the rose garden and zoo, the main gate for lawns and walking loops.', '기업이 조성해 기증한 넓은 공원이라 출입문을 골라 가세요. 동문은 장미원·동물원, 정문은 잔디광장·산책로.', '企業が造成し寄贈した広い公園なので入口を選んで。東門はバラ園・動物園、正門は芝生と散歩道。', '由企业建造并捐赠的大公园，按入口选路线：东门去玫瑰园和动物园，正门是草坪和步道。'],
    ['Park open early to late; zoo and rose garden have set hours', '공원 상시 이용, 동물원·장미원은 운영 시간 있음', '公園は早朝〜夜、動物園・バラ園は時間制', '公园早晚开放，动物园和玫瑰园有固定时间'], ['Park free; rose festival and some venues charge', '공원 무료, 장미축제·일부 시설 유료', '公園無料、バラ祭り・一部施設は有料', '公园免费，玫瑰节和部分设施收费'], '울산 남구 대공원로 94', [35.5310, 129.2840]),
  s('ulsan-museum', 'nam', ['history', 'art'], '1688598895556-7131cc20db55', true,
    ['Ulsan Museum', '울산박물관', '蔚山博物館', '蔚山博物馆'], '울산박물관 (남구 두왕로 277)',
    ['From prehistoric petroglyphs to shipbuilding and cars: Ulsan’s whole story in one building.', '선사 암각화부터 조선·자동차 산업까지, 울산의 이야기를 한 건물에.', '先史時代の岩刻画から造船・自動車産業まで、蔚山の歴史が一館に。', '从史前岩画到造船和汽车工业，一馆读懂蔚山。'],
    ['Free city museum next to Ulsan Grand Park. A good rainy-day stop and the best intro before visiting the Bangucheon petroglyphs.', '울산대공원 옆 무료 시립 박물관. 비 오는 날 좋고, 반구천 암각화 가기 전 예습하기 딱이에요.', '蔚山大公園の隣の無料市立博物館。雨の日にも、盤亀川岩刻画の予習にも。', '蔚山大公园旁的免费市立博物馆，雨天好去处，也是看盘龟川岩画前的最佳预习。'],
    DAY, FREE, '울산 남구 두왕로 277', [35.5265, 129.2985], { closed: MON, phone: '052-222-8501' }),
  s('taehwagang-donggulpia', 'nam', ['history', 'art'], '1659844723273-7ee85040843f', false,
    ['Taehwagang Donggulpia (cave tunnels)', '태화강동굴피아', '太和江トングルピア', '太和江洞窟乐园'], '태화강동굴피아 (남구 남산로 306)',
    ['Wartime tunnels dug into a riverside hill, now a lit walk-through attraction.', '일제강점기에 판 강변 언덕의 동굴을 조명과 체험 공간으로 꾸민 곳.', '日本統治時代に掘られた川辺の丘のトンネルを、照明と体験空間に。', '日据时期在河边山丘挖的隧道，改造成灯光体验空间。'],
    ['A cool, short visit (30–40 min) in summer, with a view over the river from the park above.', '여름에 시원하게 30~40분 둘러보기 좋아요. 위쪽 공원에서 강이 내려다보여요.', '夏に涼しく30〜40分で見学。上の公園から川を見下ろせます。', '夏天凉爽，30–40分钟可逛完，上方公园可俯瞰河景。'],
    DAY, CHECK, '울산 남구 남산로 306', [35.5455, 129.3185], { closed: MON }),
  s('wangsaengi-gil', 'nam', ['market', 'art'], '1768006377747-b22e5e36bf45', true,
    ['Samsan Design Street & Wangsaengi-gil', '삼산디자인거리 · 왕생이길', '三山デザイン通り・王生イギル', '三山设计街 · 王生小路'], '왕생이길 (남구 달동)',
    ['Ulsan’s busiest shopping and nightlife streets, next to the hotels.', '호텔가 옆, 울산에서 가장 북적이는 쇼핑·밤 문화 거리.', 'ホテル街の隣、蔚山で一番にぎやかな買い物と夜の街。', '紧邻酒店区，蔚山最热闹的购物和夜生活街区。'],
    ['Department stores, brand shops and late-night bars around Samsan, with the tree-lined Wangsaengi-gil for cafés.', '삼산 일대 백화점과 브랜드 매장, 늦게까지 여는 술집, 가로수 우거진 왕생이길 카페.', '三山周辺のデパート、ブランド店、深夜まで開くバー、並木の王生イギルのカフェ。', '三山一带的百货、品牌店和深夜酒吧，还有林荫王生小路的咖啡馆。'],
    OPEN, FREE, '울산 남구 삼산동 · 달동 일원', [35.5380, 129.3330]),
  // ── Dong-gu ──
  s('daewangam-park', 'dong', ['view', 'walk'], '1602227019790-94cf15ae215e', true,
    ['Daewangam Park', '대왕암공원', '大王岩公園', '大王岩公园'], '대왕암공원 (동구 일산동)',
    ['Ulsan’s best-known coast: a pine forest path to sea rocks where a Silla queen is said to rest.', '울산 대표 해안. 송림 길을 지나면 신라 왕비가 잠들었다는 바위섬이 나와요.', '蔚山を代表する海岸。松林の道の先に新羅の王妃が眠るという岩礁。', '蔚山最具代表性的海岸，穿过松林可到传说新罗王妃长眠的礁石。'],
    ['Walk through 15,000 pine trees to the iron bridge over the Daewangam rocks, then try the long suspension bridge on the coastal trail.', '1만 5천 그루 송림을 지나 대왕암 바위로 이어지는 다리까지 걷고, 해안 둘레길의 긴 출렁다리도 건너 보세요.', '1万5千本の松林を抜けて大王岩への橋まで歩き、海岸遊歩道の長い吊り橋も。', '穿过1.5万棵松树走到通往大王岩的铁桥，再去海岸步道走长吊桥。'],
    ['Park always open; suspension bridge about 9 am – 6 pm', '공원 상시 개방, 출렁다리 대략 09:00~18:00', '公園は常時開放、吊り橋は概ね9:00〜18:00', '公园全天开放，吊桥约9:00–18:00'], ['Free (suspension bridge may charge a small fee)', '무료 (출렁다리는 소액 유료일 수 있음)', '無料（吊り橋は少額有料の場合あり）', '免费（吊桥可能收少量费用）'], '울산 동구 등대로 95', [35.4920, 129.4410],
    { how: ['Buses to Daewangam Park or Ilsan Beach; about 25 min by taxi from Samsan', '대왕암공원·일산해수욕장 방면 버스, 삼산에서 택시 약 25분', '大王岩公園・日山海水浴場方面のバス、三山からタクシー約25分', '乘往大王岩公园或日山海水浴场的公交，从三山打车约25分钟'] }),
  s('ulgi-lighthouse', 'dong', ['view', 'history'], '1584263977685-ebc77a9ede3f', true,
    ['Ulgi Lighthouse', '울기등대', '蔚埼灯台', '蔚埼灯塔'], '울기등대 (동구 일산동)',
    ['A white 1906 lighthouse in the pines, one of the oldest on the East Sea.', '송림 속 하얀 등대. 1906년에 세워진 동해안 초창기 등대예요.', '松林の中の白い灯台。1906年建造の東海岸初期の灯台。', '松林中的白色灯塔，建于1906年，是东海岸最早的灯塔之一。'],
    ['Old and new towers stand side by side inside Daewangam Park; the old one is a registered cultural heritage.', '대왕암공원 안에 옛 등탑과 새 등탑이 나란히 서 있어요. 옛 등탑은 등록문화유산.', '大王岩公園内に旧灯台と新灯台が並びます。旧灯台は登録文化遺産。', '在大王岩公园内新旧两座灯塔并立，旧塔为登记文化遗产。'],
    DAY, FREE, '울산 동구 등대로 155', [35.4930, 129.4430]),
  s('seulldo', 'dong', ['view', 'walk', 'calm'], '1716903147206-a57ca2647ce9', true,
    ['Seulldo Island', '슬도', '瑟島', '瑟岛'], '슬도 (동구 방어동)',
    ['A tiny island off Bangeojin port, joined by a breakwater, where the waves “play the harp” in the rock holes.', '방어진항 끝 방파제로 이어진 작은 섬. 바위 구멍에 부딪는 파도 소리가 거문고 같대요.', '方魚津港の先、防波堤でつながる小島。岩穴に当たる波の音が琴のよう。', '方鱼津港尽头由防波堤相连的小岛，海浪拍打岩洞的声音像琴声。'],
    ['Walk the breakwater to the little lighthouse for sunset, then eat fresh fish at Bangeojin port.', '방파제를 따라 작은 등대까지 걸어 노을을 보고, 방어진항에서 싱싱한 회를 즐겨요.', '防波堤を歩いて小さな灯台まで行き夕日を。方魚津港で新鮮な刺身も。', '沿防波堤走到小灯塔看日落，再到方鱼津港吃新鲜生鱼片。'],
    OPEN, FREE, '울산 동구 방어동 슬도', [35.4795, 129.4385]),
  s('ilsan-beach', 'dong', ['walk', 'view'], '1659844813400-cfafd13c2141', true,
    ['Ilsan Beach', '일산해수욕장', '日山海水浴場', '日山海水浴场'], '일산해수욕장 (동구 일산동)',
    ['A curved city beach next to Daewangam, with cafés and seafood along the front.', '대왕암 옆 둥근 도심 해변. 해변을 따라 카페와 횟집이 늘어서 있어요.', '大王岩の隣の弓なりの海辺。浜沿いにカフェと刺身店。', '紧邻大王岩的弧形城市海滩，沿岸有咖啡馆和海鲜店。'],
    ['Calm water in summer, a walking promenade all year. Combine with Daewangam Park on one visit.', '여름엔 잔잔한 바다, 사계절 산책로. 대왕암공원과 한 번에 둘러보세요.', '夏は穏やかな海、一年中歩ける遊歩道。大王岩公園と一緒に。', '夏季海面平静，全年可散步，与大王岩公园一起游览。'],
    OPEN, FREE, '울산 동구 일산동 해수욕장', [35.4975, 129.4300]),
  s('jujeon-pebble-beach', 'dong', ['view', 'calm'], '1662037953507-77ab0267f7c2', true,
    ['Jujeon Pebble Beach', '주전몽돌해변', '朱田モンドル海岸', '朱田鹅卵石海滩'], '주전몽돌해변 (동구 주전동)',
    ['Black pebbles that rattle with every wave, on a quiet coastal road.', '파도가 칠 때마다 자글자글 소리 나는 검은 몽돌 해변.', '波のたびにカラカラ鳴る黒い小石の浜。静かな海岸道路沿い。', '每次浪花都会沙沙作响的黑色鹅卵石海滩，位于安静的海岸公路旁。'],
    ['A favourite sunrise drive. Sit on the pebbles and listen; swimming is not the point here.', '해돋이 드라이브 명소. 몽돌 위에 앉아 파도 소리를 들어 보세요.', '日の出ドライブの名所。小石に座って波音を。', '看日出的自驾路线，坐在石头上听海浪声。'],
    OPEN, FREE, '울산 동구 주전동 해변', [35.5265, 129.4640]),
  s('ulsan-bridge-observatory', 'dong', ['view'], '1761411926330-2c50890a155d', true,
    ['Ulsan Bridge Observatory', '울산대교 전망대', '蔚山大橋展望台', '蔚山大桥观景台'], '울산대교전망대 (동구 화정동)',
    ['A 360° tower on Yeompo hill: the bridge, the shipyards and the city lights at night.', '염포산 위 360도 전망대. 울산대교, 조선소, 도시 야경이 한눈에.', '塩浦山の360度展望台。蔚山大橋、造船所、夜景を一望。', '盐浦山上的360°观景台，大桥、造船厂和城市夜景尽收眼底。'],
    ['The best spot to see why Ulsan is called the industrial capital, especially after dark when the plants light up.', '울산이 왜 산업수도인지 보이는 곳. 공장 불빛이 켜지는 밤이 특히 멋져요.', '蔚山が産業首都と呼ばれる理由がわかる場所。工場が灯る夜が特に見事。', '最能看出蔚山为何被称作产业之都的地方，夜晚工厂灯火通明最壮观。'],
    ['About 9 am – 9 pm', '대략 09:00~21:00', '概ね9:00〜21:00', '约9:00–21:00'], FREE, '울산 동구 봉수로 155-1', [35.5050, 129.4040], { closed: MON }),
  // ── Buk-gu ──
  s('gangdong-columnar', 'buk', ['view', 'history'], '1583845129514-d4973637c5bb', true,
    ['Gangdong Hwaam Columnar Joints', '강동화암 주상절리', '江東花岩柱状節理', '江东花岩柱状节理'], '강동화암주상절리 (북구 산하동)',
    ['Lava columns lying on the shore like flower patterns, among the oldest on the East Coast.', '해안에 누운 용암 기둥이 꽃무늬처럼 보이는, 동해안에서 가장 오래된 주상절리.', '海岸に横たわる溶岩の柱が花模様に見える、東海岸最古級の柱状節理。', '海岸边横卧的熔岩柱宛如花纹，是东海岸最古老的柱状节理之一。'],
    ['One of Buk-gu’s 12 views. Look at the ends of the columns to see the “flowers”; best at low tide.', '북구 12경 중 하나. 기둥 단면을 보면 꽃 모양이 보여요. 물이 빠졌을 때가 좋아요.', '北区十二景の一つ。柱の断面に「花」が見えます。干潮時がおすすめ。', '北区十二景之一，看柱子断面就像花朵，退潮时最佳。'],
    OPEN, FREE, '울산 북구 산하동 952-1', [35.6045, 129.4520]),
  s('jeongja-whale-lighthouses', 'buk', ['view', 'walk'], '1738154841237-93c18eb3e673', true,
    ['Jeongja Port Whale Lighthouses', '정자항 귀신고래 등대', '亭子港クジラ灯台', '亭子港鲸鱼灯塔'], '정자항 (북구 정자동)',
    ['Two lighthouses shaped like grey whales, a male and a female, facing each other across the harbour mouth.', '항구 입구에서 서로 마주 보는 귀신고래 모양의 암수 등대 두 개.', '港口で向かい合う、コククジラの形をした雄と雌の灯台。', '港口两侧相对而立、灰鲸造型的公母两座灯塔。'],
    ['Walk out along the breakwater, then have snow crab or sashimi in Jeongja port.', '방파제를 따라 걸어가 보고, 정자항에서 대게나 회를 먹어요.', '防波堤を歩き、亭子港でズワイガニや刺身を。', '沿防波堤走过去，再到亭子港吃雪蟹或生鱼片。'],
    OPEN, FREE, '울산 북구 정자1길 42', [35.6170, 129.4580]),
  s('dangsa-fishing-park', 'buk', ['view', 'walk'], '1706552128408-a635d8082e95', false,
    ['Dangsa Sea Fishing Park', '당사해양낚시공원', '堂沙海洋釣り公園', '堂沙海洋钓鱼公园'], '당사해양낚시공원 (북구 당사동)',
    ['A pier over the sea with a glass-floor section, for sunrise and fishing.', '바다 위로 뻗은 잔교와 유리 바닥 구간. 해돋이와 낚시 명소.', '海上に延びる桟橋とガラス床。日の出と釣りの名所。', '伸向海面的栈桥和玻璃地板段，看日出和钓鱼的好地方。'],
    ['One of Buk-gu’s 12 views. Rent fishing gear on site or just walk out for the sea view.', '북구 12경 중 하나. 현장에서 낚시 장비를 빌리거나 그냥 걸으며 바다를 봐도 좋아요.', '北区十二景の一つ。釣り道具のレンタルも、散歩だけでも。', '北区十二景之一，可现场租钓具，也可以只散步看海。'],
    DAY, CHECK, '울산 북구 당사동 508', [35.5900, 129.4570], { closed: MON }),
  s('dalcheon-iron-mine', 'buk', ['history'], '1784794606614-ab45814c707e', true,
    ['Dalcheon Iron Mine', '달천철장', '達川鉄場', '达川铁场'], '달천철장 (북구 달천동)',
    ['Where Ulsan’s iron story began: ore was mined here from the Samhan era to Joseon.', '삼한 시대부터 조선까지 철광석을 캔 곳. 쇠의 도시 울산의 시작점.', '三韓時代から朝鮮まで鉄鉱石を掘った場所。鉄の町・蔚山の原点。', '从三韩时代到朝鲜时期在此开采铁矿，是“钢铁城市”蔚山的起点。'],
    ['A small heritage park with an iron-smelting experience and the Ulsan Soeburi Festival each year.', '쇠부리(제철) 체험과 해마다 열리는 울산쇠부리축제가 있는 유적 공원.', '製鉄体験と毎年の蔚山ソエブリ祭りがある遺跡公園。', '有冶铁体验和每年举办的蔚山冶铁节的遗址公园。'],
    OPEN, FREE, '울산 북구 달천동 산20-1', [35.6370, 129.3470]),
  s('park-sangjin-lake', 'buk', ['walk', 'history', 'calm'], '1716903037038-f5922c354dc8', true,
    ['Songjeong Park Sang-jin Lake Park & birthplace', '송정 박상진호수공원 · 박상진의사 생가', '松亭朴尚鎮湖水公園・生家', '松亭朴尚镇湖水公园 · 故居'], '박상진호수공원 (북구 송정동)',
    ['A lakeside park honouring independence fighter Park Sang-jin, with his restored family home nearby.', '독립운동가 박상진 의사를 기리는 호수공원과 가까운 생가.', '独立運動家・朴尚鎮を称える湖畔公園と近くの生家。', '纪念独立运动家朴尚镇的湖畔公园，附近有其故居。'],
    ['Easy lake loop plus the hanok birthplace (free, Tue–Sun 9 am – 6 pm). A quiet half hour of history.', '호숫가를 한 바퀴 걷고 한옥 생가(무료, 화~일 09:00~18:00)를 둘러보세요.', '湖を一周し、韓屋の生家（無料、火〜日9:00〜18:00）へ。', '绕湖一圈，再参观韩屋故居（免费，周二至周日9:00–18:00）。'],
    OPEN, FREE, '울산 북구 박상진5로 10', [35.6080, 129.3650]),
  // ── Ulju-gun ──
  s('ganjeolgot', 'ulju', ['view', 'walk'], '1444356751607-31f0fd2714f1', true,
    ['Ganjeolgot Cape', '간절곶', '艮絶串', '艮绝串'], '간절곶 (울주군 서생면)',
    ['The cape where the sun rises first on the Korean mainland, with a giant postbox and a lighthouse.', '한반도 육지에서 해가 가장 먼저 뜨는 곶. 대형 우체통과 등대가 있어요.', '韓国本土で一番早く日が昇る岬。巨大ポストと灯台。', '韩国本土最早看到日出的海角，有巨型邮筒和灯塔。'],
    ['Thousands come for New Year’s sunrise. Any morning works; the grassy cape and cafés are lovely in the afternoon too.', '새해 해돋이에 수많은 사람이 모여요. 평소 아침도 좋고, 잔디 언덕과 카페는 오후에도 좋아요.', '元日の日の出に大勢が集まります。普段の朝も、芝生の岬とカフェは午後も素敵。', '元旦日出吸引大批游客，平时早晨也很好，草坡和咖啡馆下午也惬意。'],
    OPEN, FREE, '울산 울주군 서생면 간절곶1길 39-2', [35.3600, 129.3600], { how: CAR }),
  s('bangucheon-petroglyphs', 'ulju', ['history', 'walk'], '1659844786614-31ddc78d1840', true,
    ['Bangucheon Petroglyphs (UNESCO)', '반구천 암각화 (유네스코 세계유산)', '盤亀川の岩刻画（世界遺産）', '盘龟川岩画（世界遗产）'], '반구대 암각화 (울주군 언양읍 대곡리)',
    ['Whales, hunters and boats carved into the cliffs thousands of years ago, a World Heritage Site since 2025.', '수천 년 전 절벽에 새긴 고래, 사냥꾼, 배. 2025년 세계유산이 됐어요.', '数千年前に崖に刻まれたクジラ、狩人、舟。2025年に世界遺産に。', '数千年前刻在崖壁上的鲸鱼、猎人和船，2025年列入世界遗产。'],
    ['Includes the Daegok-ri (Bangudae) and Cheonjeon-ri carvings. Bring binoculars or use the viewing scopes; visit the Ulsan Petroglyph Museum on the way.', '대곡리(반구대)와 천전리 암각화를 함께 보세요. 망원경을 챙기거나 관람 망원경을 이용하고, 가는 길에 울산암각화박물관도 들러요.', '大谷里（盤亀台）と川前里の岩刻画を。双眼鏡か備え付けの望遠鏡で。途中の岩刻画博物館も。', '包括大谷里（盘龟台）和川前里岩画，带望远镜或使用观景镜，顺路参观蔚山岩画博物馆。'],
    OPEN, FREE, '울산 울주군 언양읍 반구대안길 285', [35.6060, 129.1880], { how: CAR }),
  s('ganwoljae', 'ulju', ['walk', 'view'], '1767942732486-0e15bd9a5818', true,
    ['Ganwoljae & Yeongnam Alps', '간월재 · 영남알프스', '肝月峠・嶺南アルプス', '肝月岭 · 岭南阿尔卑斯'], '간월재 (울주군 상북면)',
    ['A high mountain pass covered in silver grass, the classic Yeongnam Alps hike.', '억새로 뒤덮인 높은 고개. 영남알프스의 대표 산행 코스.', 'ススキに覆われた高い峠。嶺南アルプスの代表的な登山コース。', '漫山银色芒草的高山垭口，岭南阿尔卑斯的经典徒步线。'],
    ['Best in late September to November when the grass turns silver. Start from the Ulju Mountain Film Festival area; wear real shoes and bring layers.', '억새가 은빛으로 물드는 9월 말~11월이 절정. 영남알프스 복합웰컴센터 쪽에서 출발하고, 등산화와 겉옷을 챙기세요.', 'ススキが銀色に染まる9月末〜11月が見頃。登山靴と羽織りものを。', '9月底到11月芒草变银最美，从岭南阿尔卑斯游客中心出发，穿登山鞋带外套。'],
    OPEN, FREE, '울산 울주군 상북면 이천리 간월재', [35.5530, 129.0500], { how: CAR }),
  s('oegosan-onggi', 'ulju', ['art', 'history', 'market'], '1604922849831-da62a9fe70be', true,
    ['Oegosan Onggi Village', '외고산 옹기마을', '外古山オンギ村', '外古山瓮器村'], '외고산옹기마을 (울주군 온양읍)',
    ['Korea’s largest onggi (earthenware jar) village, with a museum, kilns and pottery classes.', '국내 최대 옹기 마을. 옹기박물관, 가마, 옹기 만들기 체험.', '韓国最大のオンギ（甕）の村。博物館、窯、陶芸体験。', '韩国最大的瓮器村，有博物馆、窑炉和陶艺体验。'],
    ['Walk the lanes of jars, see the giant onggi in the museum and try a short pottery class. Right by Namchang station.', '항아리 골목을 걷고 박물관의 대형 옹기를 보고, 짧은 옹기 체험도 해 보세요. 남창역 바로 옆.', '甕の並ぶ路地を歩き、博物館の巨大オンギを見て、陶芸体験も。南倉駅のすぐ近く。', '漫步瓮缸小巷，看博物馆里的巨型瓮器，体验陶艺，就在南仓站旁。'],
    DAY, ['Village free; classes charged', '마을 무료, 체험 유료', '村は無料、体験は有料', '村落免费，体验收费'], '울산 울주군 온양읍 외고산3길 36', [35.4310, 129.2770],
    { closed: MON, how: ['Donghae Line to Namchang Station, then a short walk', '동해선 남창역 하차 후 도보', '東海線・南倉駅から徒歩', '乘东海线到南仓站后步行'] }),
  s('myeongseondo-jinha', 'ulju', ['view', 'walk'], '1715549950648-2fdf9f134b2d', true,
    ['Jinha Beach & Myeongseondo Island', '진하해수욕장 · 명선도', '鎮下海水浴場・明仙島', '镇下海水浴场 · 明仙岛'], '진하해수욕장 (울주군 서생면)',
    ['A wide sandy beach with a little island you can walk to at low tide, lit up at night.', '넓은 모래 해변과 물때에 따라 걸어 들어갈 수 있는 작은 섬, 밤엔 조명이 켜져요.', '広い砂浜と、干潮時に歩いて渡れる小島。夜はライトアップ。', '宽阔沙滩，退潮时可步行上小岛，夜晚亮灯。'],
    ['Ulsan’s favourite summer beach, good for windsurfing; the Myeongseondo night light show makes it worth staying for dark.', '울산 사람들이 좋아하는 여름 해변, 윈드서핑 명소. 명선도 야간 조명 때문에 해 질 때까지 있어 볼 만해요.', '蔚山の人に人気の夏のビーチ、ウィンドサーフィンの名所。明仙島の夜間照明まで残る価値あり。', '蔚山人喜爱的夏季海滩，风帆冲浪胜地，明仙岛夜间灯光值得等到天黑。'],
    OPEN, ['Beach free; the night light show may charge', '해변 무료, 야간 조명 관람은 유료일 수 있음', '海辺は無料、夜間照明は有料の場合あり', '海滩免费，夜间灯光可能收费'], '울산 울주군 서생면 진하리', [35.3850, 129.3470], { how: CAR }),
];

export const spotCopy: Record<'en' | 'ko' | 'ja' | 'zh', {
  kicker: string; title: string; lead: string; stats: (n: number, a: number, f: number) => string;
  all: string; moodL: string; jump: string; mapT: string; mapL: string;
  hours: string; closed: string; fee: string; addr: string; how: string; phone: string; free: string;
  taxi: string; taxiSay: string; taxiNote: string; more: string; source: string; none: string; count: (n: number) => string;
}> = {
  en: { kicker: 'SPOTS · Places worth visiting', title: '30 Ulsan spots locals love', lead: 'Picked from the tourism pages of Jung-gu, Nam-gu, Dong-gu and Buk-gu, plus Ulju-gun’s big icons, grouped by area so you can plan a day around one part of the city. Every card has hours, fees, the address in Korean and a Naver Map button.', stats: (n, a, f) => `${n} spots · ${a} areas · ${f} free`, all: 'All', moodL: 'What are you in the mood for?', jump: 'Jump to an area', mapT: 'All spots on the map', mapL: 'Pins are approximate. Tap a pin, then open Naver Map for directions.', hours: 'Hours', closed: 'Closed', fee: 'Fee', addr: 'Address', how: 'Getting there', phone: 'Phone', free: 'FREE', taxi: 'Show taxi driver', taxiSay: 'Please take me here', taxiNote: 'Show this address to the driver', more: 'Official tourism page', source: 'Places from the official tourism pages of Ulsan Jung-gu, Nam-gu, Dong-gu, Buk-gu and Ulju-gun, checked Dec 2026. Descriptions are our own. Photos are mood images, not the exact place. Hours and fees can change, so check before you go.', none: 'No spots match this mood here.', count: (n) => `${n} spots` },
  ko: { kicker: 'SPOTS · 방문하기 좋은 명소', title: '울산, 가 볼 만한 명소 30곳', lead: '중구·남구·동구·북구 관광 누리집의 명소와 울주군 대표 명소를 지역별로 묶었어요. 한 지역을 정해 하루 코스를 짜기 좋아요. 카드마다 운영 시간, 요금, 한국어 주소, 네이버 지도 버튼이 있어요.', stats: (n, a, f) => `명소 ${n}곳 · ${a}개 지역 · 무료 ${f}곳`, all: '전체', moodL: '오늘은 어떤 분위기?', jump: '지역으로 바로 가기', mapT: '지도로 한눈에 보기', mapL: '핀 위치는 대략적이에요. 핀을 누르고 네이버 지도에서 길찾기를 하세요.', hours: '운영 시간', closed: '휴무', fee: '요금', addr: '주소', how: '가는 방법', phone: '전화', free: '무료', taxi: '택시 기사님께 보여주기', taxiSay: '여기로 가 주세요', taxiNote: '기사님께 이 주소를 보여주세요', more: '관광 누리집', source: '장소 목록: 울산 중구·남구·동구·북구·울주군 관광 누리집, 2026년 12월 확인. 소개글은 직접 작성했고 사진은 분위기 이미지예요(실제 장소 사진 아님). 운영 시간과 요금은 바뀔 수 있으니 방문 전 확인하세요.', none: '이 분위기에 맞는 명소가 이 지역엔 없어요.', count: (n) => `${n}곳` },
  ja: { kicker: 'SPOTS・訪れたい名所', title: '蔚山、行ってみたい名所30', lead: '中区・南区・東区・北区の観光サイトの名所と蔚州郡の代表名所をエリア別にまとめました。1つのエリアで1日のコースを組むのに便利。各カードに営業時間、料金、韓国語の住所、NAVER地図ボタンがあります。', stats: (n, a, f) => `名所${n}か所・${a}エリア・無料${f}か所`, all: 'すべて', moodL: '今日の気分は？', jump: 'エリアへ移動', mapT: '地図で一覧', mapL: 'ピンの位置はおおよそです。ピンをタップしてNAVER地図でルート検索を。', hours: '営業時間', closed: '休み', fee: '料金', addr: '住所', how: '行き方', phone: '電話', free: '無料', taxi: 'タクシー運転手に見せる', taxiSay: 'ここへ行ってください', taxiNote: 'この住所を運転手に見せてください', more: '公式観光ページ', source: '場所は蔚山中区・南区・東区・北区・蔚州郡の公式観光サイトより、2026年12月確認。紹介文は独自に作成、写真はイメージです（実際の場所ではありません）。営業時間・料金は変わることがあるので事前にご確認ください。', none: 'このエリアには該当する名所がありません。', count: (n) => `${n}か所` },
  zh: { kicker: 'SPOTS · 值得一去的景点', title: '蔚山值得一去的30个景点', lead: '整理了中区、南区、东区、北区旅游官网的景点和蔚州郡的代表景点，按区域分组，方便围绕一个区域安排一天。每张卡片都有开放时间、费用、韩文地址和NAVER地图按钮。', stats: (n, a, f) => `${n}个景点 · ${a}个区域 · ${f}个免费`, all: '全部', moodL: '今天想玩什么？', jump: '跳到区域', mapT: '在地图上查看', mapL: '图钉位置为大致位置。点图钉后可在NAVER地图中导航。', hours: '开放时间', closed: '休息日', fee: '费用', addr: '地址', how: '交通', phone: '电话', free: '免费', taxi: '给出租车司机看', taxiSay: '请带我去这里', taxiNote: '把这个地址给司机看', more: '官方旅游页面', source: '景点来自蔚山中区、南区、东区、北区和蔚州郡官方旅游网站，2026年12月核对。介绍文字为我们原创，图片为氛围图（并非实景）。开放时间和费用可能变化，出发前请确认。', none: '该区域没有符合此主题的景点。', count: (n) => `${n}个` },
};

export const vbLink = (url: string) => url;
