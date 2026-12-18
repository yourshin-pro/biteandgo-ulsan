// About, Help, Partners, Terms and Privacy page text. Terms and Privacy are drafts to be reviewed before launch.
import type { Lang } from './i18n';

export type Doc = { kicker: string; title: string; lead: string; draft?: string; sections: { h: string; p: string[] }[]; faq?: { q: string; a: string }[] };
type L<T> = Record<Lang, T>;

const draft: L<string> = {
  en: 'Draft for review. This is not yet a legally binding policy; it will be finalised with legal advice before BITE & GO takes bookings or payments.',
  ko: '검토용 초안입니다. 아직 법적 효력이 있는 정책이 아니며, 예약·결제를 시작하기 전에 법률 검토를 거쳐 확정합니다.',
  ja: '確認用の草案です。まだ法的拘束力のある規約ではなく、予約・決済の開始前に法律の確認を経て確定します。',
  zh: '审阅用草案。目前不具法律效力,在开始接受预订和付款前将经过法律审核后定稿。',
};

export const about: L<Doc> = {
  en: { kicker: 'About', title: 'Ulsan, the local way', lead: 'BITE & GO is a local travel platform for visitors to Ulsan: where to eat, what to do, where to stay and how to get around, in your language.',
    sections: [
      { h: 'What we do', p: ['We pick local restaurants, tours and stays that work well for travellers from abroad, and we add the practical help: Korean phrases with audio, taxi cards and clear prices.'] },
      { h: 'How we work with partners', p: ['We work directly with local businesses, without affiliate links or resellers. Places marked “candidate” or “partner in progress” are not partners yet.'] },
      { h: 'Where we are now', p: ['This is an early preview. Bookings and payments are not live yet; requests you send here are not delivered.'] },
    ] },
  ko: { kicker: '회사 소개', title: '울산을 현지인처럼', lead: 'BITE & GO는 울산을 찾는 외국인 여행자를 위한 로컬 여행 플랫폼이에요. 어디서 먹고, 뭘 하고, 어디서 자고, 어떻게 이동할지 여행자의 언어로 안내해요.',
    sections: [
      { h: '우리가 하는 일', p: ['외국인 여행자에게 잘 맞는 현지 맛집·투어·숙소를 고르고, 음성 한국어 회화, 택시 카드, 명확한 가격 같은 실용적인 도움을 더해요.'] },
      { h: '파트너와 일하는 방식', p: ['제휴 링크나 중간 판매처 없이 현지 업체와 직접 일해요. “후보” 또는 “파트너 계약 진행 중”으로 표시된 곳은 아직 파트너가 아니에요.'] },
      { h: '현재 단계', p: ['지금은 초기 미리보기예요. 예약과 결제는 아직 운영하지 않고, 여기서 보내는 문의는 전달되지 않아요.'] },
    ] },
  ja: { kicker: '会社概要', title: '蔚山を地元の人のように', lead: 'BITE & GOは蔚山を訪れる旅行者のためのローカル旅行プラットフォームです。どこで食べ、何をして、どこに泊まり、どう移動するかをあなたの言語でご案内します。',
    sections: [
      { h: '私たちのしごと', p: ['海外からの旅行者に合う地元の食堂・ツアー・宿を選び、音声付きの韓国語フレーズ、タクシーカード、わかりやすい料金などの実用的なサポートを加えています。'] },
      { h: 'パートナーとの関わり方', p: ['アフィリエイトリンクや仲介なしで、地元の事業者と直接取り組みます。「候補」「パートナー契約中」と表示された所はまだパートナーではありません。'] },
      { h: '現在の段階', p: ['現在は初期プレビューです。予約と決済はまだ行っておらず、ここから送ったリクエストは届きません。'] },
    ] },
  zh: { kicker: '关于我们', title: '像本地人一样玩蔚山', lead: 'BITE & GO是为来蔚山的外国游客打造的本地旅行平台:吃什么、玩什么、住哪里、怎么走,用你的语言告诉你。',
    sections: [
      { h: '我们做什么', p: ['我们挑选适合外国游客的本地餐厅、旅游项目和住宿,并提供带语音的韩语短句、出租车卡片和清楚的价格等实用帮助。'] },
      { h: '我们怎样和商家合作', p: ['我们不使用联盟链接,也没有中间商,直接与本地商家合作。标注“候选”或“合作洽谈中”的地方还不是合作伙伴。'] },
      { h: '目前进展', p: ['这是早期预览版。预订和付款尚未开放,在这里发送的咨询不会被送出。'] },
    ] },
};

