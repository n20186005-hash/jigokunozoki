import type { Locale } from '../i18n';

type Editorial = {
  operator: string;
  management: string;
  history: string;
  architecture: string;
  visit: string;
  tips: string;
  route: [string, string, string];
  photo: string;
  faq: [string, string][];
};

export const coastalPlaces: Partial<Record<string, Record<Locale, Editorial>>> = {
  'taibusa-misaki': {
    ja: {
      operator: 'NPO法人 千葉自然学校',
      management: '大房岬自然公園の県の公園施設は、指定管理者のNPO法人千葉自然学校が管理しています。南房総国定公園に含まれるこの岬では、ビジターセンターを起点に、森の園路、展望台、旧要塞の跡を巡れます。',
      history: '富浦湾と館山湾を分ける岬には、海峡を監視した時代の探照灯跡が残ります。海の眺めに加えて、台地の森の中に残る軍事施設の痕跡が、この場所の成り立ちを伝えます。',
      architecture: '展望塔のらせん階段と、要塞跡に残る探照灯施設を見比べます。展望塔では樹冠の上へ視界が開き、探照灯跡では森の斜面に施設が組み込まれた位置関係が分かります。',
      visit: '原岡桟橋の後に寄る場合は、富浦駅からの往復を先に計画します。短時間なら展望塔までを往復し、要塞跡は時間が取れる日に足します。',
      tips: '上り下りのある園路を歩くので、滑りにくい靴が便利です。雨の後は足元を見ながら歩き、遺構は園路から観察します。',
      route: ['ビジターセンターで展望塔と要塞跡の位置を園内図で確認します。', '展望塔に上り、富浦と館山を分ける岬の地形を見ます。', '探照灯跡を園路から観察し、帰りの交通に合わせてビジターセンターへ戻ります。'],
      photo: '展望部から木立を画面下に入れると岬と海の高低差が出ます。遺構は園路上から、入口と周囲の斜面を一緒に撮ります。',
      faq: [['富浦駅から歩くと何分ですか？','公式の案内では約40分です。駅からのタクシーは約5分です。'],['市営バスは予約が必要ですか？','公園案内の市営バスは土日祝運行で予約制です。富浦駅から往復利用する場合は両方の便を確認します。'],['散策はどこから始めますか？','ビジターセンターの園内図で展望塔と要塞跡を確認してから歩きます。'],['展望台と要塞跡は同じ場所ですか？','園内の別の地点です。時間が短ければ、先に展望塔を目指します。'],['原岡桟橋から続けて回れますか？','はい。富浦の半日行程にまとめ、岬への往復時間を見込んでから館山へ移動します。']],
    },
    en: {
      operator: 'Chiba Nature School (designated manager)',
      management: 'Chiba Nature School is the designated manager of the prefectural facilities at Taibusa Cape Nature Park. The cape is part of Minamiboso Quasi-National Park. From the visitor centre, paths lead through woodland to lookouts and the remains of former defences.',
      history: 'The cape divides Tomiura Bay from Tateyama Bay. A former searchlight site survives from its role in watching the sea approaches. The wooded plateau still holds traces of that military use alongside the present park paths.',
      architecture: 'Compare the observation tower’s spiral stairs with the former searchlight site. One lifts you above the trees, while the other shows how a structure could be set into the wooded slope.',
      visit: 'If you are coming from Haraoka Pier, plan the round trip from Tomiura Station first. For a short visit, walk out to the observation tower and back. Add the former defences when you have more time.',
      tips: 'Grippy shoes help on the sloping paths. Watch your footing after rain and view the remains from the park paths.',
      route: ['Locate the tower and former defences on the visitor centre map.', 'Climb to the lookout and trace the tip of the cape between the two bays.', 'See the former searchlight site from the path, then return to the visitor centre in time for your onward transport.'],
      photo: 'Include the treetops below the lookout to show the drop toward the bay. At the remains, frame the entrance and surrounding slope from the path.',
      faq: [['How long is the walk from Tomiura Station?','The park gives about 40 minutes on foot or about five minutes by taxi.'],['Do I need to reserve the municipal bus?','The park lists a reservation-only service on weekends and holidays. Check both legs if you are taking the bus back to Tomiura.'],['Where should I start walking?','Use the visitor centre map to locate the observation tower and the former defences.'],['Are the tower and the former defences at the same stop?','They are separate stops on the park paths. Head for the tower first if your time is limited.'],['Can I combine it with Haraoka Pier?','Yes. Group them into a half day around Tomiura and allow time for the return from the cape before continuing to Tateyama.']],
    },
    zh: {
      operator: 'NPO 法人千葉自然學校（指定管理者）',
      management: '大房岬自然公園的縣立公園設施由指定管理者 NPO 法人千葉自然學校管理。岬角位於南房總國定公園內，從遊客中心出發，園路串起森林、展望台與舊要塞遺跡。',
      history: '大房岬隔開富浦灣與館山灣，昔日曾用於監視海上通道。林間的舊探照燈遺跡保留了軍事用途的痕跡，讓這座森林公園的歷史有跡可循。',
      architecture: '比較展望塔的螺旋階梯與探照燈遺跡。展望塔把視線抬到樹冠上方，舊設施則貼著林坡，兩處呈現了同一地形的不同用法。',
      visit: '從原岡棧橋接著來時，先安排富浦站到公園的往返交通。時間短就往返展望塔，想細看舊要塞可多留一段步行時間。',
      tips: '園路有上下坡，適合穿抓地力好的鞋。雨後留意腳下，從園路觀察遺跡。',
      route: ['在遊客中心看園區圖，找出展望塔及舊要塞的位置。','上展望塔，順著海岸線看岬角如何分隔兩座海灣。','沿園路觀察探照燈遺跡，再依回程交通時間走回遊客中心。'],
      photo: '從展望台把樹冠放在畫面下緣，帶出岬角與海面的高低差。拍遺跡時從園路取景，把入口與周圍斜坡放在一起。',
      faq: [['從富浦站走多久？','公園官方指引為步行約四十分鐘，或搭計程車約五分鐘。'],['市營公車要預約嗎？','公園列出的週末及假日班次採預約制。往返都搭車時，先查兩程班次。'],['從哪裡開始散步？','在遊客中心先用園區圖找展望塔和舊要塞，再決定步行方向。'],['展望塔和舊要塞在同一處嗎？','兩者是園路上的不同景點。時間短時先去展望塔。'],['可以和原岡棧橋排在一起嗎？','可以。把兩處放在富浦半日行程，保留岬角往返時間，再往館山走。']],
    },
  },
  'nagoji-temple': {
    ja: {
      operator: '那古寺',
      management: '観音堂と多宝塔のある境内は那古寺が管理し、参拝時間も寺が案内しています。坂東三十三観音の結願札所で、県指定文化財の多宝塔も那古寺が所有しています。',
      history: '多宝塔は宝暦11年（1761年）に那古周辺の大工が建立しました。建立年と工事に関わった人々の名前は、塔の中心柱の墨書に残っています。',
      architecture: '山門と本堂の間に立つ多宝塔は銅板葺きです。下層の軒下には象の鼻をかたどった彫刻が見え、上層には龍をかたどった部材が使われています。',
      visit: '那古船形駅で途中下車する日は、次の館山方面の列車を見てから参道へ。門、塔、本堂の順に歩くと、斜面に沿った境内の配置が分かります。',
      tips: '拝観は9時から16時までが目安です。参拝者の前を横切らず、屋内の撮影は寺の案内に従います。',
      route: ['山麓から参道を上り、山門をくぐります。','本堂へ向かう途中で多宝塔の銅屋根と軒下の彫刻を見ます。','観音堂で参拝し、帰りは駅か「那古」バス停へ下ります。'],
      photo: '多宝塔の斜め前から二層の屋根を収め、軒裏の彫刻は望遠で切り取ります。',
      faq: [['拝観時間は何時ですか？','寺の案内は9時から16時までです。行事のある日は寺の案内をご覧ください。'],['多宝塔はいつ建てられましたか？','心柱の墨書によると1761年です。'],['那古船形駅から何分ですか？','徒歩約15分です。館山駅からは「那古」バス停でもアクセスできます。'],['車で参拝できますか？','那古山の麓、本坊の近くに参拝者用無料駐車場があります。'],['多宝塔はどこにありますか？','山門と本堂の間です。山門から本堂へ上る途中で見られます。']],
    },
    en: {
      operator: 'Nago-ji Temple',
      management: 'Nago-ji Temple looks after the grounds around the Kannon hall and pagoda and publishes visiting hours. It is the final temple on the Bando Kannon pilgrimage and owns the pagoda designated as a Chiba Prefecture cultural property.',
      history: 'Carpenters from Nago and nearby communities built the pagoda in 1761. The date and names of people involved survive in an ink inscription on its central pillar.',
      architecture: 'The pagoda stands between the main gate and the hall and is roofed in copper. Look beneath the lower eaves for elephant-trunk carvings and compare them with the dragon-shaped details on the upper level.',
      visit: 'If breaking your journey at Nako-Funakata, choose the next train toward Tateyama first. Walking from the gate past the pagoda to the hall reveals how the grounds follow the slope.',
      tips: 'The temple lists visiting hours from 09:00 to 16:00. Give worshippers room and follow the temple’s photography rules indoors.',
      route: ['Follow the approach uphill through the main gate.','Pause at the pagoda to see its copper roof and carvings beneath the eaves.','Visit the Kannon hall, then descend to the station or the Nago bus stop.'],
      photo: 'Frame the two rooflines from an angle, then use a longer lens for the carvings below the eaves.',
      faq: [['What are the visiting hours?','The temple lists 09:00–16:00. Consult its notices when a religious event is planned.'],['When was the pagoda built?','The inscription on its central pillar dates it to 1761.'],['How far is the temple from Nako-Funakata Station?','About 15 minutes on foot. From Tateyama, you can also take a bus to the Nago stop.'],['Is there parking for worshippers?','Yes. The temple lists free visitor parking near the main temple residence at the foot of Mount Nago.'],['Where is the pagoda?','It stands between the main gate and hall, on the way uphill.']],
    },
    zh: {
      operator: '那古寺',
      management: '觀音堂與多寶塔所在的境內由那古寺管理，參觀時間亦由寺方公布。這裡是坂東三十三觀音巡禮的最後一站，列為千葉縣有形文化財的多寶塔也由那古寺所有。',
      history: '多寶塔由那古與周邊地區的工匠建於一七六一年。建造年份和參與者的姓名保留在塔內心柱的墨書上。',
      architecture: '多寶塔位於山門與本堂之間，屋頂鋪設銅板。站在塔外可比較下層簷下的象鼻雕刻與上層龍首形的木構細節。',
      visit: '從那古船形站中途下車時，先看下一班往館山的列車。由山門經多寶塔走到本堂，可以看出寺院如何順山坡配置。',
      tips: '寺方公布的參觀時段為 09:00–16:00。參拜者經過時留出通道，室內拍攝依寺方指示。',
      route: ['由山腳沿參道上坡，穿過山門。','在前往本堂途中停看多寶塔的銅屋頂和簷下雕刻。','到觀音堂參拜，再下坡往車站或那古巴士站牌。'],
      photo: '從塔的斜前方拍兩層屋簷，再用長焦拍簷下雕刻。',
      faq: [['幾點可以參觀？','寺方公布 09:00–16:00，遇活動可查看寺方公告。'],['多寶塔是哪一年建成的？','據塔內心柱墨書，建於一七六一年。'],['那古船形站步行多久？','約十五分鐘。從館山也可搭公車到那古站牌。'],['開車參拜有停車位嗎？','那古山腳的本坊附近有寺方提供的免費參拜停車位。'],['在哪裡看多寶塔？','從山門前往本堂的途中就會經過塔前。']],
    },
  },
  'sunosaki-shrine': {
    ja: {
      operator: '洲崎神社（境内・参拝）',
      management: '洲崎神社が境内の参拝を案内しています。東京湾の入口を見下ろす立地から、船頭が航海安全を願って絵馬を奉納した歴史があります。',
      history: '東京湾の入口を望む洲崎では、海を行く人々が航海の無事を祈りました。千葉県の観光案内は、戦前まで船頭の奉納絵馬が多く見られたと伝えています。',
      architecture: '随身門を抜けると、拝殿に向けて直線的な石段が続きます。門、石段、拝殿が斜面に沿って高低差をつくり、上からは東京湾の入口を望めます。',
      visit: '灯台と組み合わせる日は、神社で石段を上り下りする時間と帰りのバスを先に見ます。港や灯台と見比べると、海上安全を祈った場所と海との距離が分かります。',
      tips: '石段は約150段あります。雨上がりは踏み面が滑りやすいため、段差を見ながら上り下りします。',
      route: ['「洲の崎神社前」で下車し、鳥居から随身門へ進みます。','随身門の先の石段を上り、拝殿で参拝します。','上部から湾を見た後、同じ石段を下り、神社前のバス停へ戻ります。'],
      photo: '段の正面は通路になるため、随身門の脇から階段の直線を撮ります。上では境内を手前に、浦賀水道の方向へ構えます。',
      faq: [['石段は何段ありますか？','随身門の後ろから拝殿へ約150段です。'],['灯台と同じバス停ですか？','別です。神社は「洲の崎神社前」、灯台は「洲の崎灯台前」です。'],['何を祈願した神社ですか？','東京湾を通る船の安全を願い、船頭が絵馬を納めたと伝わります。'],['参拝の後はどう戻りますか？','拝殿から同じ石段を下り、神社前のバス停へ戻ります。'],['門と石段をどこから撮れますか？','随身門付近の通路を空けられる場所から、門と階段の軸を一緒に撮ります。']],
    },
    en: {
      operator: 'Sunosaki Shrine (grounds and worship)',
      management: 'Sunosaki Shrine is the point of contact for worship on these grounds. Its position above the entrance to Tokyo Bay is linked to a tradition of boat captains offering votive plaques for safe passage.',
      history: 'Sailors prayed for a safe passage at Sunosaki. Chiba’s tourism authority records that plaques offered by boat captains were commonly seen here before the war.',
      architecture: 'From the guardian gate, a straight flight of stone steps rises toward the worship hall. The gate, stairs and hall follow the slope, with the mouth of Tokyo Bay visible from above.',
      visit: 'If you are pairing the shrine with the lighthouse, allow time for the climb and check the return bus first. The two viewpoints show how closely the place of worship and the shipping channel are connected.',
      tips: 'There are about 150 steps. After rain, take care with the stone surfaces on both the climb and the descent.',
      route: ['Get off at Sunosaki Jinja-mae and walk from the torii to the guardian gate.','Climb the stone steps beyond the gate to the worship hall.','Look toward the bay, then descend by the same steps to the shrine bus stop.'],
      photo: 'Photograph the straight stairway from beside the gate while leaving the path clear. At the top, frame the grounds against the waters of the Uraga Channel.',
      faq: [['How many stairs are there?','About 150 stone steps lead from behind the guardian gate to the worship hall.'],['Is the bus stop the same as the lighthouse?','Use Sunosaki Jinja-mae for the shrine and Sunosaki Todai-mae for the lighthouse.'],['What did sailors pray for here?','Boat captains made offerings for a safe voyage through the entrance to Tokyo Bay.'],['How do I get back after visiting?','Descend the same stairway and return to the shrine bus stop.'],['Where can I photograph the gate and steps?','Use a position beside the guardian gate that leaves the approach clear.']],
    },
    zh: {
      operator: '洲崎神社（境內與參拜）',
      management: '洲崎神社負責境內的參拜事務，參拜動線依神社現場指示。神社俯瞰東京灣入口，過去有船夫奉納繪馬，祈求平安航行。',
      history: '往來東京灣的船夫會到洲崎祈求航海平安。據千葉縣觀光資料，戰前在神社還能看到許多船夫奉納的繪馬。',
      architecture: '穿過隨身門，一道筆直的石階通往拜殿。門、石階和殿堂依坡地拉出高低層次，到上方即可望向東京灣入口。',
      visit: '與燈塔同遊時，先查回程巴士，再留出上、下石階的時間。從兩處分別眺望，可以感受參拜地點與船隻航道的距離。',
      tips: '神社有約一百五十級石階。雨後石面濕滑，上下時看清踏面與高低差。',
      route: ['在「洲の崎神社前」下車，從鳥居走到隨身門。','沿門後的石階上行，在拜殿參拜。','從高處看海灣，再經原石階下山回神社站牌。'],
      photo: '在隨身門旁讓出通道，拍石階筆直向上的線條。抵達上方後，把境內放在前景，朝浦賀水道拍攝。',
      faq: [['到拜殿有幾級石階？','從隨身門後方到拜殿約一百五十級。'],['與燈塔是同一個站牌嗎？','神社請在「洲の崎神社前」下車，燈塔則在「洲の崎灯台前」。'],['船夫來這裡祈求什麼？','往來東京灣的船夫曾奉納繪馬，祈求航海平安。'],['參拜後如何回程？','沿原來的石階下山，回到神社前的巴士站牌。'],['在哪裡拍門和石階？','站在隨身門旁不擋路的位置，沿石階方向取景。']],
    },
  },
};

