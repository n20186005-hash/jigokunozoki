export const coastalRoutePath = 'routes/tomiura-tateyama-sunosaki';
export const coastalCoreStops = ['haraoka-okamoto-pier', 'tateyama-castle', 'sunosaki-lighthouse'] as const;
export const coastalRouteStops = [
  { slug: 'haraoka-okamoto-pier', extra: ['taibusa-misaki'] },
  { slug: 'tateyama-castle', extra: ['nagoji-temple', 'nagisa-no-eki-tateyama'] },
  { slug: 'sunosaki-lighthouse', extra: ['sunosaki-shrine'] },
] as const;

export const coastalRouteCopy = {
  ja: {
    title: '富浦湾から館山湾、洲崎へ',
    intro: '原岡桟橋で海辺を歩き、館山城から湾を見渡し、最後は洲埼灯台で東京湾の入口へ。内房線と路線バスを使う日帰りコースです。',
    route: '日帰りの回り方',
    steps: [
      '朝はJR富浦駅から徒歩約8分の原岡桟橋へ。砂浜から桟橋を眺め、富浦駅に戻って内房線で館山駅へ向かいます。',
      '館山駅からJRバスの「城山公園前」へ。園路を上って館山城を見学し、バス停へ戻ります。城からは湾の北岸と西側へ伸びる海岸線を見渡せます。',
      '城山公園前から洲の崎方面へ進む便を選び、「洲の崎灯台前」で下車。灯台の周囲から海峡を眺め、帰りは館山駅方面のバスに乗ります。',
    ],
    extra: '時間に余裕があれば',
    transportTitle: '乗継と帰りのバス',
    transport: '洲の崎方面へ直通する便を優先します。城山公園前で折り返す便もあるので、乗る前に行先を確認してください。富浦と館山の列車、洲崎からの最終バスを先に決めると、途中の滞在時間を組みやすくなります。',
    choice: '追加は一か所を目安に。大房岬は富浦で往復の移動が必要です。那古寺を入れる日は富浦から館山へ向かう途中、那古船形駅で途中下車します。',
    bus: ['平日・洲の崎方面', '平日・館山駅方面', '土休日・洲の崎方面', '土休日・館山駅方面'],
  },
  en: {
    title: 'Tomiura Bay to Tateyama Bay and Sunosaki',
    intro: 'Walk the beach at Haraoka Pier, look across Tateyama Bay from the castle, and finish at the mouth of Tokyo Bay by Sunosaki Lighthouse. This day trip uses the Uchibo Line and local buses.',
    route: 'Day-trip itinerary',
    steps: [
      'Start at Haraoka Pier, about eight minutes on foot from Tomiura Station. See the pier from the beach, then return to the station and take the Uchibo Line to Tateyama.',
      'From Tateyama Station, take a JR bus to Shiroyama Koen-mae. Follow the park path uphill to the castle for views of the north shore and the coast stretching west, then return to the bus stop.',
      'Choose a bus from Shiroyama Koen-mae that continues toward Sunosaki. Get off at Sunosaki Todai-mae, see the channel from around the lighthouse, then take a return bus toward Tateyama Station.',
    ],
    extra: 'Optional stops',
    transportTitle: 'Connections and the last bus back',
    transport: 'Check the destination before boarding, as some buses turn back at Shiroyama Park. Pick your Uchibo Line train and last return bus from Sunosaki before deciding how long to spend at each stop.',
    choice: 'Allow time for one optional stop. Taibusa Cape requires a separate round trip from Tomiura. For Nago-ji Temple, get off at Nako-Funakata between Tomiura and Tateyama.',
    bus: ['Weekdays toward Sunosaki', 'Weekdays toward Tateyama', 'Weekends and holidays toward Sunosaki', 'Weekends and holidays toward Tateyama'],
  },
  zh: {
    title: '富浦灣、館山灣與洲崎海岸一日遊',
    intro: '早上在原岡棧橋旁沿海散步，中午登館山城看海灣，最後到洲埼燈塔眺望東京灣入口。全程可用 JR 內房線與路線巴士串聯。',
    route: '一日遊行程',
    steps: [
      '從 JR 富浦站步行約八分鐘到原岡棧橋，先在沙灘看棧橋與海灣，再走回富浦站，搭內房線往館山。',
      '從館山站搭 JR 巴士到「城山公園前」，沿園路上坡到館山城。看過館山灣北岸與往西延伸的海岸線，再回到公車站牌。',
      '在城山公園前搭往洲崎方向的班次，到「洲の崎灯台前」下車，從燈塔旁眺望海峽，再搭回館山站方向的巴士。',
    ],
    extra: '時間足夠可加一站',
    transportTitle: '轉乘與回程末班車',
    transport: '部分班次到城山公園前便折返，上車前請確認往洲崎方向。先決定富浦至館山的列車及洲崎回程末班車，再分配各站停留時間。',
    choice: '延伸點建議選一處。大房岬需安排從富浦出發的往返時間。想去那古寺，可在富浦前往館山途中於那古船形站下車。',
    bus: ['平日往洲崎', '平日往館山站', '週末及假日往洲崎', '週末及假日往館山站'],
  },
} as const;
