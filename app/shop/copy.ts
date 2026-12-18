// UI text for the travel mini shop (/shop), 4 languages.
import type { Lang } from '../i18n';

type C = {
  kicker: string; title: string; lead: string; trust: string[]; test: string;
  tabs: Record<'gift' | 'help' | 'pre', { t: string; d: string }>;
  cand: string; partner: string; info: string; from: string; typical: string; view: string; reserve: string; goPass: string;
  homeT: string; homeNote: string; homeAll: string;
  incl: string; where: string; seller: string; allergy: string; keep: string; ask: string; showKo: string; price: string;
  qty: string; pickup: string; date: string; name: string; email: string; total: string; buy: string; busy: string; err: string;
  rules: string[]; payT: string; payL: string; card: string; pay: string; cancel: string;
  vT: string; vLead: string; fake: string; order: string; paid: string; item: string; at: string; on: string; save: string; bad: string; loading: string;
  back: string; mineT: string; open: string; settleT: string; listen: string;
};

export const sc: Record<Lang, C> = {
  en: {
    kicker: 'BITE & GO SHOP', title: 'Travel mini shop', lead: 'Ulsan gifts to reserve and pick up, a shopping helper in your language, and the essentials to sort out before you arrive.',
    trust: ['Local Ulsan sellers', 'No affiliate links', 'Pick up in Ulsan'],
    test: '🧪 Preview: sellers are candidates, not partners yet. Checkout is a test, no money is charged.',
    tabs: {
      gift: { t: 'Ulsan gift sets', d: 'Reserve now, pick up at a partner shop. Petroglyph goods, Jangsaengpo whale items and local snacks.' },
      help: { t: 'Shopping helper', d: 'What it is, what it costs, where to buy it, allergens and how to keep it, plus a Korean line to show staff.' },
      pre: { t: 'Before you arrive', d: 'eSIM and transport, ready before your flight. We sell items only once a partner is signed.' },
    },
    cand: 'Candidate seller', partner: 'Partner', info: 'Info', from: 'from', typical: 'Typical price', view: 'Details', reserve: 'Reserve', goPass: 'Open pass shop',
    homeT: 'Travel mini shop', homeNote: 'Ulsan gift sets, a shopping helper and pre-arrival essentials.', homeAll: 'Open shop',
    incl: 'What’s inside', where: 'Where', seller: 'Seller', allergy: 'Allergens', keep: 'Storage & carrying', ask: 'Show this to staff', showKo: 'Korean name', price: 'Price',
    qty: 'Quantity', pickup: 'Pickup point', date: 'Pickup date', name: 'Name (as on passport)', email: 'E-mail', total: 'Total', buy: 'Test checkout', busy: 'Working…', err: 'Something went wrong. Please try again.',
    rules: ['Prices are planned prices until a seller signs.', 'Free cancellation until the day before pickup (planned policy).', 'Bring the QR voucher to the pickup point.'],
    payT: 'Test payment', payL: 'This is a mock card form. Nothing is charged and nothing is sent to a seller.', card: 'Card', pay: 'Pay (test)', cancel: 'Cancel',
    vT: 'Your pickup voucher', vLead: 'Show this QR at the pickup point.', fake: 'TEST · not a real voucher', order: 'Order', paid: 'Paid', item: 'Item', at: 'Pickup at', on: 'Pickup date', save: 'This voucher is also saved on this phone (Shop → My orders).', bad: 'This voucher could not be read.', loading: 'Loading…',
    back: 'Back to shop', mineT: 'My orders on this phone', open: 'Open', settleT: 'Settlement preview (internal)', listen: 'Listen',
  },
  ko: {
    kicker: 'BITE & GO SHOP', title: '여행 미니숍', lead: '예약하고 찾아가는 울산 선물, 내 언어로 보는 쇼핑 도우미, 도착 전에 챙길 필수품까지.',
    trust: ['울산 지역 판매자', '제휴 링크 없음', '울산에서 직접 수령'],
    test: '🧪 미리보기: 판매처는 제휴 전 후보예요. 결제는 테스트이며 실제로 청구되지 않아요.',
    tabs: {
      gift: { t: '울산 선물 세트', d: '미리 예약하고 제휴 매장에서 수령. 암각화 굿즈, 장생포 고래 소품, 지역 간식.' },
      help: { t: '외국인 쇼핑 도우미', d: '무엇인지, 얼마인지, 어디서 사는지, 알레르기·보관 정보와 직원에게 보여 줄 한국어 문장까지.' },
      pre: { t: '도착 전 필수품', d: 'eSIM과 교통 상품을 출발 전에. 제휴가 확보된 상품부터 판매해요.' },
    },
    cand: '판매처 후보', partner: '제휴', info: '정보', from: '부터', typical: '보통 가격', view: '자세히', reserve: '예약하기', goPass: '패스 구매로',
    homeT: '여행 미니숍', homeNote: '울산 선물 세트, 쇼핑 도우미, 도착 전 필수품.', homeAll: '숍 열기',
    incl: '구성', where: '장소', seller: '판매처', allergy: '알레르기', keep: '보관·휴대', ask: '직원에게 보여 주세요', showKo: '한국어 이름', price: '가격',
    qty: '수량', pickup: '수령 장소', date: '수령일', name: '이름 (여권과 동일)', email: '이메일', total: '합계', buy: '테스트 결제', busy: '처리 중…', err: '문제가 생겼어요. 다시 시도해 주세요.',
    rules: ['판매처 계약 전까지 가격은 예정가예요.', '수령 전날까지 무료 취소 (예정 정책).', '수령 장소에 QR 수령증을 보여 주세요.'],
    payT: '테스트 결제', payL: '모의 카드 화면이에요. 청구되지 않고 판매처에도 전달되지 않아요.', card: '카드', pay: '결제 (테스트)', cancel: '취소',
    vT: '수령증', vLead: '수령 장소에서 이 QR을 보여 주세요.', fake: '테스트 · 실제 수령증 아님', order: '주문번호', paid: '결제', item: '상품', at: '수령 장소', on: '수령일', save: '이 수령증은 이 휴대폰에도 저장돼요 (숍 → 내 주문).', bad: '수령증을 읽을 수 없어요.', loading: '불러오는 중…',
    back: '숍으로', mineT: '이 휴대폰의 내 주문', open: '열기', settleT: '정산 미리보기 (내부용)', listen: '듣기',
  },
  ja: {
    kicker: 'BITE & GO SHOP', title: '旅のミニショップ', lead: '予約して受け取る蔚山のお土産、母国語で見られるショッピングヘルパー、到着前に準備したい必需品。',
    trust: ['蔚山の地元販売店', 'アフィリエイトリンクなし', '蔚山で受け取り'],
    test: '🧪 プレビュー:販売店は提携前の候補です。決済はテストで、請求されません。',
    tabs: {
      gift: { t: '蔚山ギフトセット', d: '予約して提携店で受け取り。岩刻画グッズ、長生浦のクジラ雑貨、地元のお菓子。' },
      help: { t: '外国人ショッピングヘルパー', d: '何か、いくらか、どこで買うか、アレルギー・保存方法、店員に見せる韓国語まで。' },
      pre: { t: '到着前の必需品', d: 'eSIMと交通系商品を出発前に。提携が決まった商品から販売します。' },
    },
    cand: '販売店候補', partner: '提携', info: '情報', from: 'から', typical: '目安価格', view: '詳しく', reserve: '予約する', goPass: 'パス購入へ',
    homeT: '旅のミニショップ', homeNote: '蔚山ギフトセット、ショッピングヘルパー、到着前の必需品。', homeAll: 'ショップへ',
    incl: '内容', where: '場所', seller: '販売店', allergy: 'アレルギー', keep: '保存・持ち運び', ask: '店員に見せてください', showKo: '韓国語名', price: '価格',
    qty: '数量', pickup: '受け取り場所', date: '受け取り日', name: '氏名(パスポート表記)', email: 'メール', total: '合計', buy: 'テスト決済', busy: '処理中…', err: '問題が発生しました。もう一度お試しください。',
    rules: ['販売店との契約までは予定価格です。', '受け取り前日まで無料キャンセル(予定)。', '受け取り場所でQR引換券を見せてください。'],
    payT: 'テスト決済', payL: '模擬カード画面です。請求も販売店への送信もありません。', card: 'カード', pay: '支払う(テスト)', cancel: 'キャンセル',
    vT: '引換券', vLead: '受け取り場所でこのQRを見せてください。', fake: 'テスト・本物の引換券ではありません', order: '注文番号', paid: '支払い', item: '商品', at: '受け取り場所', on: '受け取り日', save: 'この引換券はこのスマホにも保存されます(ショップ→注文履歴)。', bad: '引換券を読み込めません。', loading: '読み込み中…',
    back: 'ショップへ戻る', mineT: 'このスマホの注文', open: '開く', settleT: '精算プレビュー(内部用)', listen: '聞く',
  },
  zh: {
    kicker: 'BITE & GO SHOP', title: '旅行迷你商店', lead: '预订后取货的蔚山伴手礼、用您的语言看的购物助手,以及抵达前要准备的必需品。',
    trust: ['蔚山本地卖家', '无联盟推广链接', '蔚山当地取货'],
    test: '🧪 预览:卖家为尚未签约的候选。结账为测试,不会扣款。',
    tabs: {
      gift: { t: '蔚山礼物套装', d: '提前预订,在合作店取货。岩画周边、长生浦鲸鱼小物、本地零食。' },
      help: { t: '外国人购物助手', d: '是什么、多少钱、在哪买、过敏原和保存方法,还有给店员看的韩语句子。' },
      pre: { t: '抵达前必需品', d: 'eSIM和交通产品,出发前搞定。签约合作后才开始销售。' },
    },
    cand: '候选卖家', partner: '合作', info: '信息', from: '起', typical: '参考价格', view: '详情', reserve: '预订', goPass: '前往通票购买',
    homeT: '旅行迷你商店', homeNote: '蔚山礼物套装、购物助手、抵达前必需品。', homeAll: '进入商店',
    incl: '包含', where: '地点', seller: '卖家', allergy: '过敏原', keep: '保存与携带', ask: '请给店员看', showKo: '韩语名称', price: '价格',
    qty: '数量', pickup: '取货地点', date: '取货日期', name: '姓名(与护照一致)', email: '邮箱', total: '合计', buy: '测试结账', busy: '处理中…', err: '出了点问题,请重试。',
    rules: ['卖家签约前价格为预定价格。', '取货前一天前可免费取消(预定政策)。', '请在取货地点出示二维码凭证。'],
    payT: '测试支付', payL: '这是模拟银行卡页面,不会扣款,也不会发送给卖家。', card: '银行卡', pay: '支付(测试)', cancel: '取消',
    vT: '取货凭证', vLead: '请在取货地点出示此二维码。', fake: '测试 · 非真实凭证', order: '订单号', paid: '已付', item: '商品', at: '取货地点', on: '取货日期', save: '此凭证也保存在本手机(商店→我的订单)。', bad: '无法读取凭证。', loading: '加载中…',
    back: '返回商店', mineT: '本手机的订单', open: '打开', settleT: '结算预览(内部)', listen: '朗读',
  },
};