export const coastalPhotos: Partial<Record<string, { image: string; source: string; caption: Record<Locale, string> }>> = {
  'taibusa-misaki': {
    image: '/images/nearby/taibusa-misaki-view.webp',
    source: 'https://www.pref.chiba.lg.jp/shizen/kouen/shizenkouen/kouenshisetsu-annai/taibusamisaki-shizenkouen.html',
    caption: { ja: '大房岬自然公園の展望塔', en: 'Observation tower at Taibusa Cape Nature Park', zh: '大房岬自然公園展望塔' },
  },
  'nagoji-temple': {
    image: '/images/nearby/nagoji-temple-pagoda.webp',
    source: 'https://www.pref.chiba.lg.jp/kyouiku/bunkazai/bunkazai/p111-006.html',
    caption: { ja: '那古寺の多宝塔', en: 'Two-storey pagoda at Nago-ji Temple', zh: '那古寺多寶塔' },
  },
  'sunosaki-shrine': {
    image: '/images/nearby/sunosaki-shrine-approach.webp',
    source: 'https://maruchiba.jp/spot/detail_12056.html',
    caption: { ja: '洲崎神社の拝殿', en: 'Worship hall at Sunosaki Shrine', zh: '洲崎神社拜殿' },
  },
};

type PracticalInfo = {
  hours: string;
  fee: string;
  access: string;
  stay: string;
  faq: [string, string][];
};

