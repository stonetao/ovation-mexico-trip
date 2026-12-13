// Embedded verified bilingual trip data & image manifest (zero runtime fetch for file:// compatibility)
const TRIP_DATA = {
  "trip": {
    "titleZh": "海洋赞礼号 · 墨西哥圣诞奇幻大冒险",
    "titleEn": "Ovation of the Seas · Mexico Christmas Adventure",
    "subtitleZh": "一家四口（爸爸妈妈 + 6岁小公主 + 60岁长辈）专属岸上游玩攻略与心愿清单",
    "subtitleEn": "Family Shore Excursion Guide & Wishlist for 2 Adults, Our 6-Year-Old Princess & 60-Year-Old Grandma/Grandpa",
    "shipNameZh": "皇家加勒比 · 海洋赞礼号",
    "shipNameEn": "Royal Caribbean Ovation of the Seas",
    "itineraryNameZh": "8晚卡波、卡塔利娜岛与恩塞纳达圣诞假日航线",
    "itineraryNameEn": "8-Night Cabo, Catalina & Ensenada Holiday",
    "datesZh": "2026年12月21日 – 12月29日（8晚，洛杉矶往返）",
    "datesEn": "Dec 21 – 29, 2026 (8 Nights, Roundtrip Los Angeles)",
    "departurePortZh": "美国洛杉矶港（San Pedro / Los Angeles）",
    "departurePortEn": "Los Angeles (San Pedro), California",
    "family": {
      "total": 4,
      "summaryZh": "2位大人 + 1位6岁女孩 + 1位60岁长辈",
      "summaryEn": "2 Adults + 1 Six-Year-Old Girl + 1 Sixty-Year-Old Senior",
      "members": [
        {
          "emoji": "👨‍👩‍👧",
          "label": "爸爸妈妈",
          "labelEn": "Mom & Dad",
          "note": "负责统筹预约、节奏把控与拍照打卡",
          "noteEn": "Booking, pacing & capturing family memories"
        },
        {
          "emoji": "👧",
          "label": "6岁小公主",
          "labelEn": "6-Year-Old Princess",
          "note": "爱看动物、玩水玩沙、坐大船和童话小镇",
          "noteEn": "Loves animals, beaches, big boats & colorful towns"
        },
        {
          "emoji": "👵",
          "label": "60岁长辈",
          "labelEn": "60yo Senior",
          "note": "偏好稳当舒适、有遮阴座椅、不赶路不暴走",
          "noteEn": "Prefers steady rides, shaded seating & relaxed pacing"
        }
      ]
    },
    "routeTimeline": [
      {
        "date": "12/21 周一",
        "dateEn": "Mon Dec 21",
        "port": "洛杉矶登船出发",
        "portEn": "Embark Los Angeles",
        "emoji": "🚢",
        "highlight": false
      },
      {
        "date": "12/22 周二",
        "dateEn": "Tue Dec 22",
        "port": "卡塔利娜岛 Catalina",
        "portEn": "Catalina Island",
        "emoji": "🏝️",
        "highlight": false
      },
      {
        "date": "12/23 周三",
        "dateEn": "Wed Dec 23",
        "port": "海上巡游",
        "portEn": "At Sea",
        "emoji": "🌊",
        "highlight": false
      },
      {
        "date": "12/24–26",
        "dateEn": "Thu–Sat Dec 24–26",
        "port": "卡波圣卢卡斯（过夜连停3天！）",
        "portEn": "Cabo San Lucas (3 Days / 2 Overnights!)",
        "emoji": "🐳",
        "highlight": true
      },
      {
        "date": "12/27 周日",
        "dateEn": "Sun Dec 27",
        "port": "海上巡游",
        "portEn": "At Sea",
        "emoji": "🎄",
        "highlight": false
      },
      {
        "date": "12/28 周一",
        "dateEn": "Mon Dec 28",
        "port": "恩塞纳达（8:00–16:00）",
        "portEn": "Ensenada (8:00 AM–4:00 PM)",
        "emoji": "🦭",
        "highlight": true
      },
      {
        "date": "12/29 周二",
        "dateEn": "Tue Dec 29",
        "port": "返回洛杉矶",
        "portEn": "Return to Los Angeles",
        "emoji": "🏠",
        "highlight": false
      }
    ],
    "ports": [
      {
        "id": "cabo",
        "nameZh": "卡波圣卢卡斯",
        "nameEn": "Cabo San Lucas",
        "emoji": "🐳",
        "datesZh": "12月24日（平安夜 ~13:00 抵达，过夜）· 12月25日（圣诞节全天，过夜）· 12月26日（~17:00 离港）",
        "datesEn": "Dec 24 (Christmas Eve, arrive ~1:00 PM, overnight) · Dec 25 (Christmas Day, full day, overnight) · Dec 26 (depart ~5:00 PM)",
        "dockType": "tender",
        "dockNoteZh": "锚泊接驳港（Tender）：邮轮停在海湾外，需换乘接驳小船 15–20 分钟到达 Cabo Marina 码头。",
        "dockNoteEn": "Tender Port: The ship anchors in the bay; guests take a 15–20 min shuttle tender boat to Cabo San Lucas Marina.",
        "weatherTempZh": "24–27°C 晴暖舒适（早晚与出海风凉约 18–20°C）",
        "weatherTempEn": "75–81°F (24–27°C) sunny & warm; cooler breeze on the water (64–68°F)",
        "weatherIcon": "☀️",
        "vibeZh": "碧蓝果冻海 + 冬季座头鲸迁徙季 + 圣诞暖冬海滩，整整两天半可以慢慢玩！",
        "vibeEn": "Turquoise sea, peak humpback whale migration & sunny Christmas beaches—two and a half unhurried days to enjoy!"
      },
      {
        "id": "ensenada",
        "nameZh": "恩塞纳达",
        "nameEn": "Ensenada",
        "emoji": "🦭",
        "datesZh": "12月28日（周一 8:00 AM – 4:00 PM）",
        "datesEn": "Mon Dec 28, 8:00 AM – 4:00 PM",
        "dockType": "dock",
        "dockNoteZh": "直接靠岸码头（Docked）：步行几分钟就能走出港口大门，无需等接驳船，对长辈和小朋友超级友好。",
        "dockNoteEn": "Docked Port: Walk straight off the gangway—no tender waiting, super easy for kids and seniors.",
        "weatherTempZh": "16–19°C 清凉海风（偏凉，需穿防风外套）",
        "weatherTempEn": "61–66°F (16–19°C) crisp & breezy—bring a windbreaker",
        "weatherIcon": "🌤️",
        "vibeZh": "可爱动物园、世界奇观海蚀喷泉、传奇巴哈炸鱼塔可与葡萄酒山谷，节奏轻松不赶船！",
        "vibeEn": "Hands-on animal park, dramatic ocean blowhole, legendary Baja fish tacos & relaxed coastal charm!"
      }
    ],
    "recommendedSchedule": [
      {
        "dayLabel": "12/24 平安夜下午",
        "dayLabelEn": "Dec 24 · Christmas Eve PM",
        "port": "cabo",
        "emoji": "🐠",
        "titleZh": "玻璃底船看鱼 + 码头散步",
        "titleEn": "Glass-Bottom Boat + Marina Stroll",
        "summaryZh": "下午1点抵港后错峰搭接驳船上岸，就在码头坐 45–60 分钟玻璃底船打卡情人拱门、喂小鱼、看海狮，逛完码头回船吃平安夜大餐！",
        "summaryEn": "After arriving ~1:00 PM, tender ashore for an easy 45–60 min glass-bottom boat to El Arco & sea lions, stroll the Marina, then return for Christmas Eve dinner!"
      },
      {
        "dayLabel": "12/25 圣诞节全天",
        "dayLabelEn": "Dec 25 · Christmas Day",
        "port": "cabo",
        "emoji": "🐳",
        "titleZh": "双体船观鲸 + 码头海豚 或 度假村躺平",
        "titleEn": "Whale Catamaran + Dolphins OR Beach Resort Day",
        "summaryZh": "方案A：上午乘稳当双层双体船出海观鲸，下午步行去码头浅水区摸海豚；方案B：订梅达诺海滩度假村一日通票，全家泳池沙滩晒太阳过暖冬圣诞。",
        "summaryEn": "Option A: Morning stable catamaran whale watching + afternoon Marina Dolphin Encounter. Option B: Full sunny Christmas day relaxing at a Medano Beach resort!"
      },
      {
        "dayLabel": "12/26 上午",
        "dayLabelEn": "Dec 26 · Saturday AM",
        "port": "cabo",
        "emoji": "🎨",
        "titleZh": "吹玻璃工坊 + 圣何塞艺术小镇",
        "titleEn": "Glass Factory + San José Art District",
        "summaryZh": "上午看工匠用火焰吹出彩色玻璃小鱼，再去挂满彩旗的圣何塞老城广场漫步拍照；下午提前回码头排接驳船，17:00 从容启航。",
        "summaryEn": "Watch live glassblowing in the morning, explore San José del Cabo's colorful colonial plaza, and return early for tender boarding before ~5:00 PM departure."
      },
      {
        "dayLabel": "12/28 恩塞纳达",
        "dayLabelEn": "Dec 28 · Ensenada Day",
        "port": "ensenada",
        "emoji": "🐒",
        "titleZh": "PaiPai 动物园 + 海蚀喷泉（或逛吃+回船错峰玩）",
        "titleEn": "PaiPai Park + La Bufadora (or Tacos + Early Ship Fun)",
        "summaryZh": "首选 4 人私家包车打卡 PaiPai 生态动物园 + 海蚀喷泉买吉事果；想更轻松也可去第一街吃炸鱼塔可 + 文化中心，下午提前回船免排队玩北极星和碰碰车！",
        "summaryEn": "Top pick: private 4-person van to PaiPai Ecotourism Park & La Bufadora blowhole! Or enjoy downtown fish tacos + Riviera del Pacífico, then return early for short lines on North Star & bumper cars."
      }
    ]
  },
  "officialLinks": [
    {
      "label": "海洋赞礼号官网主页",
      "labelEn": "Ovation of the Seas Official Ship Page",
      "description": "查看邮轮甲板、餐饮与整体介绍",
      "descriptionEn": "Explore ship decks, dining, staterooms & onboard highlights",
      "url": "https://www.royalcaribbean.com/cruise-ships/ovation-of-the-seas",
      "source": "Royal Caribbean"
    },
    {
      "label": "海洋赞礼号船上玩乐项目",
      "labelEn": "Ovation of the Seas Things to Do",
      "description": "北极星观景舱、SeaPlex 碰碰车、甲板冲浪等",
      "descriptionEn": "North Star capsule, SeaPlex bumper cars, FlowRider & family fun",
      "url": "https://www.royalcaribbean.com/cruise-ships/ovation-of-the-seas/things-to-do",
      "source": "Royal Caribbean"
    },
    {
      "label": "皇家加勒比官方岸上观光总入口",
      "labelEn": "Royal Caribbean Shore Excursions Portal",
      "description": "登录后可绑定 12/21 航次直接预订官方行程（保证等船）",
      "descriptionEn": "Sign in to browse & book guaranteed-return excursions for the Dec 21 sailing",
      "url": "https://www.royalcaribbean.com/shore-excursions",
      "source": "Royal Caribbean"
    },
    {
      "label": "皇家加勒比 · 卡波岸上项目",
      "labelEn": "Royal Caribbean · Cabo San Lucas Excursions",
      "description": "浏览 Cabo San Lucas 官方观鲸、海豚与文化团",
      "descriptionEn": "Official whale watching, dolphin encounter & Cabo highlights tours",
      "url": "https://www.royalcaribbean.com/shore-excursions/port/sjd/cabosanlucas-mexico/",
      "source": "Royal Caribbean"
    },
    {
      "label": "皇家加勒比 · 恩塞纳达岸上项目",
      "labelEn": "Royal Caribbean · Ensenada Excursions",
      "description": "浏览 Ensenada 官方海蚀喷泉、酒庄与城市游",
      "descriptionEn": "Official La Bufadora blowhole, winery & Ensenada sightseeing tours",
      "url": "https://www.royalcaribbean.com/shore-excursions/port/ese/ensenada-mexico/",
      "source": "Royal Caribbean"
    },
    {
      "label": "ResortPass 卡波度假村一日通票",
      "labelEn": "ResortPass · Cabo Hotel Day Passes",
      "description": "在线查询并预订梅达诺海滩与卡波酒店泳池/沙滩日票",
      "descriptionEn": "Check live pool, beach lounger & cabana day passes in Los Cabos",
      "url": "https://www.resortpass.com/s/mx/bcs/hotel-day-passes",
      "source": "ResortPass"
    }
  ],
  "preDepartureTips": [
    {
      "id": "tip-christmas-booking",
      "emoji": "🎄",
      "titleZh": "圣诞旺季务必提前抢订",
      "titleEn": "Book Early for Peak Christmas Week",
      "badgeZh": "最重要",
      "badgeEn": "Priority #1",
      "contentZh": "12月24–26日是欧美圣诞节最热门的旅游高峰，卡波大型双体观鲸船、码头海豚互动名额、梅达诺海滩度假村日票以及恩塞纳达 4 人私家包车都会很快售罄。建议选定心愿单后，提前 1–2 个月在网上锁单，避免临时无位或现场高价。",
      "contentEn": "Dec 24–26 is peak holiday season in Mexico. Large whale-watching catamarans, Marina Dolphin Encounter slots, Medano Beach resort day passes, and private 4-person Ensenada vans sell out quickly—lock in reservations 1–2 months ahead."
    },
    {
      "id": "tip-ship-time",
      "emoji": "⏰",
      "titleZh": "盯紧“船上时间”，注意 1 小时时差",
      "titleEn": "Follow Ship Time vs. Cabo 1-Hour Difference",
      "badgeZh": "防误船",
      "badgeEn": "Time Alert",
      "contentZh": "洛杉矶冬季为太平洋时间 PST（UTC-8），卡波圣卢卡斯为山地时间 MST（UTC-7），当地时间比洛杉矶快 1 小时；恩塞纳达与洛杉矶没有时差。邮轮有时保持 Ship Time 不变，所有接驳船和回船截止时间一律以船方每日通知的 Ship Time 为准，建议把手机设为手动时间或戴一块调好船上时间的手表！",
      "contentEn": "Cabo San Lucas (MST, UTC-7) is 1 hour ahead of Los Angeles & Ensenada (PST, UTC-8) in December. Always double-check whether Ovation stays on Ship Time or adjusts, disable automatic phone time zones ashore, and follow Ship Time for every all-aboard deadline."
    },
    {
      "id": "tip-cabo-tender",
      "emoji": "🚤",
      "titleZh": "卡波接驳船（Tender）领号与过夜规则",
      "titleEn": "Cabo Tender Tickets & Overnight Last-Boat Rules",
      "badgeZh": "卡波必读",
      "badgeEn": "Cabo Must-Know",
      "contentZh": "卡波靠锚不靠岸，12月24日13:00抵港和12月25日上午9–11点是下船高峰。购买皇家加勒比官方行程可优先下船；自由行记得提前在船上指定地点或 App 领取接驳船号码。卡波过夜期间接驳船通常会持续往返至深夜（具体时刻看船上 Cruise Compass），但 12月26日约 17:00 启航，末班接驳船通常提前约 1 小时截止，切记 15:00 前回到码头排队！",
      "contentEn": "Cabo is a tender port (~15–20 min boat shuttle). Official ship excursions get priority tender boarding; independent guests should grab tender tickets early via the onboard desk/app. Overnight tender service runs late (check Cruise Compass), but on Dec 26 (~5:00 PM sail-away) the final tender departs ~1 hour prior—be back at the pier by 3:00 PM."
    },
    {
      "id": "tip-clothing",
      "emoji": "🧥",
      "titleZh": "两套穿衣指南：暖卡波 + 凉恩塞纳达",
      "titleEn": "Pack Two Wardrobes: Warm Cabo & Cool Ensenada",
      "badgeZh": "行李打包",
      "badgeEn": "Packing Guide",
      "contentZh": "卡波白天 24–27°C 像温暖初夏，要备泳衣、速干防晒服、宽檐帽、墨镜和珊瑚友好型防晒霜；但早上出海观鲸海风明显偏凉，而恩塞纳达 12月底只有 16–19°C。给 6 岁小朋友和 60 岁长辈准备“洋葱式穿搭”：薄长袖 + 轻便防风外套（冲锋衣/抓绒衣）+ 舒适防滑运动鞋，海风再大也不怕着凉。",
      "contentEn": "Cabo is sunny and warm (75–81°F / 24–27°C)—pack swimsuits, rash guards, sun hats, and reef-safe sunscreen. However, morning boat breezes and Ensenada (61–66°F / 16–19°C) feel chilly, so bring light windbreakers, fleece layers, long pants, and comfy non-slip sneakers for both your 6-year-old and senior traveler."
    },
    {
      "id": "tip-cash-water",
      "emoji": "💵",
      "titleZh": "小面额美金现金 & 随身瓶装水",
      "titleEn": "Small USD Cash ($1–$20) & Sealed Bottled Water",
      "badgeZh": "实用贴士",
      "badgeEn": "Smart Prep",
      "contentZh": "卡波和恩塞纳达旅游区普遍直接接受美元，提前备足 $1、$5、$10、$20 小面额美金现金，付玻璃底船船票、打车、海蚀喷泉集市吉事果、炸鱼塔可及船员导游小费超级方便（摊贩常找不开 $50/$100 大钞）。墨西哥不建议直接饮用自来水，每次下船前从邮轮带足密封瓶装水，路边饮料可嘱咐不加冰，保护小朋友和长辈的肠胃。",
      "contentEn": "US dollars are widely accepted in both Cabo and Ensenada. Carry plenty of $1, $5, $10, and $20 bills for glass-bottom boats, taxis, churros, fish tacos, and crew tips (vendors rarely break $50/$100 bills). Always bring sealed bottled water from the ship and skip tap ice to keep little and senior tummies happy."
    }
  ],
  "activities": [
    {
      "id": "cabo-whale-watching",
      "port": "cabo",
      "isTopPick": true,
      "recommendedDay": "12月25日 圣诞节上午",
      "recommendedDayEn": "Dec 25 · Christmas Morning",
      "titleZh": "冬季观鲸 + 打卡情人拱门",
      "titleEn": "Whale Watching Catamaran + El Arco",
      "subtitleEn": "Whale Watching Catamaran + El Arco",
      "emoji": "🐳",
      "kidPitchZh": "哇！12月刚好是大鲸鱼游来过圣诞节的季节！我们可以坐上稳稳的大双层帆船，看座头鲸跳出大海拍拍大尾巴、喷出高高的彩虹水柱，还会经过海上的金色石头大门哦！",
      "kidPitchEn": "Yay! Giant humpback whales swim to Cabo right in time for Christmas! Climb aboard a big steady sailboat to watch them splash their huge tails, blow sparkly water spouts, and sail past the giant golden rock arch!",
      "summaryZh": "卡波每年 12月15日正式开启观鲸季，圣诞期间正是座头鲸和灰鲸携幼崽洄游的高峰期！航线一般会先驶过标志性的情人拱门（El Arco）和海狮岩，再驶向太平洋与科尔特斯海交汇水域寻找鲸群。一家四口同行强烈建议选择大型稳当的双层双体帆船（Catamaran），有遮阳棚、洗手间、软座和零食饮品，坚决避开颠簸溅水的充气快艇（Zodiac RIB）。",
      "summaryEn": "Official whale season opens Dec 15, putting Christmas week right in the heart of humpback and gray whale migration! Cruises pass iconic El Arco and the sea lion colony before spotting whales where the Pacific meets the Sea of Cortez. For a 6-year-old and 60-year-old, book a spacious, stable double-decker catamaran with shade, restrooms, and snacks—skip bumpy Zodiac RIB speedboats.",
      "kidNoteZh": "6岁小朋友看到跃出水面的大鲸鱼会超级兴奋！大双体船有围栏和宽敞甲板，部分船还配有水下听音器（Hydrophone）能听鲸鱼唱歌；出发前可备防风薄外套和小零食。",
      "kidNoteEn": "A magical highlight for a 6-year-old! Large catamarans have high safety railings and open decks, and some boats use hydrophones so kids can hear whales sing. Bring a light windbreaker for ocean spray.",
      "seniorNoteZh": "双层双体船空间宽敞、船体极稳且自带船上洗手间和阴凉座位，60岁长辈不用长时间站立也不易晕船。避开快艇（Zodiac）对腰背和膝盖非常友好；容易晕船可提前半小时贴晕船贴。",
      "seniorNoteEn": "Wide double-decker catamarans offer smooth stability, shaded cushioned seating, and onboard restrooms—far gentler on backs and knees than bouncy Zodiac boats. Motion-sickness patches help if sensitive to ocean swells.",
      "highlightsZh": [
        "12月15日刚开季，圣诞期间偶遇座头鲸跃水与甩尾概率极高",
        "顺路近距离打卡情人拱门 El Arco、恋人海滩与海狮岩",
        "大型双体船配备遮阳座椅、洗手间与轻食饮品，老人小孩都安心"
      ],
      "highlightsEn": [
        "Whale season kicks off Dec 15—high odds of breaching humpbacks & tail slaps",
        "Close-up photo pass by El Arco, Lover's Beach & the sea lion colony",
        "Smooth double-decker catamarans with shade, restrooms & refreshments"
      ],
      "duration": "约 2 – 2.5 小时",
      "durationEn": "~2 – 2.5 hours",
      "priceHint": "约 $65 – $115 / 人（儿童常有优惠价）",
      "priceHintEn": "~$65 – $115 / person (child discounts available)",
      "effortLevel": 1,
      "kidRating": 5,
      "seniorRating": 5,
      "tags": [
        "冬季必玩",
        "小朋友超爱",
        "长辈很稳",
        "打卡地标"
      ],
      "tagsEn": [
        "Winter Peak",
        "Kid Favorite",
        "Smooth Ride",
        "Iconic Landmark"
      ],
      "imageKey": "cabo-whales-arch",
      "links": [
        {
          "label": "PezGato 双体船观鲸官网",
          "labelEn": "PezGato Whale Watching Catamaran",
          "url": "https://www.pezgato.com/en/tours/whale-watching",
          "source": "PezGato"
        },
        {
          "label": "Sunrider 双层大船 Whale Rider",
          "labelEn": "Sunrider Double-Decker Whale Rider",
          "url": "https://sunridertours.com/boats/whale-rider/",
          "source": "Sunrider Tours"
        },
        {
          "label": "Cabo Adventures 专业观鲸",
          "labelEn": "Cabo Adventures Whale Watching",
          "url": "https://www.cabo-adventures.com/en/tour/whale-watching-in-cabo",
          "source": "Cabo Adventures"
        },
        {
          "label": "Viator 豪华双体船观鲸预订",
          "labelEn": "Viator Luxury Catamaran Whale Watch",
          "url": "https://www.viator.com/tours/Cabo-San-Lucas/Luxury-Catamaran-Whale-Watching/d50859-3714P32",
          "source": "Viator"
        },
        {
          "label": "皇家加勒比官方 Cabo 岸上游",
          "labelEn": "Royal Caribbean Cabo Shore Excursions",
          "url": "https://www.royalcaribbean.com/shore-excursions/port/sjd/cabosanlucas-mexico/",
          "source": "Royal Caribbean"
        }
      ]
    },
    {
      "id": "cabo-glass-boat",
      "port": "cabo",
      "isTopPick": true,
      "recommendedDay": "12月24日 平安夜下午",
      "recommendedDayEn": "Dec 24 · Christmas Eve PM",
      "titleZh": "玻璃底船 + 码头轻松漫步",
      "titleEn": "Glass-Bottom Boat + Cabo Marina Stroll",
      "subtitleEn": "Glass-Bottom Boat + Cabo Marina Stroll",
      "emoji": "🐠",
      "kidPitchZh": "快低头看脚底下的透明魔法窗户！五颜六色的小黄鱼、条纹鱼就在我们鞋底下游来游去，还能去石头上找懒洋洋晒太阳的小海狮打招呼，下船再去吃一支甜甜的冰淇淋！",
      "kidPitchEn": "Peek through the magic glass window under your feet! Bright yellow and striped tropical fish swim right beneath the boat, sleepy sea lions wave from golden rocks, and sweet gelato waits back at the Marina!",
      "summaryZh": "非常适合 12月24日平安夜下午抵港后的轻松第一站！从接驳船上岸就是 Cabo San Lucas Marina 码头，花 45–60 分钟乘坐玻璃底小船（Glass-Bottom Boat）近距离穿行天涯海角岩柱群、情人拱门、鹈鹕岩（Pelican Rock）喂热带鱼、看海狮群晒太阳；下船后沿着平坦海滨木栈道漫步，逛逛码头旁的 Puerto Paraíso 购物中心买小纪念品或喝杯鲜榨果汁。",
      "summaryEn": "The ideal low-stress arrival plan for Christmas Eve afternoon (~1:00 PM arrival)! Step right off the tender into Cabo Marina for a 45–60 min glass-bottom boat ride to El Arco, Pelican Rock fish viewing, and the sea lion colony. Afterward, enjoy an easy flat boardwalk stroll and air-conditioned browsing at Puerto Paraíso Mall right beside the harbor.",
      "kidNoteZh": "航程短短 45–60 分钟不会坐腻，低头透过船底玻璃看鱼群像移动水族馆，6岁小女孩特别喜欢喂鱼看海狮！上船全程穿好儿童救生衣即可。",
      "kidNoteEn": "Short 45–60 min duration keeps a 6-year-old delighted from start to finish—like riding a floating aquarium! Child life vests are provided right at the dock.",
      "seniorNoteZh": "全程就在接驳船码头周边，不用坐汽车折腾。码头步道平坦且沿途很多海景咖啡馆与长椅，逛累了随时进 Puerto Paraíso 空调商场休息；上下玻璃底船时船员会搀扶。",
      "seniorNoteEn": "Zero car rides needed—everything is steps from the tender pier. The Marina promenade is flat with frequent benches, harbor cafés, and air-conditioned rest stops inside Puerto Paraíso Mall; crew assist gently when boarding the boat.",
      "highlightsZh": [
        "12/24 下午约13:00抵港后零交通无缝衔接，不赶路不疲惫",
        "45–60 分钟打卡情人拱门、鹈鹕岩热带鱼群与海狮聚居礁石",
        "顺游 Cabo Marina 游艇码头与 Puerto Paraíso 室内空调商场"
      ],
      "highlightsEn": [
        "Zero transit stress right after the 1:00 PM Christmas Eve tender arrival",
        "45–60 min cruise past El Arco, Pelican Rock reef fish & sunbathing sea lions",
        "Flat waterfront Marina stroll & air-conditioned Puerto Paraíso Mall right at the pier"
      ],
      "duration": "玻璃底船 45–60 分钟 + 码头漫步 1–2 小时",
      "durationEn": "45–60 min boat + 1–2 hr Marina stroll",
      "priceHint": "玻璃底船约 $20 – $35 / 人（现场小面额美金或网上预订均可）",
      "priceHintEn": "~$20 – $35 / person (book online or pay small USD cash at Marina)",
      "effortLevel": 1,
      "kidRating": 5,
      "seniorRating": 5,
      "tags": [
        "平安夜首推",
        "超轻松",
        "零车程",
        "看鱼看海狮"
      ],
      "tagsEn": [
        "Christmas Eve Pick",
        "Super Easy",
        "No Driving",
        "Fish & Sea Lions"
      ],
      "imageKey": "cabo-glass-boat",
      "links": [
        {
          "label": "Viator 洛斯卡沃斯玻璃底船精选",
          "labelEn": "Viator Los Cabos Glass-Bottom Boats",
          "url": "https://www.viator.com/Los-Cabos-tours/Glass-Bottom-Boat-Tours/d627-g3-c5641",
          "source": "Viator"
        },
        {
          "label": "洛斯卡沃斯旅游局：情人拱门攻略",
          "labelEn": "Visit Los Cabos · El Arco Guide",
          "url": "https://www.visitloscabos.travel/places-to-visit/the-arch-of-cabo-san-lucas/",
          "source": "Visit Los Cabos"
        },
        {
          "label": "Cabo Marina 码头玩法指南",
          "labelEn": "Visit Los Cabos · Cabo Marina Guide",
          "url": "https://www.visitloscabos.travel/blog/post/fun-starts-at-the-cabo-san-lucas-marina/",
          "source": "Visit Los Cabos"
        },
        {
          "label": "Puerto Paraíso 码头购物指南",
          "labelEn": "Puerto Paraíso & Los Cabos Shopping",
          "url": "https://www.visitloscabos.travel/blog/post/5-must-visit-shopping-places-los-cabos/",
          "source": "Visit Los Cabos"
        }
      ]
    },
    {
      "id": "cabo-dolphin-encounter",
      "port": "cabo",
      "isTopPick": true,
      "recommendedDay": "12月25日 圣诞节下午",
      "recommendedDayEn": "Dec 25 · Christmas Afternoon",
      "titleZh": "码头海豚浅水亲密互动",
      "titleEn": "Marina Dolphin Encounter (Shallow Water)",
      "subtitleEn": "Cabo Adventures Dolphin Encounter at Marina",
      "emoji": "🐬",
      "kidPitchZh": "嘘——聪明的小海豚会游到浅水池边，让你轻轻摸一摸它滑溜溜的小肚皮，还会眨眨眼睛给你一个海豚吻和挥手拜拜，奶奶就坐在旁边的凉棚下给你拍最美照片！",
      "kidPitchEn": "Shhh—a friendly smiling dolphin swims right up to the shallow pool so you can gently pet its smooth belly, trade high-fives, and get a sweet dolphin kiss while Grandma cheers from the shady wooden deck!",
      "summaryZh": "Cabo Adventures 的海豚互动中心（Cabo Dolphins）就在 Cabo 码头核心区，从邮轮接驳船下船步行 5–10 分钟即达！专为低龄儿童和家庭设计的 Dolphin Encounter（浅水互动）不需要会游泳，小朋友站在齐腰浅水平台上就能和温顺的太平洋宽吻海豚握手、轻抚、互动并学习海洋保护知识；长辈既可一起下水，也可选择在带遮阳棚的观景台舒适观礼。",
      "summaryEn": "Located just a flat 5–10 minute walk from the Cabo tender pier, Cabo Adventures' Dolphin Encounter is purpose-built for young children and multi-generational families. No swimming skills are needed—participants stand on a waist-deep shallow lagoon platform to pet, signal, and learn about gentle Pacific bottlenose dolphins, while non-swimming seniors can relax on the shaded viewing deck.",
      "kidNoteZh": "浅水平台互动最低年龄门槛极友好（1–4岁起即可参与，6岁完全独立稳妥），全程穿救生衣并由专业驯养师一对一引导。注意：为保护海豚眼睛，入池禁止携带自有手机/相机，可现场选购官方摄影套餐。",
      "kidNoteEn": "Ideal for a 6-year-old (no deep-water swimming required; child life vest and dedicated marine trainer included). Note: personal phones/cameras aren't allowed in the lagoon to keep dolphins safe, and professional photo packages are sold on-site.",
      "seniorNoteZh": "从接驳码头平路步行几分钟就到，完全不折腾交通！如果 60 岁长辈不想下水着凉，可以舒舒服服坐在阴凉观景露台看孙女与海豚互动，喝杯饮品轻松拍照打卡（场地外围区域视野好）。",
      "seniorNoteEn": "An effortless flat walk from the tender pier with zero bus transfers. If your 60-year-old prefers to stay dry, the shaded poolside deck offers comfy seating and clear views to watch the kids beam with joy.",
      "highlightsZh": [
        "步行即达接驳船码头，无需转车，省时省力",
        "浅水池平台互动，不会游泳的 6 岁宝宝也能安全亲近海豚",
        "设有遮阳休息观景区域，长辈不下水也能舒适陪伴"
      ],
      "highlightsEn": [
        "5–10 min flat walk from the tender pier—zero transfer hassle",
        "Shallow-water lagoon platform designed safely for 6-year-olds (no swimming needed)",
        "Shaded viewing deck for grandma/grandpa to relax and cheer comfortably"
      ],
      "duration": "约 1 小时（含行前讲解与更衣，实际水池互动约 30–40 分钟）",
      "durationEn": "~1 hour total (~30–40 min in-water lagoon session)",
      "priceHint": "约 $110 – $150 / 人（官方摄影照片另计）",
      "priceHintEn": "~$110 – $150 / person (optional photo package extra)",
      "effortLevel": 1,
      "kidRating": 5,
      "seniorRating": 5,
      "tags": [
        "小朋友梦想",
        "码头步行达",
        "浅水安全",
        "圣诞抢手"
      ],
      "tagsEn": [
        "Kid Dream",
        "Walk from Pier",
        "Shallow & Safe",
        "Books Fast"
      ],
      "imageKey": "cabo-dolphin",
      "links": [
        {
          "label": "Cabo Adventures 海豚浅水互动官网",
          "labelEn": "Cabo Adventures Dolphin Encounter",
          "url": "https://www.cabo-adventures.com/en/tour/dolphin-encounter-cabo",
          "source": "Cabo Adventures"
        },
        {
          "label": "皇家加勒比官方 Cabo 海豚行程入口",
          "labelEn": "Royal Caribbean Cabo Excursions",
          "url": "https://www.royalcaribbean.com/shore-excursions/port/sjd/cabosanlucas-mexico/",
          "source": "Royal Caribbean"
        },
        {
          "label": "皇家加勒比 Cabo 亲子玩法灵感",
          "labelEn": "Royal Caribbean Cabo Family Guide",
          "url": "https://www.royalcaribbean.com/inspire/mexico-cabo-san-lucas-shore-excursions",
          "source": "Royal Caribbean"
        }
      ]
    },
    {
      "id": "cabo-medano-resort-daypass",
      "port": "cabo",
      "isTopPick": true,
      "recommendedDay": "12月25日 圣诞节全天",
      "recommendedDayEn": "Dec 25 · Christmas Full Day",
      "titleZh": "梅达诺海滩度假村一日通票",
      "titleEn": "Medano Beach Resort Day Pass",
      "subtitleEn": "Medano Beach Resort Day Pass",
      "emoji": "🏖️",
      "kidPitchZh": "圣诞节不用穿厚棉袄啦！我们要在暖暖的金色沙滩上堆超级大城堡，跳进温温的蓝色游泳池里打水仗，累了就和爷爷奶奶躺在椰子树下的大太阳伞下喝芒果汁！",
      "kidPitchEn": "No winter coats this Christmas! Build giant sandcastles on sunny golden sand, splash in a warm sparkling pool, and sip sweet mango smoothies under a big shady palm umbrella with Grandma!",
      "summaryZh": "卡波大多数海滩浪大不能下水，而梅达诺海滩（Médano Beach）是全城最平缓、最适合亲子戏水的安全海湾！12月25日圣诞节非常适合买一张度假村一日通票（Day Pass），享用恒温泳池、沙滩遮阳躺椅、干净冲淋更衣室与餐饮抵用券。在线平台 ResortPass 可直接预订梅达诺海滩边的 Casa Dorada 等酒店日票；若心仪同在梅达诺海滩的 Pueblo Bonito Rosé 或 Villa del Palmar，因两家偏度假会员制，建议提前发邮件/致电酒店确认圣诞当日是否开放直购日票或 Spa 通行证。",
      "summaryEn": "Unlike Cabo's rough Pacific beaches, Médano Beach is a calm, swimmable bay—perfect for a laid-back sunny Christmas Day! A resort Day Pass gives the family heated pools, shaded loungers, clean showers/restrooms, and food-and-beverage credits. Book confirmed online day passes at Medano beachfront resorts like Casa Dorada via ResortPass; for nearby Pueblo Bonito Rosé or Villa del Palmar (often guest/member-focused), contact the resorts directly in advance to ask about Christmas day or spa passes.",
      "kidNoteZh": "恒温泳池 + 细软白沙 + 温和海浪，6岁小朋友带个小挖沙桶就能开心玩一下午，还能遥望停在海湾里的海洋赞礼号大邮轮！",
      "kidNoteEn": "Heated resort pools, soft golden sand, and gentle bay waves keep a 6-year-old happily building sandcastles for hours—with Ovation of the Seas anchored right in view!",
      "seniorNoteZh": "全场最治愈放松的方案！有遮阳伞、柔软沙滩躺椅、空调餐厅和干净洗手间，60岁长辈晒晒暖冬太阳、看看海景、随时回遮阴处午休，零赶路压力。从码头打车仅 8–10 分钟。",
      "seniorNoteEn": "The single most restful option of the entire cruise: shaded cushioned loungers, heated pools, beachfront dining, spotless restrooms, and just an 8–10 minute taxi ride from the Marina.",
      "highlightsZh": [
        "卡波少数可安全下水游泳的平静海湾，远眺自家大邮轮拍照超美",
        "恒温泳池 + 遮阳躺椅 + 冲淋洗手间，比公共海滩舒适十倍",
        "ResortPass 可直接锁单 Casa Dorada 等梅达诺海滩酒店日票"
      ],
      "highlightsEn": [
        "Calm, swimmable Médano Bay with postcard views of Ovation of the Seas",
        "Heated pools, shaded loungers, showers & full poolside dining service",
        "Instant online Day Pass booking via ResortPass (e.g. Casa Dorada) + resort inquiries"
      ],
      "duration": "全天灵活（约 4 – 6 小时，随心进出）",
      "durationEn": "Flexible full day (~4 – 6 hours at your own pace)",
      "priceHint": "约 $75 – $140 / 成人（多数含高额餐饮抵用券，儿童半价或优惠）",
      "priceHintEn": "~$75 – $140 / adult (often includes generous food/drink credit; child rates lower)",
      "effortLevel": 1,
      "kidRating": 5,
      "seniorRating": 5,
      "tags": [
        "圣诞节首推",
        "长辈超轻松",
        "恒温泳池",
        "可游泳海滩"
      ],
      "tagsEn": [
        "Christmas Pick",
        "Ultra Relaxing",
        "Heated Pool",
        "Swimmable Beach"
      ],
      "imageKey": "cabo-beach-resort",
      "links": [
        {
          "label": "ResortPass 卡波度假村日票总览",
          "labelEn": "ResortPass · Cabo Day Passes",
          "url": "https://www.resortpass.com/s/mx/bcs/hotel-day-passes",
          "source": "ResortPass"
        },
        {
          "label": "ResortPass · Casa Dorada 梅达诺日票",
          "labelEn": "ResortPass · Casa Dorada (Medano)",
          "url": "https://www.resortpass.com/hotels/casa-dorada-los-cabos",
          "source": "ResortPass"
        },
        {
          "label": "Pueblo Bonito Rosé 度假村官网",
          "labelEn": "Pueblo Bonito Rosé Official Site",
          "url": "https://www.pueblobonito.com/resorts/rose",
          "source": "Pueblo Bonito"
        },
        {
          "label": "Villa del Palmar Los Cabos 官网",
          "labelEn": "Villa del Palmar Los Cabos Official Site",
          "url": "https://cabo.villadelpalmar.com/",
          "source": "Villa del Palmar"
        }
      ]
    },
    {
      "id": "cabo-glass-factory-sjc",
      "port": "cabo",
      "isTopPick": false,
      "recommendedDay": "12月26日 上午",
      "recommendedDayEn": "Dec 26 · Saturday Morning",
      "titleZh": "吹玻璃工坊 + 圣何塞艺术小镇",
      "titleEn": "The Glass Factory + San José Art District",
      "subtitleEn": "The Glass Factory + San José del Cabo Art District",
      "emoji": "🎨",
      "kidPitchZh": "快看呀！魔术师一样的叔叔把火红亮晶晶的玻璃吹成了一只蓝色小鱼！看完魔法玻璃，我们再去挂满彩色剪纸小旗子的童话广场拍照片，就像走进电影《寻梦环游记》里一样！",
      "kidPitchEn": "Look! Real-life glass magicians blow glowing fiery glass into sparkling blue fish right before your eyes! Then we'll wander under rainbow paper flags in a storybook plaza straight out of Coco!",
      "summaryZh": "非常适合 12月26日离港前的半日文化漫游！先去卡波老牌手工吹玻璃工坊（The Glass Factory，1990年创立），免费近距离观看匠人将环保再生玻璃熔化吹制成海豚、小鱼、花瓶和彩杯（工坊通常下午2点前最活跃，上午去最佳）；随后乘车约 35–40 分钟前往充满西班牙殖民风情的圣何塞历史艺术区（San José del Cabo Art District），在挂满墨西哥彩色镂空剪纸旗（Papel Picado）的米哈雷斯广场（Plaza Mijares）周边逛画廊、吃一份手工雪糕。",
      "summaryEn": "A wonderful dry-land cultural morning before departing Cabo on Dec 26! Start at Cabo's historic Glass Factory (founded 1990) to watch artisans transform glowing recycled glass into colorful fish, dolphins, and glassware—best visited before 2:00 PM while the furnaces are active. Continue 35–40 minutes up the coast to San José del Cabo's Historic Art District for cobblestone galleries, shaded courtyards, and festive papel picado flags around Plaza Mijares.",
      "kidNoteZh": "小朋友看炽热玻璃从火炉里变成可爱小海龟或海豚时眼睛都会发亮！观摩时站在安全围栏外即可，结束后可以让小朋友在展厅挑一件小小的蓝色玻璃小鱼留作纪念。",
      "kidNoteEn": "Kids are mesmerized watching glowing molten glass turn into tiny turtles and blue fish! Viewing happens safely behind a barrier, and the showroom is great for picking out a tiny glass souvenir.",
      "seniorNoteZh": "艺术小镇节奏舒缓文艺，色彩缤纷超级出片。广场周边有树荫长椅和精致庭院咖啡馆，但石板路略微不平，给长辈穿防滑平底运动鞋更舒服。注意 12/26 约 17:00 离港，建议包车或跟上午半日团，最晚 14:30 从小镇返程回码头。",
      "seniorNoteEn": "Unhurried, picturesque, and full of shaded courtyard cafés and benches around Plaza Mijares. Cobblestones can be slightly uneven, so wear supportive sneakers. Since the ship departs ~5:00 PM on Dec 26, head back toward the Marina by 2:30 PM.",
      "highlightsZh": [
        "上午现场直击匠人吹制彩色环保玻璃，寓教于乐且免费参观",
        "漫步圣何塞老城广场与彩色剪纸旗街区，满满墨西哥人文风情",
        "避开水上游玩，正好适合 12/26 上午离港前干爽轻松地逛拍"
      ],
      "highlightsEn": [
        "Free live glassblowing demo during peak morning furnace hours",
        "Festive papel picado banners, colonial plaza & charming local galleries",
        "Clean, dry-clothes half-day outing ideal before Saturday's 5:00 PM sail-away"
      ],
      "duration": "约 3.5 – 4 小时（含往返车程）",
      "durationEn": "~3.5 – 4 hours (including roundtrip drive)",
      "priceHint": "吹玻璃工坊免费参观；包车/半日文化团约 $45 – $85 / 人",
      "priceHintEn": "Glass Factory entry free; half-day tour / driver ~$45 – $85 / person",
      "effortLevel": 2,
      "kidRating": 4,
      "seniorRating": 4,
      "tags": [
        "12/26上午佳选",
        "寻梦环游记风",
        "手工魔法",
        "文艺拍照"
      ],
      "tagsEn": [
        "Dec 26 AM Pick",
        "Coco Vibes",
        "Glass Magic",
        "Photo Spot"
      ],
      "imageKey": "cabo-culture-camel",
      "links": [
        {
          "label": "The Glass Factory 吹玻璃工坊指南",
          "labelEn": "The Glass Factory Cabo Visitor Guide",
          "url": "https://www.loscabosguide.com/glass-factory-cabo/",
          "source": "Los Cabos Guide"
        },
        {
          "label": "圣何塞艺术小镇与画廊官方攻略",
          "labelEn": "Visit Los Cabos · Art District Guide",
          "url": "https://www.visitloscabos.travel/blog/post/a-guide-to-los-cabos-art-districts-galleries/",
          "source": "Visit Los Cabos"
        },
        {
          "label": "圣何塞历史中心与 Art Walk 官网",
          "labelEn": "San José Historic Center & Art Walk",
          "url": "https://centrohistoricosanjosedelcabo.com/en/eventos/art-walk",
          "source": "Centro Histórico SJC"
        }
      ]
    },
    {
      "id": "cabo-camel-safari",
      "port": "cabo",
      "isTopPick": false,
      "recommendedDay": "12月25日 或 12月26日（备选）",
      "recommendedDayEn": "Dec 25 or Dec 26 (Optional)",
      "titleZh": "沙漠海滩骑骆驼奇遇记",
      "titleEn": "Outback & Beach Camel Safari",
      "subtitleEn": "Cabo Adventures Outback & Camel Safari",
      "emoji": "🐪",
      "kidPitchZh": "在仙人掌沙漠和大海边骑上温顺的大骆驼咯噔咯噔散步，还会学着拍出香喷喷的墨西哥玉米饼，摸摸大骆驼毛茸茸的脖子跟它做好朋友！",
      "kidPitchEn": "Clip-clop along a golden ocean beach on a gentle, fluffy camel beside tall desert cactuses, then press your own warm handmade Mexican tortillas for lunch!",
      "summaryZh": "卡波非常有特色的陆地备选体验！由 Cabo Adventures 在太平洋沿岸的 Tierra Sagrada 生态牧场运营，包含沙漠生态徒步认识巨型仙人掌、乘坐越野卡车（Unimog）进入牧场、沿着绝美太平洋海滩温柔骑乘骆驼约 20 分钟，最后还能体验手工现做墨西哥玉米饼（Tortilla）和地道墨西哥午餐。",
      "summaryEn": "A unique Baja outback optional adventure operated by Cabo Adventures at Tierra Sagrada ranch on the Pacific coast. Includes a guided cactus nature walk, an open-air Unimog 4×4 desert ride, a gentle 20-minute beach camel walk led by handlers, handmade tortilla-making, and a traditional Mexican buffet lunch.",
      "kidNoteZh": "最低年龄限制为 5 岁，6 岁小女孩刚好达标！骆驼性格温顺、由专人牵行沿着平缓沙滩慢走，安全感满满；骑完还能自己动手压墨西哥薄饼吃，趣味性十足。",
      "kidNoteEn": "Minimum age is 5+, so a 6-year-old qualifies smoothly! Friendly camels are guided slowly along flat sand, and kids love petting them and making fresh tortillas afterward.",
      "seniorNoteZh": "⚠️ 长辈须知：往返牧场途中有一段约 15–20 分钟乘坐军用越野卡车（Unimog）穿越土路的颠簸路段，且上下骆驼需要抬腿跨坐。如果 60 岁长辈腰椎或膝盖怕颠簸，建议慎选本项目，优先选择观鲸、海豚或度假村一日通票。",
      "seniorNoteEn": "⚠️ Senior Note: Getting to the ranch includes a bumpy ~15–20 min dirt-road Unimog 4×4 transfer, and mounting a camel requires stepping onto a saddle. Skip this if your 60-year-old has back or knee sensitivity—whale watching, dolphins, or Medano Beach are much gentler.",
      "highlightsZh": [
        "5岁起可参加，6岁小朋友体验独一无二的“左手沙漠、右手大海”骑骆驼",
        "附带仙人掌自然科普、手工压玉米饼与墨西哥自助午餐",
        "适合体能不错的家庭作为卡波第 2–3 天备选冒险项目"
      ],
      "highlightsEn": [
        "Ages 5+ welcome—memorable desert-meets-ocean camel walk along the beach",
        "Includes cactus ecology walk, tortilla-making & authentic Mexican buffet",
        "Fun optional adventure for active families (note bumpy Unimog desert ride)"
      ],
      "duration": "约 4 – 4.5 小时（含码头往返接送）",
      "durationEn": "~4 – 4.5 hours (with Marina transfers)",
      "priceHint": "约 $119 – $145 / 人（含餐与往返交通）",
      "priceHintEn": "~$119 – $145 / person (includes lunch & transfers)",
      "effortLevel": 3,
      "kidRating": 5,
      "seniorRating": 3,
      "tags": [
        "备选冒险",
        "5岁以上可玩",
        "含手作玉米饼",
        "长辈注意颠簸"
      ],
      "tagsEn": [
        "Optional Adventure",
        "Ages 5+",
        "Tortilla Making",
        "Bumpy Ride Note"
      ],
      "imageKey": "cabo-culture-camel",
      "links": [
        {
          "label": "Cabo Adventures 沙漠骑骆驼官网",
          "labelEn": "Cabo Adventures Outback & Camel Safari",
          "url": "https://www.cabo-adventures.com/en/tour/outback-and-camel-safari",
          "source": "Cabo Adventures"
        },
        {
          "label": "洛斯卡沃斯旅游局：骑骆驼官方介绍",
          "labelEn": "Visit Los Cabos · Camel Ride Tours",
          "url": "https://www.visitloscabos.travel/things-to-do/outdoor-adventures/camel-ride-tours/",
          "source": "Visit Los Cabos"
        },
        {
          "label": "皇家加勒比 Cabo 官方岸上项目",
          "labelEn": "Royal Caribbean Cabo Excursions",
          "url": "https://www.royalcaribbean.com/shore-excursions/port/sjd/cabosanlucas-mexico/",
          "source": "Royal Caribbean"
        }
      ]
    },
    {
      "id": "ensenada-paipai-bufadora",
      "port": "ensenada",
      "isTopPick": true,
      "recommendedDay": "12月28日 恩塞纳达首选",
      "recommendedDayEn": "Dec 28 · Ensenada Top Pick",
      "titleZh": "PaiPai 生态动物园 + 海蚀喷泉组合",
      "titleEn": "PaiPai Ecotourism Park + La Bufadora",
      "subtitleEn": "PaiPai Ecotourism Park + La Bufadora (Top Pick)",
      "emoji": "🐒",
      "kidPitchZh": "今天要当小小动物饲养员啦！去 PaiPai 动物园近距离认识松鼠猴、小羊驼和毛茸茸的小浣熊，再去海边看大石头“打喷嚏”喷出十层楼高的彩虹水柱，买一根热乎乎的肉桂吉事果！",
      "kidPitchEn": "Be a junior zookeeper today! Meet adorable squirrel monkeys and fluffy animals at PaiPai Park, watch the ocean cliff 'sneeze' a giant rainbow water spout at La Bufadora, and share warm cinnamon churros!",
      "summaryZh": "恩塞纳达一家四口头号首选！将距离港口约 35–45 分钟车程的南部两条明星景点无缝串联：先逛口碑极佳的 PaiPai 生态保护动物园（PAIPAI Conservation Center），小朋友可体验近距离动物科普互动、喂食温和动物；再去北美著名的自然奇观海蚀喷泉（La Bufadora），看巨浪撞击海蚀洞冲出高达数十米的水柱，顺路逛逛喷泉入口热热闹闹的墨西哥手工艺集市，尝刚出锅的香脆吉事果（Churros）。强烈建议包一辆 4 人私家商务车（带“准时回船保障”）或直接预订皇家加勒比官方行程！",
      "summaryEn": "Our #1 Ensenada pick for a family of four! Both highlights sit along the same scenic Punta Banda peninsula (~35–45 min south of the cruise pier). Spend the morning with hands-on animal encounters at PAIPAI Conservation Center, then visit North America's famous marine blowhole, La Bufadora, lined with colorful souvenir stalls and fresh hot churros. Strongly recommend booking a private 4-person van (with Back-to-Ship guarantee) or an official Royal Caribbean excursion.",
      "kidNoteZh": "6岁女孩绝对会爱疯的组合！PaiPai 动物园可以近距离互动萌宠（部分特色互动票需提前选好套餐）；看海蚀喷泉时牵好小朋友，记得给相机和衣服做好防海雾水花准备。",
      "kidNoteEn": "Pure magic for a 6-year-old! Pre-select your preferred animal interaction package at PaiPai Park, hold hands along the cliffside viewing rail at La Bufadora, and enjoy the sparkly sea mist.",
      "seniorNoteZh": "强烈推荐 4 人私家包车（不要拼大巴赶集合），司机直接在恩塞纳达港口接送，想坐下歇脚或拍照都能自己定节奏！海蚀喷泉集市有小幅缓坡，12月底海边约 16–19°C 风较大，给长辈备好防风外套和围巾。",
      "seniorNoteEn": "A private 4-person van is much nicer for a 60-year-old than a crowded tour bus—door-to-door pickup right outside the port with total flexibility to rest anytime. The market walkway to La Bufadora has a gentle incline and crisp 61–66°F ocean wind, so bring a warm jacket.",
      "highlightsZh": [
        "动物互动 + 世界级自然海蚀喷泉 + 墨西哥集市吉事果，老少皆宜",
        "两个景点同在恩塞纳达南部 Punta Banda 方向，顺路不绕远",
        "建议预订 4 人私家包车或邮轮官方团，14:30 前轻松回到码头不赶船"
      ],
      "highlightsEn": [
        "Hands-on wildlife encounters + dramatic ocean blowhole + warm churros market",
        "Both stops share the same Punta Banda coastal route—easy half-day loop",
        "Private 4-person van or official ship tour guarantees relaxed return before 2:30 PM"
      ],
      "duration": "约 4.5 – 5.5 小时（8:30 出发，约 14:00 返回港口）",
      "durationEn": "~4.5 – 5.5 hours (depart ~8:30 AM, return ~2:00 PM)",
      "priceHint": "私家包车约 $160 – $260 / 车（4人平摊很划算）；动物园门票/互动套餐另计约 $25 – $65 / 人",
      "priceHintEn": "Private van ~$160 – $260 total (split 4 ways); PaiPai park packages ~$25 – $65 / person",
      "effortLevel": 2,
      "kidRating": 5,
      "seniorRating": 4,
      "tags": [
        "恩塞纳达首选",
        "小朋友超爱",
        "建议4人包车",
        "自然奇观"
      ],
      "tagsEn": [
        "Ensenada #1",
        "Kid Favorite",
        "Private Van Ideal",
        "Natural Wonder"
      ],
      "imageKey": "ensenada-paipai-bufadora",
      "links": [
        {
          "label": "PaiPai 生态动物园官网与互动套票",
          "labelEn": "PaiPai Park Official Packages",
          "url": "https://paipaipark.com/en/packages",
          "source": "PAIPAI Conservation Center"
        },
        {
          "label": "La Bufadora 海蚀喷泉游客官方指南",
          "labelEn": "La Bufadora Visitor Info & Guide",
          "url": "https://www.labufadoraensenada.com/",
          "source": "La Bufadora Guide"
        },
        {
          "label": "当地游：PaiPai 动物园接送与行程",
          "labelEn": "Ensenada Excursions · PaiPai Tour",
          "url": "https://www.ensenadaexcursionsandtours.com/pai-pai-ensenada",
          "source": "Ensenada Excursions"
        },
        {
          "label": "Viator：PaiPai + 海蚀喷泉私人包车游",
          "labelEn": "Viator PaiPai & La Bufadora Private Tour",
          "url": "https://www.viator.com/tours/Ensenada/Ensenadas-Ziplines-Pai-Pai-Zoo-and-Bufadora-Private-tour/d26218-129644P14",
          "source": "Viator"
        },
        {
          "label": "皇家加勒比官方恩塞纳达岸上观光",
          "labelEn": "Royal Caribbean Ensenada Excursions",
          "url": "https://www.royalcaribbean.com/shore-excursions/port/ese/ensenada-mexico/",
          "source": "Royal Caribbean"
        }
      ]
    },
    {
      "id": "ensenada-valle-wineries",
      "port": "ensenada",
      "isTopPick": false,
      "recommendedDay": "12月28日 恩塞纳达备选",
      "recommendedDayEn": "Dec 28 · Ensenada Alternative",
      "titleZh": "瓜达卢佩山谷酒庄轻松游",
      "titleEn": "Valle de Guadalupe Family Wineries",
      "subtitleEn": "Valle de Guadalupe Family-Friendly Wineries",
      "emoji": "🍇",
      "kidPitchZh": "我们去阳光照耀的葡萄山谷野餐吧！那里有超级大的草坪可以奔跑，有漂亮的小骏马在马厩里吃草，还有像大木桶一样的有趣屋子和香喷喷的烤面包！",
      "kidPitchEn": "Let's picnic in a sunny vineyard valley! Run across big open lawns, wave hello to handsome Azteca horses in the stables, climb a giant wooden wine-barrel deck, and taste warm country bread!",
      "summaryZh": "素有“墨西哥纳帕谷”美誉的瓜达卢佩山谷（Valle de Guadalupe）距恩塞纳达港口仅约 35–45 分钟车程，盛产墨西哥九成以上的精品葡萄酒！如果爸爸妈妈和长辈喜欢美食美酒、想避开景区人潮，可以精选亲子友好型酒庄：如名厨 Javier Plascencia 打造的露天葡萄园烤肉餐厅 Finca Altozano（大草坪、田园风景超惬意），或拥有西班牙庄园风情与阿兹特克骏马马场的 Adobe Guadalupe 酒庄，享受慢节奏 Farm-to-Table 田园午餐。",
      "summaryEn": "Known as 'Mexico's Napa Valley,' Valle de Guadalupe sits just 35–45 minutes northeast of the Ensenada cruise port. Ideal for parents and seniors craving scenery and gourmet food: pick open-air, family-friendly estates like Chef Javier Plascencia's rustic vineyard grill Finca Altozano (wide outdoor grounds & giant barrel deck) or Adobe Guadalupe Winery & Estates (hacienda architecture and friendly Azteca horses).",
      "kidNoteZh": "选择带开阔庭院和马场的酒庄（如 Adobe Guadalupe 可以看漂亮的骏马，Finca Altozano 有木质大酒桶观景台和开阔空地），小朋友既能亲近自然又不无聊；不过相比动物园，小朋友趣味度略低一筹。",
      "kidNoteEn": "Open lawns at Finca Altozano and Azteca horses at Adobe Guadalupe keep a 6-year-old entertained outdoors, though animal-loving kids will usually prefer PaiPai Park.",
      "seniorNoteZh": "60岁长辈会非常喜欢！山谷风景开阔宁静、空气清新，品一杯地道 Baja 红酒配农家新鲜烤菜，全程坐私家车点对点接送，走路很少、完全不累。注意 12月底山谷清晨偏凉，带件暖外套。",
      "seniorNoteEn": "A top favorite for seniors! Peaceful rolling hills, crisp vineyard air, farm-to-table cuisine, and door-to-door private transport with minimal walking. Bring a cozy sweater for cool December valley breezes.",
      "highlightsZh": [
        "墨西哥最负盛名的美食美酒山谷，田园建筑与葡萄园风景绝美",
        "Finca Altozano 露天乡野餐桌 + Adobe Guadalupe 庄园骏马，亲子皆友好",
        "私家包车慢节奏 1–2 家酒庄即可，轻松保证 14:30 前回船"
      ],
      "highlightsEn": [
        "Mexico's premier wine & culinary valley just 35–45 min from the port",
        "Open-air lawns at Finca Altozano & hacienda horses at Adobe Guadalupe",
        "Unhurried private driver for 1–2 estates ensures an easy return by 2:30 PM"
      ],
      "duration": "约 4.5 – 5 小时（建议精选 1–2 家酒庄 + 午餐）",
      "durationEn": "~4.5 – 5 hours (1–2 estates + leisurely lunch)",
      "priceHint": "私家包车约 $180 – $280 / 车；品酒与田园午餐另计约 $30 – $65 / 人",
      "priceHintEn": "Private driver ~$180 – $280 / van; tastings & lunch ~$30 – $65 / person",
      "effortLevel": 1,
      "kidRating": 3,
      "seniorRating": 5,
      "tags": [
        "长辈超爱",
        "美食美酒",
        "田园风光",
        "慢节奏"
      ],
      "tagsEn": [
        "Senior Favorite",
        "Wine & Dining",
        "Scenic Valley",
        "Slow Pace"
      ],
      "imageKey": "ensenada-valley-tacos",
      "links": [
        {
          "label": "Finca Altozano 葡萄园烤肉餐厅官网",
          "labelEn": "Finca Altozano Official Site",
          "url": "https://fincaltozano.com/",
          "source": "Finca Altozano"
        },
        {
          "label": "Adobe Guadalupe 酒庄与马场官网",
          "labelEn": "Adobe Guadalupe Winery & Horses",
          "url": "https://adobeguadalupe.com/en/",
          "source": "Adobe Guadalupe"
        },
        {
          "label": "Viator 瓜达卢佩山谷私人包车游",
          "labelEn": "Viator Valle de Guadalupe Private Tour",
          "url": "https://www.viator.com/tours/Ensenada/Private-tour-in-Valle-de-Guadalupe/d26218-278786P1",
          "source": "Viator"
        },
        {
          "label": "皇家加勒比官方恩塞纳达酒庄团",
          "labelEn": "Royal Caribbean Ensenada Excursions",
          "url": "https://www.royalcaribbean.com/shore-excursions/port/ese/ensenada-mexico/",
          "source": "Royal Caribbean"
        }
      ]
    },
    {
      "id": "ensenada-downtown-ship",
      "port": "ensenada",
      "isTopPick": false,
      "recommendedDay": "12月28日 上午逛吃 + 下午回船",
      "recommendedDayEn": "Dec 28 · Morning Stroll + Early Ship Fun",
      "titleZh": "港口老街逛吃 + 回船错峰玩爆赞礼号",
      "titleEn": "Downtown Fish Tacos + Riviera + Ovation Ship Fun",
      "subtitleEn": "First Street Fish Tacos + Riviera del Pacífico + Ovation Ship Fun",
      "emoji": "🌮",
      "kidPitchZh": "上午在海边逛逛白墙花园城堡、吃外酥里嫩的炸鱼小卷饼，中午早早跑回我们的大邮轮！趁大家还没回来，不用排队就能坐“北极星”大玻璃球飞上天空，再去玩碰碰车啦！",
      "kidPitchEn": "Stroll a white arched garden palace and munch crispy fish tacos in the morning, then dash back to our big ship early—zoom up to the sky in the North Star glass pod and drive SeaPlex bumper cars with almost no line!",
      "summaryZh": "高性价比、零舟车劳顿的聪明玩法！恩塞纳达是直接靠岸港，上午 9:30 不慌不忙走下邮轮，沿着海滨步道看看巨型国旗广场，去 1930 年建成的复古白墙拱廊地标“太平洋里维埃拉文化中心（Centro Cultural Riviera）”逛花园拍照；顺路打卡米其林指南推荐的传奇巴哈炸鱼塔可老店 Tacos Fenix（Tacos Mi Ranchito El Fenix）或码头附近人气海鲜餐车 Mariscos El Güero。中午 12:30–13:00 提前回船，趁大部分游客还在岸上，几乎零排队畅玩海洋赞礼号招牌的“北极星”高空玻璃舱（North Star）和 SeaPlex 室内碰碰车！",
      "summaryEn": "A budget-friendly, zero-fatigue strategy! Since Ensenada is directly docked, stroll ashore around 9:30 AM to admire the whitewashed 1930s gardens of Riviera del Pacífico Cultural Center and taste iconic Baja fish tacos at Michelin-recognized Tacos Fenix (Tacos Mi Ranchito El Fenix) or harbor seafood cart Mariscos El Güero. Return onboard by 12:30–1:00 PM while crowds are still ashore to enjoy Ovation's signature North Star glass capsule and SeaPlex bumper cars with super short lines!",
      "kidNoteZh": "上午吃不辣的酥脆炸鱼塔可（告诉老板不放辣酱），下午回到温暖的船上，6岁女孩在 SeaPlex 室内馆玩碰碰车、坐北极星俯瞰整艘大邮轮和海岸线，体验值直接拉满！（提示：SeaPlex 碰碰车和北极星有身高要求，上船前在 Royal App 核对当日场次并提前预约免费港口时段。）",
      "kidNoteEn": "Order mild crispy fish tacos (no salsa) for lunch, then enjoy warm indoor fun onboard! Check height requirements and reserve complimentary port-day North Star & SeaPlex bumper car sessions early in the Royal Caribbean App.",
      "seniorNoteZh": "全程最省力零晕车！港口出来可花几美金坐接驳小巴或出租车 5 分钟直达第一街与文化中心，路面平坦开阔；中午早早回船吃熟悉温暖的邮轮自助餐/正餐，下午还能在全景落地窗 Two70 休息看海。",
      "seniorNoteEn": "Zero long bus rides and effortless pacing! Take a quick 5-minute port shuttle or taxi straight to First Street and Riviera's flat garden courtyards, then enjoy a cozy onboard lunch and panoramic ocean lounging at Two70.",
      "highlightsZh": [
        "打卡米其林推荐传奇炸鱼塔可 Tacos Fenix 与海鲜老字号 Mariscos El Güero",
        "免费漫步 1930 年代好莱坞风情白墙花园地标 Riviera del Pacífico",
        "黄金“错峰秘籍”：下午提前回船免排队玩北极星 & SeaPlex 碰碰车"
      ],
      "highlightsEn": [
        "Michelin-selected Baja fish tacos at Tacos Fenix & fresh seafood at Mariscos El Güero",
        "Free stroll through historic 1930s Riviera del Pacífico white arches & gardens",
        "Smart port-day hack: return early for short lines on North Star & SeaPlex bumper cars"
      ],
      "duration": "岸上逛吃 2.5 – 3 小时 + 下午回船错峰玩 2 – 3 小时",
      "durationEn": "2.5 – 3 hrs downtown + 2 – 3 hrs short-line ship fun",
      "priceHint": "岸上逛吃极平价，约 $15 – $30 / 人（船上基础项目多免费）",
      "priceHintEn": "Super budget-friendly ~$15 – $30 / person ashore (onboard activities mostly included)",
      "effortLevel": 1,
      "kidRating": 5,
      "seniorRating": 5,
      "tags": [
        "超省力",
        "米其林街头美食",
        "错峰玩邮轮",
        "高性价比"
      ],
      "tagsEn": [
        "Zero Rush",
        "Michelin Tacos",
        "Short Ship Lines",
        "Great Value"
      ],
      "imageKey": "ensenada-valley-tacos",
      "links": [
        {
          "label": "Tacos Fenix 传奇炸鱼塔可官网",
          "labelEn": "Tacos Fenix Official Site",
          "url": "https://tacosfenix.com/",
          "source": "Tacos Fenix"
        },
        {
          "label": "米其林指南：Tacos Mi Ranchito El Fenix",
          "labelEn": "MICHELIN Guide · Tacos El Fenix",
          "url": "https://guide.michelin.com/us/en/baja-california/ensenada_2059847/restaurant/tacos-mi-ranchito-el-fenix",
          "source": "MICHELIN Guide"
        },
        {
          "label": "Mariscos El Güero 海鲜餐车地图位置",
          "labelEn": "Mariscos El Güero (Google Maps)",
          "url": "https://www.google.com/maps/search/?api=1&query=Mariscos+El+Guero+Ensenada+Mexico",
          "source": "Google Maps"
        },
        {
          "label": "太平洋里维埃拉文化中心官网",
          "labelEn": "Riviera del Pacífico Cultural Center",
          "url": "https://rivieradeensenada.com.mx/",
          "source": "Centro Cultural Riviera"
        },
        {
          "label": "海洋赞礼号北极星 & SeaPlex 玩乐介绍",
          "labelEn": "Ovation · North Star & SeaPlex Guide",
          "url": "https://www.royalcaribbean.com/cruise-ships/ovation-of-the-seas/things-to-do",
          "source": "Royal Caribbean"
        }
      ]
    }
  ]
};

