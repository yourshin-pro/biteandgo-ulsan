// Korean phrase cards for BITE, GO, STAY and RIDE, in four languages. Audio uses the browser's ko-KR voice.
import type { T4 } from './tx';

export type P = { ko: string; roman: string; en: string; ja: string; zh: string };
export type Group = { id: string; title: T4; hear?: boolean; items: P[] };

const p = (ko: string, roman: string, en: string, ja: string, zh: string): P => ({ ko, roman, en, ja, zh });

export const phraseUi: Record<'en' | 'ko' | 'ja' | 'zh', { listen: string; slow: string; show: string; hint: string; close: string; noVoice: string; hear: string }> = {
  en: { listen: 'Listen', slow: 'Slowly', show: 'Show big', hint: 'Please show this screen to the staff', close: 'Close', noVoice: 'Your browser has no Korean voice. Show the screen instead.', hear: 'You may hear this' },
  ko: { listen: '듣기', slow: '천천히', show: '크게 보기', hint: '직원에게 이 화면을 보여주세요', close: '닫기', noVoice: '이 브라우저에는 한국어 음성이 없어요. 화면을 보여주세요.', hear: '이런 말을 들을 수 있어요' },
  ja: { listen: '聞く', slow: 'ゆっくり', show: '大きく表示', hint: 'この画面をスタッフに見せてください', close: '閉じる', noVoice: 'このブラウザには韓国語の音声がありません。画面を見せてください。', hear: 'こう言われるかも' },
  zh: { listen: '听', slow: '慢速', show: '放大显示', hint: '请把这个画面给店员看', close: '关闭', noVoice: '此浏览器没有韩语语音,请直接出示画面。', hear: '你可能会听到' },
};

export const bitePhrases: Group[] = [
  {
    id: 'seat',
    title: { en: 'Getting a table & ordering', ko: '자리 잡고 주문하기', ja: '席と注文', zh: '入座和点菜' },
    items: [
      p('두 명이에요', 'du myeong-ieyo', 'Two people, please', '2人です', '两位'),
      p('혼자예요', 'honjayeyo', 'Just me (table for one)', '1人です', '就我一个人'),
      p('메뉴판 좀 주세요', 'menyupan jom juseyo', 'Can I see the menu?', 'メニューをください', '请给我菜单'),
      p('이거 하나 주세요', 'igeo hana juseyo', 'One of this, please (point at it)', 'これを一つください(指さして)', '请给我一个这个(用手指)'),
      p('추천 메뉴가 뭐예요?', 'chucheon menyu-ga mwoyeyo?', 'What do you recommend?', 'おすすめは何ですか?', '有什么推荐的菜?'),
      p('1인분도 주문할 수 있어요?', 'il-inbun-do jumun hal su isseoyo?', 'Can I order a single portion?', '一人前でも注文できますか?', '可以点一人份吗?'),
    ],
  },
  {
    id: 'diet',
    title: { en: 'Taste, allergies & diet', ko: '맛·알레르기·식단', ja: '味・アレルギー・食事制限', zh: '口味、过敏和饮食' },
    items: [
      p('맵지 않게 해 주세요', 'maepji anke hae juseyo', 'Not spicy, please', '辛くしないでください', '请不要做辣的'),
      p('고기 빼 주세요', 'gogi ppae juseyo', 'No meat, please', '肉を抜いてください', '请不要放肉'),
      p('돼지고기 들어가요?', 'dwaeji-gogi deureogayo?', 'Is there pork in this?', '豚肉は入っていますか?', '这里面有猪肉吗?'),
      p('해산물 알레르기가 있어요', 'haesanmul allereugi-ga isseoyo', 'I am allergic to seafood', '魚介類アレルギーがあります', '我对海鲜过敏'),
      p('땅콩 알레르기가 있어요', 'ttangkong allereugi-ga isseoyo', 'I am allergic to peanuts', 'ピーナッツアレルギーがあります', '我对花生过敏'),
      p('저는 채식주의자예요', 'jeoneun chaesikjuuija-yeyo', 'I am vegetarian', '私はベジタリアンです', '我吃素'),
    ],
  },
  {
    id: 'pay',
    title: { en: 'At the table & paying', ko: '식사 중·계산하기', ja: '食事中・お会計', zh: '用餐和结账' },
    items: [
      p('물 좀 주세요', 'mul jom juseyo', 'Some water, please', 'お水をください', '请给我一点水'),
      p('반찬 좀 더 주세요', 'banchan jom deo juseyo', 'More side dishes, please', 'おかずをもう少しください', '请再给点小菜'),
      p('포장해 주세요', 'pojang hae juseyo', 'To go, please', '持ち帰りにしてください', '请帮我打包'),
      p('카드 돼요?', 'kadeu dwaeyo?', 'Can I pay by card?', 'カードは使えますか?', '可以刷卡吗?'),
      p('계산해 주세요', 'gyesan hae juseyo', 'The bill, please', 'お会計お願いします', '请结账'),
      p('잘 먹었습니다!', 'jal meogeotseumnida!', 'Thank you, that was delicious!', 'ごちそうさまでした!', '我吃好了,谢谢!'),
    ],
  },
  {
    id: 'hear',
    hear: true,
    title: { en: 'What staff may say', ko: '직원이 하는 말', ja: '店員さんの言葉', zh: '店员可能会说' },
    items: [
      p('몇 분이세요?', 'myeot bun-iseyo?', 'How many people?', '何名様ですか?', '几位?'),
      p('주문하시겠어요?', 'jumun hasigesseoyo?', 'Are you ready to order?', 'ご注文はお決まりですか?', '可以点菜了吗?'),
      p('선불이에요', 'seonbul-ieyo', 'Please pay first', '先払いです', '请先付款'),
      p('물은 셀프예요', 'mureun selpeu-yeyo', 'Water is self-service', 'お水はセルフです', '水请自取'),
    ],
  },
];