export const help: L<Doc> = {
  en: { kicker: 'Help', title: 'Help & FAQ', lead: 'Quick answers for using BITE & GO in Ulsan.', sections: [],
    faq: [
      { q: 'Can I book and pay on BITE & GO?', a: 'Not yet. This is a preview: you can browse and try the request forms, but nothing is sent and no payment is taken.' },
      { q: 'Are the restaurants, tours and stays your partners?', a: 'Not yet. They are marked “candidate” or “partner in progress” until a contract is signed.' },
      { q: 'How accurate are the prices?', a: 'Restaurant prices are approximate per person; tour prices are estimates; stay prices are the lowest rates seen on booking sites in Nov–Dec 2026. Always check on the day.' },
      { q: 'Why is the audio not playing?', a: 'Audio uses your device’s built-in Korean voice. If you hear nothing, turn up the volume, turn off silent mode, or show the screen instead.' },
      { q: 'How do I change the currency?', a: 'Use the currency menu at the top. Prices are stored in won; other currencies are estimates at a reference rate.' },
      { q: 'I have an emergency.', a: 'Call 112 (police) or 119 (fire and ambulance). The 1330 Travel Hotline helps 24 hours in several languages.' },
    ] },
  ko: { kicker: '고객센터', title: '도움말·자주 묻는 질문', lead: '울산에서 BITE & GO를 쓸 때 필요한 답을 모았어요.', sections: [],
    faq: [
      { q: 'BITE & GO에서 예약하고 결제할 수 있나요?', a: '아직은 아니에요. 지금은 미리보기라서 둘러보고 문의 양식을 써 볼 수 있지만, 전송되거나 결제되지 않아요.' },
      { q: '소개된 맛집·투어·숙소가 파트너인가요?', a: '아직 아니에요. 계약 전까지는 “후보” 또는 “파트너 계약 진행 중”으로 표시해요.' },
      { q: '가격은 얼마나 정확한가요?', a: '맛집은 1인 대략 금액, 투어는 예상 금액, 숙소는 2026년 11~12월 예약 사이트 최저가예요. 방문 당일 꼭 확인하세요.' },
      { q: '음성이 안 나와요.', a: '기기에 들어 있는 한국어 음성을 사용해요. 소리가 안 나면 볼륨을 올리고 무음 모드를 끄거나, 화면을 보여주세요.' },
      { q: '통화는 어떻게 바꾸나요?', a: '맨 위 통화 메뉴에서 바꿀 수 있어요. 가격은 원화로 관리하고 다른 통화는 참고 환율로 계산한 대략 금액이에요.' },
      { q: '긴급 상황이에요.', a: '112(경찰) 또는 119(소방·구급)로 전화하세요. 1330 관광통역안내전화는 24시간 여러 언어로 도와줘요.' },
    ] },
  ja: { kicker: 'ヘルプ', title: 'ヘルプ・よくある質問', lead: '蔚山でBITE & GOを使うときの答えをまとめました。', sections: [],
    faq: [
      { q: 'BITE & GOで予約・決済できますか?', a: 'まだできません。現在はプレビューで、閲覧やリクエストフォームの体験はできますが、送信や決済は行われません。' },
      { q: '掲載の店・ツアー・宿はパートナーですか?', a: 'まだです。契約までは「候補」「パートナー契約中」と表示しています。' },
      { q: '料金はどのくらい正確ですか?', a: '食堂は1人あたりの目安、ツアーは見込み、宿は2026年11〜12月の予約サイト最安値です。当日必ずご確認ください。' },
      { q: '音声が流れません。', a: '端末に入っている韓国語の音声を使います。音が出ないときは音量を上げ、マナーモードを解除するか、画面を見せてください。' },
      { q: '通貨はどう変えますか?', a: '上部の通貨メニューで変えられます。料金はウォンで管理し、他の通貨は参考レートでの目安です。' },
      { q: '緊急です。', a: '112(警察)か119(消防・救急)に電話してください。1330観光通訳案内電話は24時間多言語で対応します。' },
    ] },
  zh: { kicker: '帮助', title: '帮助和常见问题', lead: '在蔚山使用BITE & GO时的常见问题。', sections: [],
    faq: [
      { q: '可以在BITE & GO预订和付款吗?', a: '暂时不行。目前是预览版,可以浏览和试用咨询表单,但不会发送,也不会收款。' },
      { q: '介绍的餐厅、旅游项目和住宿是合作伙伴吗?', a: '还不是。签约前都会标注“候选”或“合作洽谈中”。' },
      { q: '价格准确吗?', a: '餐厅为人均参考价,旅游为预估价,住宿为2026年11–12月预订网站的最低价。请当天确认。' },
      { q: '为什么没有声音?', a: '语音使用设备自带的韩语声音。没有声音时请调高音量、关闭静音,或直接出示画面。' },
      { q: '怎么切换货币?', a: '在顶部的货币菜单切换。价格以韩元计,其他货币为按参考汇率估算的金额。' },
      { q: '我遇到紧急情况。', a: '请拨打112(警察)或119(消防和急救)。1330旅游咨询热线24小时提供多语言帮助。' },
    ] },
};