const IMAGES_DATA = {
  "hero-cruise": {
    "path": "./images/hero-cruise.jpg",
    "filename": "hero-cruise.jpg",
    "alt": "温暖童话绘本风插画：挂着节日彩旗与金色星星的白色大邮轮航行在墨西哥晴朗碧蓝的海面上，可爱的座头鲸和微笑的海豚跃出水面，远方是卡波金色情人拱门岩石、棕榈树海滩和微笑的暖阳。",
    "width": 1344,
    "height": 756,
    "aspectRatio": "16/9"
  },
  "cabo-whales-arch": {
    "path": "./images/cabo-whales-arch.jpg",
    "filename": "cabo-whales-arch.jpg",
    "alt": "童话水彩插画：巨大的座头鲸在卡波金色情人拱门（El Arco）旁欢快跃出碧蓝海面溅起闪亮水花，宽敞平稳的白色双体帆船上，6岁小女孩、爸爸妈妈和笑眯眯的长辈一起挥手欢呼。",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  },
  "cabo-glass-boat": {
    "path": "./images/cabo-glass-boat.jpg",
    "filename": "cabo-glass-boat.jpg",
    "alt": "绘本水彩插画：一艘色彩缤纷的玻璃底观光船漂浮在清澈见底的碧蓝海水上，身穿救生衣的一家人惊喜地俯身观看船底游弋的黄色、橙色和蓝色热带鱼，远处金色礁石上躺着悠闲晒太阳的可爱海狮。",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  },
  "cabo-dolphin": {
    "path": "./images/cabo-dolphin.jpg",
    "filename": "cabo-dolphin.jpg",
    "alt": "温馨水彩绘本插画：身穿粉色救生衣的6岁小女孩开心站在清澈的浅水木平台上，轻轻抚摸一只友好微笑的海豚，奶奶、妈妈和拿着相机的爸爸在旁边的茅草遮阳木露台上笑着加油合影。",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  },
  "cabo-beach-resort": {
    "path": "./images/cabo-beach-resort.jpg",
    "filename": "cabo-beach-resort.jpg",
    "alt": "明快童话绘本插画：阳光明媚的梅达诺海滩与碧蓝度假村泳池旁，6岁小女孩拿着粉色小桶和铲子专心堆城堡，奶奶和爸爸妈妈在条纹遮阳伞下的沙滩躺椅上端着热带果汁惬意休息，远眺情人拱门海岸。",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  },
  "cabo-culture-camel": {
    "path": "./images/cabo-culture-camel.jpg",
    "filename": "cabo-culture-camel.jpg",
    "alt": "墨西哥风情水彩绘本插画：挂满五彩镂空剪纸彩旗（Papel Picado）的暖陶色艺术小镇街角，木桌上摆着晶莹剔透的手工吹制彩色玻璃小鱼，一旁金色海岸边走着一只披着绚丽花毯、微笑漫步的可爱骆驼。",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  },
  "ensenada-paipai-bufadora": {
    "path": "./images/ensenada-paipai-bufadora.jpg",
    "filename": "ensenada-paipai-bufadora.jpg",
    "alt": "恩塞纳达海岸童话水彩插画：左侧翠绿的生态动物园草地上，戴草帽的6岁小女孩正温柔喂食枝头的可爱松鼠猴，身旁还有毛茸茸的小白兔与摆着金黄吉拿棒的野餐篮；右侧金色海崖边，著名的拉布法多拉海蚀喷泉喷出壮观水柱并折射出绚丽彩虹。",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  },
  "ensenada-valley-tacos": {
    "path": "./images/ensenada-valley-tacos.jpg",
    "filename": "ensenada-valley-tacos.jpg",
    "alt": "温暖绘本水彩插画：恩塞纳达阳光海滨步道的粉彩条纹小木摊上摆满美味的墨西哥炸鱼塔可、青柠和金黄吉拿棒，旁边是盛开三角梅的白色拱廊历史文化中心喷泉庭院，远方连绵着绿意盎然的瓜达卢佩山谷葡萄园山丘。",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  }
};

