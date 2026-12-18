// RIDE: ways to get around Ulsan for visitors, written in our own words (4 languages).
// Fares checked in Dec 2026: Ulsan bus fares from the Aug 2023 fare change (₩1,500 card, express seat ₩2,300,
// KTX Ulsan Station limousine ₩3,900, branch/village ₩1,000), taxi base fare ₩4,500 from 10 Mar 2025,
// Dec 2026 bus route reform (phase 2 from 31 Dec). They can change. "place" is a Korean name for a Naver Map search.
import type { T4 } from './tx';

const t = (en: string, ko: string, ja: string, zh: string): T4 => ({ en, ko, ja, zh });

export type RideCat = 'taxi' | 'arrive' | 'rail' | 'bus' | 'card';

export const rideCats: Record<RideCat, T4> = {
  taxi: t('Taxi', '택시', 'タクシー', '出租车'),
  arrive: t('Getting to Ulsan', '울산 오는 법', '蔚山へのアクセス', '如何到蔚山'),
  rail: t('Train', '기차·광역전철', '鉄道', '火车·城际铁路'),
  bus: t('Bus', '버스', 'バス', '公交'),
  card: t('Cards & tips', '교통카드·팁', '交通カード・ヒント', '交通卡·提示'),
};

export type Ride = {
  id: string; cat: RideCat; icon: string; img: string; name: T4; sum: T4;
  board: T4; place?: string; fare: T4; hours: T4; steps: T4[]; tip?: T4;
};

const TAXI = 'photo-1544011527-fcef363fb7ac';

