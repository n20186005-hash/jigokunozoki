import { coastalPlaces } from './coastal-places';
import type { Locale } from '../i18n';
import type { bosoGuides } from './boso-guides';

type Guide = (typeof bosoGuides)[number];
type Localized = Record<Locale, string>;

export const regionNames = {
  futtsu: { ja: '金谷・富津・鹿野山', en: 'Kanaya, Futtsu and Mount Kano', zh: '金谷、富津與鹿野山' },
  kyonan: { ja: '保田・鋸南', en: 'Hota and Kyonan', zh: '保田與鋸南' },
  minamiboso: { ja: '富浦・南房総', en: 'Tomiura and Minamiboso', zh: '富浦與南房總' },
  tateyama: { ja: '船形・館山', en: 'Funakata and Tateyama', zh: '船形與館山' },
  kamogawa: { ja: '鴨川・小湊（日帰り）', en: 'Kamogawa and Kominato day trips', zh: '鴨川與小湊一日遊' },
} satisfies Record<Guide['region'], Localized>;

const operators: Partial<Record<Guide['slug'], Localized>> = {
  'nagoji-temple': { ja: '那古寺', en: 'Nago-ji Temple', zh: '那古寺' },
  'nokogiriyama-museum-of-art': { ja: '公益財団法人 鋸山美術館', en: 'Nokogiriyama Museum of Art Foundation', zh: '公益財團法人鋸山美術館' },
  'mother-farm': { ja: '株式会社マザー牧場', en: 'Mother Farm Co., Ltd.', zh: '母親牧場股份有限公司' },
  'oyama-senmaida': { ja: 'NPO法人 大山千枚田保存会（体験案内）', en: 'Oyama Senmaida Preservation Society (visitor activities)', zh: '大山千枚田保存會（遊客體驗）' },
  'tateyama-castle': { ja: '館山市立博物館（城内展示）', en: 'Tateyama City Museum (castle exhibits)', zh: '館山市立博物館（城內展覽）' },
  'nojimasaki-lighthouse': { ja: '公益社団法人 燈光会（参観案内）', en: 'Tokokai (lighthouse visits)', zh: '公益社團法人燈光會（燈塔參觀）' },
};

const visitorDetails: Partial<Record<Guide['slug'], { hours: Localized; fee?: Localized }>> = {
  'nagoji-temple': {
    hours: { ja: '9:00–16:00。行事による変更あり。', en: '09:00–16:00. Hours may change for temple events.', zh: '09:00–16:00。遇寺院活動可能調整。' },
  },
  'nokogiriyama-museum-of-art': {
    hours: { ja: '10:00–17:00、入館は16:30まで。火曜休館（祝日の場合は翌日）。展示替え・年末年始休館あり。', en: '10:00–17:00, last entry 16:30. Closed Tuesdays (or the following day after a public holiday), during exhibition changes and around New Year.', zh: '10:00–17:00，最後入館 16:30。星期二休館，遇假日順延一天。更換展覽及年末年初也有休館日。' },
    fee: { ja: '本館は一般800円、中高生500円、小学生以下無料。別館は別料金。', en: 'Main hall ¥800 adults, ¥500 junior/senior high school students, free for primary school age and younger. The annex has separate admission.', zh: '本館一般票 800 日圓，中學生 500 日圓，小學生以下免費。別館另收門票。' },
  },
  'tokyo-wan-kannon': {
    hours: { ja: '拝観受付8:00–16:00、終了17:00。木曜休み。季節や天候による変更あり。', en: 'Admission 08:00–16:00, closes at 17:00. Closed Thursdays. Seasonal and weather changes apply.', zh: '08:00–16:00 受理入場，17:00 結束參觀。星期四休息，時間隨季節或天氣調整。' },
    fee: { ja: '高校生以上500円、5歳以上の中学生まで300円。', en: '¥500 for high school students and older, ¥300 ages five through junior high school.', zh: '高中生以上 500 日圓，五歲至國中生 300 日圓。' },
  },
  'roadside-station-hota-elementary-school': {
    hours: { ja: '鋸南楽市、飲食店、宿泊棟で営業案内が異なります。', en: 'Market, restaurant and lodging hours vary by facility.', zh: '鋸南樂市、各餐廳與住宿棟的營業時間各有不同。' },
    fee: { ja: '飲食や宿泊は利用する店舗・プランごとの料金です。', en: 'Meals and lodging are priced by the shop or plan you choose.', zh: '餐飲與住宿依所選店家或方案計費。' },
  },
  'futomi-flower-surf-fishing-center': {
    hours: { ja: '海の釣堀の営業は鴨川市の案内から確認できます。植物園・売店・レストランは休館中です。', en: 'See the city’s visitor notice for seawater fishing pond operations. The botanical garden, shop and restaurant are closed.', zh: '海水釣池營業資訊請看鴨川市公告。植物園、商店與餐廳目前休館。' },
    fee: { ja: '海の釣堀の利用料金は鴨川市の案内から確認できます。', en: 'See Kamogawa City’s visitor information for fishing pond charges.', zh: '海水釣池的使用費用請見鴨川市旅遊資訊。' },
  },
};