export const goPhrases: Group[] = [
  {
    id: 'meet',
    title: { en: 'Meeting your tour', ko: '투어 만나기', ja: 'ツアーの集合', zh: '和旅游团会合' },
    items: [
      p('BITE & GO 투어 예약했어요', 'baiteu aen go tueo yeyak haesseoyo', 'I booked a BITE & GO tour', 'BITE & GOのツアーを予約しました', '我预约了BITE & GO的旅游'),
      p('집합 장소가 어디예요?', 'jiphap jangso-ga eodiyeyo?', 'Where is the meeting point?', '集合場所はどこですか?', '集合地点在哪里?'),
      p('몇 시에 출발해요?', 'myeot si-e chulbal haeyo?', 'What time do we leave?', '何時に出発しますか?', '几点出发?'),
      p('몇 시까지 돌아와야 해요?', 'myeot si-kkaji dorawaya haeyo?', 'What time should I be back?', '何時までに戻ればいいですか?', '几点要回来?'),
      p('영어 하시는 분 있어요?', 'yeongeo hasineun bun isseoyo?', 'Does anyone speak English?', '英語を話せる方はいますか?', '有人会说英语吗?'),
    ],
  },
  {
    id: 'sights',
    title: { en: 'Tickets & sights', ko: '매표소·관광지에서', ja: 'チケット・観光地で', zh: '售票处和景点' },
    items: [
      p('표 두 장 주세요', 'pyo du jang juseyo', 'Two tickets, please', 'チケットを2枚ください', '请给我两张票'),
      p('이 줄이 맞아요?', 'i jul-i majayo?', 'Is this the right line?', 'この列で合っていますか?', '是排这个队吗?'),
      p('사진 좀 찍어 주시겠어요?', 'sajin jom jjigeo jusigesseoyo?', 'Could you take a photo of us?', '写真を撮っていただけますか?', '能帮我们拍张照吗?'),
      p('화장실이 어디예요?', 'hwajangsil-i eodiyeyo?', 'Where is the restroom?', 'トイレはどこですか?', '洗手间在哪里?'),
      p('길을 잃었어요. 도와주세요', 'gireul ireosseoyo. dowajuseyo', 'I am lost. Please help me', '道に迷いました。助けてください', '我迷路了,请帮帮我'),
    ],
  },
];