export const rides: Ride[] = [
  {
    id: 'street-taxi', cat: 'taxi', icon: '🚕', img: TAXI,
    name: t('Regular metered taxi', '일반 택시 (미터기)', '一般タクシー(メーター制)', '普通计价出租车'),
    sum: t('Ulsan’s sights are spread out between the river, the coast and the mountains, so taxis are often the fastest way. Every ride runs on the meter.', '울산은 강, 바다, 산으로 명소가 넓게 흩어져 있어 택시가 가장 빠를 때가 많아요. 요금은 모두 미터기로 나와요.', '蔚山は川・海・山に名所が広く散らばっているので、タクシーが一番早いことが多いです。料金はすべてメーター制。', '蔚山景点分布在河边、海边和山区，打车往往最快，全程按计价器收费。'),
    board: t('Flag one down, or use the stands at Taehwagang Station, KTX Ulsan and the Samsan hotels', '길에서 손을 들거나 태화강역·KTX울산역·삼산 호텔 앞 승강장에서', '路上で手を挙げるか、太和江駅・KTX蔚山駅・三山のホテル前の乗り場で', '路边招手，或在太和江站、KTX蔚山站、三山酒店前的乘车点'),
    fare: t('₩4,500 base fare (since March 2025), then by the meter. Late-night surcharge applies', '기본요금 4,500원 (2025년 3월부터), 이후 미터 요금. 심야 할증 있음', '初乗り4,500ウォン（2025年3月から）、以降メーター。深夜割増あり', '起步价4,500韩元（2025年3月起），之后按表计费，深夜加价'),
    hours: t('24 hours', '24시간', '24時間', '24小时'),
    steps: [
      t('Show a taxi card below, or the address in Korean', '아래 택시 카드나 한국어 주소를 보여주세요', '下のタクシーカードか韓国語の住所を見せます', '出示下方的出租车卡或韩文地址'),
      t('Check the meter is running', '미터기가 켜졌는지 확인해요', 'メーターが動いているか確認します', '确认计价器已开启'),
      t('Pay by card, T-money or cash at the end', '내릴 때 카드·티머니·현금으로 결제해요', '降りるときにカード・T-money・現金で支払います', '下车时用银行卡、T-money或现金付款'),
    ],
    tip: t('For Ganjeolgot, the Alps or the petroglyphs, ask the driver to wait or book a return: taxis are rare out there.', '간절곶·영남알프스·암각화는 돌아올 택시가 드물어요. 대기나 왕복을 부탁하세요.', '艮絶串・アルプス・岩刻画は帰りのタクシーが少ないので、待機か往復を頼みましょう。', '去艮绝串、阿尔卑斯或岩画时回程车很少，请司机等候或包往返。'),
  },
  {
    id: 'kride-app', cat: 'taxi', icon: '📱', img: TAXI,
    name: t('Taxi app for visitors (k.ride)', '외국인용 택시 앱 (k.ride)', '外国人向けタクシーアプリ(k.ride)', '外国游客打车App(k.ride)'),
    sum: t('Kakao Mobility’s app for visitors works in Ulsan too: sign up with an overseas number or email, pay with a foreign card and type your destination in English.', '카카오모빌리티 외국인 전용 앱은 울산에서도 돼요. 해외 번호나 이메일로 가입, 해외 카드 결제, 목적지는 영어로.', 'カカオモビリティの外国人向けアプリは蔚山でも使えます。海外番号やメールで登録、海外カード決済、行き先は英語で。', 'Kakao Mobility外国人专用App在蔚山也能用：海外手机号或邮箱注册，海外银行卡付款，英文输入目的地。'),
    board: t('The pin you set in the app', '앱에서 정한 위치', 'アプリで指定した場所', 'App中设定的上车点'),
    fare: t('Meter fare plus a small call fee shown before you book', '미터 요금 + 호출 전에 보이는 소액 호출료', 'メーター料金+予約前に表示される少額の配車料', '计价器车费+下单前显示的少量叫车费'),
    hours: t('24 hours; harder to get in rural Ulju', '24시간, 울주군 외곽은 잡기 어려워요', '24時間。蔚州郡の郊外はつかまりにくい', '24小时，蔚州郡郊外较难叫到'),
    steps: [
      t('Install k.ride before you fly and add your card', '출국 전에 k.ride를 설치하고 카드를 등록해요', '出発前にk.rideを入れてカードを登録', '出发前安装k.ride并绑定银行卡'),
      t('Set pickup and destination, check the estimate', '출발지·도착지를 정하고 예상 요금을 확인해요', '乗車地と目的地を入れて概算料金を確認', '设定上车点和目的地，查看预估价格'),
      t('Use the in-app chat; it translates for the driver', '앱 채팅을 쓰면 기사님께 번역돼서 전달돼요', 'アプリ内チャットは運転手向けに翻訳されます', '用App内聊天，会自动翻译给司机'),
    ],
  },
  {
    id: 'ktx-ulsan', cat: 'arrive', icon: '🚄', img: 'photo-1788572276239-7eb82f6ae47c',
    name: t('KTX to Ulsan Station (Tongdosa)', 'KTX 울산역 (통도사)', 'KTX蔚山駅（通度寺）', 'KTX蔚山站（通度寺）'),
    sum: t('The fastest way in from Seoul (about 2 h 15 min). The station is in Ulju-gun, about 30–40 min from downtown, so plan the last leg.', '서울에서 가장 빠른 길(약 2시간 15분). 역은 울주군에 있어 시내까지 30~40분 걸리니 마지막 구간을 미리 정해요.', 'ソウルから最速（約2時間15分）。駅は蔚州郡にあり市内まで30〜40分なので最後の移動を計画して。', '从首尔最快（约2小时15分）。车站在蔚州郡，到市区需30–40分钟，提前规划最后一段。'),
    board: t('Seoul, Suseo (SRT), Daejeon, Dongdaegu or Busan', '서울·수서(SRT)·대전·동대구·부산에서', 'ソウル・水西（SRT）・大田・東大邱・釜山から', '从首尔、水西（SRT）、大田、东大邱或釜山'),
    place: 'KTX울산역',
    fare: t('Seoul–Ulsan about ₩52,000 one way (standard seat)', '서울~울산 편도 약 52,000원 (일반실)', 'ソウル〜蔚山 片道約52,000ウォン（一般席）', '首尔–蔚山单程约52,000韩元（普通座）'),
    hours: t('About 5 am – midnight', '대략 05시~자정', '概ね5時〜24時', '约5点至24点'),
    steps: [
      t('Book on the Korail or SRT app (English available)', '코레일·SRT 앱으로 예매 (영어 지원)', 'KORAIL・SRTアプリで予約（英語対応）', '用Korail或SRT App订票（有英文）'),
      t('Get off at “Ulsan (Tongdosa)”', '“울산(통도사)”역에서 하차', '「蔚山（通度寺）」で下車', '在“蔚山（通度寺）”下车'),
      t('Take a 5000-series limousine bus or a taxi into town', '5000번대 리무진 버스나 택시로 시내 이동', '5000番台のリムジンバスかタクシーで市内へ', '换乘5000路系列机场巴士或打车进城'),
    ],
  },
  {
    id: 'ktx-limousine', cat: 'bus', icon: '🚌', img: 'photo-1766206201062-457c900e7d22',
    name: t('KTX Ulsan Station limousine buses (5000-series)', 'KTX울산역 리무진 버스 (5000번대)', 'KTX蔚山駅リムジンバス（5000番台）', 'KTX蔚山站机场巴士（5000路系列）'),
    sum: t('Comfortable express buses link KTX Ulsan Station with downtown Samsan, Taehwa River, Dong-gu and Buk-gu. Bags go underneath.', 'KTX울산역과 삼산·태화강·동구·북구를 잇는 편한 급행 리무진. 짐은 아래 칸에.', 'KTX蔚山駅と三山・太和江・東区・北区を結ぶ快適な急行リムジン。荷物は床下へ。', '舒适的快线巴士连接KTX蔚山站与三山、太和江、东区和北区，行李放车底。'),
    board: t('Bus bays right outside the KTX Ulsan Station exit', 'KTX울산역 출구 앞 버스 승강장', 'KTX蔚山駅出口前のバス乗り場', 'KTX蔚山站出口前的公交站台'),
    place: 'KTX울산역 리무진 정류장',
    fare: t('₩3,900 by card (same day and night)', '카드 3,900원 (주야간 동일)', 'カード3,900ウォン（昼夜同額）', '刷卡3,900韩元（昼夜同价）'),
    hours: t('Timed to the trains, roughly 5 am to after midnight', '열차 시간에 맞춰 대략 새벽 5시~자정 이후', '列車に合わせて概ね5時〜24時過ぎ', '配合列车时间，约5点至午夜后'),
    steps: [
      t('Check the destination board for your number (e.g. 5002 or 5003 to downtown)', '안내판에서 노선 번호 확인 (예: 시내 방면 5002·5003)', '案内板で路線番号を確認（例：市内方面5002・5003）', '看站牌确认线路（如往市区的5002、5003）'),
      t('Tap a T-money or credit card when you board', '탈 때 티머니나 신용카드를 찍어요', '乗車時にT-moneyかクレジットカードをタッチ', '上车时刷T-money或信用卡'),
      t('Tap again when you get off for transfers', '환승하려면 내릴 때도 찍어요', '乗り換えるなら降車時もタッチ', '要换乘的话下车时也要刷卡'),
    ],
    tip: t('Express 5002 gained new stops in Dawon-dong from 31 Dec 2026.', '2026년 12월 31일부터 급행 5002번이 다운동 일대에 추가 정차해요.', '2026年12月31日から急行5002番が茶院洞周辺にも停車。', '2026年12月31日起快线5002路新增茶院洞一带站点。'),
  },
  {
    id: 'ulsan-airport', cat: 'arrive', icon: '✈️', img: 'photo-1717179161513-b828131f5f93',
    name: t('Ulsan Airport (domestic flights)', '울산공항 (국내선)', '蔚山空港（国内線）', '蔚山机场（国内航线）'),
    sum: t('Small and close to town, with flights from Gimpo (Seoul) and Jeju. A taxi to Samsan takes about 15 minutes.', '작고 시내에서 가까운 공항. 김포·제주 노선이 있고 삼산까지 택시로 약 15분.', '小さく市内に近い空港。金浦・済州便があり、三山までタクシーで約15分。', '小而近市区的机场，有金浦和济州航线，打车到三山约15分钟。'),
    board: t('Taxi stand and city bus stops in front of the terminal', '청사 앞 택시 승강장·시내버스 정류장', 'ターミナル前のタクシー乗り場と市内バス停', '航站楼前的出租车站和市内公交站'),
    place: '울산공항',
    fare: t('Taxi to Samsan roughly ₩10,000–15,000; city bus ₩1,500', '삼산까지 택시 약 1만~1만 5천 원, 시내버스 1,500원', '三山までタクシー約1万〜1.5万ウォン、市内バス1,500ウォン', '打车到三山约1万–1.5万韩元，市内公交1,500韩元'),
    hours: t('Follows the flight schedule', '항공편 시간에 맞춰 운영', 'フライトの時間に合わせて', '配合航班时间'),
    steps: [
      t('Arriving from abroad? Fly into Gimhae (Busan) instead and take the limousine', '해외에서 온다면 김해공항으로 와서 리무진을 타세요', '海外からなら金海空港に到着しリムジンで', '如从海外来，可飞金海机场再坐机场巴士'),
      t('From Ulsan Airport, taxi or bus into town', '울산공항에서는 택시나 버스로 시내 이동', '蔚山空港からはタクシーかバスで市内へ', '从蔚山机场打车或乘公交进城'),
    ],
  },
  {
    id: 'gimhae-limousine', cat: 'arrive', icon: '🛬', img: 'photo-1775906011252-5ff3adf866d0',
    name: t('Gimhae Airport → Ulsan limousine', '김해공항 → 울산 리무진', '金海空港→蔚山リムジン', '金海机场→蔚山机场巴士'),
    sum: t('Most international flights land at Gimhae (Busan). A direct limousine runs to Ulsan in about 1 to 1.5 hours, no transfers with luggage.', '국제선은 대부분 김해공항에 도착해요. 울산까지 직행 리무진으로 1~1시간 30분, 짐 들고 환승할 필요 없어요.', '国際線の多くは金海空港に到着。蔚山まで直行リムジンで1〜1.5時間、荷物を持って乗り換え不要。', '大多数国际航班降落金海机场，直达蔚山的机场巴士约1–1.5小时，无需拖行李换乘。'),
    board: t('Gimhae Airport international terminal, limousine stop outside arrivals', '김해공항 국제선 도착장 밖 리무진 정류장', '金海空港国際線到着ロビー外のリムジン乗り場', '金海机场国际航站楼到达口外的机场巴士站'),
    place: '김해국제공항 리무진 정류장',
    fare: t('About ₩10,000 (check the ticket machine on the day)', '약 1만 원 (당일 발권기에서 확인)', '約1万ウォン（当日券売機で確認）', '约1万韩元（以当天售票机为准）'),
    hours: t('Several departures a day, roughly morning to late evening', '하루 여러 차례, 대략 아침~늦은 저녁', '1日数便、概ね朝〜夜', '每天多班，约早上到深夜'),
    steps: [
      t('Buy a ticket at the machine or counter', '발권기나 매표소에서 승차권 구매', '券売機か窓口で乗車券を購入', '在售票机或柜台买票'),
      t('For downtown, get off at Samsan or the Ulsan bus terminal', '시내라면 삼산·울산고속버스터미널에서 하차', '市内なら三山・蔚山高速バスターミナルで下車', '去市区请在三山或蔚山客运站下车'),
    ],
  },
  {
    id: 'donghae-line', cat: 'rail', icon: '🌊', img: 'photo-1711291066611-90d5768bb5be',
    name: t('Donghae Line commuter rail (Busan ↔ Ulsan)', '동해선 광역전철 (부산 ↔ 울산)', '東海線広域電鉄（釜山↔蔚山）', '东海线城际铁路（釜山↔蔚山）'),
    sum: t('Metro-style trains from Busan’s Bujeon and Haeundae area up the coast to Taehwagang Station, now extended to Buk-Ulsan. Great for a Busan + Ulsan trip; stop at Namchang for the onggi village.', '부산 부전·해운대 쪽에서 해안을 따라 태화강역까지, 지금은 북울산까지 가는 전철. 부산+울산 여행에 딱이고, 남창역에서 옹기마을도 들러요.', '釜山の釜田・海雲台方面から海岸沿いに太和江駅、今は北蔚山まで。釜山+蔚山の旅に最適、南倉駅でオンギ村にも。', '从釜山釜田、海云台一带沿海岸到太和江站，现已延伸到北蔚山。适合釜山+蔚山行程，南仓站可去瓮器村。'),
    board: t('Bujeon, Centum, Osiria, Gijang (Busan) → Namchang, Taehwagang, Buk-Ulsan', '부전·센텀·오시리아·기장(부산) → 남창·태화강·북울산', '釜田・センタム・オシリア・機張（釜山）→南倉・太和江・北蔚山', '釜田、Centum、Osiria、机张（釜山）→南仓、太和江、北蔚山'),
    place: '태화강역',
    fare: t('Distance-based; tap T-money. Busan–Ulsan is a few thousand won', '거리 비례 요금, 티머니 사용. 부산~울산 수천 원대', '距離制、T-moneyでタッチ。釜山〜蔚山は数千ウォン', '按距离计费，刷T-money，釜山到蔚山几千韩元'),
    hours: t('About 5:30 am – 11:30 pm', '대략 05:30~23:30', '概ね5:30〜23:30', '约5:30–23:30'),
    steps: [
      t('Tap in at the gate with T-money', '개찰구에서 티머니를 찍어요', '改札でT-moneyをタッチ', '在闸机刷T-money进站'),
      t('Ride to Taehwagang for downtown', '시내는 태화강역에서 하차', '市内へは太和江駅で下車', '去市区在太和江站下车'),
      t('Tap out; transfer to a bus or taxi', '찍고 나와서 버스·택시로 환승', 'タッチして出て、バスかタクシーへ', '刷卡出站后换乘公交或出租车'),
    ],
    tip: t('Taehwagang Station also has KTX-Eum trains on the Jungang Line to Seoul (Cheongnyangni).', '태화강역에는 중앙선 KTX-이음(서울 청량리행)도 다녀요.', '太和江駅には中央線KTX-イウム（ソウル清凉里行き）も。', '太和江站还有中央线KTX-Eum开往首尔清凉里。'),
  },
  {
    id: 'city-bus', cat: 'bus', icon: '🚍', img: 'photo-1708720898157-e0f867470a05',
    name: t('City buses', '시내버스', '市内バス', '市内公交'),
    sum: t('Cheap and everywhere, but long routes. Use Naver Map or KakaoMap for live bus times; Google Maps transit is limited in Korea.', '저렴하고 어디든 가지만 노선이 길어요. 실시간 도착은 네이버지도·카카오맵으로 보세요(구글 지도는 한국 대중교통 정보가 제한적).', '安くてどこへでも行けますが路線が長め。リアルタイムはNAVER地図かカカオマップで（Googleマップは韓国では限定的）。', '便宜且覆盖广，但线路较长。实时信息请用NAVER地图或KakaoMap（谷歌地图在韩国功能有限）。'),
    board: t('Any stop; board at the front door', '아무 정류장, 앞문으로 승차', '各停留所、前のドアから乗車', '任意车站，从前门上车'),
    fare: t('Card: ₩1,500 regular · ₩2,300 express seat · ₩1,000 branch/village bus', '카드: 일반 1,500원 · 직행좌석 2,300원 · 지선·마을 1,000원', 'カード：一般1,500・直行座席2,300・支線/マウル1,000ウォン', '刷卡：普通1,500 · 直达座席2,300 · 支线/村巴1,000韩元'),
    hours: t('About 5:30 am – 11 pm', '대략 05:30~23:00', '概ね5:30〜23:00', '约5:30–23:00'),
    steps: [
      t('Tap T-money or a contactless card when you board', '탈 때 티머니나 교통카드를 찍어요', '乗車時にT-moneyかタッチ決済カードを', '上车刷T-money或交通卡'),
      t('Tap again when you get off to keep the transfer discount', '내릴 때 다시 찍어야 환승 할인돼요', '降車時もタッチで乗り換え割引', '下车再刷卡才有换乘优惠'),
      t('Press the stop button before your stop', '내릴 정류장 전에 하차 벨을 눌러요', '降りる前に降車ボタンを押す', '到站前按下车铃'),
    ],
    tip: t('Ulsan is reorganising its routes (phase 2 from 31 Dec 2026). Check the route number in Naver Map on the day.', '울산은 버스 노선을 개편 중이에요(2026년 12월 31일 2단계). 당일 네이버지도에서 번호를 확인하세요.', '蔚山はバス路線を再編中（2026年12月31日に第2段階）。当日NAVER地図で番号を確認。', '蔚山正在调整公交线路（2026年12月31日第二阶段），当天请在NAVER地图确认线路。'),
  },
  {
    id: 'intercity-busan', cat: 'arrive', icon: '🚌', img: 'photo-1495150434753-f8ceb319e9dc',
    name: t('Intercity bus from Busan or Gyeongju', '부산·경주에서 시외버스', '釜山・慶州から市外バス', '从釜山或庆州乘长途巴士'),
    sum: t('Frequent intercity buses from Busan (Nopo / Haeundae) and Gyeongju to Ulsan’s bus terminals near Samsan. No booking needed off-peak.', '부산(노포·해운대)과 경주에서 삼산 근처 울산 버스터미널까지 시외버스가 자주 다녀요. 평소엔 예매 없이도 돼요.', '釜山（老圃・海雲台）や慶州から三山近くの蔚山バスターミナルへ頻繁に運行。平時は予約不要。', '从釜山（老圃、海云台）和庆州到三山附近的蔚山客运站班次频繁，平时无需预订。'),
    board: t('Busan Nopo (Line 1) or Haeundae; Gyeongju intercity terminal', '부산 노포(1호선)·해운대, 경주 시외버스터미널', '釜山老圃（1号線）・海雲台、慶州市外バスターミナル', '釜山老圃（1号线）或海云台；庆州长途客运站'),
    place: '울산시외버스터미널',
    fare: t('Roughly ₩5,000–8,000 one way', '편도 약 5,000~8,000원', '片道約5,000〜8,000ウォン', '单程约5,000–8,000韩元'),
    hours: t('Early morning to late evening', '이른 아침~늦은 저녁', '早朝〜夜', '清晨到深夜'),
    steps: [
      t('Buy at the terminal machine or on the T-money GO / Bustago app', '터미널 발권기나 티머니GO·버스타고 앱으로 구매', 'ターミナルの券売機かT-money GO・バスタゴアプリで購入', '在客运站售票机或T-money GO、Bustago App购票'),
      t('Get off at Ulsan Intercity / Express Bus Terminal (Samsan)', '울산 시외·고속버스터미널(삼산)에서 하차', '蔚山市外・高速バスターミナル（三山）で下車', '在蔚山市外/高速客运站（三山）下车'),
    ],
  },
  {
    id: 'tmoney', cat: 'card', icon: '💳', img: 'photo-1508619209906-bfca41e2286e',
    name: t('T-money card', '티머니 교통카드', 'T-moneyカード', 'T-money交通卡'),
    sum: t('One card for Ulsan buses, the Donghae Line, Busan’s metro and most taxis. Buy and top up at convenience stores.', '울산 버스, 동해선, 부산 지하철, 대부분의 택시까지 카드 하나로. 편의점에서 사고 충전해요.', '蔚山のバス、東海線、釜山の地下鉄、ほとんどのタクシーまで1枚で。コンビニで購入・チャージ。', '一张卡可坐蔚山公交、东海线、釜山地铁和大多数出租车，在便利店购买和充值。'),
    board: t('Any convenience store (CU, GS25, 7-Eleven)', '편의점 (CU·GS25·세븐일레븐)', 'コンビニ（CU・GS25・セブンイレブン）', '便利店（CU、GS25、7-Eleven）'),
    fare: t('Card about ₩3,000–4,000, top up in cash', '카드 약 3,000~4,000원, 충전은 현금', 'カード約3,000〜4,000ウォン、チャージは現金', '卡费约3,000–4,000韩元，现金充值'),
    hours: t('Shops are open 24 hours', '편의점 24시간', 'コンビニは24時間', '便利店24小时'),
    steps: [
      t('Buy the card at the counter', '계산대에서 카드 구매', 'レジでカードを購入', '在收银台买卡'),
      t('Ask for a top-up: “충전해 주세요”', '“충전해 주세요”라고 말해요', '「チュンジョネ ジュセヨ（チャージして）」', '说“충전해 주세요”(请充值)'),
    ],
    tip: t('Many contactless foreign credit cards also work on buses now; keep T-money as a backup.', '요즘은 해외 비접촉 신용카드도 버스에서 되는 경우가 많지만, 티머니를 예비로 챙기세요.', '最近は海外のタッチ決済カードもバスで使えることが多いですが、T-moneyを予備に。', '如今很多海外非接触信用卡也能坐公交，但建议备一张T-money。'),
  },
];