export const partners: L<Doc & { form: { biz: string; type: string; types: string[]; name: string; contact: string; msg: string; send: string; done: string } }> = {
  en: { kicker: 'BITE & GO PARTNERS', title: 'Welcome travellers from abroad', lead: 'Restaurants, tour operators, stays and licensed transport companies in Ulsan: we bring you foreign guests and handle the language.',
    sections: [
      { h: 'What you get', p: ['Your listing in four languages, Korean order and phrase cards for your guests, and requests checked by our team before they reach you.'] },
      { h: 'How it works', p: ['We sign a direct contract with you, with no affiliate links or resellers. You set your prices and your own cancellation rules, and we show them to guests before they pay.'] },
      { h: 'Coming next', p: ['A partner centre to manage listings, schedules and requests.'] },
    ],
    form: { biz: 'Business name', type: 'Type', types: ['Restaurant', 'Tour / experience', 'Stay', 'Transport', 'Other'], name: 'Your name', contact: 'Phone or email', msg: 'Message (optional)', send: 'Send', done: 'Thank you. In this preview nothing is sent yet.' } },
  ko: { kicker: 'BITE & GO 파트너스', title: '외국인 손님을 맞이하세요', lead: '울산의 음식점, 투어 운영사, 숙소, 적법한 운송업체와 함께해요. 외국인 손님을 연결하고 언어 문제는 저희가 맡아요.',
    sections: [
      { h: '파트너 혜택', p: ['4개 언어로 된 업체 소개, 손님용 한국어 주문·회화 카드, 저희 팀이 먼저 확인한 문의만 전달.'] },
      { h: '운영 방식', p: ['제휴 링크나 중간 판매처 없이 직접 계약해요. 가격과 취소 규정은 업체가 정하고, 손님에게 결제 전에 안내해요.'] },
      { h: '다음 단계', p: ['업체 정보, 일정, 문의를 관리하는 파트너 센터를 준비하고 있어요.'] },
    ],
    form: { biz: '업체명', type: '업종', types: ['음식점', '투어·체험', '숙소', '운송', '기타'], name: '담당자 이름', contact: '전화번호 또는 이메일', msg: '문의 내용 (선택)', send: '보내기', done: '감사합니다. 미리보기에서는 아직 전송되지 않아요.' } },
  ja: { kicker: 'BITE & GO パートナーズ', title: '海外からのお客様を迎えましょう', lead: '蔚山の飲食店、ツアー事業者、宿泊施設、許可を受けた運送事業者の皆さまへ。海外のお客様をおつなぎし、言葉の壁は私たちが担います。',
    sections: [
      { h: 'メリット', p: ['4言語の店舗紹介、お客様向けの韓国語注文・会話カード、当チームが確認したリクエストのみをお届けします。'] },
      { h: '仕組み', p: ['アフィリエイトや仲介なしで直接契約します。料金とキャンセル規定は事業者が決め、お支払い前にお客様へご案内します。'] },
      { h: '今後', p: ['掲載情報・日程・リクエストを管理するパートナーセンターを準備中です。'] },
    ],
    form: { biz: '事業者名', type: '業種', types: ['飲食店', 'ツアー・体験', '宿泊', '運送', 'その他'], name: 'ご担当者名', contact: '電話番号またはメール', msg: 'メッセージ(任意)', send: '送信', done: 'ありがとうございます。プレビューではまだ送信されません。' } },
  zh: { kicker: 'BITE & GO 合作伙伴', title: '迎接外国游客', lead: '欢迎蔚山的餐厅、旅游运营方、住宿和合法运输公司加入。我们为你带来外国客人,语言问题交给我们。',
    sections: [
      { h: '合作好处', p: ['四种语言的商家介绍、给客人用的韩语点餐和会话卡片,只转交经过我们团队确认的咨询。'] },
      { h: '合作方式', p: ['不用联盟链接,也没有中间商,直接签约。价格和取消规定由商家决定,并在客人付款前告知。'] },
      { h: '下一步', p: ['我们正在准备管理商家信息、日程和咨询的合作伙伴中心。'] },
    ],
    form: { biz: '商家名称', type: '类型', types: ['餐厅', '旅游·体验', '住宿', '运输', '其他'], name: '联系人', contact: '电话或邮箱', msg: '留言(选填)', send: '发送', done: '谢谢。预览版暂不发送。' } },
};

