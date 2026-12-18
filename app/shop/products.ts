// Ulsan travel mini shop: Ulsan gift sets, a foreigner shopping helper, and pre-arrival essentials.
// Business rule (Shin, 2026-12): no affiliate links. Shin signs direct contracts with local sellers.
// Every product below is a CANDIDATE: no seller has signed yet, prices are planning estimates,
// and checkout is a test (mock) payment. Flip `partner: true` only after a contract is signed.
// Research (2026-12-18): Ulsan City "Ulsan Goods Store" at Ulsan Museum, Ulsan Petroglyph Museum and the
// Taehwagang National Garden info centre sells the city's souvenir-contest items (petroglyph keyrings,
// magnets, badges, mugs, whale spoon rests, Whale Village soju glasses, Bangudae coffee drip bags,
// Ulsan tourism soap) — heraldk.com 2025-07-31, asiae.co.kr 2025-12-26.
import type { T4 } from '../tx';

const t = (en: string, ko: string, ja: string, zh: string): T4 => ({ en, ko, ja, zh });

export type Kind = 'gift' | 'help' | 'pre';
export type Product = {
  id: string;
  kind: Kind;
  icon: string;
  img: string; // Unsplash photo id (mood image, not the real product)
  name: T4;
  ko: string; // Korean name to show staff
  sum: T4;
  price: number; // KRW. gift/pre: planned selling price. help: typical shop price (low end)
  priceTo?: number; // help items: typical price range upper end
  unit: T4;
  includes?: T4[];
  where: T4; // pickup point (gift/pre) or where to buy (help)
  seller: T4; // candidate seller, not a partner yet
  allergy: T4;
  keep: T4; // storage / carry-home tips
  ask?: { ko: string; tr: T4 }; // phrase to show staff (helper)
  partner: boolean; // true only after a signed contract
  sell: boolean; // can be reserved here (test checkout)
  link?: string; // sold through another BITE & GO page instead
  pickups?: T4[];
};

const noFood = t('Not a food item.', '식품이 아니에요.', '食品ではありません。', '非食品。');
const info = t('Info only', '정보 안내', '情報のみ', '仅信息');
const goodsStores = [
  t('Taehwagang National Garden info centre (Jung-gu)', '태화강국가정원 안내센터 (중구)', '太和江国家庭園案内センター(中区)', '太和江国家庭园游客中心(中区)'),
  t('Ulsan Museum (Nam-gu, near Ulsan Grand Park)', '울산박물관 (남구, 울산대공원 옆)', '蔚山博物館(南区、蔚山大公園そば)', '蔚山博物馆(南区,蔚山大公园旁)'),
  t('KTX Ulsan Station area', 'KTX 울산역 인근', 'KTX蔚山駅周辺', 'KTX蔚山站附近'),
];
const whalePickups = [
  t('Jangsaengpo Whale Culture Village area (Nam-gu)', '장생포 고래문화마을 인근 (남구)', '長生浦クジラ文化村周辺(南区)', '长生浦鲸鱼文化村附近(南区)'),
  goodsStores[0],
  goodsStores[2],
];
const arrival = [
  t('KTX Ulsan Station', 'KTX 울산역', 'KTX蔚山駅', 'KTX蔚山站'),
  t('Ulsan Airport (domestic)', '울산공항 (국내선)', '蔚山空港(国内線)', '蔚山机场(国内航线)'),
  t('Gimhae Int’l Airport, arrivals hall', '김해국제공항 국제선 입국장', '金海国際空港・国際線到着ロビー', '金海国际机场国际到达大厅'),
];