type RC = { title: string; lead: string; all: string; board: string; fare: string; hours: string; steps: string; tip: string; note: string; count: (n: number) => string };
export const rideCopy: Record<'en' | 'ko' | 'ja' | 'zh', RC> = {
  en: { title: 'Ways to get around', lead: 'Pick how you want to travel. Each card shows where to board, what it costs and how to use it.', all: 'All', board: 'Where to board', fare: 'Fare', hours: 'Hours', steps: 'How to use it', tip: 'Tip', note: 'Fares and times checked in Dec 2026 from Ulsan City and operator notices. They can change, so check at the stop.', count: (n) => `${n} ways to get around` },
  ko: { title: '이동 방법', lead: '원하는 이동 수단을 골라 보세요. 카드마다 타는 곳, 요금, 이용 방법을 정리했어요.', all: '전체', board: '타는 곳', fare: '요금', hours: '운행 시간', steps: '이용 방법', tip: '팁', note: '요금과 시간은 2026년 12월 울산시·운영사 공지를 기준으로 확인했어요. 바뀔 수 있으니 현장에서 확인하세요.', count: (n) => `이동 방법 ${n}가지` },
  ja: { title: '移動手段', lead: '移動方法を選んでください。カードごとに乗り場・料金・使い方をまとめました。', all: 'すべて', board: '乗り場', fare: '料金', hours: '運行時間', steps: '使い方', tip: 'ヒント', note: '料金と時間は2026年12月に蔚山市・運行会社の案内で確認しました。変わることがあるので現地で確認を。', count: (n) => `移動手段 ${n}種類` },
  zh: { title: '交通方式', lead: '选择您想要的交通方式，每张卡片都写明上车地点、费用和使用方法。', all: '全部', board: '上车地点', fare: '费用', hours: '运营时间', steps: '使用方法', tip: '提示', note: '票价和时间根据2026年12月蔚山市及运营方公告整理，可能变动，请以现场为准。', count: (n) => `${n}种交通方式` },
};