export const stayPhrases: Group[] = [
  {
    id: 'checkin',
    title: { en: 'Check-in & check-out', ko: '체크인·체크아웃', ja: 'チェックイン・アウト', zh: '入住和退房' },
    items: [
      p('체크인하려고요', 'chekeu-in haryeogoyo', 'I would like to check in', 'チェックインをお願いします', '我要办入住'),
      p('이 이름으로 예약했어요', 'i ireum-euro yeyak haesseoyo', 'I have a booking under this name', 'この名前で予約しています', '我用这个名字预订了'),
      p('늦게 체크인해도 돼요?', 'neutge chekeu-in haedo dwaeyo?', 'Is a late check-in OK?', '遅いチェックインでも大丈夫ですか?', '可以晚点入住吗?'),
      p('체크아웃은 몇 시예요?', 'chekeu-aut-eun myeot si-yeyo?', 'What time is check-out?', 'チェックアウトは何時ですか?', '几点退房?'),
      p('짐 좀 맡길 수 있어요?', 'jim jom matgil su isseoyo?', 'Can you keep my luggage?', '荷物を預けられますか?', '可以寄存行李吗?'),
    ],
  },
  {
    id: 'room',
    title: { en: 'In your room', ko: '객실에서', ja: '客室で', zh: '在房间里' },
    items: [
      p('와이파이 비밀번호가 뭐예요?', 'waipai bimilbeonho-ga mwoyeyo?', 'What is the Wi-Fi password?', 'Wi-Fiのパスワードは何ですか?', 'Wi-Fi密码是多少?'),
      p('수건 좀 더 주실 수 있어요?', 'sugeon jom deo jusil su isseoyo?', 'Could I have more towels?', 'タオルをもう少しもらえますか?', '能再给我几条毛巾吗?'),
      p('에어컨이 안 돼요', 'eeokeon-i an dwaeyo', 'The air conditioner is not working', 'エアコンが動きません', '空调坏了'),
      p('방이 너무 추워요', 'bang-i neomu chuwoyo', 'The room is too cold', '部屋が寒すぎます', '房间太冷了'),
      p('택시 좀 불러 주실 수 있어요?', 'taeksi jom bulleo jusil su isseoyo?', 'Could you call me a taxi?', 'タクシーを呼んでもらえますか?', '能帮我叫辆出租车吗?'),
    ],
  },
];

export const ridePhrases: Group[] = [
  {
    id: 'taxi',
    title: { en: 'In a taxi', ko: '택시에서', ja: 'タクシーで', zh: '坐出租车' },
    items: [
      p('여기로 가 주세요', 'yeogiro ga juseyo', 'Please take me here (show the address)', 'ここへ行ってください(住所を見せて)', '请带我去这里(出示地址)'),
      p('얼마나 걸려요?', 'eolmana geollyeoyo?', 'How long will it take?', 'どのくらいかかりますか?', '要多久?'),
      p('여기서 세워 주세요', 'yeogiseo sewo juseyo', 'Please stop here', 'ここで止めてください', '请在这里停车'),
      p('트렁크 좀 열어 주세요', 'teureongkeu jom yeoreo juseyo', 'Please open the trunk', 'トランクを開けてください', '请打开后备箱'),
      p('카드로 계산할게요', 'kadeu-ro gyesan halgeyo', 'I will pay by card', 'カードで払います', '我刷卡'),
      p('영수증 주세요', 'yeongsujeung juseyo', 'Receipt, please', '領収書をください', '请给我收据'),
    ],
  },
  {
    id: 'transit',
    title: { en: 'Bus & train', ko: '버스·기차', ja: 'バス・電車', zh: '公交和火车' },
    items: [
      p('이 버스 대왕암공원 가요?', 'i beoseu daewangam gongwon gayo?', 'Does this bus go to Daewangam Park?', 'このバスは大王岩公園に行きますか?', '这辆公交去大王岩公园吗?'),
      p('어디서 갈아타요?', 'eodiseo garatayo?', 'Where do I transfer?', 'どこで乗り換えますか?', '在哪里换乘?'),
      p('티머니 충전해 주세요', 'timeoni chungjeon hae juseyo', 'Please top up my T-money card', 'T-moneyをチャージしてください', '请帮我给T-money充值'),
      p('다음 역이 어디예요?', 'daeum yeog-i eodiyeyo?', 'What is the next station?', '次の駅はどこですか?', '下一站是哪里?'),
    ],
  },
];

