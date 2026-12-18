// STUDY: Korean language courses in Ulsan that take foreigners (checked Dec 2026).
// Sources: University of Ulsan international office pages, Ministry of Justice KIIP operator list 2025–2027
// (법무부공고 제2024-516호), Kyungsang Ilbo (13 Oct 2026, Dong-gu Family Center night class), Herald (May 2026, workers' centre).
// No partner contracts yet: every course is a candidate for BITE & GO matching.
import type { T4 } from './tx';

type S = [string, string, string, string];
const L = (x: S): T4 => ({ en: x[0], ko: x[1], ja: x[2], zh: x[3] });

export type StudyCat = 'uni' | 'kiip' | 'community' | 'short';
export type StudyArea = 'nam' | 'jung' | 'dong' | 'buk' | 'ulju';

export const studyCats: Record<StudyCat, T4> = {
  uni: L(['University language school', '대학 어학당', '大学の語学堂', '大学语学堂']),
  short: L(['Short programs', '단기 연수', '短期研修', '短期研修']),
  kiip: L(['KIIP (for residents)', '사회통합프로그램', '社会統合プログラム', '社会融合项目']),
  community: L(['Community classes', '지역 한국어교실', '地域の韓国語教室', '社区韩语班']),
};

export const studyAreas: Record<StudyArea, T4> = {
  nam: L(['Nam-gu', '남구', '南区', '南区']),
  jung: L(['Jung-gu', '중구', '中区', '中区']),
  dong: L(['Dong-gu', '동구', '東区', '东区']),
  buk: L(['Buk-gu', '북구', '北区', '北区']),
  ulju: L(['Ulju-gun', '울주군', '蔚州郡', '蔚州郡']),
};

export type Study = {
  id: string; cat: StudyCat; area: StudyArea; img: string;
  name: T4; ko: string; who: T4; sum: T4; length: T4; fee: T4;
  addr: string; phone?: string; url?: string; note?: T4;
  feeKrw?: number; // for sorting / GO AI; undefined = free or ask
};

const KIIP_WHO: S = ['Registered foreign residents (alien registration card)', '외국인등록을 한 체류 외국인', '外国人登録をした在留外国人', '已办理外国人登录的在韩外国人'];
const KIIP_SUM: S = [
  'The Ministry of Justice’s Korean Immigration & Integration Program: Korean from level 0 to 4 plus a Korean society course. Finishing it helps with visa changes, permanent residence and naturalisation.',
  '법무부 이민자 사회통합프로그램. 한국어 0~4단계와 한국사회이해 과정이에요. 이수하면 체류자격 변경, 영주, 귀화 때 도움이 돼요.',
  '法務部の社会統合プログラム。韓国語0〜4段階と韓国社会理解の課程。修了すると在留資格の変更、永住、帰化で有利になります。',
  '法务部的移民社会融合项目，韩语0–4级加韩国社会理解课程。结业后对签证变更、永住和入籍有帮助。',
];
const KIIP_LEN: S = ['Levels run about 100 hours each; weekday, evening and weekend classes vary by centre', '단계별 약 100시간, 평일·야간·주말 반은 기관마다 달라요', '1段階約100時間。平日・夜間・週末クラスは機関により異なります', '每级约100小时，平日、夜间、周末班因机构而异'];
const KIIP_FEE: S = ['Level 0 free; levels 1–4 ₩100,000 each; level 5 ₩70,000 (PR) or ₩30,000 (naturalisation). Paid on Socinet (socinet.go.kr) before the level test; some people are exempt or get 50% off (e.g. full attendance)', '0단계 무료, 1~4단계 단계당 100,000원, 5단계 70,000원(영주) 또는 30,000원(귀화). 평가 전에 사회통합정보망(socinet.go.kr)에서 납부, 면제·50% 감면 대상 있음 (출석률 100% 등)', '0段階は無料、1〜4段階は各100,000ウォン、5段階は70,000ウォン(永住)または30,000ウォン(帰化)。評価前に社会統合情報網(socinet.go.kr)で納付。免除・50%減免あり(出席率100%など)', '0级免费，1–4级每级100,000韩元，5级70,000韩元(永住)或30,000韩元(入籍)。考试前在社会融合信息网(socinet.go.kr)缴纳，部分人免费或减半(如全勤)'];

