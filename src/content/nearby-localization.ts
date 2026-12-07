import type { Locale } from '../i18n';

// Keep the Japanese postal spelling for map queries. Display addresses in the page language.
const addresses: Readonly<Record<string, readonly [english: string, traditionalChinese: string]>> = {
  'kanaya-port': ['4303 Kanaya, Futtsu', '富津市金谷4303（東京灣渡輪金谷港）'],
  'nihonji-rakan': ['Rakan area, Nihon-ji, Mount Nokogiri, Kyonan, Awa District', '安房郡鋸南町鋸山日本寺羅漢區'],
  'nihonji-daibutsu': ['Nihon-ji grounds, 184-4 Motona, Kyonan, Awa District', '安房郡鋸南町元名184-4（日本寺境內）'],
  'hyakushaku-kannon': ['Summit area, Nihon-ji, 184-4 Motona, Kyonan, Awa District', '安房郡鋸南町元名184-4（日本寺山頂區）'],
  'nokogiriyama-ropeway': ['Ropeway base station, 4052-1 Kanaya, Futtsu', '富津市金谷4052-1（鋸山纜車山麓站）'],
  'nokogiriyama-quarry': ['Iwa Butai quarry area via the Shariki Trail, Kanaya, Futtsu', '富津市金谷，從車力道前往岩舞台採石遺跡一帶'],
  'nokogiriyama-museum-of-art': ['2146-1 Kanaya, Futtsu', '富津市金谷2146-1'],
  'the-fish': ['2288 Kanaya, Futtsu', '富津市金谷2288'],
  'roadside-station-hota-elementary-school': ['724 Hota, Kyonan', '鋸南町保田724'],
  'sakuma-dam': ['39 Ogara, Kyonan', '鋸南町大崩39'],
  'tokyo-wan-kannon': ['1588 Kokubo, Futtsu', '富津市小久保1588'],
  'mt-kano-kujukutani-outlook-park': ['119-1 Kanouzan, Kimitsu', '君津市鹿野山119-1'],
  'mother-farm': ['940-3 Tagura, Futtsu', '富津市田倉940-3'],
  'the-meiji-100th-anniversary-memorial-tower': ['2280 Futtsu, Futtsu City', '富津市富津2280'],
  'cafe-edomons': ['2185-2 Kanaya, Futtsu', '富津市金谷2185-2'],
  'biwa-club': ['123-1 Aoki, Tomiura, Minamiboso', '南房總市富浦町青木123-1'],
  'haraoka-okamoto-pier': ['210-1 Haraoka, Tomiura, Minamiboso', '南房總市富浦町原岡210-1'],
  'heguri-hub': ['224-3 Hegurinaka, Minamiboso', '南房總市平久里中224-3'],
  'mt-iyogatake': ['238 Hegurinaka, Minamiboso', '南房總市平久里中238'],
  'daifuku-ji-temple-gake-kannon': ['835 Funakata, Tateyama', '館山市船形835'],
  'gallery-cafe-funakata-soko': ['1422-6 Funakata, Tateyama', '館山市船形1422-6'],
  'nagisa-no-eki-tateyama': ['1564-1 Tateyama, Tateyama City', '館山市館山1564-1'],
  'tateyama-castle': ['351-2 Tateyama, Tateyama City', '館山市館山351-2'],
  'sunosaki-lighthouse': ['1043 Sunosaki, Tateyama', '館山市洲崎1043'],
  'nojimasaki-lighthouse': ['630 Shirahama, Shirahama Town, Minamiboso', '南房總市白濱町白濱630'],
  'shirahama-byobuiwa': ['Nemoto, Shirahama, Minamiboso', '南房總市白濱町根本'],
  'shirahama-marine-art-museum': ['628-1 Shirahama, Shirahama Town, Minamiboso', '南房總市白濱町白濱628-1'],
  'takabe-shrine': ['164 Minamiasai, Chikura, Minamiboso', '南房總市千倉町南朝夷164'],
  'chikura-orange-center': ['1494 Kubo, Chikura, Minamiboso', '南房總市千倉町久保1494'],
  'oyama-senmaida': ['540 Hiratsuka, Kamogawa', '鴨川市平塚540'],
  'uomizuka-lookout-point': ['3277 Kaisuka, Kamogawa', '鴨川市貝渚3277'],
  'seichoji-temple': ['322-1 Kiyosumi, Kamogawa', '鴨川市清澄322-1'],
  'kamogawa-sea-world': ['1464-18 Higashicho, Kamogawa', '鴨川市東町1464-18'],
  'futomi-flower-surf-fishing-center': ['67 Futomihama, Kamogawa', '鴨川市太海濱67'],
  'tanjo-ji-temple': ['183 Kominato, Kamogawa', '鴨川市小湊183'],
  'nanabatake-road': ['Near 2163 Hiroba, Kamogawa', '鴨川市廣場2163附近'],
  'tai-no-ura-boat-tour': ['183-8 Kominato, Kamogawa', '鴨川市小湊183-8'],
  'taibusa-misaki': ['1212-29 Tatara, Tomiura, Minamiboso', '南房總市富浦町多田良1212-29'],
  'nagoji-temple': ['1125 Nago, Tateyama', '館山市那古1125'],
  'sunosaki-shrine': ['1344 Sunosaki, Tateyama', '館山市洲崎1344'],
};

const operators: Readonly<Record<string, readonly [english: string, traditionalChinese: string]>> = {
  'kanaya-port': ['Tokyo Wan Ferry Co., Ltd.', '東京灣渡輪株式會社'],
  'nihonji-rakan': ['Nihon-ji Temple', '日本寺'],
  'nihonji-daibutsu': ['Nihon-ji Temple', '日本寺'],
  'hyakushaku-kannon': ['Nihon-ji Temple', '日本寺'],
  'nokogiriyama-ropeway': ['Nokogiriyama Ropeway Co., Ltd.', '鋸山纜車株式會社'],
  'nokogiriyama-quarry': ['Management varies by section of trail and quarry remains', '登山步道與採石遺跡各區段的管理單位不同'],
};

export function displayNearbyAddress(place: { slug: string; location: string }, locale: Locale) {
  const address = addresses[place.slug];
  if (locale === 'ja' || !address) return place.location;
  return locale === 'en' ? `${address[0]}, Chiba` : `千葉縣${address[1]}`;
}

export function displayNearbyOperator(place: { slug: string; operator: string }, locale: Locale) {
  const operator = operators[place.slug];
  if (locale === 'ja' || !operator) return place.operator;
  return locale === 'en' ? operator[0] : operator[1];
}