const practical = {
  ja: {
    info: '営業時間・利用条件は下の公式案内をご覧ください。',
    fee: '入場・体験料金は公式案内をご覧ください。',
    overnight: '翌日も内房を巡るなら、利用する駅や港の近くに宿を取ると朝の移動が短くなります。',
    eastOvernight: '鴨川・小湊を翌日も巡るなら、利用する外房線の駅を基準に宿を探します。',
    accessQuestion: 'どうやって行きますか？', visitQuestion: '最初にどこを見ますか？', photoQuestion: 'どこから撮影しますか？',
    scheduleQuestion: '出発前に何を確認しますか？', areaQuestion: 'どの方面の行程に入れますか？',
    timing: '公式案内で当日の開放・利用条件を確認します。電車やバスで行く日は帰りの時刻も見ておきます。',
    area: (name: string) => `${name}の行程に組み込み、同じ方面の見どころはページ下のリンクから探せます。`,
    start: '地図と現地案内で入口を確認します。',
    end: '撮影は通行の妨げにならない位置で行います。',
  },
  en: {
    info: 'See the official visitor information below for opening times and access.',
    fee: 'See the official visitor information for admission or activity charges.',
    overnight: 'If you plan another day on the Uchibo coast, stay near the station or port you will use in the morning.',
    eastOvernight: 'For a second day around Kamogawa or Kominato, look for accommodation near the Sotobo Line station you will use.',
    accessQuestion: 'How do I get there?', visitQuestion: 'Where should I start?', photoQuestion: 'Where can I take photos?',
    scheduleQuestion: 'What should I check before leaving?', areaQuestion: 'Which itinerary should include this stop?',
    timing: 'Check the official visitor notice for access on the day. If you use public transport, check the return timetable too.',
    area: (name: string) => `Include it in a trip around ${name}. Find other stops in the same area at the bottom of the page.`,
    start: 'Use the map and signs to locate the visitor entrance.',
    end: 'Choose a place for photos that keeps the path clear.',
  },
  zh: {
    info: '開放時間及使用方式請見下方官方資訊。',
    fee: '門票與體驗費用請見官方資訊。',
    overnight: '隔天繼續走內房海岸時，可選靠近一早要使用的車站或港口的住宿。',
    eastOvernight: '隔天繼續逛鴨川或小湊時，以會使用的外房線車站為基準找住宿。',
    accessQuestion: '如何前往？', visitQuestion: '從哪裡開始參觀？', photoQuestion: '在哪裡拍照？',
    scheduleQuestion: '出發前要查什麼？', areaQuestion: '適合排進哪區行程？',
    timing: '查看官方公告確認當天開放與使用方式。搭大眾運輸時也一併查回程班次。',
    area: (name: string) => `可排進${name}行程，頁尾也有同區景點可搭配。`,
    start: '利用地圖和現場標示找到參觀入口。',
    end: '選擇能留出通道的位置拍照。',
  },
};

export function getBosoCopy(guide: Guide, locale: Locale) {
  const [name, tagline, background, transport, visit, photo] = guide.copy[locale];
  const words = practical[locale];
  const editorial = coastalPlaces[guide.slug]?.[locale];
  if (editorial) return {
    name, tagline, intro: background, history: editorial.history,
    highlights: [editorial.architecture, visit], route: editorial.route, photo: editorial.photo,
    faq: editorial.faq.map(([q, a]) => ({ q, a })),
  };
  return {
    name, tagline, intro: background, history: '',
    highlights: [visit, photo],
    route: [words.start, visit, words.end],
    photo,
    faq: [
      { q: words.accessQuestion, a: transport },
      { q: words.visitQuestion, a: visit },
      { q: words.photoQuestion, a: photo },
      { q: words.scheduleQuestion, a: words.timing },
      { q: words.areaQuestion, a: words.area(regionNames[guide.region][locale]) },
    ],
  };
}

export function getBosoDetails(guide: Guide, locale: Locale) {
  const [, , , transport, visit] = guide.copy[locale];
  const words = practical[locale];
  const visitor = visitorDetails[guide.slug];
  const editorial = coastalPlaces[guide.slug]?.[locale];
  return {
    management: editorial?.management ?? operators[guide.slug]?.[locale] ?? '',
    architecture: editorial?.architecture ?? '',
    visit: editorial?.visit ?? visit,
    transport,
    hours: visitor?.hours[locale] ?? words.info,
    fee: visitor?.fee?.[locale] ?? words.fee,
    stay: guide.region === 'kamogawa' ? words.eastOvernight : words.overnight,
    caution: '',
  };
}