const kiip = (id: string, area: StudyArea, img: string, name: S, ko: string, addr: string, phone?: string, note?: S): Study => ({
  id, cat: 'kiip', area, img, name: L(name), ko, who: L(KIIP_WHO), sum: L(KIIP_SUM), length: L(KIIP_LEN), fee: L(KIIP_FEE), addr, phone, note: note && L(note),
});

export const studies: Study[] = [
  {
    id: 'uou-regular', cat: 'uni', area: 'nam', img: 'photo-1777731476530-bd4e64645d16', feeKrw: 1350000,
    name: L(['University of Ulsan Korean Language Center, regular course', '울산대학교 국제교육원 한국어 정규과정', '蔚山大学 韓国語正規課程', '蔚山大学 韩语正规课程']),
    ko: '울산대학교 국제교육원',
    who: L(['Anyone aiming for a Korean university, a job in Korea or fluent Korean', '한국 대학 진학, 취업, 본격적인 한국어 공부를 원하는 외국인', '韓国の大学進学・就職・本格的な韓国語学習を目指す人', '想在韩国升学、就业或系统学韩语的人']),
    sum: L([
      'Ulsan’s full-time university language course. You take a level test after arrival and study about 20 hours a week on campus, with an optional university dorm.',
      '울산의 대표 대학 어학당이에요. 입국 후 레벨 테스트를 보고, 캠퍼스에서 주 20시간 정도 공부해요. 학교 기숙사도 신청할 수 있어요.',
      '蔚山の代表的な大学語学堂。入国後にレベルテストを受け、キャンパスで週約20時間学びます。大学の寮も申し込めます。',
      '蔚山代表性的大学语学堂。入境后参加分级考试，每周在校学习约20小时，可申请学校宿舍。',
    ]),
    length: L(['10 weeks per term, 192–200 hours; two terms by default', '한 학기 10주, 192~200시간 (기본 2학기 등록)', '1学期10週・192〜200時間(基本2学期登録)', '每学期10周，192–200小时(默认报两学期)']),
    fee: L(['₩1,350,000 per term (₩2,700,000 for two) + ₩100,000 registration, books extra. Dorm from ₩974,400 a term plus meals', '학기당 1,350,000원 (2학기 2,700,000원) + 등록비 100,000원, 교재 별도. 기숙사 관리비 974,400원부터 + 식비', '1学期1,350,000ウォン(2学期2,700,000ウォン)+登録費100,000ウォン、教材別。寮費974,400ウォン〜+食費', '每学期1,350,000韩元(两学期2,700,000)+注册费100,000，教材另付。宿舍974,400韩元起+餐费']),
    addr: '울산 남구 대학로 93', phone: '052-220-5954', url: 'https://international.ulsan.ac.kr/international/420',
    note: L(['English and other languages: 052-220-5954 · Chinese: 052-220-5955. Fees for spring 2026.', '영어 등: 052-220-5954 · 중국어권: 052-220-5955. 2026년 1학기 기준 요금.', '英語など: 052-220-5954・中国語圏: 052-220-5955。2026年春学期の料金。', '英语等: 052-220-5954・中文: 052-220-5955。2026年春季学期价格。']),
  },
  {
    id: 'uou-conversation', cat: 'uni', area: 'nam', img: 'photo-1541829070764-84a7d30dd3f3', feeKrw: 560000,
    name: L(['University of Ulsan Korean conversation course', '울산대학교 한국어 회화과정', '蔚山大学 韓国語会話課程', '蔚山大学 韩语会话课程']),
    ko: '울산대학교 국제교육원',
    who: L(['People who live or work in Ulsan and want to speak more Korean', '울산에 살거나 일하면서 회화를 늘리고 싶은 외국인', '蔚山で暮らし・働きながら会話力を伸ばしたい人', '在蔚山生活或工作、想提高口语的人']),
    sum: L([
      'A lighter part-time course focused on speaking. It fits around a job, which suits expats, engineers and their families.',
      '말하기 중심의 가벼운 과정이라 일과 병행하기 좋아요. 주재원, 엔지니어, 가족에게 잘 맞아요.',
      '会話中心の軽めの課程で仕事と両立しやすく、駐在員やエンジニア、その家族に向いています。',
      '以口语为主的轻量课程，方便边工作边学，适合外派人员、工程师及家属。',
    ]),
    length: L(['15 weeks, 100 hours', '15주, 100시간', '15週・100時間', '15周，100小时']),
    fee: L(['₩560,000 per term + ₩100,000 first registration, books extra', '학기당 560,000원 + 첫 등록비 100,000원, 교재 별도', '1学期560,000ウォン+初回登録費100,000ウォン、教材別', '每学期560,000韩元+首次注册费100,000，教材另付']),
    addr: '울산 남구 대학로 93', phone: '052-220-5954', url: 'https://international.ulsan.ac.kr/international/420',
  },
  {
    id: 'uou-summer', cat: 'short', area: 'nam', img: 'photo-1625640776489-4186592c6f00',
    name: L(['University of Ulsan summer programs (UIP, SKLCP)', '울산대학교 여름 단기 프로그램 (UIP·SKLCP)', '蔚山大学 夏の短期プログラム(UIP・SKLCP)', '蔚山大学 夏季短期项目(UIP・SKLCP)']),
    ko: '울산대학교 국제교류처',
    who: L(['Students at UOU’s partner universities, nominated by their home school', '울산대 자매·협정 대학 재학생 (소속 대학 추천)', '蔚山大学の協定校の在学生(所属大学の推薦)', '蔚山大学合作院校在校生(需本校推荐)']),
    sum: L([
      'Two-week summer courses mixing Korean lessons with culture classes and trips to Gyeongju and Ulsan’s industrial complex. You apply through your own university.',
      '2주 동안 한국어 수업, 문화 수업, 경주·울산 산업단지 견학을 함께 해요. 소속 대학을 통해 신청해요.',
      '2週間で韓国語授業、文化授業、慶州や蔚山の工業団地見学を組み合わせた夏期講座。所属大学経由で申し込みます。',
      '两周的夏季课程，结合韩语课、文化课以及庆州和蔚山工业园区参观。通过本校申请。',
    ]),
    length: L(['UIP 29 Jun–10 Jul 2026 · SKLCP 7–21 Aug 2026 (Japan partner schools)', 'UIP 2026.6.29~7.10 · SKLCP 2026.8.7~8.21 (일본 협정교)', 'UIP 2026年6/29〜7/10・SKLCP 2026年8/7〜8/21(日本の協定校)', 'UIP 2026年6/29–7/10・SKLCP 2026年8/7–8/21(日本合作院校)']),
    fee: L(['UIP US$800 incl. dorm · SKLCP ₩1,350,000 incl. dorm, breakfast and Gimhae pick-up', 'UIP 800달러 (기숙사 포함) · SKLCP 1,350,000원 (기숙사·조식·김해공항 픽업 포함)', 'UIP 800ドル(寮込み)・SKLCP 1,350,000ウォン(寮・朝食・金海空港送迎込み)', 'UIP 800美元(含宿舍)・SKLCP 1,350,000韩元(含宿舍、早餐、金海机场接送)']),
    addr: '울산 남구 대학로 93', phone: '052-220-5958', url: 'https://international.ulsan.ac.kr/international/399',
  },
  kiip('unist-kiip', 'ulju', 'photo-1788145748927-f75f967ce563', ['UNIST (Ulsan KIIP hub centre)', '울산과학기술원 UNIST (사회통합프로그램 거점)', 'UNIST(社会統合プログラム拠点)', 'UNIST(社会融合项目据点)'], '울산과학기술원', '울산 울주군 언양읍 유니스트길 50', '052-217-4125',
    ['The hub centre for Ulsan: it also runs the level tests and the final exam sessions.', '울산 거점 기관이라 사전평가·종합평가도 이곳에서 진행해요.', '蔚山の拠点機関で、事前評価や総合評価も行います。', '蔚山的据点机构，也负责分级考试和综合评价。']),
  kiip('uc-kiip', 'nam', 'photo-1777823627849-8fc134d3a826', ['Ulsan College', '울산과학대학교', '蔚山科学大学', '蔚山科学大学'], '울산과학대학교', '울산 남구 대학로 93 (서부캠퍼스)', '052-279-3211'),
  kiip('ulsan-integration-center', 'dong', 'photo-1596883313852-419362eb598d', ['Ulsan Immigrant Integration Center', '울산이민사회통합센터', '蔚山移民社会統合センター', '蔚山移民社会融合中心'], '울산이민사회통합센터', '울산 동구 봉수로 110, 관리동 2층', '052-246-5094'),
  kiip('ulsan-foreigner-center', 'buk', 'photo-1768578987465-ed41517c93e3', ['Ulsan Foreigner Center', '(사)울산외국인센터', '蔚山外国人センター', '蔚山外国人中心'], '울산외국인센터', '울산 북구 호계3길 17-17, 3층', '070-7743-1828'),
  kiip('ulsan-ywca', 'nam', 'photo-1728390589073-07e936311aa9', ['Ulsan YWCA', '(사)울산YWCA', '蔚山YWCA', '蔚山YWCA'], '울산YWCA', '울산 남구 삼호로 81', '052-247-3520'),
  kiip('multicultural-library', 'jung', 'photo-1649138343988-d85510420d7c', ['Multicultural Small Library, Taehwa-ro', '다문화작은도서관', '多文化小さな図書館', '多文化小型图书馆'], '다문화작은도서관', '울산 중구 태화로 115, 2층', '052-967-8222'),
  kiip('jeonghun-edu', 'nam', 'photo-1711017791515-871d74b83286', ['Jeonghun Lifelong Education Institute', '정훈평생교육원', '正勳平生教育院', '正勋终身教育院'], '정훈평생교육원', '울산 남구 수암로 30, 2층', '052-227-6601'),
  kiip('global-culture-institute', 'dong', 'photo-1601721826401-c5e789be0be6', ['Global Culture Policy Institute', '글로벌문화정책연구소', 'グローバル文化政策研究所', '全球文化政策研究所'], '글로벌문화정책연구소', '울산 동구 문재2길 51, 3층', '052-245-0522'),
  kiip('damunhwa-hanmadang', 'ulju', 'photo-1763083454118-b914339993ce', ['Damunhwa Hanmadang, Eonyang', '다문화 한마당 (언양)', '多文化ハンマダン(彦陽)', '多文化大舞台(彦阳)'], '다문화 한마당', '울산 울주군 언양읍 헌양길 74, 3층'),
  {
    id: 'donggu-family-night', cat: 'community', area: 'dong', img: 'photo-1629642621587-9947ce328799',
    name: L(['Dong-gu Family Center night Korean class for foreign workers', '울산동구가족센터 외국인근로자 야간 한국어교실', '東区家族センター 外国人労働者向け夜間韓国語教室', '东区家庭中心 外籍劳工夜间韩语班']),
    ko: '울산동구가족센터',
    who: L(['Foreign workers in Dong-gu (shipyard area)', '동구(조선소 일대) 외국인 근로자', '東区(造船所一帯)で働く外国人', '在东区(造船厂一带)工作的外籍人士']),
    sum: L([
      'Beginner evening class on everyday conversation and pronunciation. The 2026 run had 22 sessions from April to October.',
      '일상 회화와 발음을 배우는 기초 야간반이에요. 2026년에는 4월부터 10월까지 22회 열렸어요.',
      '日常会話と発音を学ぶ初級の夜間クラス。2026年は4月〜10月に22回開講。',
      '学习日常会话和发音的初级夜班。2026年4月至10月共开课22次。',
    ]),
    length: L(['Weekday evenings, April–October (22 sessions in 2026)', '평일 저녁, 4~10월 (2026년 22회)', '平日夜、4〜10月(2026年は22回)', '平日晚上，4–10月(2026年共22次)']),
    fee: L(['Ask the centre (fee not published)', '센터 문의 (비용 미공개)', 'センターに問い合わせ(費用非公開)', '请咨询中心(未公布费用)']),
    addr: '울산 동구', url: 'https://www.ksilbo.co.kr/news/articleView.html?idxno=1069525',
  },
  {
    id: 'family-centers', cat: 'community', area: 'jung', img: 'photo-1676899127445-b5aa21feafda',
    name: L(['Family Centers in all five districts', '구·군 가족센터 (5곳)', '各区・郡の家族センター(5か所)', '各区郡家庭中心(5处)']),
    ko: '울산 가족센터',
    who: L(['Marriage migrants and multicultural families', '결혼이민자와 다문화가족', '結婚移民者と多文化家族', '婚姻移民和多文化家庭']),
    sum: L([
      'Jung-gu, Nam-gu, Dong-gu, Buk-gu and Ulju-gun each run a family centre with step-by-step Korean classes, interpreters and counselling for multicultural families.',
      '중구·남구·동구·북구·울주군마다 가족센터가 있어 단계별 한국어 교육, 통번역, 상담을 해 줘요.',
      '中区・南区・東区・北区・蔚州郡それぞれに家族センターがあり、段階別の韓国語教育、通訳翻訳、相談を行います。',
      '中区、南区、东区、北区、蔚州郡各有家庭中心，提供分级韩语课、口笔译和咨询。',
    ]),
    length: L(['Year-round, by centre', '연중, 센터별 일정', '通年・センターごとの日程', '全年开课，各中心日程不同']),
    fee: L(['Mostly free', '대부분 무료', 'ほとんど無料', '大多免费']),
    addr: '울산 각 구·군', phone: '1577-1366', url: 'https://www.liveinkorea.kr',
    note: L(['Danuri helpline 1577-1366 (13 languages) finds your nearest centre.', '다누리콜센터 1577-1366 (13개 언어)에서 가까운 센터를 알려 줘요.', 'ダヌリコールセンター 1577-1366(13言語)で最寄りのセンターを案内。', '多努里热线 1577-1366(13种语言)可查询最近的中心。']),
  },
  {
    id: 'workers-center', cat: 'community', area: 'dong', img: 'photo-1768578987465-ed41517c93e3',
    name: L(['Ulsan Foreign Workers Support Center', '울산외국인근로자지원센터', '蔚山外国人労働者支援センター', '蔚山外籍劳工支援中心']),
    ko: '울산외국인근로자지원센터',
    who: L(['Foreign workers in Ulsan', '울산 외국인 근로자', '蔚山の外国人労働者', '在蔚山的外籍劳工']),
    sum: L([
      'Opened in 2026 in Ilsan-dong with counsellors in Russian, Kyrgyz, Kazakh, Uzbek and Indonesian. The city plans Korean classes here after the formal opening.',
      '2026년 일산동에 문을 열었고 러시아어·키르기스어·카자흐어·우즈베크어·인도네시아어 상담이 가능해요. 정식 개소 후 한국어 교육을 열 계획이에요.',
      '2026年に日山洞で開所。ロシア語・キルギス語・カザフ語・ウズベク語・インドネシア語で相談可能。正式開所後に韓国語教育を始める予定です。',
      '2026年在日山洞开设，可用俄语、吉尔吉斯语、哈萨克语、乌兹别克语、印尼语咨询。正式开放后计划开设韩语课。',
    ]),
    length: L(['Sun–Thu 9:00–18:00', '일~목 9:00~18:00', '日〜木 9:00〜18:00', '周日至周四 9:00–18:00']),
    fee: L(['Free counselling; Korean classes planned', '상담 무료, 한국어 교육 예정', '相談無料、韓国語教育は予定', '咨询免费，韩语课筹备中']),
    addr: '울산 동구 일산동 테라스파크 D동 2층',
  },
];