export const coastalPractical: Partial<Record<string, Record<Locale, PracticalInfo>>> = {
  'taibusa-misaki': {
    ja: {
      hours: 'ビジターセンターは9:00–16:30。月曜と12月29日〜1月3日は休館。',
      fee: 'ビジターセンターは入館無料。公園の駐車場も無料です。',
      access: 'JR内房線の富浦駅から徒歩約40分、タクシー約5分。土日祝の予約制市営バスは「大房岬レストハウス前」で降りて徒歩約1分。車は富浦ICから約4kmです。',
      stay: '朝に原岡桟橋も歩くなら富浦駅周辺、翌日に洲崎へ路線バスで向かうなら館山駅周辺に宿を取ると移動を組みやすくなります。',
      faq: [['ビジターセンターでは何時に地図を見られますか？','9:00から16:30まで。月曜と年末年始の休館日に歩く場合は、公園の公式園内図を先に確認します。'],['富浦駅に戻るバスはどこから乗りますか？','「大房岬レストハウス前」です。帰りも予約制のため、往路とあわせて手配します。']],
    },
    en: {
      hours: 'Visitor centre 09:00–16:30. Closed Mondays and 29 December to 3 January.',
      fee: 'Visitor centre entry and park parking are free.',
      access: 'From Tomiura Station on the JR Uchibo Line, walk about 40 minutes or take a five-minute taxi. The reservation-only weekend and holiday bus stops at Taibusa Misaki Rest House-mae, about a minute from the park. The park is about 4 km from Tomiura IC.',
      stay: 'Stay near Tomiura Station if you want an early visit to Haraoka Pier. Choose Tateyama Station if the next morning starts with a bus to Sunosaki.',
      faq: [['When can I get a map at the visitor centre?','Between 09:00 and 16:30. On Mondays and over the New Year closure, check the official park map before setting out.'],['Where does the bus back to Tomiura Station leave from?','Use Taibusa Misaki Rest House-mae. Reserve the return ride when arranging the outbound bus.']],
    },
    zh: {
      hours: '遊客中心 09:00–16:30，星期一及 12 月 29 日至 1 月 3 日休館。',
      fee: '遊客中心免費入內，公園停車場免費。',
      access: '從 JR 內房線富浦站步行約四十分鐘，計程車約五分鐘。週末與假日的預約制市營公車在「大房岬レストハウス前」下車，步行約一分鐘。富浦交流道距公園約四公里。',
      stay: '隔天一早想拍原岡棧橋，可住富浦站周邊。若下一站是搭巴士去洲崎，住館山站周邊更便於轉乘。',
      faq: [['幾點可以到遊客中心看園區圖？','09:00–16:30。星期一或年末年初休館時，出發前先看公園網站的園區圖。'],['回富浦站的公車在哪裡搭？','在「大房岬レストハウス前」上車。公車採預約制，去回程可一併安排。']],
    },
  },
  'nagoji-temple': {
    ja: {
      hours: '9:00–16:00。行事の日は寺の案内に従います。',
      fee: '境内の拝観は無料。山麓の参拝者用駐車場も無料です。',
      access: 'JR内房線の那古船形駅から徒歩約15分。館山駅からJRバスで「那古」下車、徒歩約5分。富浦ICから車で約10分です。',
      stay: '鉄道とバスで巡るなら館山駅近くが便利です。富浦に泊まる場合は、館山へ向かう途中で那古船形駅に寄れます。',
      faq: [['境内の拝観に入場料はかかりますか？','境内の拝観は無料です。'],['バスと鉄道ではどちらが歩く距離が短いですか？','「那古」バス停からは徒歩約5分、那古船形駅からは約15分です。最後は参道を上ります。']],
    },
    en: {
      hours: '09:00–16:00. Follow the temple’s visiting notice on event days.',
      fee: 'Entry to the grounds and the temple visitor car park at the foot of the hill are free.',
      access: 'Walk about 15 minutes from Nako-Funakata Station. From Tateyama Station, take a JR bus to Nago and walk about five minutes. It is about a ten-minute drive from Tomiura IC.',
      stay: 'Stay near Tateyama Station for rail and bus connections. If you stay in Tomiura, stop at Nako-Funakata on the way to Tateyama.',
      faq: [['Is there an entrance fee for the grounds?','The temple grounds are free to visit.'],['Which is the shorter walk, the bus stop or train station?','The Nago bus stop is about five minutes away on foot, versus about 15 from Nako-Funakata Station. Both routes finish uphill along the temple approach.']],
    },
    zh: {
      hours: '09:00–16:00，活動日依寺方參觀公告。',
      fee: '境內免費參觀，山腳的參拜者停車場也免費。',
      access: '從 JR 內房線那古船形站步行約十五分鐘。從館山站搭 JR 巴士至「那古」，步行約五分鐘。自富浦交流道開車約十分鐘。',
      stay: '火車與巴士接駁可選館山站附近的住宿。若住富浦，前往館山途中可在那古船形站下車參觀。',
      faq: [['進入寺院境內要買票嗎？','境內免費參觀。'],['搭巴士還是火車，哪個步行較短？','「那古」巴士站牌到寺院約五分鐘，那古船形車站約十五分鐘。最後一段都要沿參道上坡。']],
    },
  },
  'sunosaki-shrine': {
    ja: {
      hours: '境内は入場自由。拝殿へ上る石段は足元が見える日中に歩くと安心です。',
      fee: '境内の参拝は無料です。',
      access: '館山駅からJRバス洲の崎線で「洲の崎神社前」へ。乗車約30分、バス停から徒歩約5分。灯台へ行く場合は一つ前の「洲の崎灯台前」を使います。',
      stay: '公共交通で往復するなら館山駅近くに宿を取ると、洲の崎線の行き帰りを組みやすくなります。',
      faq: [['境内に拝観券は必要ですか？','境内の参拝は無料です。'],['バスで館山駅からどのくらいかかりますか？','洲の崎神社前まで約30分、降りてから神社まで徒歩約5分です。']],
    },
    en: {
      hours: 'The grounds are open for visits. Take the stone stairs in daylight when you can see the treads clearly.',
      fee: 'Visiting the shrine grounds is free.',
      access: 'From Tateyama Station, take the JR bus toward Sunosaki to Sunosaki Jinja-mae, about 30 minutes. It is then about five minutes on foot. For the lighthouse, use the preceding stop, Sunosaki Todai-mae.',
      stay: 'If you travel by bus, stay near Tateyama Station for convenient connections on the Sunosaki line.',
      faq: [['Do I need a ticket to visit the grounds?','The shrine grounds are free to visit.'],['How long does it take by bus from Tateyama Station?','Allow about 30 minutes to Sunosaki Jinja-mae and another five for the walk.']],
    },
    zh: {
      hours: '境內開放參拜。建議白天走石階，踏面與高低差較容易看清楚。',
      fee: '神社境內免費參拜。',
      access: '從館山站搭 JR 巴士洲崎線至「洲の崎神社前」，車程約三十分鐘，下車後步行約五分鐘。往燈塔則提前一站在「洲の崎灯台前」下車。',
      stay: '搭巴士往返洲崎，可在館山站附近住宿，隔天轉乘洲崎線較方便。',
      faq: [['參拜要買票嗎？','神社境內免費參拜。'],['從館山站搭巴士要多久？','到「洲の崎神社前」約三十分鐘，再步行約五分鐘。']],
    },
  },
};
