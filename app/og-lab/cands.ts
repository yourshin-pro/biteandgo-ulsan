// Temporary photo-candidate lab for link preview cards. Remove before merging to main.
type C = { k: string; theme: 'busan' | 'ulsan'; card: string; label: string; photo: string; focus?: string; script: string; hook: string; gate: string; now?: boolean };
const B = (card: string, script: string, hook: string, gate: string, photos: [string, string][]) =>
  photos.map(([photo, label], i) => ({ k: `busan-${card}-${'abcd'[i]}`, theme: 'busan' as const, card, label, photo, script, hook, gate, now: i === 0 }));
const U = (card: string, script: string, hook: string, gate: string, photos: [string, string][]) =>
  photos.map(([photo, label], i) => ({ k: `ulsan-${card}-${'abcd'[i]}`, theme: 'ulsan' as const, card, label, photo, script, hook, gate, now: i === 0 }));
const PX = 'https://images.pexels.com/photos/29861387/pexels-photo-29861387.jpeg?auto=compress&cs=tinysrgb&fm=jpg&w=1200&h=630&fit=crop';
export const cands: C[] = [
  ...B('home', 'Greetings from', '이번 주말, 부산 어때?', 'ALL', [
    ['photo-1647767444020-01b866b7e00c', '해운대 노을 (지금)'], ['photo-1796657242614-1d821cb59051', '광안대교 항공샷'],
    ['photo-1702039805789-bacef0302dd4', '해변 파라솔 · 미끄럼틀'], ['photo-1638591751482-1a7d27fcea15', '해운대 마린시티 낮']]),
  ...B('bite', 'Eat like a local in', '현지인 단골 맛집 100곳', 'BITE', [
    ['photo-1761303506087-9788d0a98e87', '한상 차림 (지금)'], ['photo-1780082755456-3a72460270ea', '친구들과 고기 굽기'],
    ['photo-1624176193860-dd7866e5a8aa', '길거리 음식'], ['photo-1679862669461-a3b513673919', '연기 나는 포장마차']]),
  ...B('tours', "Let's explore", '요트 · 야경 · 감천, 오늘 뭐 하지?', 'GO', [
    ['photo-1672671187899-a10f547341f1', '감천문화마을 (지금)'], ['photo-1777970463877-068c3bf84b84', '감천 어린왕자'],
    ['photo-1773809253574-df18be895f2f', '해변열차 스카이캡슐'], ['photo-1704072939275-163c8d456685', '광안대교 야경']]),
  ...B('stay', 'Sweet dreams in', '바다 가까운 가성비 숙소', 'STAY', [
    ['photo-1776876648949-63ccabf63b10', '호텔 오션뷰 객실 (지금)'], ['photo-1638591751482-1a7d27fcea15', '해운대 해변 + 빌딩'],
    ['photo-1769847778899-649ebe5bed2a', '바다 건너 도시 전경']]),
  ...B('ride', 'Getting around', '택시 카드 한 장이면 OK', 'RIDE', [
    ['photo-1544011527-fcef363fb7ac', '주황 택시 (지금)'], ['photo-1773809253574-df18be895f2f', '해변열차 스카이캡슐'],
    ['photo-1719306666621-288f743ff5c6', '스카이캡슐 창밖']]),
  ...B('local', 'Must-see', '해동용궁사부터 흰여울까지', 'LOCAL', [
    ['photo-1740785978879-506357754d72', '해동용궁사 (지금)'], ['photo-1786429891655-3e2bc5a301a9', '해동용궁사 절벽'],
    ['photo-1740011893755-bf58f9b816c6', '감천 알록달록 마을'], ['photo-1777022767937-e53f66774280', '언덕 마을 바다뷰']]),
  ...B('events', 'Tonight in', '불꽃 · 빛축제, 지금 부산에서', 'EVENTS', [
    [PX, '불꽃놀이 (지금)'], ['photo-1704072939275-163c8d456685', '광안대교 빛'], ['photo-1700277841882-d83a303048ea', '밤 다리 조명']]),
  ...B('study', 'Study abroad in', '부산에서 한국어 배우기', 'STUDY', [
    ['photo-1758270704763-22072a90d3b6', '함께 공부 (지금)'], ['photo-1777731476530-bd4e64645d16', '대학 캠퍼스'],
    ['photo-1625640776489-4186592c6f00', '벽돌 캠퍼스 길']]),
  ...B('shop', 'Souvenirs from', '부산 기념품 미리 찜하기', 'SHOP', [
    ['photo-1647221598398-934ed5cb0e4f', '선물 상자 (지금)'], ['photo-1779312082018-e95a185f50b4', '여행 패치 · 자석'],
    ['photo-1611410873649-a8efa558fac8', '나무 테이블 소품']]),
  ...U('home', 'Greetings from', '바다 보러, 울산 가볼까?', 'ALL', [
    ['photo-1602227019790-94cf15ae215e', '대왕암 (지금)'], ['photo-1731302431007-b24d009e8919', '대왕암 출렁다리'],
    ['photo-1716902923395-1d9539c2266f', '바위 해안 + 파라솔'], ['photo-1654061394903-fd141e2c97bb', '간절곶 풍차']]),
  ...U('bite', 'Eat like a local in', '언양불고기부터 정자 대게까지', 'BITE', [
    ['photo-1761303506087-9788d0a98e87', '한상 차림 (지금)'], ['photo-1780082755456-3a72460270ea', '친구들과 고기 굽기'],
    ['photo-1677029969065-c9f4003a9ad5', '숯불 고기']]),
  ...U('tours', "Let's explore", '고래 보러 장생포 가자', 'GO', [
    ['photo-1568430462989-44163eb1752f', '고래 점프 (지금)'], ['photo-1761411926330-2c50890a155d', '울산 공단 야경'],
    ['photo-1716902923352-11089dea540e', '바다 등대']]),
  ...U('stay', 'Sweet dreams in', '바다 앞 숙소 20곳', 'STAY', [
    ['photo-1776876648949-63ccabf63b10', '호텔 오션뷰 객실 (지금)'], ['photo-1772034591717-ead3a303268b', '바위 해안 앞 건물'],
    ['photo-1659844813400-cfafd13c2141', '바위 해변']]),
  ...U('ride', 'Getting around', '택시 · 버스 · KTX 한눈에', 'RIDE', [
    ['photo-1544011527-fcef363fb7ac', '주황 택시 (지금)'], ['photo-1634212892043-8088ad70f771', '도심 주황 택시'],
    ['photo-1747064586166-df2f404ca650', '노을 속 철길']]),
  ...U('local', 'Must-see', '대왕암 · 십리대숲 · 간절곶', 'LOCAL', [
    ['photo-1767942732486-0e15bd9a5818', '간월재 억새 (지금)'], ['photo-1618928835651-b8b5ef6a9175', '십리대숲 대나무길'],
    ['photo-1731302431007-b24d009e8919', '대왕암 출렁다리'], ['photo-1654061394903-fd141e2c97bb', '간절곶 풍차']]),
  ...U('events', 'Tonight in', '축제 · 해맞이, 지금 울산에서', 'EVENTS', [
    ['photo-1780480773383-508768e0e6c1', '태화강 골든아워 (지금)'], ['photo-1761411926330-2c50890a155d', '울산 공단 야경'],
    ['photo-1653991473792-f93d55c37c2e', '불꽃놀이']]),
  ...U('study', 'Study abroad in', '울산에서 한국어 배우기', 'STUDY', [
    ['photo-1777731476530-bd4e64645d16', '대학 캠퍼스 (지금)'], ['photo-1758270704763-22072a90d3b6', '함께 공부'],
    ['photo-1625640776489-4186592c6f00', '벽돌 캠퍼스 길']]),
];