export const studyCopy: Record<'en' | 'ko' | 'ja' | 'zh', {
  kicker: string; title: string; lead: string; trust: string[]; all: string; areaAll: string;
  who: string; length: string; fee: string; where: string; call: string; site: string; map: string;
  count: (n: number) => string; note: string; howT: string; how: { t: string; d: string }[];
  ask: string; formT: string; formName: string; formContact: string; formWhen: string; formGoal: string; formGoals: string[]; send: string; close: string; done: string; doneBody: string;
  kiipT: string; kiipD: string;
}> = {
  en: {
    kicker: 'STUDY · Learn Korean in Ulsan', title: 'Korean classes in Ulsan, in one place',
    lead: '14 options checked in December 2026: the University of Ulsan language school, summer programs, the government KIIP course at 9 centres (₩100,000 a level, level 0 free), and community classes for workers and families.',
    trust: ['Fees and contacts from official pages', 'Low-cost options for residents', 'Help in your language'],
    all: 'All', areaAll: 'All areas', who: 'For', length: 'Schedule', fee: 'Fee', where: 'Where', call: 'Call', site: 'Official page', map: 'Map',
    count: (n) => `${n} courses`, note: 'Not partners yet. Check dates and fees with each school before you apply.',
    howT: 'How matching works',
    how: [
      { t: 'Tell us your plan', d: 'How long you’ll stay, your level and your visa. One short form.' },
      { t: 'We shortlist courses', d: 'We compare start dates, fees, dorms and location, and send you two or three options.' },
      { t: 'Apply with help', d: 'We pass your questions to the school in Korean and help you gather documents. Stay, ride and food in Ulsan are on the same site.' },
    ],
    ask: 'Ask about this course', formT: 'Find my Korean course', formName: 'Your name', formContact: 'Email or WhatsApp / KakaoTalk ID', formWhen: 'When do you want to start?', formGoal: 'Goal',
    formGoals: ['University in Korea', 'Work / living in Ulsan', 'Short trip + lessons', 'TOPIK test'], send: 'Send request', close: 'Close',
    done: 'Request ready', doneBody: 'On the live site this goes to our team, who reply within a day. In this preview nothing is sent.',
    kiipT: 'What is KIIP?', kiipD: 'The Korean Immigration & Integration Program (사회통합프로그램) is the Ministry of Justice’s Korean course for registered residents. Since 2025 levels 1–4 cost ₩100,000 each and level 0 is free. Sign up on socinet.go.kr, take the placement test, then pick a centre below.',
  },
  ko: {
    kicker: 'STUDY · 울산에서 한국어 배우기', title: '울산 한국어 과정, 한곳에서 비교',
    lead: '2026년 12월 기준으로 14곳을 확인했어요. 울산대 어학당, 여름 단기 연수, 9개 기관의 사회통합프로그램(단계당 10만 원, 0단계 무료), 근로자·가족을 위한 지역 한국어교실까지.',
    trust: ['공식 페이지 기준 학비·연락처', '체류 외국인 저렴한 과정', '내 언어로 상담'],
    all: '전체', areaAll: '전체 지역', who: '대상', length: '일정', fee: '비용', where: '위치', call: '전화', site: '공식 페이지', map: '지도',
    count: (n) => `${n}개 과정`, note: '아직 제휴 전이에요. 신청 전에 각 기관에 일정과 비용을 꼭 확인하세요.',
    howT: '매칭은 이렇게 해요',
    how: [
      { t: '계획 알려 주기', d: '체류 기간, 한국어 수준, 비자를 짧은 양식에 적어 주세요.' },
      { t: '과정 추천', d: '개강일, 학비, 기숙사, 위치를 비교해 2~3개를 골라 드려요.' },
      { t: '신청 도움', d: '학교 문의를 한국어로 대신 전하고 서류 준비를 도와요. 숙소, 교통, 맛집도 같은 사이트에서 찾을 수 있어요.' },
    ],
    ask: '이 과정 문의', formT: '나에게 맞는 한국어 과정 찾기', formName: '이름', formContact: '이메일 또는 왓츠앱 / 카카오톡 ID', formWhen: '언제 시작하고 싶어요?', formGoal: '목표',
    formGoals: ['한국 대학 진학', '울산 취업·생활', '짧은 여행 + 수업', 'TOPIK 시험'], send: '요청 보내기', close: '닫기',
    done: '요청이 준비됐어요', doneBody: '실제 사이트에서는 저희 팀에 전달되고 하루 안에 답장해요. 미리보기에서는 아무것도 전송되지 않아요.',
    kiipT: '사회통합프로그램(KIIP)이란?', kiipD: '외국인등록을 한 체류 외국인을 위한 법무부 한국어 과정이에요. 2025년부터 1~4단계는 단계당 10만 원, 0단계는 무료예요. 사회통합정보망(socinet.go.kr)에 가입하고 사전평가를 본 뒤 아래 기관 중 한 곳을 고르면 돼요.',
  },
  ja: {
    kicker: 'STUDY · 蔚山で韓国語を学ぶ', title: '蔚山の韓国語コースをまとめて比較',
    lead: '2026年12月時点で14件を確認。蔚山大学の語学堂、夏の短期研修、9機関の社会統合プログラム(1段階10万ウォン、0段階無料)、労働者・家族向けの地域教室まで。',
    trust: ['公式ページの学費・連絡先', '在留外国人向けの低価格コース', 'あなたの言語で相談'],
    all: 'すべて', areaAll: '全エリア', who: '対象', length: '日程', fee: '費用', where: '場所', call: '電話', site: '公式ページ', map: '地図',
    count: (n) => `${n}件`, note: 'まだ提携前です。申し込む前に各機関で日程と費用を確認してください。',
    howT: 'マッチングの流れ',
    how: [
      { t: '計画を伝える', d: '滞在期間、レベル、ビザを短いフォームに。' },
      { t: 'コースを提案', d: '開講日、学費、寮、場所を比べて2〜3件をお送りします。' },
      { t: '申し込みをサポート', d: '学校への質問を韓国語で伝え、書類準備を手伝います。宿・交通・グルメも同じサイトで。' },
    ],
    ask: 'このコースについて問い合わせ', formT: '自分に合う韓国語コースを探す', formName: 'お名前', formContact: 'メールまたはWhatsApp / LINE / KakaoTalk ID', formWhen: 'いつから始めたいですか?', formGoal: '目的',
    formGoals: ['韓国の大学進学', '蔚山での仕事・生活', '短期旅行+レッスン', 'TOPIK試験'], send: '送信', close: '閉じる',
    done: 'リクエストの準備ができました', doneBody: '実際のサイトではチームに届き、1日以内に返信します。プレビューでは何も送信されません。',
    kiipT: '社会統合プログラム(KIIP)とは?', kiipD: '外国人登録をした在留外国人向けの法務部の韓国語課程です。2025年から1〜4段階は各10万ウォン、0段階は無料。socinet.go.krで登録し、事前評価を受けてから下の機関を選びます。',
  },
  zh: {
    kicker: 'STUDY · 在蔚山学韩语', title: '蔚山韩语课程，一页比较',
    lead: '截至2026年12月核实14个选择：蔚山大学语学堂、夏季短期项目、9家机构的社会融合项目(每级10万韩元，0级免费)，以及面向劳工和家庭的社区韩语班。',
    trust: ['学费和联系方式来自官方页面', '面向在韩居民的平价课程', '用你的语言咨询'],
    all: '全部', areaAll: '全部区域', who: '对象', length: '时间', fee: '费用', where: '地点', call: '电话', site: '官方页面', map: '地图',
    count: (n) => `${n}个课程`, note: '尚未合作。申请前请向各机构确认日程和费用。',
    howT: '匹配流程',
    how: [
      { t: '告诉我们计划', d: '停留时间、韩语水平和签证，填一张简短表格。' },
      { t: '推荐课程', d: '比较开课日、学费、宿舍和位置，给你2–3个选择。' },
      { t: '协助申请', d: '我们用韩语替你向学校咨询并协助准备材料。住宿、交通、美食也在同一网站。' },
    ],
    ask: '咨询这个课程', formT: '找适合我的韩语课程', formName: '姓名', formContact: '邮箱或WhatsApp / 微信 / KakaoTalk ID', formWhen: '想什么时候开始?', formGoal: '目标',
    formGoals: ['在韩国读大学', '在蔚山工作生活', '短期旅行+上课', 'TOPIK考试'], send: '发送', close: '关闭',
    done: '请求已准备好', doneBody: '正式网站会发给我们团队，一天内回复。预览版不会发送任何内容。',
    kiipT: '什么是社会融合项目(KIIP)?', kiipD: '法务部为已登录外国人提供的韩语课程。2025年起1–4级每级10万韩元，0级免费。在socinet.go.kr注册并参加分级考试后，从下面的机构中选择。',
  },
};