export const terms: L<Doc> = {
  en: { kicker: 'Terms', title: 'Terms of use', lead: 'The rules for using the BITE & GO website.', draft: draft.en,
    sections: [
      { h: '1. The service', p: ['BITE & GO shows information about restaurants, tours, stays and transport in Ulsan and passes your requests to local businesses.'] },
      { h: '2. Bookings and payments', p: ['When bookings open, each product will show its price, what is included and the business’s own cancellation and change rules before you pay. The contract for the service is between you and the business, with BITE & GO as the platform.'] },
      { h: '3. Information on the site', p: ['We try to keep information accurate, but prices, hours and menus change. Places marked “candidate” are not our partners.'] },
      { h: '4. Your account', p: ['Keep your login details safe and give us accurate contact details so we can reach you about a request.'] },
      { h: '5. Contact', p: ['Questions about these terms: through the Help page. Company details will be published here before launch.'] },
    ] },
  ko: { kicker: '이용약관', title: '이용약관', lead: 'BITE & GO 웹사이트 이용 규칙입니다.', draft: draft.ko,
    sections: [
      { h: '1. 서비스', p: ['BITE & GO는 울산의 음식점, 투어, 숙소, 교통 정보를 보여주고 이용자의 문의를 현지 업체에 전달합니다.'] },
      { h: '2. 예약과 결제', p: ['예약이 시작되면 각 상품은 결제 전에 가격, 포함 사항, 업체별 취소·변경 규정을 표시합니다. 서비스 이용 계약은 이용자와 업체 사이에 체결되며 BITE & GO는 플랫폼 역할을 합니다.'] },
      { h: '3. 사이트 정보', p: ['정보를 정확하게 유지하려 노력하지만 가격, 영업시간, 메뉴는 바뀔 수 있습니다. “후보”로 표시된 곳은 제휴 업체가 아닙니다.'] },
      { h: '4. 계정', p: ['로그인 정보를 안전하게 관리하고, 문의에 답할 수 있도록 정확한 연락처를 입력해 주세요.'] },
      { h: '5. 문의', p: ['약관 문의는 고객센터 페이지를 이용해 주세요. 사업자 정보는 정식 오픈 전에 이곳에 게시합니다.'] },
    ] },
  ja: { kicker: '利用規約', title: '利用規約', lead: 'BITE & GOウェブサイトのご利用ルールです。', draft: draft.ja,
    sections: [
      { h: '1. サービス', p: ['BITE & GOは蔚山の飲食店、ツアー、宿泊、交通の情報を掲載し、リクエストを地元事業者に伝えます。'] },
      { h: '2. 予約と決済', p: ['予約開始後は、各商品の料金、含まれる内容、事業者ごとのキャンセル・変更規定をお支払い前に表示します。サービスの契約はお客様と事業者の間で結ばれ、BITE & GOはプラットフォームとして関わります。'] },
      { h: '3. 掲載情報', p: ['正確な情報に努めますが、料金・営業時間・メニューは変わることがあります。「候補」と表示された所は提携先ではありません。'] },
      { h: '4. アカウント', p: ['ログイン情報は安全に管理し、ご連絡できるよう正確な連絡先を入力してください。'] },
      { h: '5. お問い合わせ', p: ['規約についてはヘルプページからどうぞ。事業者情報は正式公開前に掲載します。'] },
    ] },
  zh: { kicker: '条款', title: '使用条款', lead: '使用BITE & GO网站的规则。', draft: draft.zh,
    sections: [
      { h: '1. 服务', p: ['BITE & GO展示蔚山的餐厅、旅游、住宿和交通信息,并把你的咨询转交给本地商家。'] },
      { h: '2. 预订和付款', p: ['开放预订后,每个产品会在付款前显示价格、包含内容以及商家自己的取消和更改规定。服务合同在你与商家之间订立,BITE & GO作为平台参与。'] },
      { h: '3. 网站信息', p: ['我们尽量保持信息准确,但价格、营业时间和菜单可能变化。标注“候选”的地方不是我们的合作伙伴。'] },
      { h: '4. 账户', p: ['请妥善保管登录信息,并填写准确的联系方式,方便我们回复咨询。'] },
      { h: '5. 联系', p: ['关于条款的问题请通过帮助页面联系。公司信息会在正式上线前公布在这里。'] },
    ] },
};