/* ==========================================================================
   海洋赞礼号 · 墨西哥圣诞奇幻大冒险 (Ovation of the Seas Mexico Guide)
   Offline-safe & file:// compatible interactive bilingual app.
   Modern Web Guidance: native <dialog> top-layer exit fallback, light-dismiss
   fallback, polite live announcer, accessible toggles, and zero runtime fetch.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_WISHLIST_KEY = 'ovation_mexico_wishlist_v1';
  const STORAGE_LANG_KEY = 'ovation_mexico_lang_v1';
  const CLASSIC_COMBO_IDS = [
    'cabo-glass-boat',
    'cabo-whale-watching',
    'cabo-dolphin-encounter',
    'cabo-glass-factory-sjc',
    'ensenada-paipai-bufadora',
  ];

  const IMAGE_ALT_EN = {
    'hero-cruise': 'Storybook watercolor illustration of a friendly white cruise ship sailing into sunny turquoise Mexican waters with a breaching humpback whale, smiling dolphin, golden rock arch, and festive Christmas stars.',
    'cabo-whales-arch': 'Storybook watercolor illustration of a humpback whale breaching beside golden El Arco while a 6-year-old girl, parents, and grandma wave joyfully from a steady white catamaran.',
    'cabo-glass-boat': 'Children\'s picture-book illustration of a colorful glass-bottom boat on crystal-clear turquoise water revealing bright yellow and orange reef fish underneath, with sea lions sunbathing on golden rocks.',
    'cabo-dolphin': 'Heartwarming gouache illustration of a happy 6-year-old girl in a pink life vest gently petting a smiling dolphin at a shallow turquoise lagoon platform while grandma and parents cheer from a shaded deck.',
    'cabo-beach-resort': 'Bright storybook illustration of calm Medano Beach and a sparkling resort pool where a 6-year-old builds a sandcastle while grandma relaxes on a shaded lounger with tropical juice.',
    'cabo-culture-camel': 'Festive Mexican watercolor scene with colorful papel picado paper flags over a terracotta plaza, a sparkling blue glass-blown fish souvenir, and a friendly smiling camel strolling along the golden beach.',
    'ensenada-paipai-bufadora': 'Sunny coastal storybook scene showing a 6-year-old feeding a cute squirrel monkey beside fluffy animals and a churros basket at PaiPai Park, next to La Bufadora blowhole spraying a rainbow mist.',
    'ensenada-valley-tacos': 'Warm storybook seaside scene featuring a colorful Baja fish taco and churros stand, the white arched Riviera del Pacífico garden courtyard, and rolling green Valle de Guadalupe vineyard hills.',
  };

  const OFFICIAL_ICONS = ['🚢', '🎢', '🧭', '🐳', '🦭', '🏖️'];

  const state = {
    filter: 'all',
    langMode: loadLangMode(),
    wishlist: loadWishlist(),
    currentDialogActivityId: null,
  };

  let toastTimer = null;
  let cachedSupportsDisplayTransition;

  /* ------------------------------------------------------------------------
     Storage Helpers (Safe under file:// and strict privacy settings)
     ------------------------------------------------------------------------ */
  function loadWishlist() {
    try {
      const raw = window.localStorage.getItem(STORAGE_WISHLIST_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return new Set();
      const validIds = new Set(TRIP_DATA.activities.map((a) => a.id));
      return new Set(parsed.filter((id) => validIds.has(id)));
    } catch {
      return new Set();
    }
  }

  function saveWishlist() {
    try {
      window.localStorage.setItem(STORAGE_WISHLIST_KEY, JSON.stringify([...state.wishlist]));
    } catch {
      // Ignore storage quota / private mode restrictions gracefully
    }
  }

  function loadLangMode() {
    try {
      const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === 'bilingual' || saved === 'zh' || saved === 'en') {
        return saved;
      }
    } catch {
      // Fallback to default bilingual mode
    }
    return 'bilingual';
  }

  function saveLangMode(mode) {
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, mode);
    } catch {
      // Ignore storage errors
    }
  }

  /* ------------------------------------------------------------------------
     HTML & Bilingual Markup Helpers
     ------------------------------------------------------------------------ */
  function esc(str) {
    return String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function biBlock(zh, en, divider = false) {
    const cls = divider ? 'bilingual-block bilingual-block--divider' : 'bilingual-block';
    return `<span class="${cls}"><span class="t-zh">${esc(zh)}</span><span class="t-en" lang="en">${esc(en)}</span></span>`;
  }

  function biInline(zh, en, sep = ' · ') {
    return `<span class="bilingual-inline"><span class="t-zh">${esc(zh)}</span><span class="t-sep" aria-hidden="true">${esc(sep)}</span><span class="t-en" lang="en">${esc(en)}</span></span>`;
  }

  function biStack(zh, en) {
    return `<span class="bilingual-stack-compact"><span class="t-zh">${esc(zh)}</span><span class="t-en" lang="en">${esc(en)}</span></span>`;
  }

  function getImageInfo(imageKey) {
    const info = IMAGES_DATA[imageKey] || IMAGES_DATA['hero-cruise'];
    const altEn = IMAGE_ALT_EN[imageKey] || '';
    const combinedAlt = altEn ? `${info.alt} ${altEn}` : info.alt;
    return {
      src: info.path,
      width: info.width || 1152,
      height: info.height || 864,
      alt: combinedAlt,
    };
  }

  function renderStarMeter(score) {
    const filled = '★'.repeat(score);
    const empty = '☆'.repeat(Math.max(0, 5 - score));
    return `<span aria-hidden="true" style="color:#f59e0b">${filled}<span style="color:#d6c7ae">${empty}</span></span>`;
  }

  function renderHeartMeter(score) {
    const filled = '💚'.repeat(score);
    const empty = '🤍'.repeat(Math.max(0, 5 - score));
    return `<span aria-hidden="true">${filled}${empty}</span>`;
  }

  function getEffortLabels(level) {
    if (level <= 1) return { zh: '轻松省力', en: 'Easy & Relaxed' };
    if (level === 2) return { zh: '适中舒适', en: 'Moderate Pace' };
    return { zh: '体力稍高（注意颠簸）', en: 'Active (Bumpy Note)' };
  }

  function getDaySortRank(activity) {
    const day = activity.recommendedDay || '';
    if (day.includes('12月24日')) return 1;
    if (day.includes('12月25日') && day.includes('上午')) return 2;
    if (day.includes('12月25日') && day.includes('全天')) return 3;
    if (day.includes('12月25日') && day.includes('下午')) return 4;
    if (day.includes('12月25日')) return 5;
    if (day.includes('12月26日')) return 6;
    if (day.includes('12月28日') && day.includes('首选')) return 7;
    if (day.includes('12月28日')) return 8;
    return 9;
  }

  function getDayGroupMeta(activity) {
    const day = activity.recommendedDay || '';
    if (day.includes('12月24日')) {
      return { key: 'dec24', zh: '📅 12月24日 · 平安夜下午（卡波）', en: 'Dec 24 · Christmas Eve PM (Cabo)' };
    }
    if (day.includes('12月25日')) {
      return { key: 'dec25', zh: '🎄 12月25日 · 圣诞节（卡波）', en: 'Dec 25 · Christmas Day (Cabo)' };
    }
    if (day.includes('12月26日')) {
      return { key: 'dec26', zh: '🎨 12月26日 · 周六上午（卡波）', en: 'Dec 26 · Saturday AM (Cabo)' };
    }
    return { key: 'dec28', zh: '🦭 12月28日 · 周一全天（恩塞纳达）', en: 'Dec 28 · Monday (Ensenada)' };
  }

  function announce(message) {
    const announcer = document.getElementById('live-announcer');
    if (!announcer) return;
    announcer.textContent = '';
    window.setTimeout(() => {
      announcer.textContent = message;
    }, 30);
  }

  function showToast(zh, en) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    if (state.langMode === 'zh') {
      toast.textContent = zh;
    } else if (state.langMode === 'en') {
      toast.textContent = en;
    } else {
      toast.textContent = `${zh} · ${en}`;
    }
    toast.classList.add('toast--visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('toast--visible');
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Language Mode Switching (Default: bilingual 中英文对照)
     ------------------------------------------------------------------------ */
  function applyLangMode(mode, shouldAnnounce = false) {
    state.langMode = mode;
    document.documentElement.dataset.langMode = mode;
    document.documentElement.lang = mode === 'en' ? 'en' : 'zh-CN';
    saveLangMode(mode);

    document.querySelectorAll('[data-lang-choice]').forEach((btn) => {
      const active = btn.dataset.langChoice === mode;
      btn.setAttribute('aria-pressed', String(active));
    });

    if (shouldAnnounce) {
      const labels = {
        bilingual: ['已切换为中英文对照模式', 'Switched to Bilingual (CN + EN)'],
        zh: ['已切换为纯中文显示', 'Switched to Chinese Only'],
        en: ['已切换为纯英文显示', 'Switched to English Only'],
      };
      showToast(labels[mode][0], labels[mode][1]);
      announce(`${labels[mode][0]} ${labels[mode][1]}`);
    }
  }

  /* ------------------------------------------------------------------------
     Hero Sub-Sections: Family Cast, 7-Stop Route Timeline & Ports Overview
     ------------------------------------------------------------------------ */
  function renderFamilyCast() {
    const container = document.getElementById('family-cast');
    if (!container) return;
    const styleClasses = ['', 'cast-pill--kid', 'cast-pill--senior'];
    container.innerHTML = TRIP_DATA.trip.family.members
      .map((member, idx) => {
        const cls = styleClasses[idx] || '';
        return `
          <li class="cast-pill ${cls}">
            <span aria-hidden="true">${esc(member.emoji)}</span>
            ${biStack(
              `${member.label}：${member.note}`,
              `${member.labelEn}: ${member.noteEn}`
            )}
          </li>
        `;
      })
      .join('');
  }

  function renderRouteTimeline() {
    const container = document.getElementById('route-ribbon');
    if (!container) return;
    container.innerHTML = TRIP_DATA.trip.routeTimeline
      .map((stop) => {
        const isCabo = stop.port.includes('卡波');
        const isEnsenada = stop.port.includes('恩塞纳达');

        if (isCabo || isEnsenada) {
          const targetPort = isCabo ? 'cabo' : 'ensenada';
          const highlightCls = isCabo ? 'route-stop--highlight-cabo' : 'route-stop--highlight-ensenada';
          const ctaZh = isCabo ? '点击查看卡波6项 →' : '点击查看恩塞纳达3项 →';
          const ctaEn = isCabo ? 'View 6 Cabo picks →' : 'View 3 Ensenada picks →';
          return `
            <button type="button" class="route-stop ${highlightCls}" data-jump-port="${targetPort}">
              <span class="route-date">${biInline(stop.date, stop.dateEn, ' · ')}</span>
              <span class="route-place"><span aria-hidden="true">${esc(stop.emoji)}</span> ${biStack(stop.port, stop.portEn)}</span>
              <span class="route-cta">${biStack(ctaZh, ctaEn)}</span>
            </button>
          `;
        }

        return `
          <div class="route-stop">
            <span class="route-date">${biInline(stop.date, stop.dateEn, ' · ')}</span>
            <span class="route-place"><span aria-hidden="true">${esc(stop.emoji)}</span> ${biStack(stop.port, stop.portEn)}</span>
          </div>
        `;
      })
      .join('');
  }

  function renderPortsOverview() {
    const container = document.getElementById('ports-overview');
    if (!container) return;
    container.innerHTML = TRIP_DATA.trip.ports
      .map((port) => {
        const isEnsenada = port.id === 'ensenada';
        const cls = isEnsenada ? 'port-postcard port-postcard--ensenada' : 'port-postcard';
        return `
          <article class="${cls}">
            <div class="port-postcard-head">
              <h2 class="port-postcard-title">
                <span aria-hidden="true">${esc(port.emoji)}</span>
                ${biInline(port.nameZh, port.nameEn, ' · ')}
              </h2>
              <span class="port-weather-pill">
                <span aria-hidden="true">${esc(port.weatherIcon)}</span>
                ${biInline(port.weatherTempZh, port.weatherTempEn, ' / ')}
              </span>
            </div>
            <p>${biBlock(port.datesZh, port.datesEn)}</p>
            <p>${biBlock(port.dockNoteZh, port.dockNoteEn)}</p>
            <p>${biBlock(port.vibeZh, port.vibeEn)}</p>
          </article>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     4-Day Recommended Schedule Strip
     ------------------------------------------------------------------------ */
  function renderSchedule() {
    const container = document.getElementById('schedule-grid');
    if (!container) return;
    container.innerHTML = TRIP_DATA.trip.recommendedSchedule
      .map((slot, index) => {
        let cardMod = 'day-card--cabo';
        if (index === 1) cardMod = 'day-card--christmas';
        if (slot.port === 'ensenada') cardMod = 'day-card--ensenada';
        const portLabel = slot.port === 'cabo'
          ? biInline('🐳 卡波', 'Cabo', ' ')
          : biInline('🦭 恩塞纳达', 'Ensenada', ' ');

        return `
          <article class="day-card ${cardMod}">
            <div class="day-card-top">
              <span class="day-stamp">
                <span aria-hidden="true">${esc(slot.emoji)}</span>
                ${biStack(slot.dayLabel, slot.dayLabelEn)}
              </span>
              <span class="day-port-chip">${portLabel}</span>
            </div>
            <h3>${biBlock(slot.titleZh, slot.titleEn)}</h3>
            <p>${biBlock(slot.summaryZh, slot.summaryEn, true)}</p>
            <button type="button" class="day-card-jump" data-jump-port="${esc(slot.port)}">
              ${biInline('查看该港口活动 →', 'See port activities →', ' / ')}
            </button>
          </article>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     Filtering & Activity Cards Grid
     ------------------------------------------------------------------------ */
  function getFilteredActivities(filterKey) {
    const list = TRIP_DATA.activities;
    switch (filterKey) {
      case 'cabo':
        return list.filter((a) => a.port === 'cabo');
      case 'ensenada':
        return list.filter((a) => a.port === 'ensenada');
      case 'kid-fav':
        return list.filter((a) => a.kidRating === 5);
      case 'senior-easy':
        return list.filter((a) => a.seniorRating === 5);
      case 'wishlist':
        return list.filter((a) => state.wishlist.has(a.id));
      case 'all':
      default:
        return list;
    }
  }

  function updateFilterCounts() {
    const keys = ['all', 'cabo', 'ensenada', 'kid-fav', 'senior-easy', 'wishlist'];
    keys.forEach((key) => {
      const badge = document.querySelector(`[data-count-for="${key}"]`);
      if (badge) {
        badge.textContent = String(getFilteredActivities(key).length);
      }
    });
  }

  function renderExternalLinksHtml(links) {
    return links
      .map(
        (link) => `
          <a
            href="${esc(link.url)}"
            target="_blank"
            rel="noopener noreferrer"
            class="ext-link-btn"
          >
            ${biStack(link.label, link.labelEn || link.source)}
            <span class="ext-link-arrow" aria-hidden="true">↗</span>
          </a>
        `
      )
      .join('');
  }

  function renderActivities() {
    const grid = document.getElementById('activities-grid');
    const statusText = document.getElementById('filter-status-text');
    if (!grid) return;

    updateFilterCounts();

    const items = getFilteredActivities(state.filter);

    if (statusText) {
      statusText.innerHTML = biInline(
        `当前显示 ${items.length} 个岸上项目 · 已加入心愿单 ${state.wishlist.size} 个`,
        `Showing ${items.length} shore activities · ${state.wishlist.size} saved to wishlist`,
        ' · '
      );
    }

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-emoji" aria-hidden="true">🌟</div>
          <h3>${biBlock('心愿单还是空的哦！', 'Your Family Wishlist is Empty!')}</h3>
          <p>${biBlock(
            '点击任意活动卡片底部的「加入心愿单 ❤️」，或者直接一键填入我们为一家四口搭配好的 4 天经典亲子组合吧！',
            'Tap "Save to Wishlist ❤️" on any activity card, or load our classic 4-day family combo in one click!'
          )}</p>
          <div class="hero-actions">
            <button type="button" class="btn btn-primary" data-apply-filter="all">
              ${biInline('浏览全部 9 个项目', 'Browse All 9 Activities', ' / ')}
            </button>
            <button type="button" class="btn btn-secondary" data-load-preset="true">
              ${biInline('🌟 一键填入经典4天推荐', 'Load Classic 4-Day Combo', ' / ')}
            </button>
          </div>
        </div>
      `;
      return;
    }

    grid.innerHTML = items
      .map((act) => {
        const img = getImageInfo(act.imageKey);
        const isSaved = state.wishlist.has(act.id);
        const portCls = act.port === 'cabo' ? 'sticker--cabo' : 'sticker--ensenada';
        const portBadge = act.port === 'cabo'
          ? biInline('🐳 卡波', 'Cabo', ' ')
          : biInline('🦭 恩塞纳达', 'Ensenada', ' ');
        const effort = getEffortLabels(act.effortLevel);
        const tagsHtml = (act.tags || [])
          .map((tagZh, idx) => {
            const tagEn = (act.tagsEn && act.tagsEn[idx]) || '';
            return `<li class="card-tag">${tagEn ? biInline(tagZh, tagEn, ' · ') : esc(tagZh)}</li>`;
          })
          .join('');

        return `
          <article class="activity-card ${isSaved ? 'activity-card--saved' : ''}" data-activity-id="${esc(act.id)}">
            <div class="card-media">
              <img
                src="${esc(img.src)}"
                width="${img.width}"
                height="${img.height}"
                decoding="async"
                alt="${esc(img.alt)}"
              >
              <div class="card-stickers">
                <span class="sticker ${portCls}">${portBadge}</span>
                <span class="sticker sticker--day">
                  <span aria-hidden="true">📅</span>
                  ${biStack(act.recommendedDay, act.recommendedDayEn)}
                </span>
              </div>
              ${(act.isTopPick || isSaved) ? `
                <div class="card-stickers-bottom">
                  ${isSaved ? `<span class="sticker sticker--saved"><span aria-hidden="true">❤️</span> ${biInline('已收藏', 'Saved', ' · ')}</span>` : ''}
                  ${act.isTopPick ? `<span class="sticker sticker--top"><span aria-hidden="true">👑</span> ${biInline('人气首推', 'Top Pick', ' · ')}</span>` : ''}
                </div>
              ` : ''}
            </div>

            <div class="card-body">
              <header class="card-header">
                <div class="card-title-row">
                  <span class="card-emoji" aria-hidden="true">${esc(act.emoji)}</span>
                  <h3 class="card-title">${biBlock(act.titleZh, act.titleEn)}</h3>
                </div>
                <ul class="card-tags" role="list">${tagsHtml}</ul>
              </header>

              <div class="kid-bubble">
                <div class="kid-bubble-label">
                  <span aria-hidden="true">👧</span>
                  ${biInline('给6岁宝贝的话', 'For Our 6-Year-Old Princess', ' · ')}
                </div>
                <p>${biBlock(act.kidPitchZh, act.kidPitchEn, true)}</p>
              </div>

              <div class="meters-box">
                <div class="meter-item" aria-label="宝贝喜欢度 ${act.kidRating} 分（满分 5 分），Kid fun rating ${act.kidRating} out of 5">
                  <span class="meter-label">${biInline('👧 宝贝指数', 'Kid Fun', ' · ')}</span>
                  <span class="meter-icons">${renderStarMeter(act.kidRating)}</span>
                  <span class="meter-score">${act.kidRating} / 5</span>
                </div>
                <div class="meter-item" aria-label="长辈轻松度 ${act.seniorRating} 分（满分 5 分），Senior comfort ${act.seniorRating} out of 5">
                  <span class="meter-label">${biInline('👵 长辈轻松度', 'Senior Comfort', ' · ')}</span>
                  <span class="meter-icons">${renderHeartMeter(act.seniorRating)}</span>
                  <span class="meter-score">${act.seniorRating} / 5</span>
                </div>
              </div>

              <div class="specs-row">
                <span class="spec-chip"><span aria-hidden="true">⏱️</span> ${biInline(act.duration, act.durationEn, ' / ')}</span>
                <span class="spec-chip"><span aria-hidden="true">👟</span> ${biInline(`体力：${effort.zh}`, `Effort: ${effort.en}`, ' · ')}</span>
                <span class="spec-chip"><span aria-hidden="true">💰</span> ${biInline(act.priceHint, act.priceHintEn, ' / ')}</span>
              </div>

              <p class="card-summary">${biBlock(act.summaryZh, act.summaryEn, true)}</p>

              <div class="family-notes-mini">
                <p class="family-note-line family-note-line--kid">
                  <strong><span aria-hidden="true">👧</span> ${biInline('宝贝贴士：', 'Kid Tip:', ' ')}</strong>
                  ${biBlock(act.kidNoteZh, act.kidNoteEn)}
                </p>
                <p class="family-note-line">
                  <strong><span aria-hidden="true">👵</span> ${biInline('长辈贴士：', 'Senior Tip:', ' ')}</strong>
                  ${biBlock(act.seniorNoteZh, act.seniorNoteEn)}
                </p>
              </div>

              <div class="card-links-block">
                <div class="card-links-heading">
                  <span aria-hidden="true">🔗</span>
                  ${biInline('点击直达官网 / 预订查看', 'Official Sites & Direct Booking Links', ' · ')}
                </div>
                <div class="ext-links-list">
                  ${renderExternalLinksHtml(act.links)}
                </div>
              </div>

              <footer class="card-footer">
                <button
                  type="button"
                  class="card-action-btn"
                  data-open-detail="${esc(act.id)}"
                >
                  <span aria-hidden="true">📖</span>
                  ${biStack('查看详情 & 贴士', 'Full Details & Tips')}
                  <span class="visually-hidden">：${esc(act.titleZh)} ${esc(act.titleEn)}</span>
                </button>

                <button
                  type="button"
                  class="card-action-btn card-wishlist-btn"
                  data-toggle-wishlist="${esc(act.id)}"
                  aria-pressed="${isSaved}"
                >
                  <span aria-hidden="true">${isSaved ? '⭐' : '❤️'}</span>
                  ${isSaved
                    ? biStack('已在心愿单', 'In Wishlist')
                    : biStack('加入心愿单', 'Save to Wishlist')}
                  <span class="visually-hidden">：${esc(act.titleZh)} ${esc(act.titleEn)}</span>
                </button>
              </footer>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     Pre-Departure 5 Tips & Official Quick Links
     ------------------------------------------------------------------------ */
  function renderTips() {
    const grid = document.getElementById('tips-grid');
    if (!grid) return;
    grid.innerHTML = TRIP_DATA.preDepartureTips
      .map((tip, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        return `
          <article class="tip-card">
            <div class="tip-card-head">
              <div class="tip-number" aria-hidden="true">${num}</div>
              <div class="tip-title-stack">
                <span class="tip-badge">${biInline(tip.badgeZh, tip.badgeEn, ' · ')}</span>
                <h3><span aria-hidden="true">${esc(tip.emoji)}</span> ${biBlock(tip.titleZh, tip.titleEn)}</h3>
              </div>
            </div>
            <p>${biBlock(tip.contentZh, tip.contentEn, true)}</p>
          </article>
        `;
      })
      .join('');
  }

  function renderOfficialLinks() {
    const grid = document.getElementById('quick-links-grid');
    if (!grid) return;
    grid.innerHTML = TRIP_DATA.officialLinks
      .map((item, idx) => {
        const icon = OFFICIAL_ICONS[idx] || '🔗';
        return `
          <a
            href="${esc(item.url)}"
            target="_blank"
            rel="noopener noreferrer"
            class="quick-link-card"
          >
            <div class="quick-link-top">
              <span class="quick-link-icon" aria-hidden="true">${icon}</span>
              <span class="quick-link-source">${esc(item.source)}</span>
            </div>
            <span class="quick-link-title">${biBlock(item.label, item.labelEn)}</span>
            <span class="quick-link-desc">${biBlock(item.description, item.descriptionEn)}</span>
            <span class="quick-link-go">${biInline('点击前往官网 ↗', 'Open Official Portal ↗', ' · ')}</span>
          </a>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     Wishlist Sync: Header Badge, Floating Bar, Print Summary, Dialog
     ------------------------------------------------------------------------ */
  function getSavedActivitiesSorted() {
    return TRIP_DATA.activities
      .filter((a) => state.wishlist.has(a.id))
      .sort((a, b) => getDaySortRank(a) - getDaySortRank(b));
  }

  function updateWishlistUI() {
    const saved = getSavedActivitiesSorted();
    const count = saved.length;

    const headerCount = document.getElementById('header-wishlist-count');
    if (headerCount) headerCount.textContent = String(count);

    const floatBar = document.getElementById('wishlist-float');
    const floatTitle = document.getElementById('float-wishlist-title');
    const floatPreview = document.getElementById('float-wishlist-preview');

    if (floatBar) {
      const isEmpty = count === 0;
      floatBar.classList.toggle('wishlist-float--hidden', isEmpty);
      floatBar.inert = isEmpty;
    }

    if (floatTitle) {
      floatTitle.innerHTML = `<span class="t-zh">心愿单已选 ${count} 项</span><span class="t-sep" aria-hidden="true"> · </span><span class="t-en" lang="en">Wishlist: ${count} Saved</span>`;
    }

    if (floatPreview) {
      if (count > 0) {
        const previewZh = saved.map((a) => `${a.emoji} ${a.titleZh}`).join(' · ');
        const previewEn = saved.map((a) => `${a.emoji} ${a.titleEn}`).join(' · ');
        floatPreview.innerHTML = `<span class="t-zh">${esc(previewZh)}</span><span class="t-sep" aria-hidden="true"> | </span><span class="t-en" lang="en">${esc(previewEn)}</span>`;
      } else {
        floatPreview.innerHTML = '';
      }
    }

    renderPrintWishlistSummary(saved);
    updateFilterCounts();
  }

  function renderPrintWishlistSummary(saved) {
    const el = document.getElementById('print-wishlist-summary');
    if (!el) return;
    if (saved.length === 0) {
      el.innerHTML = '';
      return;
    }
    const rows = saved
      .map(
        (a) =>
          `<li><strong>${esc(a.recommendedDay)} / ${esc(a.recommendedDayEn)}</strong>：${esc(a.emoji)} ${esc(a.titleZh)} (${esc(a.titleEn)}) — ${esc(a.links[0]?.url || '')}</li>`
      )
      .join('');
    el.innerHTML = `
      <h2 style="margin:0 0 0.5rem;">❤️ 一家四口已选墨西哥心愿单 / Selected Family Wishlist (${saved.length})</h2>
      <ul style="margin:0;padding-inline-start:1.25rem;line-height:1.6;">${rows}</ul>
    `;
  }

  function toggleWishlist(activityId) {
    const act = TRIP_DATA.activities.find((a) => a.id === activityId);
    if (!act) return;

    if (state.wishlist.has(activityId)) {
      state.wishlist.delete(activityId);
      showToast(`已移出心愿单：${act.titleZh}`, `Removed: ${act.titleEn}`);
      announce(`已移出心愿单 ${act.titleZh} Removed ${act.titleEn}`);
    } else {
      state.wishlist.add(activityId);
      showToast(`❤️ 已加入心愿单：${act.titleZh}`, `❤️ Saved: ${act.titleEn}`);
      announce(`已加入心愿单 ${act.titleZh} Saved ${act.titleEn}`);
    }

    saveWishlist();
    updateWishlistUI();
    renderActivities();

    if (state.currentDialogActivityId === activityId) {
      const dialog = document.getElementById('activity-dialog');
      if (dialog && dialog.open) {
        renderActivityDialogContent(act);
      }
    }

    const wishlistDialog = document.getElementById('wishlist-dialog');
    if (wishlistDialog && wishlistDialog.open) {
      renderWishlistDialogContent();
    }
  }

  function loadClassicCombo() {
    CLASSIC_COMBO_IDS.forEach((id) => state.wishlist.add(id));
    saveWishlist();
    updateWishlistUI();
    renderActivities();

    const wishlistDialog = document.getElementById('wishlist-dialog');
    if (wishlistDialog && wishlistDialog.open) {
      renderWishlistDialogContent();
    }

    showToast('🌟 已填入 4 天经典亲子推荐组合（5项）！', '🌟 Loaded Classic 4-Day Family Combo (5 picks)!');
    announce('已填入4天经典亲子推荐组合 Loaded classic 4-day family combo');
  }

  function clearWishlist() {
    state.wishlist.clear();
    saveWishlist();
    updateWishlistUI();
    renderActivities();
    const wishlistDialog = document.getElementById('wishlist-dialog');
    if (wishlistDialog && wishlistDialog.open) {
      renderWishlistDialogContent();
    }
    showToast('已清空心愿单', 'Wishlist cleared');
    announce('心愿单已清空 Wishlist cleared');
  }

  function buildPlainTextSummary() {
    const saved = getSavedActivitiesSorted();
    const lines = [
      '🚢 海洋赞礼号 · 墨西哥圣诞奇幻大冒险 (Dec 21–29, 2026)',
      'Ovation of the Seas · Family of 4 Mexico Shore Wishlist',
      '========================================',
    ];
    saved.forEach((act, idx) => {
      lines.push('');
      lines.push(`${idx + 1}. ${act.emoji} ${act.titleZh} | ${act.titleEn}`);
      lines.push(`   📅 ${act.recommendedDay} / ${act.recommendedDayEn}`);
      lines.push(`   ⏱️ ${act.duration} / ${act.durationEn}`);
      lines.push(`   💰 ${act.priceHint} / ${act.priceHintEn}`);
      act.links.forEach((link) => {
        lines.push(`   🔗 ${link.label} (${link.labelEn}): ${link.url}`);
      });
    });
    return lines.join('\n');
  }

  async function copyWishlistSummary() {
    const saved = getSavedActivitiesSorted();
    if (saved.length === 0) {
      showToast('请先添加至少 1 个项目再复制哦', 'Add at least 1 activity before copying');
      return;
    }
    const text = buildPlainTextSummary();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast('📋 已复制中英双语行程单（可直接发微信群）！', '📋 Copied bilingual itinerary to clipboard!');
        return;
      }
    } catch {
      // Fallback below for file:// contexts without clipboard permission
    }

    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast('📋 已复制中英双语行程单！', '📋 Copied bilingual itinerary!');
    } catch {
      showToast('复制受浏览器限制，可使用「打印 / 存为 PDF」保存', 'Use Print / Save as PDF in this browser');
    }
  }

  /* ------------------------------------------------------------------------
     Native <dialog> Modals + Modern Web Guidance Exit & Light-Dismiss Fallbacks
     ------------------------------------------------------------------------ */
  function canTransitionDisplay() {
    if (cachedSupportsDisplayTransition !== undefined) return cachedSupportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    window.getComputedStyle(probe).display;
    probe.style.display = 'none';
    cachedSupportsDisplayTransition = window.getComputedStyle(probe).display === 'block';
    probe.remove();
    return cachedSupportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
  }

  async function closeDialogSmoothly(dialog) {
    if (!dialog || !dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations ? dialog.getAnimations({ subtree: true }) : [];
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => window.setTimeout(resolve, 600)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  }

  function enhanceDialog(dialog) {
    if (!dialog) return;

    // Reset returnValue on close per Modern Web Guidance
    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
      if (dialog.id === 'activity-dialog') {
        state.currentDialogActivityId = null;
      }
    });

    // Route native Esc/cancel through smooth exit helper when browser lacks overlay/display transition
    dialog.addEventListener('cancel', (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        closeDialogSmoothly(dialog);
      }
    });

    // Light-dismiss fallback for browsers without <dialog closedby="any"> (e.g. Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e)) {
          closeDialogSmoothly(dialog);
        }
        pressedOutside = false;
      });
    }
  }

  function renderActivityDialogContent(act) {
    const titleEl = document.getElementById('dialog-activity-title');
    const subEl = document.getElementById('dialog-activity-subtitle');
    const bodyEl = document.getElementById('dialog-activity-body');
    const footerEl = document.getElementById('dialog-activity-footer');
    if (!titleEl || !bodyEl || !footerEl) return;

    const img = getImageInfo(act.imageKey);
    const isSaved = state.wishlist.has(act.id);
    const effort = getEffortLabels(act.effortLevel);
    const portLabel = act.port === 'cabo'
      ? biInline('🐳 卡波圣卢卡斯', 'Cabo San Lucas', ' · ')
      : biInline('🦭 恩塞纳达', 'Ensenada', ' · ');

    titleEl.innerHTML = `<span aria-hidden="true">${esc(act.emoji)}</span> ${biBlock(act.titleZh, act.titleEn)}`;
    subEl.innerHTML = biInline(act.recommendedDay, act.recommendedDayEn, ' · ');

    const highlightsHtml = (act.highlightsZh || [])
      .map((hlZh, idx) => {
        const hlEn = (act.highlightsEn && act.highlightsEn[idx]) || '';
        return `<li>${hlEn ? biBlock(hlZh, hlEn) : esc(hlZh)}</li>`;
      })
      .join('');

    bodyEl.innerHTML = `
      <img
        class="dialog-hero-img"
        src="${esc(img.src)}"
        width="${img.width}"
        height="${img.height}"
        alt="${esc(img.alt)}"
      >

      <div class="dialog-badges">
        <span class="sticker ${act.port === 'cabo' ? 'sticker--cabo' : 'sticker--ensenada'}">${portLabel}</span>
        <span class="spec-chip"><span aria-hidden="true">⏱️</span> ${biInline(act.duration, act.durationEn, ' / ')}</span>
        <span class="spec-chip"><span aria-hidden="true">👟</span> ${biInline(`体力：${effort.zh}`, `Effort: ${effort.en}`, ' · ')}</span>
        <span class="spec-chip"><span aria-hidden="true">💰</span> ${biInline(act.priceHint, act.priceHintEn, ' / ')}</span>
      </div>

      <div class="kid-bubble">
        <div class="kid-bubble-label">
          <span aria-hidden="true">👧</span>
          ${biInline('给6岁宝贝的童话小剧透', 'Storybook Pitch for Our 6-Year-Old', ' · ')}
        </div>
        <p>${biBlock(act.kidPitchZh, act.kidPitchEn, true)}</p>
      </div>

      <div class="meters-box">
        <div class="meter-item">
          <span class="meter-label">${biInline('👧 宝贝指数', 'Kid Fun Rating', ' · ')}</span>
          <span class="meter-icons">${renderStarMeter(act.kidRating)}</span>
          <span class="meter-score">${act.kidRating} / 5</span>
        </div>
        <div class="meter-item">
          <span class="meter-label">${biInline('👵 长辈轻松度', 'Senior Comfort', ' · ')}</span>
          <span class="meter-icons">${renderHeartMeter(act.seniorRating)}</span>
          <span class="meter-score">${act.seniorRating} / 5</span>
        </div>
      </div>

      <div>
        <h2 style="margin:0 0 0.45rem;font-size:1.05rem;">${biInline('✨ 行程亮点与介绍', 'Highlights & Overview', ' · ')}</h2>
        <p class="card-summary" style="margin-block-end:0.75rem;">${biBlock(act.summaryZh, act.summaryEn, true)}</p>
        <ul class="dialog-highlights">${highlightsHtml}</ul>
      </div>

      <div class="dialog-notes-grid">
        <div class="dialog-note-box dialog-note-box--kid">
          <h2><span aria-hidden="true">👧</span> ${biInline('6岁宝贝贴士', '6-Year-Old Kid Tip', ' · ')}</h2>
          <p>${biBlock(act.kidNoteZh, act.kidNoteEn, true)}</p>
        </div>
        <div class="dialog-note-box">
          <h2><span aria-hidden="true">👵</span> ${biInline('60岁长辈贴士', '60yo Senior Comfort Tip', ' · ')}</h2>
          <p>${biBlock(act.seniorNoteZh, act.seniorNoteEn, true)}</p>
        </div>
      </div>

      <div class="card-links-block" style="border-block-start:none;padding-block-start:0;">
        <div class="card-links-heading">
          <span aria-hidden="true">🔗</span>
          ${biInline('官方页面与直接预订入口（新窗口打开）', 'Official Pages & Booking Links (Opens in New Tab)', ' · ')}
        </div>
        <div class="ext-links-list">
          ${renderExternalLinksHtml(act.links)}
        </div>
      </div>
    `;

    footerEl.innerHTML = `
      <button
        type="button"
        class="btn ${isSaved ? 'btn-coral' : 'btn-primary'}"
        data-toggle-wishlist="${esc(act.id)}"
        aria-pressed="${isSaved}"
      >
        <span aria-hidden="true">${isSaved ? '⭐' : '❤️'}</span>
        ${isSaved
          ? biStack('已在心愿单（移出）', 'In Wishlist (Remove)')
          : biStack('加入家庭心愿单', 'Add to Wishlist')}
      </button>
      <button type="button" class="btn btn-outline" data-close-dialog="activity-dialog">
        ${biStack('关闭窗口', 'Close')}
      </button>
    `;
  }

  function openActivityDialog(activityId) {
    const act = TRIP_DATA.activities.find((a) => a.id === activityId);
    const dialog = document.getElementById('activity-dialog');
    if (!act || !dialog) return;
    state.currentDialogActivityId = activityId;
    renderActivityDialogContent(act);
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  function renderWishlistDialogContent() {
    const bodyEl = document.getElementById('wishlist-dialog-body');
    const footerEl = document.getElementById('wishlist-dialog-footer');
    if (!bodyEl || !footerEl) return;

    const saved = getSavedActivitiesSorted();

    if (saved.length === 0) {
      bodyEl.innerHTML = `
        <div class="empty-state" style="border:none;padding:1.5rem 1rem;">
          <div class="empty-state-emoji" aria-hidden="true">🗺️</div>
          <h3>${biBlock('还没有收藏任何岸上项目', 'No Activities Saved Yet')}</h3>
          <p>${biBlock(
            '可以先试试「一键填入4天经典亲子组合」，看看卡波 3 天 + 恩塞纳达 1 天的黄金搭配，再按全家喜好自由增减！',
            'Try loading our Classic 4-Day Family Combo first to see a balanced Cabo + Ensenada itinerary, then customize freely!'
          )}</p>
          <button type="button" class="btn btn-primary" data-load-preset="true">
            ${biInline('🌟 一键填入4天经典亲子组合', 'Load Classic 4-Day Combo', ' / ')}
          </button>
        </div>
      `;
    } else {
      const groups = new Map();
      saved.forEach((act) => {
        const meta = getDayGroupMeta(act);
        if (!groups.has(meta.key)) {
          groups.set(meta.key, { meta, items: [] });
        }
        groups.get(meta.key).items.push(act);
      });

      bodyEl.innerHTML = [...groups.values()]
        .map(
          ({ meta, items }) => `
            <section class="wishlist-group">
              <h2 class="wishlist-day-heading">${biInline(meta.zh, meta.en, ' · ')}</h2>
              ${items
                .map(
                  (act) => `
                    <div class="wishlist-item-row">
                      <div class="wishlist-item-main">
                        <div class="wishlist-item-title">
                          <span aria-hidden="true">${esc(act.emoji)}</span>
                          ${biInline(act.titleZh, act.titleEn, ' · ')}
                        </div>
                        <div class="wishlist-item-meta">
                          ${biInline(act.duration, act.durationEn, ' / ')} · ${biInline(act.priceHint, act.priceHintEn, ' / ')}
                        </div>
                        <div class="wishlist-item-links">
                          ${renderExternalLinksHtml(act.links.slice(0, 2))}
                        </div>
                      </div>
                      <button
                        type="button"
                        class="wishlist-remove-btn"
                        data-toggle-wishlist="${esc(act.id)}"
                      >
                        ${biInline('移出', 'Remove', ' / ')}
                        <span class="visually-hidden">：${esc(act.titleZh)}</span>
                      </button>
                    </div>
                  `
                )
                .join('')}
            </section>
          `
        )
        .join('');
    }

    footerEl.innerHTML = `
      <div class="dialog-footer-actions">
        <button type="button" class="btn btn-primary" id="copy-wishlist-btn">
          <span aria-hidden="true">📋</span>
          ${biStack('复制文字行程单', 'Copy Text')}
        </button>
        <button type="button" class="btn btn-secondary" id="print-wishlist-btn">
          <span aria-hidden="true">🖨️</span>
          ${biStack('打印 / 存 PDF', 'Print / PDF')}
        </button>
        ${saved.length === 0 ? '' : `
          <button type="button" class="btn btn-outline" id="clear-wishlist-btn">
            <span aria-hidden="true">🗑️</span>
            ${biStack('清空', 'Clear')}
          </button>
        `}
      </div>
      <button type="button" class="btn btn-outline" data-close-dialog="wishlist-dialog">
        ${biStack('完成关闭', 'Done')}
      </button>
    `;
  }

  function openWishlistDialog() {
    const dialog = document.getElementById('wishlist-dialog');
    if (!dialog) return;
    renderWishlistDialogContent();
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  /* ------------------------------------------------------------------------
     Filter Helper + Smooth Jump
     ------------------------------------------------------------------------ */
  function setFilter(filterKey, scrollToSection = false) {
    state.filter = filterKey;
    document.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === filterKey));
    });
    renderActivities();

    const count = getFilteredActivities(filterKey).length;
    announce(`已筛选，显示 ${count} 个活动。Filtered, showing ${count} activities.`);

    if (scrollToSection) {
      const target = document.getElementById('activities-section');
      if (target) {
        target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
    }
  }

  /* ------------------------------------------------------------------------
     Event Delegation & Initialization
     ------------------------------------------------------------------------ */
  function bindEvents() {
    const activityDialog = document.getElementById('activity-dialog');
    const wishlistDialog = document.getElementById('wishlist-dialog');
    enhanceDialog(activityDialog);
    enhanceDialog(wishlistDialog);

    document.addEventListener('click', (event) => {
      const langBtn = event.target.closest('[data-lang-choice]');
      if (langBtn) {
        applyLangMode(langBtn.dataset.langChoice, true);
        return;
      }

      const filterBtn = event.target.closest('.filter-pill');
      if (filterBtn) {
        setFilter(filterBtn.dataset.filter, false);
        return;
      }

      const applyFilterBtn = event.target.closest('[data-apply-filter]');
      if (applyFilterBtn) {
        setFilter(applyFilterBtn.dataset.applyFilter, false);
        return;
      }

      const jumpPortBtn = event.target.closest('[data-jump-port]');
      if (jumpPortBtn) {
        setFilter(jumpPortBtn.dataset.jumpPort, true);
        return;
      }

      const detailBtn = event.target.closest('[data-open-detail]');
      if (detailBtn) {
        openActivityDialog(detailBtn.dataset.openDetail);
        return;
      }

      const wishToggleBtn = event.target.closest('[data-toggle-wishlist]');
      if (wishToggleBtn) {
        toggleWishlist(wishToggleBtn.dataset.toggleWishlist);
        return;
      }

      const closeDialogBtn = event.target.closest('[data-close-dialog]');
      if (closeDialogBtn) {
        const dlg = document.getElementById(closeDialogBtn.dataset.closeDialog);
        closeDialogSmoothly(dlg);
        return;
      }

      if (event.target.closest('#preset-btn, [data-load-preset]')) {
        loadClassicCombo();
        return;
      }

      if (event.target.closest('#header-wishlist-btn, #float-wishlist-btn, #footer-wishlist-btn')) {
        openWishlistDialog();
        return;
      }

      if (event.target.closest('#copy-wishlist-btn')) {
        copyWishlistSummary();
        return;
      }

      if (event.target.closest('#print-wishlist-btn')) {
        const dlg = document.getElementById('wishlist-dialog');
        if (dlg && dlg.open) dlg.close();
        window.print();
        return;
      }

      if (event.target.closest('#clear-wishlist-btn')) {
        clearWishlist();
      }
    });
  }

  function init() {
    applyLangMode(state.langMode, false);
    renderFamilyCast();
    renderRouteTimeline();
    renderPortsOverview();
    renderSchedule();
    renderActivities();
    renderTips();
    renderOfficialLinks();
    updateWishlistUI();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