// Taxi cards: a destination in big Korean plus the full sentence for the driver.
export type Dest = { id: string; ko: string; say: string; roman: string; name: T4; note?: T4 };
export const taxiCards: Dest[] = [
  { id: 'ktx-ulsan', ko: 'KTX 울산역', say: 'KTX 울산역으로 가 주세요', roman: 'KTX ulsan-yeog-euro ga juseyo', name: { en: 'KTX Ulsan Station (Tongdosa)', ko: 'KTX 울산역 (통도사)', ja: 'KTX蔚山駅（通度寺）', zh: 'KTX蔚山站（通度寺）' } },
  { id: 'taehwagang-station', ko: '태화강역', say: '태화강역으로 가 주세요', roman: 'taehwagang-yeog-euro ga juseyo', name: { en: 'Taehwagang Station (Donghae Line)', ko: '태화강역 (동해선)', ja: '太和江駅（東海線）', zh: '太和江站（东海线）' } },
  { id: 'ulsan-airport', ko: '울산공항', say: '울산공항으로 가 주세요', roman: 'ulsan gonghang-euro ga juseyo', name: { en: 'Ulsan Airport', ko: '울산공항', ja: '蔚山空港', zh: '蔚山机场' } },
  { id: 'samsan', ko: '삼산동 롯데백화점', say: '삼산동 롯데백화점 앞으로 가 주세요', roman: 'samsan-dong lotte baekhwajeom ap-euro ga juseyo', name: { en: 'Samsan (Lotte Department Store)', ko: '삼산동 롯데백화점', ja: '三山洞ロッテ百貨店', zh: '三山洞乐天百货' } },
  { id: 'taehwagang-garden', ko: '태화강 국가정원', say: '태화강 국가정원으로 가 주세요', roman: 'taehwagang gukgajeongwon-euro ga juseyo', name: { en: 'Taehwagang National Garden', ko: '태화강 국가정원', ja: '太和江国家庭園', zh: '太和江国家庭园' } },
  { id: 'daewangam', ko: '대왕암공원', say: '대왕암공원 주차장으로 가 주세요', roman: 'daewangam gongwon juchajang-euro ga juseyo', name: { en: 'Daewangam Park', ko: '대왕암공원', ja: '大王岩公園', zh: '大王岩公园' } },
  { id: 'jangsaengpo', ko: '장생포 고래박물관', say: '장생포 고래박물관으로 가 주세요', roman: 'jangsaengpo gorae bangmulgwan-euro ga juseyo', name: { en: 'Jangsaengpo Whale Museum', ko: '장생포 고래박물관', ja: '長生浦クジラ博物館', zh: '长生浦鲸鱼博物馆' } },
  { id: 'seongnam', ko: '성남동 젊음의거리', say: '성남동 젊음의거리로 가 주세요', roman: 'seongnam-dong jeolmeumui geori-ro ga juseyo', name: { en: 'Seongnam-dong (old downtown, night market)', ko: '성남동 젊음의거리 (야시장)', ja: '城南洞・若者通り（夜市）', zh: '城南洞青春街（夜市）' } },
  { id: 'ganjeolgot', ko: '간절곶', say: '간절곶으로 가 주세요', roman: 'ganjeolgot-euro ga juseyo', name: { en: 'Ganjeolgot Cape', ko: '간절곶', ja: '艮絶串', zh: '艮绝串' }, note: { en: 'About 40 min from Samsan. Ask the driver to wait, or check the bus back before you go.', ko: '삼산에서 약 40분. 기사님께 대기를 부탁하거나 돌아올 버스를 미리 확인하세요.', ja: '三山から約40分。運転手に待機を頼むか、帰りのバスを事前に確認を。', zh: '从三山约40分钟。可请司机等候，或提前查好回程公交。' } },
  { id: 'eonyang', ko: '언양불고기 거리', say: '언양 불고기 거리로 가 주세요', roman: 'eonyang bulgogi geori-ro ga juseyo', name: { en: 'Eonyang Bulgogi Street', ko: '언양불고기 특구', ja: '彦陽プルコギ通り', zh: '彦阳烤肉街' } },
];