export const products: Product[] = [
  // ---------- Ulsan gift sets (reserve → pick up) ----------
  {
    id: 'ulsan-gift-trio', kind: 'gift', icon: '🎁', img: 'photo-1647221598398-934ed5cb0e4f',
    name: t('Ulsan gift bundle: petroglyph keyring + whale item + snack', '울산 선물 묶음: 암각화 키링 + 고래 소품 + 포장 간식', '蔚山ギフトセット:岩刻画キーリング+クジラ雑貨+お菓子', '蔚山礼物套装:岩画钥匙扣+鲸鱼小物+包装零食'),
    ko: '울산 선물 묶음 (암각화 키링·고래 소품·간식)',
    sum: t('Our best-value set: a Bangucheon petroglyph keyring, one Jangsaengpo whale design item and a wrapped Ulsan snack, packed in one gift box for the trip home.', '반구천 암각화 키링, 장생포 고래 소품 1개, 포장된 울산 간식을 선물 상자 하나에 담은 가장 실속 있는 묶음이에요. 귀국길에 바로 들고 가세요.', '盤亀川岩刻画のキーリング、長生浦クジラ雑貨1点、包装済みの蔚山のお菓子をひとつのギフトボックスに。帰りにそのまま持って行けます。', '一个礼盒装入盘龟川岩画钥匙扣、一件长生浦鲸鱼小物和一份包装好的蔚山零食,回国直接带走。'),
    price: 39000, unit: t('1 gift box', '선물 상자 1개', 'ギフトボックス1個', '礼盒1个'),
    includes: [
      t('Bangucheon petroglyph keyring (UNESCO World Heritage since 2025)', '반구천 암각화 키링 (2025년 유네스코 세계유산)', '盤亀川岩刻画キーリング(2025年ユネスコ世界遺産)', '盘龟川岩画钥匙扣(2025年列入联合国教科文组织世界遗产)'),
      t('1 whale design item (spoon rest, magnet or postcard set)', '고래 디자인 소품 1개 (수저받침·마그넷·엽서 세트 중)', 'クジラデザイン雑貨1点(箸置き・マグネット・ポストカードから)', '鲸鱼设计小物1件(筷架/冰箱贴/明信片任选)'),
      t('1 wrapped Ulsan snack', '포장된 울산 간식 1개', '包装済みの蔚山のお菓子1点', '包装好的蔚山零食1份'),
      t('Gift box + bag, card in your language', '선물 상자·쇼핑백, 내 언어 카드', 'ギフトボックス・袋、各言語カード', '礼盒+手提袋,附您语言的卡片'),
    ],
    where: t('Pick up at Taehwagang National Garden, Ulsan Museum or KTX Ulsan Station', '태화강국가정원·울산박물관·KTX 울산역 인근에서 수령', '太和江国家庭園・蔚山博物館・KTX蔚山駅周辺で受け取り', '在太和江国家庭园、蔚山博物馆或KTX蔚山站附近取货'),
    seller: t('Candidate: Ulsan Goods Store and Jangsaengpo souvenir shops (talks not started)', '후보: 울산 굿즈 스토어·장생포 기념품 매장 (협의 전)', '候補:蔚山グッズストア・長生浦のお土産店(協議前)', '候选:蔚山周边商店、长生浦纪念品店(尚未洽谈)'),
    allergy: t('Snack may contain wheat, egg, milk, soy or nuts. The label is in Korean; ask us for a translation.', '간식에 밀·달걀·우유·대두·견과류가 들어 있을 수 있어요. 성분표는 한국어라 번역을 요청하세요.', 'お菓子に小麦・卵・乳・大豆・ナッツが含まれる場合があります。表示は韓国語なので翻訳をご依頼ください。', '零食可能含小麦、鸡蛋、牛奶、大豆或坚果。标签为韩文,可请我们翻译。'),
    keep: t('Room temperature. Everything fits in cabin baggage.', '실온 보관. 모두 기내 수하물로 가져갈 수 있어요.', '常温保存。すべて機内持ち込みできます。', '常温保存,均可随身登机。'),
    partner: false, sell: true, pickups: goodsStores,
  },
  {
    id: 'petroglyph-goods-set', kind: 'gift', icon: '🦌', img: 'photo-1659844786614-31ddc78d1840',
    name: t('Bangucheon petroglyph goods set', '반구천 암각화 굿즈 세트', '盤亀川岩刻画グッズセット', '盘龟川岩画周边套装'),
    ko: '반구천 암각화 굿즈 세트 (키링·마그넷·배지)',
    sum: t('Whales, deer and hunters carved 7,000 years ago, now on a keyring, a magnet and a badge. Ulsan’s newest World Heritage site in your pocket.', '7천 년 전 새겨진 고래·사슴·사냥꾼 그림을 키링, 마그넷, 배지로. 울산의 새 세계유산을 주머니에 넣어 가세요.', '7千年前に刻まれたクジラ・シカ・狩人をキーリング・マグネット・バッジに。蔚山の新しい世界遺産をポケットに。', '7000年前刻下的鲸鱼、鹿和猎人图案,做成钥匙扣、冰箱贴和徽章。把蔚山最新的世界遗产装进口袋。'),
    price: 25000, unit: t('1 set (3 items)', '1세트 (3종)', '1セット(3点)', '1套(3件)'),
    includes: [
      t('Petroglyph keyring', '암각화 키링', '岩刻画キーリング', '岩画钥匙扣'),
      t('Petroglyph magnet', '암각화 마그넷', '岩刻画マグネット', '岩画冰箱贴'),
      t('Petroglyph badge', '암각화 배지', '岩刻画バッジ', '岩画徽章'),
      t('Short story card in your language', '내 언어 해설 카드', '各言語の解説カード', '您语言的简介卡'),
    ],
    where: t('Pick up at an Ulsan Goods Store or KTX Ulsan Station', '울산 굿즈 스토어 또는 KTX 울산역 인근에서 수령', '蔚山グッズストアまたはKTX蔚山駅周辺で受け取り', '在蔚山周边商店或KTX蔚山站附近取货'),
    seller: t('Candidate: Ulsan Goods Store (Ulsan Museum, Petroglyph Museum, Taehwagang garden; talks not started)', '후보: 울산 굿즈 스토어 (울산박물관·암각화박물관·태화강국가정원, 협의 전)', '候補:蔚山グッズストア(蔚山博物館・岩刻画博物館・太和江庭園、協議前)', '候选:蔚山周边商店(蔚山博物馆、岩画博物馆、太和江庭园,尚未洽谈)'),
    allergy: noFood,
    keep: t('Light and flat; fits in any bag.', '가볍고 납작해서 어느 가방에나 들어가요.', '軽くて薄いのでどのバッグにも入ります。', '轻薄,任何包都放得下。'),
    partner: false, sell: true, pickups: goodsStores,
  },
  {
    id: 'whale-table-set', kind: 'gift', icon: '🐋', img: 'photo-1568430462989-44163eb1752f',
    name: t('Jangsaengpo whale table set', '장생포 고래 테이블 세트', '長生浦クジラのテーブルセット', '长生浦鲸鱼餐桌套装'),
    ko: '장생포 고래 테이블 세트 (수저받침·소주잔)',
    sum: t('Whale spoon rests and Whale Village soju glasses from Jangsaengpo, Korea’s old whaling port turned whale-culture village. A gift people actually use.', '옛 포경 항구에서 고래문화마을이 된 장생포의 고래 수저받침과 고래마을 소주잔. 받는 사람이 실제로 쓰는 선물이에요.', 'かつての捕鯨港からクジラ文化村になった長生浦の、クジラ箸置きとクジラ村の焼酎グラス。実際に使えるお土産です。', '长生浦从昔日捕鲸港变成鲸鱼文化村,这里的鲸鱼筷架和鲸鱼村烧酒杯,是真正会被用上的礼物。'),
    price: 29000, unit: t('1 boxed set', '상자 1세트', '箱入り1セット', '盒装1套'),
    includes: [
      t('2 whale spoon rests', '고래 수저받침 2개', 'クジラ箸置き2個', '鲸鱼筷架2个'),
      t('2 Whale Village soju glasses', '고래마을 소주잔 2개', 'クジラ村の焼酎グラス2個', '鲸鱼村烧酒杯2个'),
      t('Padded gift box', '완충 포장 선물 상자', '緩衝材入りギフトボックス', '带缓冲的礼盒'),
    ],
    where: t('Pick up near Jangsaengpo Whale Culture Village, Taehwagang garden or KTX Ulsan Station', '장생포 고래문화마을·태화강국가정원·KTX 울산역 인근에서 수령', '長生浦クジラ文化村・太和江庭園・KTX蔚山駅周辺で受け取り', '在长生浦鲸鱼文化村、太和江庭园或KTX蔚山站附近取货'),
    seller: t('Candidate: Jangsaengpo souvenir shops and Ulsan Goods Store (talks not started)', '후보: 장생포 기념품 매장·울산 굿즈 스토어 (협의 전)', '候補:長生浦のお土産店・蔚山グッズストア(協議前)', '候选:长生浦纪念品店、蔚山周边商店(尚未洽谈)'),
    allergy: noFood,
    keep: t('Ceramic and glass: keep it in the padded box, ideally in cabin baggage.', '도자기·유리라 완충 상자째 기내 수하물로 가져가는 게 좋아요.', '陶磁器・ガラスなので緩衝箱のまま機内持ち込みがおすすめ。', '陶瓷和玻璃,建议连同缓冲盒随身携带。'),
    partner: false, sell: true, pickups: whalePickups,
  },
  {
    id: 'bangudae-coffee-soap', kind: 'gift', icon: '☕', img: 'photo-1696534375967-d14c87272132',
    name: t('Bangudae coffee drip bags + Ulsan soap', '반구대 커피 드립백 + 울산 관광비누', '盤亀台コーヒードリップバッグ+蔚山の石けん', '盘龟台挂耳咖啡+蔚山香皂'),
    ko: '반구대 커피 드립백 + 울산 관광비누',
    sum: t('A light, flight-friendly set: Bangudae drip-bag coffee and a soap stamped with Ulsan landmarks. Good for colleagues and friends.', '가볍고 비행기에 들고 타기 좋은 세트. 반구대 드립백 커피와 울산 명소가 새겨진 관광비누. 동료·친구 선물로 좋아요.', '軽くて機内に持ち込みやすいセット。盤亀台ドリップコーヒーと蔚山の名所を刻んだ石けん。同僚や友人へのお土産に。', '轻便好带的套装:盘龟台挂耳咖啡和印有蔚山名胜的香皂,适合送同事朋友。'),
    price: 19000, unit: t('1 set', '1세트', '1セット', '1套'),
    includes: [
      t('5 Bangudae drip-bag coffees', '반구대 드립백 커피 5개', '盤亀台ドリップコーヒー5袋', '盘龟台挂耳咖啡5包'),
      t('1 Ulsan tourism soap', '울산 관광비누 1개', '蔚山観光石けん1個', '蔚山旅游香皂1块'),
      t('Paper gift bag', '종이 선물 봉투', '紙のギフトバッグ', '纸质礼品袋'),
    ],
    where: t('Pick up at Taehwagang National Garden, Ulsan Museum or KTX Ulsan Station', '태화강국가정원·울산박물관·KTX 울산역 인근에서 수령', '太和江国家庭園・蔚山博物館・KTX蔚山駅周辺で受け取り', '在太和江国家庭园、蔚山博物馆或KTX蔚山站附近取货'),
    seller: t('Candidate: Ulsan Goods Store (talks not started)', '후보: 울산 굿즈 스토어 (협의 전)', '候補:蔚山グッズストア(協議前)', '候选:蔚山周边商店(尚未洽谈)'),
    allergy: t('Coffee contains caffeine. Soap has fragrance; check the label if your skin is sensitive.', '커피에 카페인이 있어요. 비누에 향료가 있으니 민감성 피부라면 성분을 확인하세요.', 'コーヒーにはカフェインが含まれます。石けんは香料入りなので敏感肌の方は成分を確認。', '咖啡含咖啡因。香皂含香料,敏感肌请查看成分。'),
    keep: t('Room temperature, keep dry. Fits in cabin baggage.', '실온, 습기 없는 곳에 보관. 기내 수하물 가능.', '常温・湿気を避けて保存。機内持ち込み可。', '常温防潮保存,可随身登机。'),
    partner: false, sell: true, pickups: goodsStores,
  },

  // ---------- Shopping helper (info only) ----------
  {
    id: 'help-bulgogi', kind: 'help', icon: '🥩', img: 'photo-1773903447504-7408156f5502',
    name: t('Eonyang bulgogi', '언양불고기', '彦陽プルコギ', '彦阳烤肉'),
    ko: '언양불고기',
    sum: t('Ulsan’s signature dish: thin seasoned beef grilled flat on a wire rack over charcoal, drier and smokier than Seoul-style bulgogi. Eat it in Eonyang or Samsan.', '울산 대표 향토음식. 얇게 저민 양념 쇠고기를 석쇠에 펴서 숯불에 구워, 국물 많은 서울식보다 불향이 진해요. 언양·삼산에서 드세요.', '蔚山を代表する郷土料理。薄切りの味付け牛肉を網に広げて炭火で焼き、汁気の多いソウル式より香ばしい。彦陽や三山で。', '蔚山代表乡土菜:薄切调味牛肉铺在铁网上炭烤,比汤多的首尔式更有炭香。可在彦阳或三山品尝。'),
    price: 20000, priceTo: 35000, unit: t('per serving at a restaurant', '식당 1인분', '飲食店1人前', '餐厅每份'),
    where: t('Eonyang bulgogi street (Ulju-gun) and Samsan (Nam-gu). Some restaurants sell frozen take-home packs.', '언양불고기 거리 (울주군), 삼산동 (남구). 일부 식당은 냉동 포장팩도 팔아요.', '彦陽プルコギ通り(蔚州郡)、三山洞(南区)。冷凍持ち帰りパックを売る店も。', '彦阳烤肉街(蔚州郡)、三山洞(南区)。部分餐厅出售冷冻外带包。'),
    seller: info,
    allergy: t('Marinade has soy (with wheat), sesame and sometimes pear and garlic.', '양념에 간장(밀 포함)·참깨, 때로 배·마늘이 들어가요.', 'タレに醤油(小麦含む)・ごま、梨やにんにくが入ることも。', '腌料含酱油(含小麦)、芝麻,有时含梨和大蒜。'),
    keep: t('Most countries ban meat imports. Eat it in Korea; take-home packs are for travel inside Korea only.', '대부분 나라가 육류 반입을 금지해요. 한국에서 드시고, 포장팩은 국내 이동용으로만.', 'ほとんどの国で肉類の持ち込みは禁止。韓国で食べて、持ち帰りパックは国内移動用に。', '多数国家禁止携带肉类入境。请在韩国享用,外带包仅限国内旅行。'),
    ask: { ko: '언양불고기 2인분 주세요. 포장도 돼요?', tr: t('Eonyang bulgogi for two, please. Can I get it to go?', '언양불고기 2인분 주세요. 포장도 돼요?', '彦陽プルコギを2人前ください。持ち帰りもできますか?', '请给我两人份彦阳烤肉。可以打包吗?') },
    partner: false, sell: false,
  },
  {
    id: 'help-miyeok', kind: 'help', icon: '🌿', img: 'photo-1609501676725-7186f017a4b7',
    name: t('Ulsan dried sea mustard (dol-miyeok)', '울산 돌미역 (건미역)', '蔚山の岩ワカメ(乾燥)', '蔚山石海带(干)'),
    ko: '울산 돌미역',
    sum: t('Hand-picked rock seaweed from the Jujeon, Jeongja and Gangdong coast, the base of Korean birthday soup. Dried, light and easy to pack.', '주전·정자·강동 바닷가 바위에서 손으로 딴 돌미역. 생일 미역국 재료예요. 말려서 가볍고 챙기기 쉬워요.', '朱田・亭子・江東の海岸で手摘みした岩ワカメ。韓国の誕生日スープの材料。乾燥で軽く、持ち運びやすい。', '朱田、亭子、江东海岸礁石上手工采摘的石海带,是韩国生日海带汤的食材。晒干后轻便好带。'),
    price: 10000, priceTo: 40000, unit: t('per pack', '1봉', '1袋', '每包'),
    where: t('Ulsan Jungang Market (Seongnam-dong), Jeongja and Jujeon harbour stalls, big supermarkets', '울산중앙전통시장 (성남동), 정자·주전 항구 노점, 대형마트', '蔚山中央伝統市場(城南洞)、亭子・朱田の港の露店、大型スーパー', '蔚山中央传统市场(城南洞)、亭子和朱田港口摊位、大型超市'),
    seller: info,
    allergy: t('Seaweed; high in iodine.', '해조류, 요오드 함량이 높아요.', '海藻。ヨウ素が多い。', '海藻,碘含量高。'),
    keep: t('Dry, room temperature. Dried seaweed is allowed into most countries, but declare it if asked.', '건조·실온 보관. 대부분 나라에 반입 가능하지만 물어보면 신고하세요.', '乾燥・常温。ほとんどの国に持ち込めますが、聞かれたら申告を。', '干燥常温保存。多数国家允许携带干海带,如被询问请申报。'),
    ask: { ko: '울산 돌미역 맞아요? 선물용 포장 있어요?', tr: t('Is this Ulsan rock seaweed? Do you have gift packaging?', '울산 돌미역 맞아요? 선물용 포장 있어요?', '蔚山の岩ワカメですか?ギフト包装はありますか?', '这是蔚山石海带吗?有礼品包装吗?') },
    partner: false, sell: false,
  },
  {
    id: 'help-pear', kind: 'help', icon: '🍐', img: 'photo-1591086634364-4fab6528f8dd',
    name: t('Ulsan pears (Seosaeng)', '울산 배 (서생배)', '蔚山の梨(西生)', '蔚山梨(西生)'),
    ko: '울산 배',
    sum: t('Big, crisp Korean pears from Seosaeng and other Ulju farms, in season from September to November and sold in gift boxes for Chuseok.', '서생 등 울주 농가의 크고 아삭한 배. 9~11월이 제철이고 추석엔 선물 상자로 많이 팔려요.', '西生など蔚州の農家の大きくてシャキシャキした梨。旬は9〜11月、秋夕にはギフト箱で売られます。', '西生等蔚州农场的大个脆梨,9–11月当季,中秋节以礼盒热卖。'),
    price: 30000, priceTo: 70000, unit: t('per gift box (5–9 pears)', '선물 상자 (5~9개)', 'ギフト箱(5〜9個)', '礼盒(5–9个)'),
    where: t('Ulsan Jungang Market, Taehwa Market, Lotte and Hyundai department stores (Samsan)', '울산중앙전통시장, 태화시장, 롯데·현대백화점 (삼산)', '蔚山中央伝統市場、太和市場、ロッテ・現代百貨店(三山)', '蔚山中央传统市场、太和市场、乐天和现代百货(三山)'),
    seller: info,
    allergy: t('Fresh fruit; rare pear allergy.', '생과일. 드물게 배 알레르기가 있어요.', '生の果物。まれに梨アレルギーあり。', '新鲜水果,少数人对梨过敏。'),
    keep: t('Fresh fruit usually can’t enter other countries. Enjoy it in Korea or send it to friends here.', '생과일은 대부분 해외 반입이 안 돼요. 한국에서 드시거나 국내 지인에게 보내세요.', '生の果物はほとんど海外に持ち込めません。韓国で食べるか国内の知人へ。', '新鲜水果通常不能带出境,请在韩国享用或寄给国内朋友。'),
    ask: { ko: '울산 배 선물 상자로 택배 보낼 수 있어요?', tr: t('Can you ship a gift box of Ulsan pears?', '울산 배 선물 상자로 택배 보낼 수 있어요?', '蔚山の梨をギフト箱で配送できますか?', '可以把蔚山梨礼盒寄出吗?') },
    partner: false, sell: false,
  },
  {
    id: 'help-onggi', kind: 'help', icon: '🏺', img: 'photo-1604922849831-da62a9fe70be',
    name: t('Oegosan onggi pottery', '외고산 옹기', '外古山オンギ(甕器)', '外古山瓮器'),
    ko: '옹기',
    sum: t('Breathable earthenware from Korea’s largest onggi village in Onyang. Small pots, cups and dishes make sturdy, very Korean gifts.', '온양 외고산 옹기마을, 국내 최대 옹기 산지의 숨 쉬는 그릇. 작은 단지·컵·접시가 튼튼하고 한국다운 선물이에요.', '温陽の外古山オンギ村は韓国最大の甕器の産地。小さな壺・カップ・皿は丈夫で韓国らしいお土産。', '温阳外古山瓮器村是韩国最大的瓮器产地。小罐、杯子和碟子结实又有韩国味。'),
    price: 10000, priceTo: 100000, unit: t('per piece', '1점', '1点', '每件'),
    where: t('Oegosan Onggi Village shops (Onyang-eup, Ulju-gun)', '외고산 옹기마을 매장 (울주군 온양읍)', '外古山オンギ村の店(蔚州郡温陽邑)', '外古山瓮器村商店(蔚州郡温阳邑)'),
    seller: info,
    allergy: noFood,
    keep: t('Heavy and fragile: ask for bubble wrap and a box. Big pieces can be shipped.', '무겁고 깨지기 쉬워요. 뽁뽁이·상자 포장을 요청하고, 큰 건 배송을 부탁하세요.', '重くて割れやすいので緩衝材と箱を。大きい物は配送も。', '又重又易碎,请要求气泡膜和纸箱,大件可邮寄。'),
    ask: { ko: '비행기에 가져갈 거예요. 깨지지 않게 포장해 주세요.', tr: t('I’m taking it on a plane. Please pack it so it won’t break.', '비행기에 가져갈 거예요. 깨지지 않게 포장해 주세요.', '飛行機で持って帰ります。割れないように包んでください。', '我要带上飞机,请包好别碎。') },
    partner: false, sell: false,
  },
  {
    id: 'help-kbeauty', kind: 'help', icon: '🧴', img: 'photo-1741896136113-c33a4fded0b5',
    name: t('K-beauty skincare (tax-free)', 'K-뷰티 화장품 (택스리펀)', 'Kビューティー化粧品(免税)', '韩国美妆护肤(退税)'),
    ko: '화장품', sum: t('Sheet masks, sunscreen, toner pads. Samsan and Seongnam-dong have the big chains, and department stores handle tax refunds.', '마스크팩·선크림·토너패드. 삼산·성남동에 대형 매장이 모여 있고, 백화점에서 택스리펀이 돼요.', 'シートマスク・日焼け止め・トナーパッド。三山・城南洞に大型店が集まり、百貨店で免税手続きができます。', '面膜、防晒、化妆棉片。三山和城南洞大型店集中,百货商场可办退税。'),
    price: 1000, priceTo: 30000, unit: t('per item', '1개', '1個', '每件'),
    where: t('Samsan (Hyundai & Lotte department stores), Seongnam-dong old downtown', '삼산동 (현대·롯데백화점), 성남동 원도심', '三山洞(現代・ロッテ百貨店)、城南洞の旧市街', '三山洞(现代、乐天百货)、城南洞老城区'),
    seller: info,
    allergy: t('Check ingredients for fragrance, alcohol, nuts or snail mucin if you have sensitive skin.', '민감성 피부라면 향료·알코올·견과·달팽이 점액 성분을 확인하세요.', '敏感肌なら香料・アルコール・ナッツ・カタツムリ成分を確認。', '敏感肌请检查香料、酒精、坚果、蜗牛黏液成分。'),
    keep: t('Liquids over 100 ml go in checked luggage. Bring your passport for the tax refund.', '100ml 넘는 액체는 위탁 수하물로. 택스리펀엔 여권이 필요해요.', '100mlを超える液体は預け荷物へ。免税にはパスポートが必要。', '超过100毫升的液体请托运。退税需要护照。'),
    ask: { ko: '지성 피부에 좋은 선크림 추천해 주세요. 택스리펀 돼요?', tr: t('Can you recommend a sunscreen for oily skin? Is tax refund available?', '지성 피부에 좋은 선크림 추천해 주세요. 택스리펀 돼요?', '脂性肌向けの日焼け止めを教えてください。免税できますか?', '请推荐适合油性皮肤的防晒,可以退税吗?') },
    partner: false, sell: false,
  },

  // ---------- Pre-arrival essentials ----------
  {
    id: 'korea-esim', kind: 'pre', icon: '📶', img: 'photo-1761198935322-1e8aa8da36cc',
    name: t('Korea eSIM: unlimited data + Korean number', '한국 eSIM: 데이터 무제한 + 한국 번호', '韓国eSIM:データ無制限+韓国番号', '韩国eSIM:无限流量+韩国号码'),
    ko: '한국 eSIM (데이터 무제한)',
    sum: t('Install before you fly, switch on when you land. Includes a Korean 010 number so taxis, restaurants and delivery apps in Ulsan can call or text you.', '출발 전에 설치하고 도착 후 켜면 끝. 010 한국 번호가 있어서 울산의 택시·식당·배달앱 연락을 받을 수 있어요.', '出発前にインストール、到着後にオン。韓国の010番号付きで、蔚山のタクシー・飲食店・配達アプリからの連絡も受けられます。', '出发前安装,抵达后开启。附韩国010号码,蔚山的出租车、餐厅、外卖App都能联系到您。'),
    price: 25000, unit: t('5 days (planned price)', '5일 (예정가)', '5日間(予定価格)', '5天(预定价格)'),
    includes: [
      t('High-speed data, then unlimited at reduced speed', '고속 데이터 후 속도 제한 무제한', '高速データ、その後は速度制限付き無制限', '高速流量用完后降速无限'),
      t('Korean 010 number for incoming calls/texts', '수신용 한국 010 번호', '着信用の韓国010番号', '可接听的韩国010号码'),
      t('QR install guide in your language', '내 언어 QR 설치 가이드', '各言語のQRインストールガイド', '您语言的二维码安装指南'),
    ],
    where: t('QR by e-mail; carrier help desks at Gimhae and Incheon airports', '이메일로 QR 발송, 김해·인천공항 통신사 데스크 지원', 'メールでQR送付、金海・仁川空港の通信会社デスクでサポート', '邮件发送二维码,金海和仁川机场运营商服务台协助'),
    seller: t('Candidate: Korean mobile carriers with airport booths (talks not started)', '후보: 공항에 부스가 있는 국내 통신사 (협의 전)', '候補:空港にブースがある韓国の通信会社(協議前)', '候选:在机场设柜台的韩国运营商(尚未洽谈)'),
    allergy: noFood,
    keep: t('Phone must be unlocked and eSIM-ready. An eSIM can be installed only once.', '자급제(언락)·eSIM 지원 폰이어야 해요. eSIM은 한 번만 설치할 수 있어요.', 'SIMフリーかつeSIM対応端末が必要。eSIMのインストールは1回のみ。', '手机须无锁并支持eSIM,eSIM只能安装一次。'),
    partner: false, sell: true, pickups: [t('QR by e-mail (no pickup)', '이메일 QR (수령 불필요)', 'メールでQR(受け取り不要)', '邮件二维码(无需取货)')],
  },
  {
    id: 'tmoney-card', kind: 'pre', icon: '💳', img: 'photo-1544011527-fcef363fb7ac',
    name: t('Transport card, ₩10,000 preloaded', '교통카드 (₩10,000 충전)', '交通カード(₩10,000チャージ済み)', '交通卡(已充值₩10,000)'),
    ko: '교통카드 (1만원 충전)',
    sum: t('Ulsan has no subway, so buses are how you get around. This tap-on card works on Ulsan buses, most taxis and transport anywhere in Korea, ready when you arrive.', '울산엔 지하철이 없어서 버스로 다녀요. 울산 버스·대부분 택시·전국 교통수단에서 쓰는 카드를 도착하면 바로 받아요.', '蔚山には地下鉄がないので移動はバス。蔚山のバス・ほとんどのタクシー・全国の交通機関で使えるカードを到着後すぐ受け取り。', '蔚山没有地铁,出行靠公交。这张卡可刷蔚山公交、大部分出租车及全国交通,一到就能领取。'),
    price: 15000, unit: t('card + ₩10,000 balance (planned price)', '카드 + 충전 ₩10,000 (예정가)', 'カード+残高₩10,000(予定価格)', '卡+余额₩10,000(预定价格)'),
    where: t('Pick up at KTX Ulsan Station, Ulsan Airport or Gimhae Airport arrivals', 'KTX 울산역, 울산공항, 김해공항 입국장에서 수령', 'KTX蔚山駅・蔚山空港・金海空港到着ロビーで受け取り', '在KTX蔚山站、蔚山机场或金海机场到达厅领取'),
    seller: t('Candidate: transport-card issuers and station/airport convenience stores (talks not started)', '후보: 교통카드 발행사·역/공항 편의점 (협의 전)', '候補:交通カード発行会社・駅/空港のコンビニ(協議前)', '候选:交通卡发行商、车站/机场便利店(尚未洽谈)'),
    allergy: noFood,
    keep: t('Top up with cash at any convenience store. Tap again when you get off the bus so transfers count.', '편의점에서 현금 충전. 환승 할인을 받으려면 내릴 때도 카드를 찍으세요.', 'コンビニで現金チャージ。乗り換え割引のため降車時もタッチを。', '可在便利店现金充值。下车时也要刷卡才能享受换乘优惠。'),
    partner: false, sell: true, pickups: arrival,
  },
];

export const productById = (id: string) => products.find((p) => p.id === id);
export const MAX_QTY = 10;