export const privacy: L<Doc> = {
  en: { kicker: 'Privacy', title: 'Privacy policy', lead: 'What personal information BITE & GO collects and how we use it.', draft: draft.en,
    sections: [
      { h: 'What we collect', p: ['When you send a request: your name, contact details, dates, number of guests and any notes you add. This preview does not send or store these.'] },
      { h: 'Why', p: ['Only to answer your request and arrange it with the business you chose.'] },
      { h: 'Who we share it with', p: ['Only the business that will provide the service you asked about.'] },
      { h: 'How long we keep it', p: ['Only as long as needed for the request and any legal record-keeping period.'] },
      { h: 'On your device', p: ['We save your language and currency choice in your browser so the site remembers them. No advertising trackers.'] },
      { h: 'Your rights', p: ['You can ask to see, correct or delete your information through the Help page.'] },
    ] },
  ko: { kicker: '개인정보처리방침', title: '개인정보처리방침', lead: 'BITE & GO가 수집하는 개인정보와 이용 방법입니다.', draft: draft.ko,
    sections: [
      { h: '수집하는 정보', p: ['문의를 보낼 때 이름, 연락처, 날짜, 인원, 요청 사항. 미리보기에서는 이 정보를 전송하거나 저장하지 않습니다.'] },
      { h: '이용 목적', p: ['문의에 답하고 선택한 업체와 예약을 진행하는 데만 사용합니다.'] },
      { h: '제공 대상', p: ['요청한 서비스를 제공할 업체에만 제공합니다.'] },
      { h: '보관 기간', p: ['문의 처리와 법령상 보관 기간 동안만 보관합니다.'] },
      { h: '기기에 저장되는 정보', p: ['언어와 통화 선택을 브라우저에 저장해 다음 방문 때 기억합니다. 광고 추적 도구는 쓰지 않습니다.'] },
      { h: '이용자의 권리', p: ['고객센터를 통해 내 정보의 열람, 수정, 삭제를 요청할 수 있습니다.'] },
    ] },
  ja: { kicker: 'プライバシー', title: 'プライバシーポリシー', lead: 'BITE & GOが収集する個人情報とその利用方法です。', draft: draft.ja,
    sections: [
      { h: '収集する情報', p: ['リクエスト送信時のお名前、連絡先、日付、人数、ご要望。プレビューではこれらを送信・保存しません。'] },
      { h: '利用目的', p: ['リクエストへの回答と、選んだ事業者との手配にのみ使います。'] },
      { h: '提供先', p: ['ご依頼のサービスを提供する事業者にのみ提供します。'] },
      { h: '保存期間', p: ['リクエストの対応と法令上の保存期間に必要な間だけ保存します。'] },
      { h: '端末に保存する情報', p: ['言語と通貨の選択をブラウザに保存し、次回も覚えておきます。広告トラッカーは使いません。'] },
      { h: 'お客様の権利', p: ['ヘルプページから情報の確認・訂正・削除を依頼できます。'] },
    ] },
  zh: { kicker: '隐私', title: '隐私政策', lead: 'BITE & GO收集哪些个人信息以及如何使用。', draft: draft.zh,
    sections: [
      { h: '收集的信息', p: ['发送咨询时的姓名、联系方式、日期、人数和备注。预览版不会发送或保存这些信息。'] },
      { h: '用途', p: ['只用于回复你的咨询,并与你选择的商家安排。'] },
      { h: '提供给谁', p: ['只提供给为你提供该服务的商家。'] },
      { h: '保存多久', p: ['只在处理咨询和法律规定的保存期内保存。'] },
      { h: '保存在你设备上的信息', p: ['我们在浏览器中保存你选择的语言和货币,下次访问时记住。不使用广告追踪。'] },
      { h: '你的权利', p: ['可以通过帮助页面申请查看、更正或删除你的信息。'] },
    ] },
};
