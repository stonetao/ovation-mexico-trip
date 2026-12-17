// Embedded verified bilingual trip data & image manifest (zero runtime fetch for file:// compatibility)
const TRIP_DATA = {
  "trip": {
    "titleZh": "海洋赞礼号 · 卡塔利娜 & 墨西哥圣诞奇幻大冒险",
    "titleEn": "Ovation of the Seas · Catalina & Mexico Christmas Adventure",
    "subtitleZh": "一家四口（爸爸妈妈 + 6岁小公主 + 60岁长辈）5日岸上游玩攻略、实时余位情报与心愿清单",
    "subtitleEn": "5-Port-Day Bilingual Family Guide, Live Availability & Wishlist for 2 Adults, Our 6-Year-Old Princess & 60yo Senior",
    "shipNameZh": "皇家加勒比 · 海洋赞礼号",
    "shipNameEn": "Royal Caribbean Ovation of the Seas",
    "itineraryNameZh": "8晚卡塔利娜岛、卡波与恩塞纳达圣诞假日航线",
    "itineraryNameEn": "8-Night Cabo, Catalina & Ensenada Holiday",
    "datesZh": "2026年12月21日 – 12月29日（8晚，洛杉矶往返）",
    "datesEn": "Dec 21 – 29, 2026 (8 Nights, Roundtrip Los Angeles)",
    "departurePortZh": "美国洛杉矶港（San Pedro / Los Angeles）",
    "departurePortEn": "Los Angeles (San Pedro), California",
    "classicComboIds": [
      "catalina-front-street-walk",
      "catalina-golfcart-avalon",
      "cabo-glass-boat",
      "cabo-whale-watching",
      "cabo-marina-walk",
      "cabo-glass-factory-sjc",
      "ensenada-paipai-bufadora"
    ],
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
        "port": "洛杉矶登船 · 船上抢位攻略",
        "portEn": "Embark LA · Boarding Sprint",
        "emoji": "🚢",
        "highlight": false,
        "link": "./onboard.html#boarding-checklist"
      },
      {
        "date": "12/22 周二",
        "dateEn": "Tue Dec 22",
        "port": "卡塔利娜岛 Catalina（7:00–18:00）",
        "portEn": "Catalina Island (7:00 AM–6:00 PM)",
        "emoji": "🏝️",
        "highlight": true
      },
      {
        "date": "12/23 周三",
        "dateEn": "Wed Dec 23",
        "port": "海上巡游日 1 · 船上玩乐",
        "portEn": "Sea Day 1 · Onboard Fun",
        "emoji": "🌊",
        "highlight": false,
        "link": "./onboard.html#day-schedule"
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
        "port": "海上巡游日 2 · 船上玩乐",
        "portEn": "Sea Day 2 · Onboard Fun",
        "emoji": "🎄",
        "highlight": false,
        "link": "./onboard.html#day-schedule"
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
        "id": "catalina",
        "nameZh": "卡塔利娜岛（阿瓦隆）",
        "nameEn": "Catalina Island (Avalon, CA)",
        "emoji": "🏝️",
        "datesZh": "12月22日（周二 7:00 AM – 6:00 PM，与洛杉矶同为太平洋时间 PST）",
        "datesEn": "Tue Dec 22, 7:00 AM – 6:00 PM (Same PST time zone as Los Angeles)",
        "dockType": "tender",
        "dockNoteZh": "锚泊接驳港（Tender）：乘约 10 分钟接驳船直达阿瓦隆小码头，全镇平缓迷你、几乎无机动车，非常适合长辈和小朋友悠闲逛！",
        "dockNoteEn": "Tender Port (~10 min boat shuttle to Avalon pier): Charming, walkable, almost car-free harbor town—effortless for seniors and kids.",
        "weatherTempZh": "16–19°C 加州暖冬晴朗微凉（海风偏凉，备防风外套）",
        "weatherTempEn": "61–66°F (16–19°C) mild coastal winter—bring a light windbreaker",
        "weatherIcon": "⛅",
        "vibeZh": "地中海风情彩色海湾小镇 + Front Street 零爬坡逛吃买太妃糖 + 高尔夫球车环山俯瞰邮轮（不坐游船也超好玩！附专属互动地图）",
        "vibeEn": "Mediterranean-style walkable village, Front Street taffy & waterfront dining, plus a 2-hr hillside golf cart loop—no boat tour needed! Includes dedicated interactive route map."
      },
      {
        "id": "cabo",
        "nameZh": "卡波圣卢卡斯",
        "nameEn": "Cabo San Lucas",
        "emoji": "🐳",
        "datesZh": "12月24日（平安夜 ~13:00 接驳抵港，过夜）· 12月25日（圣诞节全天，过夜）· 12月26日（~17:00 离港，15:00 末班接驳船）",
        "datesEn": "Dec 24 (Christmas Eve ~1:00 PM tender arrival, overnight) · Dec 25 (Christmas Day, full day, overnight) · Dec 26 (~5:00 PM sail-away, 3:00 PM final tender)",
        "dockType": "tender",
        "dockNoteZh": "锚泊接驳港（Tender）+ ⚠️ 1小时时差：卡波当地时间（MST）比船上时间（PST）快 1 小时！12/24 下午节日抵港人多，12/26 末班接驳船约 15:00（请以船上时间为准）。",
        "dockNoteEn": "Tender Port + ⚠️ TIME ZONE ALERT: Cabo local time (MST) is 1 hour AHEAD of Ship Time (PST)! Expect peak tender queues Dec 24 PM; catch the 3:00 PM final tender on Dec 26.",
        "weatherTempZh": "24–27°C 晴暖舒适（早晚与出海风凉约 18–20°C）",
        "weatherTempEn": "75–81°F (24–27°C) sunny & warm; cooler breeze on the water (64–68°F)",
        "weatherIcon": "☀️",
        "vibeZh": "碧蓝果冻海 + 冬季座头鲸迁徙季 + 圣诞暖冬海滩；圣诞周热门场次紧俏，已核对实时余位！",
        "vibeEn": "Turquoise sea, peak humpback whale migration & sunny Christmas beaches—live holiday availability verified below!"
      },
      {
        "id": "ensenada",
        "nameZh": "恩塞纳达",
        "nameEn": "Ensenada",
        "emoji": "🦭",
        "datesZh": "12月28日（周一 8:00 AM – 4:00 PM，与船上同为 PST；注意部分酒庄/酒吧周一休业）",
        "datesEn": "Mon Dec 28, 8:00 AM – 4:00 PM (Same PST time zone as ship; note Monday closures below)",
        "dockType": "dock",
        "dockNoteZh": "直接靠岸码头（Docked）：步行几分钟即可走出港口大门，无需等接驳船，对长辈和小朋友超级友好。",
        "dockNoteEn": "Docked Port: Walk straight off the gangway—no tender waiting, super easy for kids and seniors.",
        "weatherTempZh": "16–19°C 清凉海风（偏凉，需穿防风外套）",
        "weatherTempEn": "61–66°F (16–19°C) crisp & breezy—bring a windbreaker",
        "weatherIcon": "🌤️",
        "vibeZh": "可爱动物园、世界奇观海蚀喷泉、周一营业的传奇巴哈炸鱼塔可与酒庄，节奏轻松不赶船！",
        "vibeEn": "Hands-on animal park, dramatic ocean blowhole, Monday-open Baja fish tacos & coastal charm!"
      }
    ],
    "recommendedSchedule": [
      {
        "dayLabel": "12/22 周二 · 卡塔利娜岛",
        "dayLabelEn": "Tue Dec 22 · Catalina Island",
        "port": "catalina",
        "emoji": "🏝️",
        "titleZh": "Front Street 步行逛吃买太妃糖 + 可选 2 小时高尔夫球车环山游",
        "titleEn": "Front Street Stroll & Local Eats + Optional 2-Hr Golf Cart Loop",
        "summaryZh": "7:00–18:00 超充裕停靠且决定不坐船！方案A：从接驳码头平路逛 Front Street、绿栈桥免费看橙色加里波第鱼、Lloyd's 现拉太妃糖与海景午餐；方案B：租 2 小时高尔夫球车环山拍邮轮全景再下楼逛吃！详见专属「卡塔利娜双路线地图」页面。",
        "summaryEn": "Unhurried 7:00 AM–6:00 PM port day with NO boat tour needed! Plan A: 100% flat stroll from Cabrillo Mole along Front Street for pier fish-spotting, Lloyd's live taffy & waterfront lunch; Plan B: 2-hr hillside golf cart scenic loop + Front Street eats! See our dedicated Catalina Route & Map page."
      },
      {
        "dayLabel": "12/24 平安夜下午 · 卡波",
        "dayLabelEn": "Thu Dec 24 · Cabo Christmas Eve PM",
        "port": "cabo",
        "emoji": "🐠",
        "titleZh": "14:00/14:30 全透明船 Clear Boat + 码头散步",
        "titleEn": "2:00/2:30 PM Clear Boat ($78.60/4) + Marina Stroll",
        "summaryZh": "约 13:00 接驳抵港且圣诞前夕排队人多，务必避开 13:00 班次！建议预订 14:00 或 14:30 全透明船（4人总价 $78.60）打卡情人拱门、喂热带鱼看海狮，逛完码头回船吃平安夜大餐。",
        "summaryEn": "Ship tenders arrive ~1:00 PM amid peak holiday crowds—skip tight 1:00 PM boats! Book a 2:00 PM or 2:30 PM Clear Boat ($78.60 total for 4) to El Arco & sea lions, then stroll the Marina before Christmas Eve dinner."
      },
      {
        "dayLabel": "12/25 圣诞节全天 · 卡波",
        "dayLabelEn": "Fri Dec 25 · Cabo Christmas Day",
        "port": "cabo",
        "emoji": "🐳",
        "titleZh": "实测可订观鲸（PezGato / Cabo Adventures）+ 游艇码头步行逛吃 & 免费沙滩",
        "titleEn": "Verified Whale Watch + Relaxed Cabo Marina Walk & Free Beaches",
        "summaryZh": "⚠️ 卡波 MST 比船上时间 PST 快 1 小时！Sunrider、Viator 双体船与码头海豚均已售罄；首选 PezGato（9:00/12:00，$255.50）或 Cabo Adventures（12/14/15点，$291.18）观鲸，搭配 0 打车卡波游艇码头平路漫步、天堂港空调商场与免费公共沙滩（罐头厂 / 梅达诺）！详见「卡波码头地图」。",
        "summaryEn": "⚠️ Cabo (MST) is 1 hr ahead of Ship Time (PST)! Book verified Dec 25 openings: PezGato (9am/12pm, $255.50/4) or Cabo Adventures (12/2/3pm, $291.18/4) whale watch + zero-taxi Cabo Marina Waterfront Walk, A/C Puerto Paraíso Mall & nearby FREE public beaches! (Sunrider, Viator catamaran & Marina dolphins are sold out.)"
      },
      {
        "dayLabel": "12/26 周六上午 · 卡波",
        "dayLabelEn": "Sat Dec 26 · Cabo Saturday AM",
        "port": "cabo",
        "emoji": "🎨",
        "titleZh": "吹玻璃工坊 + 圣何塞艺术小镇（14:00 前返程！）",
        "titleEn": "Glass Factory + San José Plaza (Leave by 2:00 PM!)",
        "summaryZh": "保持上午轻松节奏：看吹玻璃火焰魔法，逛宁静的圣何塞老城画廊与广场（注：Art Walk 仅周四举办）。务必 14:00 前从圣何塞动身回码头，赶上 15:00 末班接驳船！避开 11:00+ 骑骆驼团。",
        "summaryEn": "Keep Saturday light & easy: watch live glassblowing and browse peaceful San José galleries (Art Walk is Thursdays only). Depart San José by 2:00 PM to make the 3:00 PM final tender! Skip the Camel Safari."
      },
      {
        "dayLabel": "12/28 周一 · 恩塞纳达",
        "dayLabelEn": "Mon Dec 28 · Ensenada Monday",
        "port": "ensenada",
        "emoji": "🌮",
        "titleZh": "港口老街逛吃 + 回船错峰玩（或 8:30 AM PaiPai 动物园 + 海蚀喷泉）",
        "titleEn": "Downtown Walk & Early Ship Fun (or 8:30 AM PaiPai + La Bufadora)",
        "summaryZh": "方案A（零奔波首推）：直接靠岸后逛海滨巨旗、第一街吃热吉事果、里维埃拉花园与周一营业的传奇炸鱼塔可（Tacos Fenix / El Güero / Sabina），13:30 回船免排队玩北极星 & 碰碰车！详见专属「恩塞纳达老街地图」。方案B：8:30–9:00 AM 4人包车玩 PaiPai 动物园（6岁+成人价）+ 海蚀喷泉。",
        "summaryEn": "Option A (Zero-Rush Top Pick): Walk or take the $4–$5 shuttle to Malecón Giant Flag, First St churros, Riviera gardens & Monday-open tacos (Tacos Fenix / El Güero / Sabina), returning ~1:30 PM for short lines on North Star & bumper cars! See our new Ensenada Interactive Map. Option B: 8:30–9:00 AM private van to PaiPai Park (ages 6+ adult rate) + La Bufadora."
      }
    ]
  },
  "officialLinks": [
    {
      "label": "🚢 海洋赞礼号船上玩乐 & 海上日全攻略（站内专属页）",
      "labelEn": "🚢 Ovation Onboard Fun & Sea-Day Guide (Interactive Page)",
      "description": "12大船上项目身高年龄核验、圣诞庆典、登船15分钟清单与8大免费美食",
      "descriptionEn": "12 verified Ovation activities with age/height rules, Christmas events, boarding checklist & 8 free dining spots",
      "url": "./onboard.html",
      "source": "Onboard Guide",
      "internal": true
    },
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
      "label": "🗺️ 卡塔利娜岛双路线互动地图（站内专属页）",
      "labelEn": "🗺️ Catalina Walk & Golf Cart Route Map (Interactive Guide)",
      "description": "步行逛吃 + 2小时高尔夫球车双方案地图、7家周二美食与每站 Google Maps 导航",
      "descriptionEn": "Dedicated bilingual interactive map, storybook route diagram, 7 Tue-open food spots & Google Maps links",
      "url": "./catalina-map.html",
      "source": "Catalina Map",
      "internal": true
    },
    {
      "label": "Love Catalina · 阿瓦隆餐厅实时营业时间表",
      "labelEn": "Love Catalina · Restaurant Operating Hours",
      "description": "核对 12/22 周二 Front Street 海鲜餐厅、糖果屋与咖啡馆营业时段",
      "descriptionEn": "Check live Tuesday winter hours for Avalon waterfront dining & sweet shops",
      "url": "https://www.lovecatalina.com/where-to-eat/catalina-island-restaurants/restaurant-operating-hours/",
      "source": "Love Catalina"
    },
    {
      "label": "Catalina 高尔夫球车租赁（Cartopia & Island Rentals）",
      "labelEn": "Catalina Island Golf Cart Rentals (Cartopia Guide)",
      "description": "查看 12/22 阿瓦隆 2 小时球车租金、押金与儿童安全座椅须知",
      "descriptionEn": "Official Love Catalina listing for Avalon golf cart reservations, rates & child seats",
      "url": "https://www.lovecatalina.com/listing/catalina-island-golf-cart/51/",
      "source": "Love Catalina"
    },
    {
      "label": "皇家加勒比 · 卡塔利娜岛官方信息",
      "labelEn": "Royal Caribbean · Catalina Island Port Info",
      "description": "查看 12/22 阿瓦隆官方港口提示与备选陆地行程",
      "descriptionEn": "Official Dec 22 Catalina Island port info & optional shore tours",
      "url": "https://www.royalcaribbean.com/shore-excursions/port/cat/catalinaisland-california/",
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
      "label": "🗺️ 恩塞纳达港口老街 & 周一美食地图（站内专属页）",
      "labelEn": "🗺️ Ensenada Downtown Walk & Monday Eats Map (Interactive Guide)",
      "description": "海滨步行 + $4–$5 省力接驳车双方案地图、7 家周一实测营业美食与回船错峰攻略",
      "descriptionEn": "Dedicated bilingual map of Ensenada walk & $4–$5 shuttle routes, 7 Monday-open eats & Google Maps links",
      "url": "./ensenada-map.html",
      "source": "Ensenada Map",
      "internal": true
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
      "label": "🗺️ 卡波游艇码头步行 & 免费沙滩地图（站内专属页）",
      "labelEn": "🗺️ Cabo Marina Walk & Free Beaches Map (Interactive Guide)",
      "description": "0 打车码头平路环线、2 处免费公共沙滩、7 家家庭美食与每站 Google Maps 导航",
      "descriptionEn": "Dedicated bilingual interactive map of Cabo Marina boardwalk, 2 free public beaches & 7 family eats",
      "url": "./cabo-marina-map.html",
      "source": "Cabo Marina Map",
      "internal": true
    },
    {
      "label": "洛斯卡沃斯旅游局 · Cabo 游艇码头官方指南",
      "labelEn": "Visit Los Cabos · Cabo Marina Official Guide",
      "description": "探索 Cabo Marina 游艇步道、Puerto Paraíso 商场与海滨美食",
      "descriptionEn": "Official visitor guide to Cabo San Lucas Marina boardwalk & Puerto Paraíso Mall",
      "url": "https://www.visitloscabos.travel/blog/post/fun-starts-at-the-cabo-san-lucas-marina/",
      "source": "Visit Los Cabos"
    },
    {
      "label": "Cabo 邮轮码头周边免费公共海滩实用攻略",
      "labelEn": "Free Beaches Near Cabo Cruise Port Guide",
      "description": "步行前往 Playa Empacadora（罐头厂）与梅达诺免费沙滩指南",
      "descriptionEn": "Walking guide to free Playa Empacadora (Cannery Beach) & Playa El Médano public access",
      "url": "https://www.cabosanlucasbeaches.com/cabo-cruise-port-beaches/",
      "source": "Cabo Beaches Guide"
    }
  ],
  "preDepartureTips": [
    {
      "id": "tip-christmas-booking",
      "emoji": "🎄",
      "titleZh": "圣诞旺季多个热门项目已售罄，余位速锁！",
      "titleEn": "Christmas Week Is Selling Out Fast—Lock Verified Slots Now",
      "badgeZh": "实时预警",
      "badgeEn": "Live Alert",
      "contentZh": "经实时核查：12月25日圣诞节当天 Sunrider、Viator 豪华双体观鲸船及卡波码头海豚均已售罄！目前仍有余位的优质项目——PezGato / Cabo Adventures 观鲸、12/24 14:00/14:30 全透明船（$78.60）、圣诞码头临水餐厅订位及 12/28 8:30 AM 恩塞纳达包车——建议立刻锁定。",
      "contentEn": "Live check alert: Sunrider, Viator Luxury Catamaran, and Cabo Marina Dolphins are already SOLD OUT for Dec 25! Lock in remaining verified spots ASAP: PezGato / Cabo Adventures whale watching, Dec 24 2:00/2:30 PM Clear Boat ($78.60), Dec 25 waterfront lunch reservations, and Dec 28 8:30 AM Ensenada private van."
    },
    {
      "id": "tip-ship-time",
      "emoji": "⏰",
      "titleZh": "牢记 1 小时时差：卡波（MST）比船上时间（PST）快 1 小时！",
      "titleEn": "Critical 1-Hour Time Difference: Cabo (MST) = Ship Time (PST) + 1 Hr",
      "badgeZh": "防误船",
      "badgeEn": "Time Alert",
      "contentZh": "卡塔利娜岛（12/22）和恩塞纳达（12/28）与洛杉矶同为太平洋时间 PST（UTC-8），没有时差；但卡波圣卢卡斯（12/24–26）采用山地时间 MST（UTC-7），比船上时间（PST）快整整 1 小时！预约 12/24–26 的第三方船票/观鲸/餐厅时务必核对当地 MST 时间，而回码头登船则严格以船方公布的 Ship Time 为准，手机建议关闭自动时区！",
      "contentEn": "Catalina Island (Dec 22) and Ensenada (Dec 28) share PST (UTC-8) with Los Angeles, but Cabo San Lucas (Dec 24–26) is on MST (UTC-7)—1 FULL HOUR AHEAD of Ship Time (PST)! Double-check local MST tour start times when booking Dec 24–26 vendors, turn off automatic phone time zones ashore, and follow Ship Time for every all-aboard deadline."
    },
    {
      "id": "tip-cabo-tender",
      "emoji": "🚤",
      "titleZh": "卡塔利娜 & 卡波接驳船（Tender）领号与 15:00 末班船规则",
      "titleEn": "Catalina & Cabo Tender Tickets + Dec 26 3:00 PM Final Tender",
      "badgeZh": "接驳必读",
      "badgeEn": "Tender Rules",
      "contentZh": "12/22 卡塔利娜岛与 12/24–26 卡波均需乘接驳小船上岸（约 10–20 分钟）。12/24 约 13:00 抵达卡波正值平安夜高峰，排队耗时久，千万别订 13:00 开船的岸上团（请选 14:00/14:30）；12/26 约 17:00 启航，末班接驳船为 15:00，上午去圣何塞小镇务必 14:00 前发车返程！购买皇家加勒比官方团享优先下船，自由行记得提早领 Tender 号。",
      "contentEn": "Both Catalina Island (Dec 22) and Cabo San Lucas (Dec 24–26) are tender ports (~10–20 min shuttle). On Dec 24 (~1:00 PM arrival), expect holiday tender queues—skip 1:00 PM tours and book 2:00/2:30 PM. On Dec 26 (~5:00 PM sail-away), catch the 3:00 PM final tender (depart San José by 2:00 PM!). Official excursions get priority tenders; independent guests should grab tender tickets early."
    },
    {
      "id": "tip-clothing",
      "emoji": "🧥",
      "titleZh": "两套穿衣指南：暖卡波（24–27°C）vs 凉卡塔利娜/恩塞纳达（16–19°C）",
      "titleEn": "Pack Two Wardrobes: Warm Cabo vs. Cool Catalina & Ensenada",
      "badgeZh": "行李打包",
      "badgeEn": "Packing Guide",
      "contentZh": "卡波白天 24–27°C 像温暖初夏，要备泳衣、速干防晒服、宽檐帽、墨镜和珊瑚友好型防晒霜；但 12/22 卡塔利娜岛、12/28 恩塞纳达只有 16–19°C 且海风明显，早上在卡波出海观鲸船头风也凉。给 6 岁小朋友和 60 岁长辈备好“洋葱式穿搭”：薄长袖 + 轻便防风外套（冲锋衣/抓绒衣）+ 舒适防滑运动鞋。",
      "contentEn": "Cabo is sunny and warm (75–81°F / 24–27°C)—pack swimsuits, rash guards, sun hats, and reef-safe sunscreen. However, Catalina Island (Dec 22), Ensenada (Dec 28), and morning whale-watching boats run 61–66°F (16–19°C) with crisp ocean breezes, so bring light windbreakers, fleece layers, long pants, and non-slip sneakers for everyone."
    },
    {
      "id": "tip-cash-water",
      "emoji": "💵",
      "titleZh": "小面额美金现金、瓶装水 & 周一营业提醒",
      "titleEn": "Small USD Cash ($1–$20), Bottled Water & Monday Hours",
      "badgeZh": "实用贴士",
      "badgeEn": "Smart Prep",
      "contentZh": "卡塔利娜岛属美国加州，刷卡和饮水无忧；到了墨西哥卡波与恩塞纳达，提前备足 $1/$5/$10/$20 小面额美金付出租车、吉事果、炸鱼塔可及小费（摊贩常找不开大钞），下船前从邮轮带足密封瓶装水护好老人小孩肠胃。此外 12/28 恩塞纳达是周一，Finca Altozano 餐厅与 Bar Andaluz 酒吧均休业，请按本攻略核对好的周一开放点游玩！",
      "contentEn": "Catalina Island is in California (cards & tap water work normally), while Cabo & Ensenada are easiest with $1, $5, $10, and $20 USD bills for taxis, tacos, churros, and tips—plus sealed bottled water from the ship. Also note Dec 28 (Ensenada) is a Monday: Finca Altozano and Bar Andaluz are closed Mondays, so follow the verified Monday-open picks below!"
    }
  ],
  "activities": [
    {
      "id": "catalina-front-street-walk",
      "port": "catalina",
      "isTopPick": true,
      "availabilityStatus": "verified",
      "availabilityBadgeZh": "✅ 12/22 不坐船首推 · 全程 0 爬坡 + 专属互动地图",
      "availabilityBadgeEn": "✅ Dec 22 No-Boat Pick · 100% Flat + Interactive Map",
      "availabilityNoteZh": "12月22日周二 7:00 AM – 6:00 PM（与洛杉矶同为 PST 无时差）；不坐游船也能玩超开心！全程平坦海滨步道约 1.5–2 公里，涵盖绿栈桥免费看橙色鱼、Lloyd's 百年拉糖屋、Scoops 冰淇淋与周二正常营业的海景餐厅（注：Avalon Grille 冬季周一/周二休业，已避坑！）。点下方打开专属「卡塔利娜互动地图页」查看每站导航！",
      "availabilityNoteEn": "Tue Dec 22, 7:00 AM – 6:00 PM (PST, no time change)—no boat tour needed! 100% flat ~1.5–2 km waterfront stroll covering pier fish-spotting, Lloyd's live taffy puller, Scoops gelato & reliable Tuesday-open restaurants (Avalon Grille is closed Mon/Tue in winter). Tap below for our dedicated Interactive Route & Map page!",
      "recommendedDay": "12月22日 周二（方案A：全程平路逛吃）",
      "recommendedDayEn": "Tue Dec 22 (Plan A · Flat Waterfront Walk)",
      "titleZh": "阿瓦隆码头 → Front Street 零爬坡步行逛吃 + 百年糖果屋",
      "titleEn": "Avalon Pier to Front Street Walk, Shopping & Local Eats",
      "subtitleEn": "100% Flat Crescent Ave Promenade · Pier Fish Spotting · Taffy & Seaside Lunch",
      "emoji": "🚶",
      "kidPitchZh": "不坐摇摇晃晃的小船也超好玩！我们沿着彩色海滨街漫步，站在绿栈桥栏杆边直接就能看到亮橙色的加里波第小金鱼，再去百年糖果屋看魔法机器拉盐水太妃糖、吃大球手工冰淇淋！",
      "kidPitchEn": "No boat ride needed! Stroll the sunny pastel boardwalk, spot bright orange Garibaldi fish right from the green wooden pier, watch a vintage machine stretch rainbow saltwater taffy at Lloyd's, and grab homemade ice cream!",
      "summaryZh": "为全家量身定制的“不上游船、零爬坡”卡塔利娜岛惬意慢游！从 Cabrillo Mole 接驳码头平路出发，沿着几乎无机动车的 Crescent Ave（当地人称 Front Street）彩色海滨步行街一路逛吃：在 **Green Pleasure Pier** 栈桥直接低头看清澈海水里的亮橙色加里波第鱼；到 1941 年老字号 **Lloyd's of Avalon** 围观复古橱窗拉糖机并打卡 **Scoops** 冰淇淋与 **Catalina Coffee & Cookie Co.**；午餐任选周二稳妥营业的 **Bluewater Avalon**、**The Lobster Trap**、**El Galleon** 或栈桥快餐 **Eric's on the Pier**；体力充裕还可平走 10 分钟到 **Catalina Casino** 复古圆顶剧院拍照。",
      "summaryEn": "Our relaxed, zero-hill, no-boat-tour day in Avalon! Start flat from Cabrillo Mole along pedestrian-friendly Crescent Ave (Front Street): peer off **Green Pleasure Pier** to spot bright orange Garibaldi fish without boarding a boat, watch the 1940s saltwater taffy puller at **Lloyd's of Avalon**, grab treats at **Scoops** or **Catalina Coffee & Cookie Co.**, and enjoy a reliable Tuesday lunch at **Bluewater Avalon**, **The Lobster Trap** (open 7 days!), **El Galleon**, or **Eric's on the Pier**—with an optional flat 10-minute stroll out to iconic **Catalina Casino**.",
      "kidNoteZh": "绿栈桥栏杆边免费找橙色加里波第鱼 + Lloyd's 橱窗看拉糖机 + 巨型现烤曲奇与蛋筒冰淇淋，6 岁小女孩全程眼睛发亮，走累了随时坐海边长椅吃甜点！",
      "kidNoteEn": "Free Garibaldi fish spotting from the pier + watching Lloyd's live taffy puller + giant warm cookies and waffle cones keep a 6-year-old beaming from start to finish!",
      "seniorNoteZh": "100% 零爬坡平路！往返仅约 1.5–2 公里，海滨长椅、温暖室内咖啡馆和干净公共洗手间密集分布（码头、Metropole 广场、餐厅均有），60 岁长辈随时歇脚完全无压力；去 Catalina Casino 也是全平路且完全可选。",
      "seniorNoteEn": "100% flat paved promenade (~1.5–2 km roundtrip) with oceanfront benches, warm cafés, and clean restrooms at Cabrillo Mole and Metropole Marketplace. The 10-minute walk to Catalina Casino is completely flat and totally optional.",
      "highlightsZh": [
        "不坐游船也看鱼：Green Pleasure Pier 栈桥栏杆边直接看亮橙色加里波第鱼",
        "Front Street 逛街买太妃糖 + 7 家周二实测营业美食（已避坑周二休业的 Avalon Grille）",
        "附专属双语互动地图页（catalina-map.html）+ 全程 Google Maps 步行导航"
      ],
      "highlightsEn": [
        "Spot bright orange Garibaldi fish straight off Green Pleasure Pier—no boat tour!",
        "Front Street boutiques, Lloyd's live taffy puller & 7 Tuesday-open dining spots",
        "Paired with our dedicated Interactive Route Map & 1-tap Google Maps walking route"
      ],
      "duration": "约 3 – 4 小时（自由漫步，含午餐甜品）",
      "durationEn": "~3 – 4 hours (unhurried pace with lunch & treats)",
      "priceHint": "步行免费，仅餐食糖果消费约 $60 – $120 / 全家",
      "priceHintEn": "Free walk; food & treats ~$60 – $120 for the family",
      "effortLevel": 1,
      "kidRating": 5,
      "seniorRating": 5,
      "tags": [
        "不坐船首推",
        "全程零爬坡",
        "百年糖果屋",
        "含专属地图"
      ],
      "tagsEn": [
        "No-Boat Pick",
        "100% Flat",
        "Taffy & Eats",
        "Interactive Map"
      ],
      "imageKey": "catalina-front-street-walk",
      "links": [
        {
          "label": "🗺️ 打开卡塔利娜步行路线 & 互动地图",
          "labelEn": "🗺️ Open Catalina Walking Route & Map",
          "url": "./catalina-map.html#plan-walk",
          "source": "Catalina Map",
          "internal": true
        },
        {
          "label": "📍 Google Maps 一键步行全程导航",
          "labelEn": "📍 Google Maps Full Walking Route",
          "url": "https://www.google.com/maps/dir/?api=1&origin=Cabrillo+Mole,+Avalon,+CA+90704&destination=Catalina+Casino,+1+Casino+Way,+Avalon,+CA+90704&waypoints=Green+Pleasure+Pier,+Avalon,+CA+90704%7C315+Crescent+Ave,+Avalon,+CA+90704%7C205+Crescent+Ave,+Avalon,+CA+90704&travelmode=walking",
          "source": "Google Maps"
        },
        {
          "label": "Love Catalina · 阿瓦隆餐厅营业时间表",
          "labelEn": "Love Catalina · Dining Hours Guide",
          "url": "https://www.lovecatalina.com/where-to-eat/catalina-island-restaurants/restaurant-operating-hours/",
          "source": "Love Catalina"
        },
        {
          "label": "Lloyd's of Avalon 百年糖果屋介绍",
          "labelEn": "Lloyd's of Avalon Confectionery",
          "url": "https://www.lovecatalina.com/listing/lloyds-of-avalon/87/",
          "source": "Love Catalina"
        },
        {
          "label": "Bluewater Avalon 海景海鲜餐厅官网",
          "labelEn": "Bluewater Avalon Waterfront Dining",
          "url": "https://www.bluewatergrill.com/location/catalina-island/",
          "source": "Bluewater Avalon"
        }
      ]
    },
    {
      "id": "catalina-golfcart-avalon",
      "port": "catalina",
      "isTopPick": true,
      "availabilityStatus": "verified",
      "availabilityBadgeZh": "✅ 12/22 备选/组合王牌 · 2小时环山看邮轮（~$70/时）",
      "availabilityBadgeEn": "✅ Dec 22 Scenic Drive · 2-Hr Loop (~$70/hr)",
      "availabilityNoteZh": "实测租金与规则：约 $70/小时、封顶 2 小时（$120–$135 总价）+ 约 $60–$65 可退现金押金（Island Rentals 2小时押金共收 $130 现金）；驾驶人须 25 岁+ 带驾照与车险证明；加州规定 6 岁以下或不足 60 磅儿童需用安全座椅/增高垫（租车场免费借 1 个，先到先得）。开上山风凉务必带防风外套！点下方看专属球车路线地图。",
      "availabilityNoteEn": "Verified pricing & rules: ~$70/hr, 2-hr max (~$120–$135) + ~$60–$65 refundable cash deposit; driver 25+ w/ license & proof of insurance; CA law requires car seat/booster under age 6 OR under 60 lbs (lots lend 1 seat free, first-come first-served). Pack windbreakers for hillside breezes & open our interactive route map below!",
      "recommendedDay": "12月22日 周二（方案B：2小时环山球车自驾）",
      "recommendedDayEn": "Tue Dec 22 (Plan B · 2-Hr Golf Cart Loop)",
      "titleZh": "阿瓦隆 2 小时海景高尔夫球车环山自驾",
      "titleEn": "2-Hr Avalon Scenic Hillside Golf Cart Loop",
      "subtitleEn": "Cabrillo Mole → Buena Vista Overlook → Wrigley Canyon → Chimes Tower → Front St Lunch",
      "emoji": "⛳",
      "kidPitchZh": "嘟嘟！我们一家四口坐进可爱的小小高尔夫观光车，一口气开上山顶俯瞰像玩具船一样的白色大邮轮，穿过长满大仙人掌的绿色峡谷、听百年钟楼叮咚响，还车马上去吃炸鱼薯条和太妃糖！",
      "kidPitchEn": "Beep-beep! Hop into a cute 4-seat golf cart to climb sunny coastal overlooks above our giant cruise ship, zoom through green cactus canyons, hear the 1925 Chimes Tower ring, then drop off the cart right at Front Street for lunch & taffy!",
      "summaryZh": "专注 2 小时精华环山观景路线，与方案 A 步行逛吃无缝互补！从 Cabrillo Mole 接驳码头平走 2–5 分钟即可抵达租车场（**Cartopia** 625 Crescent Ave 支持提前 24h+ 网约；**Island Rentals** 125 Pebbly Beach Rd 距码头最近纯现场取车）。拿到官方黄色环线地图后依次打卡：**Buena Vista Point / Wrigley Terrace**（俯拍阿瓦隆湾与海洋赞礼号全景）→ **Wrigley Memorial & 植物园峡谷**（1400 Avalon Canyon Rd）→ **Chimes Tower 钟楼观景台**（俯瞰 Catalina Casino 与 Descanso 海湾）→ 回到 Crescent Ave 入口还车，出门一步即达 Front Street 吃海鲜午餐与买太妃糖！",
      "summaryEn": "A pure 2-hour hillside scenic driving loop that pairs seamlessly with Front Street eats! Walk 2–5 flat minutes from Cabrillo Mole to **Cartopia** (625 Crescent Ave, online reservations 24h+ ahead) or **Island Rentals** (125 Pebbly Beach Rd, walk-up only, closest to pier). Follow the yellow scenic map past **Buena Vista Point / Wrigley Terrace** (bird's-eye view of Ovation of the Seas!), **Wrigley Memorial & Botanic Garden Canyon** (1400 Avalon Canyon Rd), and **Chimes Tower Overlook** (above Catalina Casino & Descanso Beach), then drop off right at Crescent Ave for lunch & taffy!",
      "kidNoteZh": "加州法规要求 6 岁以下或体重不足 60 磅须用安全座椅/增高垫，两家车行均可免费借出 1 个（先到先得，下船早去或网约备注）。坐敞篷小车看山海和邮轮对 6 岁女孩超级新鲜！",
      "kidNoteEn": "CA law requires a child seat/booster for kids under age 6 OR under 60 lbs—rental lots lend 1 free first-come, first-served (reserve ahead or arrive early!). Kids adore playing junior navigator from the cart.",
      "seniorNoteZh": "完全不用爬山就能收集全阿瓦隆最壮丽的山海明信片视角！车行在平路码头边，低底盘上下车轻松；观景台均设路边平缓停靠点无需爬楼梯。⚠️ 12 月开敞篷球车上山风大，务必给长辈穿防风外套并戴好带绳帽子。",
      "seniorNoteEn": "Zero uphill walking for a 60-year-old while capturing every iconic mountain-and-bay panorama! Low step-in boarding and flat roadside overlooks—just bring a cozy windbreaker for breezy 61–66°F ridge roads.",
      "highlightsZh": [
        "2 小时黄金环线：Buena Vista 邮轮全景 → Wrigley 峡谷 → Chimes Tower 钟楼 → 还车开吃",
        "实测费用透明：约 $70/时（2小时封顶 $120–$135）+ $60–$65 可退现金押金，25岁+持驾照车险",
        "附专属互动地图页（catalina-map.html#plan-golfcart）+ Google Maps 多点自驾导航"
      ],
      "highlightsEn": [
        "Iconic 2-hr loop: Buena Vista cruise overlook → Wrigley Canyon → Chimes Tower → Front St",
        "Verified rates: ~$70/hr (2-hr max $120–$135) + $60–$65 refundable cash deposit; 25+ w/ license & insurance",
        "Includes dedicated Interactive Route Map & 1-tap Google Maps multi-stop driving route"
      ],
      "duration": "球车环线 2 小时（还车无缝衔接 Front St 午餐 1.5 小时）",
      "durationEn": "2-hr scenic drive (+ seamless 1.5 hr Front St lunch after drop-off)",
      "priceHint": "约 $70/小时，2 小时封顶 $120 – $135（+ $60–$65 可退现金押金）",
      "priceHintEn": "~$70/hr, 2-hr max $120 – $135 (+ $60–$65 refundable cash deposit)",
      "effortLevel": 1,
      "kidRating": 5,
      "seniorRating": 5,
      "tags": [
        "2小时环山线",
        "俯瞰大邮轮",
        "零爬坡自驾",
        "含专属地图"
      ],
      "tagsEn": [
        "2-Hr Scenic Loop",
        "Cruise Overlook",
        "Zero Climbing",
        "Interactive Map"
      ],
      "imageKey": "catalina-golfcart-avalon",
      "links": [
        {
          "label": "🗺️ 打开高尔夫球车环线 & 互动地图",
          "labelEn": "🗺️ Open Golf Cart Loop & Interactive Map",
          "url": "./catalina-map.html#plan-golfcart",
          "source": "Catalina Map",
          "internal": true
        },
        {
          "label": "📍 Google Maps 球车环山多点导航",
          "labelEn": "📍 Google Maps Golf Cart Scenic Loop",
          "url": "https://www.google.com/maps/dir/?api=1&origin=625+Crescent+Ave,+Avalon,+CA+90704&destination=306+Crescent+Ave,+Avalon,+CA+90704&waypoints=398+Wrigley+Terrace+Rd,+Avalon,+CA+90704%7C1400+Avalon+Canyon+Rd,+Avalon,+CA+90704%7CChimes+Tower+Rd,+Avalon,+CA+90704&travelmode=driving",
          "source": "Google Maps"
        },
        {
          "label": "Cartopia 球车租赁信息（625 Crescent Ave）",
          "labelEn": "Catalina Golf Cart · Cartopia (Reservations)",
          "url": "https://www.lovecatalina.com/listing/catalina-island-golf-cart/51/",
          "source": "Love Catalina"
        },
        {
          "label": "Island Rentals 码头旁球车官网（125 Pebbly Beach Rd）",
          "labelEn": "Island Rentals Official Site (Walk-Up)",
          "url": "https://catalinagolfcartrentals.com/",
          "source": "Island Rentals"
        },
        {
          "label": "Wrigley Memorial & 植物园官网介绍",
          "labelEn": "Wrigley Memorial & Botanic Garden",
          "url": "https://catalinaconservancy.org/recreation/wrigley-memorial-and-botanic-garden/",
          "source": "Catalina Conservancy"
        }
      ]
    },
    {
      "id": "cabo-glass-boat",
      "port": "cabo",
      "isTopPick": true,
      "availabilityStatus": "verified",
      "availabilityBadgeZh": "✅ 12/24 推荐 14:00 / 14:30 场 · 4人 $78.60",
      "availabilityBadgeEn": "✅ Dec 24 Pick: 2:00 or 2:30 PM ($78.60 / 4)",
      "availabilityNoteZh": "12月24日约 13:00 接驳抵港且平安夜码头排队拥挤，切勿预订 13:00 Land's End 班次！建议选 14:00 或 14:30 全透明船 Clear Boat（4人总价 $78.60），充裕从容；注意卡波当地 MST 比船上 PST 快 1 小时。",
      "availabilityNoteEn": "Ship tenders arrive ~1:00 PM amid peak Christmas Eve queues—skip the tight 1:00 PM Land's End departure! Book a 2:00 PM or 2:30 PM Clear Boat slot ($78.60 total for 4) for relaxed boarding. Watch Cabo MST (+1 hr vs. Ship PST).",
      "recommendedDay": "12月24日 平安夜下午（14:00 / 14:30）",
      "recommendedDayEn": "Thu Dec 24 · Christmas Eve (2:00 / 2:30 PM)",
      "titleZh": "全透明船 Clear Boat + 码头轻松漫步",
      "titleEn": "Cabo Clear Boat (2:00/2:30 PM) + Marina Stroll",
      "subtitleEn": "Totally Clear / Glass-Bottom Boat + Cabo Marina Stroll",
      "emoji": "🐠",
      "kidPitchZh": "整艘船都是透明水晶变出来的！坐进去低头就能看见五颜六色的小黄鱼、条纹鱼在我们鞋底下游来游去，还能去石头上找懒洋洋晒太阳的小海狮打招呼，下船再去吃甜筒！",
      "kidPitchEn": "The whole boat is crystal clear like a magic glass slipper! Watch bright yellow and striped tropical fish glide right beneath your sneakers, wave to sleepy sea lions on golden rocks, and grab gelato back at the Marina!",
      "summaryZh": "非常适合 12月24日平安夜下午抵港后的轻松第一站！邮轮约 13:00 接驳抵港且节日排队人多，务必跳过过赶的 13:00 班次，直接预约 **14:00 或 14:30 出发的全透明船（Clear Boat，一家四口总价约 $78.60）**。45–60 分钟近距离穿行天涯海角岩柱群、情人拱门（El Arco）、鹈鹕岩看热带鱼群和海狮群；下船后沿着平坦 Cabo Marina 游艇码头漫步，顺逛 Puerto Paraíso 空调商场后轻松回船吃平安夜大餐。",
      "summaryEn": "The smartest low-stress arrival plan for Christmas Eve afternoon (~1:00 PM tender arrival with holiday queues)! Skip tight 1:00 PM Land's End departures and reserve a **2:00 PM or 2:30 PM Clear Boat cruise ($78.60 total for 4)** straight from Cabo Marina. Spend 45–60 minutes floating over vibrant fish at Pelican Rock, passing El Arco and the sea lion colony, then stroll the flat Marina boardwalk and air-conditioned Puerto Paraíso Mall before Christmas Eve dinner.",
      "kidNoteZh": "360° 全透明船身像漂浮在海上的移动水族馆，航程短短 45–60 分钟完全不坐腻，6 岁小女孩看到脚下鱼群和海狮会开心尖叫！全程配儿童救生衣。",
      "kidNoteEn": "A 100% transparent hull feels like riding a floating aquarium, and the breezy 45–60 min ride is the sweet spot for a 6-year-old's attention span! Child life vests provided.",
      "seniorNoteZh": "从接驳船上岸就在码头边，零车程不折腾！预订 14:00 或 14:30 场次完全不赶接驳船队列；下船后码头平路咖啡馆与长椅充足，逛累了随时进 Puerto Paraíso 空调商场歇脚。",
      "seniorNoteEn": "Zero car rides—everything sits right beside the tender pier. Picking the 2:00 PM or 2:30 PM slot eliminates arrival rush; afterward, flat boardwalk cafés and air-conditioned Puerto Paraíso Mall make resting easy.",
      "highlightsZh": [
        "避开 13:00 抵港高峰，锁定 14:00 / 14:30 全透明船（4人总价 $78.60）",
        "45–60 分钟 360° 透明视野打卡情人拱门、鹈鹕岩热带鱼与海狮群",
        "顺游 Cabo Marina 游艇码头与 Puerto Paraíso 室内空调商场"
      ],
      "highlightsEn": [
        "Smart Christmas Eve timing: skip 1:00 PM rush for 2:00/2:30 PM Clear Boat ($78.60/4)",
        "45–60 min transparent cruise past El Arco, Pelican Rock reef fish & sea lions",
        "Flat waterfront Marina stroll & air-conditioned Puerto Paraíso Mall steps away"
      ],
      "duration": "全透明船 45–60 分钟 + 码头漫步 1–2 小时",
      "durationEn": "45–60 min Clear Boat + 1–2 hr Marina stroll",
      "priceHint": "实测 4 人总价 $78.60（约 $19.65 / 人）",
      "priceHintEn": "Verified $78.60 total for 4 (~$19.65 / person)",
      "effortLevel": 1,
      "kidRating": 5,
      "seniorRating": 5,
      "tags": [
        "平安夜首推",
        "4人$78.60",
        "避开13点场",
        "看鱼看海狮"
      ],
      "tagsEn": [
        "Christmas Eve Pick",
        "$78.60 for 4",
        "Book 2/2:30 PM",
        "Fish & Sea Lions"
      ],
      "imageKey": "cabo-glass-boat",
      "links": [
        {
          "label": "Envatours 官方全透明船 Clear Boat 预订",
          "labelEn": "Envatours · Official Clear Boat Cabo",
          "url": "https://envatours.com/los-cabos/",
          "source": "Envatours"
        },
        {
          "label": "Baja Clear Boat 卡波透明船官网",
          "labelEn": "Baja Clear Boat · Cabo San Lucas",
          "url": "https://bajaclearboat.com/en/",
          "source": "Baja Clear Boat"
        },
        {
          "label": "Viator 卡波玻璃底船/透明船合集",
          "labelEn": "Viator · Cabo Glass-Bottom & Clear Boats",
          "url": "https://www.viator.com/Los-Cabos-tours/Glass-Bottom-Boat-Tours/d627-g3-c5641",
          "source": "Viator"
        },
        {
          "label": "洛斯卡沃斯旅游局：情人拱门与码头攻略",
          "labelEn": "Visit Los Cabos · El Arco & Marina Guide",
          "url": "https://www.visitloscabos.travel/places-to-visit/the-arch-of-cabo-san-lucas/",
          "source": "Visit Los Cabos"
        }
      ]
    },
    {
      "id": "cabo-whale-watching",
      "port": "cabo",
      "isTopPick": true,
      "availabilityStatus": "verified",
      "availabilityBadgeZh": "✅ 12/25 实测可订：PezGato $255.50 / Cabo Adv $291.18",
      "availabilityBadgeEn": "✅ Dec 25 Open: PezGato $255.50 · Cabo Adv $291.18",
      "availabilityNoteZh": "✅ 12/25 可订（4人总价）：PezGato 双体船 9:00 AM / 12:00 PM（$255.50）；Cabo Adventures 12:00 PM / 2:00 PM / 3:00 PM（$291.18）。❌ 12月25日已售罄：Sunrider、Viator 豪华双体船。⚠️ 注意卡波当地 MST 比船上时间 PST 快 1 小时！",
      "availabilityNoteEn": "✅ Verified Dec 25 Openings (total for 4): PezGato Catamaran 9:00 AM or 12:00 PM ($255.50); Cabo Adventures 12:00 PM, 2:00 PM, or 3:00 PM ($291.18). ❌ Sold Out Dec 25: Sunrider & Viator Luxury Catamaran. ⚠️ Reminder: Cabo local time (MST) is 1 hour AHEAD of Ship Time (PST)!",
      "recommendedDay": "12月25日 圣诞节（9:00 / 12:00 / 14:00）",
      "recommendedDayEn": "Fri Dec 25 · Christmas Day (9am / 12pm / 2pm)",
      "titleZh": "冬季双体船观鲸 + 打卡情人拱门",
      "titleEn": "Christmas Whale Watching Catamaran + El Arco",
      "subtitleEn": "Whale Watching Catamaran + El Arco (Live Dec 25 Slots)",
      "emoji": "🐳",
      "kidPitchZh": "哇！圣诞节早上大鲸鱼游来给我们表演节目啦！坐上稳稳的大双体帆船，看座头鲸跳出大海拍拍大尾巴、喷出高高的彩虹水柱，还会经过海上的金色石头大门哦！",
      "kidPitchEn": "Yay! Giant humpback whales put on a Christmas morning show! Climb aboard a big steady catamaran to watch them breach, slap their huge tails, blow sparkly water spouts, and sail right past golden El Arco!",
      "summaryZh": "卡波 12月15日开季后的圣诞高潮体验！经实时核查，12月25日 **Sunrider** 与 **Viator 豪华双体船已售罄**，目前一家四口最稳当的实测可订两家大牌为：① **PezGato 双体船（9:00 AM 或 12:00 PM，4人总价 $255.50）**，船体宽稳、带遮阳和洗手间；② **Cabo Adventures 专业观鲸（12:00 PM、2:00 PM 或 3:00 PM，4人总价 $291.18）**，配备海洋生态专家与水下听音器。请务必留意卡波当地时间（MST）比船上时间（PST）快 1 小时，合理预留早上搭接驳船时间！",
      "summaryEn": "Peak winter whale migration on Christmas Day! Live availability confirms **Sunrider and Viator Luxury Catamaran are SOLD OUT for Dec 25**, leaving two stellar verified options for our family of 4: (1) **PezGato Catamaran** at **9:00 AM or 12:00 PM ($255.50 total for 4)**—wide, stable, shaded deck with restrooms; or (2) **Cabo Adventures** at **12:00 PM, 2:00 PM, or 3:00 PM ($291.18 total for 4)** with marine naturalists and hydrophones. Remember Cabo (MST) is 1 hour ahead of Ship Time (PST) when timing your morning tender!",
      "kidNoteZh": "6岁小朋友看到座头鲸跃出水面会超级兴奋！选大型双体船（避开充气快艇 Zodiac）视野开阔有围栏，Cabo Adventures 还能用水下听音器听鲸鱼唱歌；备一件轻便防风外套。",
      "kidNoteEn": "An unforgettable Christmas memory for a 6-year-old! Choose steady catamarans (never bumpy Zodiac RIBs) with tall railings—Cabo Adventures even drops hydrophones so kids can hear whales sing. Pack a light windbreaker.",
      "seniorNoteZh": "PezGato 大双体船空间宽敞、重心极稳、带阴凉软座和船上洗手间，60岁长辈不颠簸、不暴晒；若不想一大早赶 9:00 AM（船上时间 8:00 AM）接驳船，选 **12:00 PM 场次**（船上时间 11:00 AM）最从容舒适！",
      "seniorNoteEn": "PezGato's wide catamaran gives a 60-year-old cushioned shade, restrooms, and smooth sailing. Tip: if 9:00 AM MST (8:00 AM Ship Time) feels early for morning tender lines, the **12:00 PM MST** departure (11:00 AM Ship Time) is super relaxed!",
      "highlightsZh": [
        "12/25 实测余位：PezGato（9点/12点，$255.50/4人）& Cabo Adventures（12/14/15点，$291.18/4人）",
        "已核实 Sunrider & Viator 豪华双体船 12/25 售罄，避免白跑一趟",
        "稳当大船顺游情人拱门 El Arco，老少安心不颠簸（牢记 MST = 船时 PST + 1 小时）"
      ],
      "highlightsEn": [
        "Verified Dec 25 slots: PezGato (9am/12pm, $255.50/4) & Cabo Adventures (12/2/3pm, $291.18/4)",
        "Sunrider & Viator Luxury Catamaran confirmed SOLD OUT on Dec 25",
        "Stable vessels passing El Arco—remember Cabo MST is +1 hr ahead of Ship Time PST"
      ],
      "duration": "约 2 – 2.5 小时",
      "durationEn": "~2 – 2.5 hours",
      "priceHint": "实测 4 人总价：PezGato $255.50 ｜ Cabo Adventures $291.18",
      "priceHintEn": "Verified total for 4: PezGato $255.50 | Cabo Adventures $291.18",
      "effortLevel": 1,
      "kidRating": 5,
      "seniorRating": 5,
      "tags": [
        "圣诞实测可订",
        "PezGato $255.5",
        "双体大船更稳",
        "注意1h时差"
      ],
      "tagsEn": [
        "Dec 25 Verified",
        "PezGato $255.50",
        "Smooth Catamaran",
        "MST = PST+1h"
      ],
      "imageKey": "cabo-whales-arch",
      "links": [
        {
          "label": "PezGato 双体船观鲸（9am / 12pm · $255.50）",
          "labelEn": "PezGato Whale Watch (9am / 12pm · $255.50)",
          "url": "https://www.pezgato.com/en/tours/whale-watching",
          "source": "PezGato"
        },
        {
          "label": "Cabo Adventures 观鲸（12/2/3pm · $291.18）",
          "labelEn": "Cabo Adventures Whale Watch (12/2/3pm · $291.18)",
          "url": "https://www.cabo-adventures.com/en/tour/whale-watching-in-cabo",
          "source": "Cabo Adventures"
        },
        {
          "label": "皇家加勒比官方 Cabo 岸上游参考",
          "labelEn": "Royal Caribbean Cabo Shore Excursions",
          "url": "https://www.royalcaribbean.com/shore-excursions/port/sjd/cabosanlucas-mexico/",
          "source": "Royal Caribbean"
        }
      ]
    },
    {
      "id": "cabo-marina-walk",
      "port": "cabo",
      "isTopPick": true,
      "availabilityStatus": "verified",
      "availabilityBadgeZh": "✅ 12/25 圣诞首推 · 0 打车平路 + 2 处免费公共沙滩",
      "availabilityBadgeEn": "✅ Dec 25 Pick · Zero-Taxi Flat Walk + 2 Free Public Beaches",
      "availabilityNoteZh": "✅ 完美衔接 12/25 观鲸，完全无需打车或购买酒店收费通行证！下邮轮接驳船就是 100% 平坦木栈道：看游艇与野生海狮、吹 Puerto Paraíso 商场空调（干净洗手间 + 哈根达斯），还可步行直达 **2 处免费公共沙滩**（Playa Empacadora 距码头 6–8 分钟 / 梅达诺公共入口距商场 10–12 分钟）。⚠️ 严禁去西侧太平洋海滩（Solmar / Divorce Beach）下水！注意卡波 MST 比船上 PST 快 1 小时。",
      "availabilityNoteEn": "✅ Pairs seamlessly with Dec 25 Whale Watching—zero taxis or paid day passes needed! Step straight off the tender onto a 100% flat boardwalk (wild sea lions, A/C Puerto Paraíso Mall w/ clean restrooms & Häagen-Dazs) plus walkable access to **2 FREE calm public beaches** (Playa Empacadora 6–8 min from pier & Playa El Médano 10–12 min from Mall). ⚠️ Never swim on Pacific-side beaches! Note: Cabo MST = Ship Time PST + 1 hr.",
      "recommendedDay": "12月25日 圣诞节（搭配观鲸半日/全天）",
      "recommendedDayEn": "Fri Dec 25 · Christmas Day (Pairs w/ Whale Watch)",
      "titleZh": "卡波游艇码头悠闲步行逛吃 + 圣诞灯饰 & 免费沙滩",
      "titleEn": "Cabo Marina Waterfront Walk, Sea Lions & Free Public Beaches",
      "subtitleEn": "Zero-Taxi Flat Boardwalk · Puerto Paraíso Mall · Free Cannery & Médano Beaches",
      "emoji": "🚶",
      "kidPitchZh": "圣诞节在阳光闪闪的大游艇码头散步寻宝啦！去渔船边找胖乎乎的野生大海狮和大嘴鹈鹕、隔着栏杆偷看小海豚、在空调大商场圣诞树下吃哈根达斯，还能光脚跑去附近两处免费金色沙滩堆大城堡！",
      "kidPitchEn": "Go on a sunny Christmas boardwalk adventure! Spot chunky wild sea lions & pelicans by the fishing boats, peek at dolphins from the pier, eat Häagen-Dazs under the mall's giant Christmas tree, and build sandcastles at two FREE golden beaches!",
      "summaryZh": "比高价酒店收费项目更自由、更省心、零打车的圣诞节黄金搭配！走出邮轮接驳码头（API Terminal）即可沿 100% 平坦铺装的马蹄形木栈道慢慢逛：看满港游艇和渔船边讨鱼吃的野生海狮与鹈鹕、顺路隔栏免费远眺 Cabo Dolphins 海豚池、逛彩色手工艺品摊、在全空调的 **Puerto Paraíso 商场**吹冷气上干净家庭洗手间吃哈根达斯、去 **Solomon's Landing / Captain Tony's** 临水吃圣诞午餐；想玩沙踩水还有 **2 处 100% 免费公共沙滩**：码头左转仅 6–8 分钟的 **Playa Empacadora（罐头厂海滩）**，或从商场平走 10–12 分钟的 **Playa El Médano 免费海滩入口**（避开危险的太平洋侧暗流海滩）！详见专属「卡波码头互动地图」。",
      "summaryEn": "A stress-free, zero-taxi Christmas Day itinerary right outside the cruise tender pier! Stroll the 100% flat horseshoe Marina boardwalk to watch yachts, wild sea lions, and pelicans beside returning fishing boats, grab a free peek at the Cabo Dolphins lagoon, browse colorful artisan stalls, cool off inside air-conditioned **Puerto Paraíso Mall** (festive Christmas tree, spotless restrooms & Häagen-Dazs), and enjoy family-friendly waterfront dining at **Solomon's Landing** or **Captain Tony's**. Want golden sand for $0? Walk 6–8 min left from the pier to **Playa Empacadora (Cannery Beach)** or 10–12 min from the Mall to **Playa El Médano Public Beach Access** (never swim on rough Pacific-side beaches!). Explore every stop on our dedicated Cabo Marina Interactive Map!",
      "kidNoteZh": "看野生海狮 & 鹈鹕、免费瞥见海豚池、商场大圣诞树 + 哈根达斯，再加上免费沙滩挖沙踏浪，6 岁小女孩玩到舍不得回船！（罐头厂海滩近航道请贴近岸边浅水玩；太平洋侧海滩绝对不下水。）",
      "kidNoteEn": "Wild sea lions, pelicans, dolphin peeks, mall Christmas tree + Häagen-Dazs, and free sandcastle beaches keep a 6-year-old beaming all day! (At Cannery Beach, stay close to shore away from harbor boats; strictly no Pacific-side swimming.)",
      "seniorNoteZh": "100% 零爬坡、零打车！Puerto Paraíso 室内大商场有 22°C 舒爽空调、电梯和全码头最干净的洗手间，走累了随时进去坐下喝咖啡吹冷气；若延至梅达诺免费沙滩，回程还可坐约 $5 的水上小艇 3 分钟直接横渡回接驳码头，超省脚力！",
      "seniorNoteEn": "Zero hills and zero taxis! Air-conditioned Puerto Paraíso Mall offers spotless modern restrooms, elevators, and plenty of cool seating midway through the walk. If you extend to free Médano Beach, a cheap ~$5 water taxi zips you straight back across the harbor!",
      "highlightsZh": [
        "0 打车无缝衔接 12/25 观鲸：平坦木栈道看野生海狮、游艇与圣诞树空调商场",
        "内含 2 处 100% 免费公共沙滩（罐头厂 6–8 分钟 / 梅达诺入口 10–12 分钟），无需花钱买日票",
        "附专属双语互动地图页（cabo-marina-map.html）+ 7 家家庭美食与 Google Maps 全程导航"
      ],
      "highlightsEn": [
        "Zero-taxi flat loop right off the tender pier—wild sea lions, A/C mall & festive decor",
        "Includes 2 FREE calm public beaches (Cannery 6–8 min & Médano 10–12 min)—$0 beach entry!",
        "Paired with our dedicated Interactive Cabo Marina Map, 7 family eats & 1-tap Google Maps routes"
      ],
      "duration": "码头环线 2 – 3 小时（+ 可选免费沙滩 1 小时，随时回船）",
      "durationEn": "2–3 hr Marina loop (+ optional 1 hr free beach toe-dip, flexible)",
      "priceHint": "步行与 2 处沙滩均 100% 免费（仅午餐、冰淇淋与手工艺品自费）",
      "priceHintEn": "Boardwalk & both public beaches 100% FREE (food, gelato & souvenirs only)",
      "effortLevel": 1,
      "kidRating": 5,
      "seniorRating": 5,
      "tags": [
        "圣诞节首推",
        "0打车全平路",
        "含2处免费沙滩",
        "空调商场+海狮"
      ],
      "tagsEn": [
        "Christmas Pick",
        "Zero-Taxi Flat",
        "2 Free Beaches",
        "A/C Mall & Sea Lions"
      ],
      "imageKey": "cabo-marina-walk",
      "links": [
        {
          "label": "🗺️ 打开卡波码头步行 & 免费沙滩互动地图",
          "labelEn": "🗺️ Open Cabo Marina Walk & Free Beaches Map",
          "url": "./cabo-marina-map.html#plan-marina",
          "source": "Cabo Marina Map",
          "internal": true
        },
        {
          "label": "🏖️ 查看码头旁 2 处免费沙滩路线（罐头厂 & 梅达诺）",
          "labelEn": "🏖️ View 2 Free Public Beaches Guide (Cannery & Médano)",
          "url": "./cabo-marina-map.html#plan-beach",
          "source": "Cabo Marina Map",
          "internal": true
        },
        {
          "label": "📍 Google Maps 码头步行全程导航",
          "labelEn": "📍 Google Maps Marina Boardwalk Route",
          "url": "https://www.google.com/maps/dir/?api=1&origin=API+CSL,+Cabo+San+Lucas,+BCS,+Mexico&destination=Puerto+Paraiso,+Cabo+San+Lucas,+BCS,+Mexico&waypoints=Cabo+Dolphins,+Cabo+San+Lucas,+BCS,+Mexico%7CSolomon%27s+Landing,+Cabo+San+Lucas,+BCS,+Mexico%7CBaja+Cantina+Marina,+Cabo+San+Lucas,+BCS,+Mexico%7CMarina+Fiesta+Resort+%26+Spa,+Cabo+San+Lucas,+BCS,+Mexico&travelmode=walking",
          "source": "Google Maps"
        },
        {
          "label": "洛斯卡沃斯旅游局 · Cabo 码头官方攻略",
          "labelEn": "Visit Los Cabos · Cabo Marina Guide",
          "url": "https://www.visitloscabos.travel/blog/post/fun-starts-at-the-cabo-san-lucas-marina/",
          "source": "Visit Los Cabos"
        },
        {
          "label": "Cabo 邮轮码头附近免费海滩指南",
          "labelEn": "Free Beaches Near Cabo Cruise Port",
          "url": "https://www.cabosanlucasbeaches.com/cabo-cruise-port-beaches/",
          "source": "Cabo Beaches Guide"
        }
      ]
    },
    {
      "id": "cabo-dolphin-encounter",
      "port": "cabo",
      "isTopPick": false,
      "availabilityStatus": "caution",
      "availabilityBadgeZh": "⚠️ 12/25 码头已售罄 · 仅余圣何塞 11:00 AM",
      "availabilityBadgeEn": "⚠️ Dec 25 Marina Sold Out · SJC 11am Only",
      "availabilityNoteZh": "⚠️ 重要实时变动：12月25日卡波码头（Cabo Marina）海豚互动已售罄！目前仅剩圣何塞（San José del Cabo）分馆 11:00 AM 场次，单程需 35–45 分钟车程，且直接与圣诞观鲸时段冲突。建议优先观鲸 + 码头步行逛吃，或改查 12/24 下午/12/26 早场余位。（注：卡波 MST 比船上 PST 快 1 小时）",
      "availabilityNoteEn": "⚠️ Live Availability Caution: Cabo Marina is SOLD OUT on Dec 25! Only an 11:00 AM slot in San José del Cabo remains open, requiring a 35–45 min drive each way and conflicting directly with Dec 25 Whale Watching. Removed from our primary Christmas Day combo. (Note: Cabo MST = Ship Time PST + 1 hr.)",
      "recommendedDay": "12月25日（码头售罄，慎选备选）",
      "recommendedDayEn": "Fri Dec 25 (Marina Sold Out — Caution)",
      "titleZh": "海豚浅水亲密互动（12/25 码头已满）",
      "titleEn": "Dolphin Encounter (Dec 25 Marina Sold Out)",
      "subtitleEn": "Cabo Adventures Dolphin Encounter (Only 11am San José Open Dec 25)",
      "emoji": "🐬",
      "kidPitchZh": "聪明的小海豚会在浅水池边眨着眼睛跟你握手、亲亲脸颊！不过圣诞节码头边的小海豚已经约满啦，想去摸海豚的话要坐比较久的车去另一个小镇，可能会和大鲸鱼时间撞车哦。",
      "kidPitchEn": "Friendly dolphins love giving gentle high-fives in a shallow pool—but their Marina pool is all booked up on Christmas Day! Visiting the other town takes a longer car ride and bumps into whale-watching time.",
      "summaryZh": "Cabo Adventures 浅水海豚互动（Dolphin Encounter）原本是离接驳码头步行 5–10 分钟的王牌亲子项目，但经实时查询：**12月25日 Cabo Marina 码头场馆已全面售罄**，仅余圣何塞（San José del Cabo）馆 **11:00 AM** 时段。往返车程各需 35–45 分钟，且会与圣诞节观鲸（9:00 AM 或 12:00 PM）正面时间冲突，因此已将其从 12/25 首推组合中移出；除非小朋友极度执念海豚并愿意放弃圣诞观鲸，否则建议优先把时间留给观鲸与游艇码头平路漫步（还可顺路隔栏免费看码头海豚池！）。",
      "summaryEn": "Cabo Adventures' shallow-water Dolphin Encounter is wonderful for 6-year-olds (no swimming needed), **however Cabo Marina is SOLD OUT on Dec 25**. Only an **11:00 AM session in San José del Cabo** remains available—adding a 35–45 minute drive each way and clashing with Dec 25 Whale Watching (9:00 AM / 12:00 PM). We've moved this off our primary Christmas recommendation unless dolphins are your #1 must-do over whale watching.",
      "kidNoteZh": "浅水平台对 6 岁小朋友本身很安全有趣（无需会游泳，入池不可带手机），但 12/25 往返圣何塞车程较长，如果还想看大鲸鱼，时间会非常局促。",
      "kidNoteEn": "The shallow-water lagoon itself is super safe and memorable for a 6-year-old, but the 70–90 minute roundtrip drive to San José on Dec 25 makes it tough to pair with whale watching.",
      "seniorNoteZh": "由于 12/25 码头步行馆已售罄，改去圣何塞馆需额外坐车往返约 1.5 小时，轻松度明显下降；若仍决定前往，圣何塞馆同样有遮阳休息区供长辈观礼。",
      "seniorNoteEn": "Because the walkable Marina facility is sold out on Dec 25, going to San José adds ~1.5 hours of roundtrip driving—much less relaxed for a 60-year-old than staying near Cabo Marina.",
      "highlightsZh": [
        "⚠️ 12/25 Cabo Marina 码头馆已售罄，仅剩圣何塞馆 11:00 AM",
        "前往圣何塞单程 35–45 分钟，会与 12/25 观鲸（9点/12点）时间冲突",
        "若坚持体验，建议先核查 12/24 下午或 12/26 早场是否有临退余位"
      ],
      "highlightsEn": [
        "⚠️ Cabo Marina SOLD OUT Dec 25—only 11:00 AM in San José del Cabo open",
        "35–45 min drive each way conflicts directly with Dec 25 Whale Watching",
        "Only choose if prioritizing dolphins over whales, or check Dec 24/26 waitlist"
      ],
      "duration": "互动约 1 小时 + 12/25 往返圣何塞车程 1.5 小时",
      "durationEn": "~1 hr program + ~1.5 hr roundtrip drive to San José on Dec 25",
      "priceHint": "约 $110 – $150 / 人（另含往返交通成本与摄影加购）",
      "priceHintEn": "~$110 – $150 / person (plus San José transport & optional photos)",
      "effortLevel": 2,
      "kidRating": 5,
      "seniorRating": 4,
      "tags": [
        "12/25码头售罄",
        "仅圣何塞11点",
        "与观鲸冲突",
        "慎选备选"
      ],
      "tagsEn": [
        "Marina Sold Out",
        "SJC 11am Only",
        "Clashes w/ Whales",
        "Caution"
      ],
      "imageKey": "cabo-dolphin",
      "links": [
        {
          "label": "Cabo Adventures 海豚浅水互动官网（核查余位）",
          "labelEn": "Cabo Adventures Dolphin Encounter (Check Slots)",
          "url": "https://www.cabo-adventures.com/en/tour/dolphin-encounter-cabo",
          "source": "Cabo Adventures"
        },
        {
          "label": "皇家加勒比官方 Cabo 岸上项目查询",
          "labelEn": "Royal Caribbean Cabo Excursions",
          "url": "https://www.royalcaribbean.com/shore-excursions/port/sjd/cabosanlucas-mexico/",
          "source": "Royal Caribbean"
        }
      ]
    },
    {
      "id": "cabo-glass-factory-sjc",
      "port": "cabo",
      "isTopPick": true,
      "availabilityStatus": "verified",
      "availabilityBadgeZh": "✅ 12/26 上午佳选 · 务必 14:00 前返程",
      "availabilityBadgeEn": "✅ Dec 26 AM Pick · Leave SJC by 2:00 PM",
      "availabilityNoteZh": "12月26日周六约 17:00 开船，末班接驳船为 15:00！上午轻松逛吹玻璃工坊 + 圣何塞广场画廊，务必 14:00 前从圣何塞发车回码头。另注：著名的 Art Walk 夜市仅在每周四晚举办，周六上午是宁静悠闲的画廊与老城漫步。",
      "availabilityNoteEn": "Sat Dec 26 sail-away is ~5:00 PM with a 3:00 PM final tender! Keep the morning light and **depart San José del Cabo by 2:00 PM** sharp. Note: San José's famous Art Walk is **Thursdays only**—Saturday morning offers a peaceful gallery & plaza visit.",
      "recommendedDay": "12月26日 周六上午（14:00 前返程）",
      "recommendedDayEn": "Sat Dec 26 · Morning (Depart SJC by 2:00 PM)",
      "titleZh": "吹玻璃工坊 + 圣何塞艺术小镇",
      "titleEn": "The Glass Factory + San José Art District",
      "subtitleEn": "The Glass Factory + San José del Cabo Peaceful Saturday Plaza",
      "emoji": "🎨",
      "kidPitchZh": "快看呀！魔术师一样的叔叔把火红亮晶晶的玻璃吹成了一只蓝色小鱼！看完魔法玻璃，我们再去挂满彩色剪纸小旗子的童话广场拍照片，就像走进电影《寻梦环游记》里一样！",
      "kidPitchEn": "Look! Real-life glass magicians blow glowing fiery glass into sparkling blue fish right before your eyes! Then we'll wander under rainbow paper flags in a quiet storybook plaza straight out of Coco!",
      "summaryZh": "12月26日周六离港前最从容的半日文化漫游！先去卡波老牌手工吹玻璃工坊（The Glass Factory，1990年创立），免费近距离观看匠人上午在活跃炉火旁将再生玻璃吹制成海豚、小鱼和彩杯；随后乘车约 35–40 分钟前往圣何塞历史艺术区（San José del Cabo）。注意：著名的 **Art Walk 夜市仅每周四举办**，周六上午人少清静，非常适合慢悠悠逛画廊、在挂满墨西哥剪纸彩旗（Papel Picado）的米哈雷斯广场吃雪糕拍照。**切记 14:00 前从圣何塞动身回码头**，稳稳赶上 **15:00 末班接驳船**！",
      "summaryEn": "The ideal light, dry-clothes Saturday morning before Cabo sail-away (~5:00 PM)! Visit Cabo's historic Glass Factory (founded 1990) while morning furnaces are glowing to watch artisans hand-blow blue fish and turtles for free. Continue 35–40 minutes to San José del Cabo's Historic Art District—note that **Art Walk happens Thursdays only**, making Saturday morning a wonderfully peaceful time to browse galleries and stroll Plaza Mijares under colorful papel picado banners. **Depart San José by 2:00 PM** to easily catch the **3:00 PM final tender**!",
      "kidNoteZh": "小朋友看炽热玻璃从火炉里变成可爱蓝色小鱼和海龟时眼睛都会发亮！观摩时站在安全围栏外即可，结束后可以在展厅给小朋友挑一件小小的玻璃纪念品。",
      "kidNoteEn": "Kids are mesmerized watching glowing molten glass transform into tiny turtles and blue fish! Safe barrier viewing, plus a fun showroom to pick a tiny handmade glass fish souvenir.",
      "seniorNoteZh": "周六上午的圣何塞老城宁静文艺、不拥挤，广场周边树荫长椅和庭院咖啡馆很多；穿防滑平底运动鞋走石板路更舒服。强烈建议包私家车控制节奏，**14:00 准时返程**绝不赶 15:00 末班接驳船。",
      "seniorNoteEn": "Saturday morning in San José is unhurried and crowd-free with plenty of shaded plaza benches and courtyard cafés. Wear comfy sneakers for cobblestones and hire a private driver so you **leave promptly by 2:00 PM** for the 3:00 PM final tender.",
      "highlightsZh": [
        "上午炉火最旺，免费直击匠人吹制环保玻璃小鱼与海豚",
        "周六上午宁静逛拍圣何塞彩色老城广场（注：Art Walk 仅周四举办）",
        "节奏轻快，14:00 前从圣何塞发车稳赶 15:00 末班接驳船"
      ],
      "highlightsEn": [
        "Free live morning glassblowing demo while furnaces are most active",
        "Peaceful Saturday gallery & plaza stroll (note: Art Walk is Thursdays only)",
        "Light half-day loop—depart San José by 2:00 PM to catch the 3:00 PM final tender"
      ],
      "duration": "约 3.5 – 4 小时（9:30 出发，14:00 前从圣何塞返程）",
      "durationEn": "~3.5 – 4 hrs (depart ~9:30 AM, leave San José by 2:00 PM)",
      "priceHint": "吹玻璃工坊免费参观；4 人包车或半日团约 $45 – $85 / 人",
      "priceHintEn": "Glass Factory entry free; half-day driver/tour ~$45 – $85 / person",
      "effortLevel": 2,
      "kidRating": 4,
      "seniorRating": 4,
      "tags": [
        "12/26上午首推",
        "14点前返程",
        "ArtWalk仅周四",
        "手工魔法"
      ],
      "tagsEn": [
        "Dec 26 AM Pick",
        "Leave by 2 PM",
        "Art Walk Thu Only",
        "Glass Magic"
      ],
      "imageKey": "cabo-glass-factory-sjc",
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
          "label": "圣何塞历史中心官网（Art Walk 仅周四）",
          "labelEn": "San José Historic Center (Art Walk: Thu Only)",
          "url": "https://centrohistoricosanjosedelcabo.com/en/eventos/art-walk",
          "source": "Centro Histórico SJC"
        }
      ]
    },
    {
      "id": "cabo-camel-safari",
      "port": "cabo",
      "isTopPick": false,
      "notRecommended": true,
      "availabilityStatus": "avoid",
      "availabilityBadgeZh": "⛔ 12/26 建议跳过 · 易误 15:00 末班船 + 车程颠簸",
      "availabilityBadgeEn": "⛔ Skip on Dec 26 · Risks 3 PM Final Tender + Bumpy 4×4",
      "availabilityNoteZh": "⛔ 12月26日不推荐：11:00 AM 及之后出发的骑骆驼团全程需 4–4.5 小时，极易错过 15:00 末班接驳船！再加上往返牧场乘坐军用 4×4 Unimog 越野车土路颠簸剧烈，对 60 岁长辈腰膝非常不友好，强烈建议跳过本项目。",
      "availabilityNoteEn": "⛔ Not Recommended on Dec 26: 11:00 AM+ departures run 4–4.5 hours and seriously risk missing the 3:00 PM final tender—PLUS the bumpy dirt-road 4×4 Unimog ride is rough for a 60-year-old senior. Strongly recommend skipping.",
      "recommendedDay": "12月26日（不推荐，建议跳过）",
      "recommendedDayEn": "Sat Dec 26 (Not Recommended — Skip)",
      "titleZh": "沙漠海滩骑骆驼（12/26 建议跳过）",
      "titleEn": "Outback & Beach Camel Safari (Skip Dec 26)",
      "subtitleEn": "Cabo Adventures Outback & Camel Safari (Too Tight & Bumpy)",
      "emoji": "🐪",
      "kidPitchZh": "虽然大海边毛茸茸的大骆驼很可爱，但坐大卡车去牧场路太颠啦，奶奶会不舒服，而且玩完回来可能会来不及赶上大邮轮的最后一班接驳小船，这次我们就不去啦！",
      "kidPitchEn": "Fluffy beach camels sound fun, but the bouncy desert truck is too bumpy for Grandma—and coming back late might miss the last shuttle boat to our cruise ship, so let's skip this one!",
      "summaryZh": "虽然 Cabo Adventures 的沙漠海滩骑骆驼名气很大（5岁起可参加，含沙滩骑骆驼和手作玉米饼），但针对我们 **12月26日（约 17:00 离港、15:00 末班接驳船）+ 60岁长辈同行** 的具体情况，本项目存在两大硬伤：① **11:00 AM+ 场次耗时 4–4.5 小时**，返程极易卡点甚至误船；② 往返 Tierra Sagrada 牧场需乘军用 Unimog 4×4 卡车穿越颠簸沙漠土路，对 60 岁长辈极不友好。仅保留信息供避坑参考，建议改选轻松安全的吹玻璃工坊 + 圣何塞小镇。",
      "summaryEn": "While Cabo Adventures' beach camel safari (ages 5+, with tortilla making) looks tempting, it's a poor fit for our **Dec 26 sail-away (~5:00 PM, 3:00 PM final tender)** and **60-year-old senior**: (1) **11:00 AM+ departures take 4–4.5 hours**, putting you in real danger of missing the 3:00 PM final tender; and (2) the **bumpy 4×4 Unimog dirt-road transfer** is tough on senior backs and knees. Kept here as a caution reference—choose the Glass Factory + San José morning instead.",
      "kidNoteZh": "虽然 6 岁满足 5 岁+ 年龄要求，但整趟行程含往返超 4 小时较晒较累，且 12/26 赶末班船风险过高。",
      "kidNoteEn": "Although a 6-year-old meets the 5+ age rule, the 4–4.5 hr trip is long and carries too much missed-tender risk on departure day.",
      "seniorNoteZh": "⛔ 强烈不建议 60 岁长辈参加：敞篷 Unimog 4×4 越野卡车在土路和干河床剧烈颠簸，且上下骆驼需要抬腿跨坐，腰椎、颈椎或膝盖敏感的长辈会非常不适。",
      "seniorNoteEn": "⛔ Strongly discouraged for a 60-year-old senior: open-air 4×4 Unimog vehicles bounce hard across desert dirt trails, and mounting a camel strains knees and backs.",
      "highlightsZh": [
        "⛔ 11:00 AM+ 班次耗时 4–4.5 小时，12/26 有错过 15:00 末班接驳船风险",
        "⛔ 军用 4×4 Unimog 土路颠簸剧烈，不适合 60 岁长辈同行",
        "已自动从“长辈轻松”筛选及“一键经典 5 日心愿单”中排除"
      ],
      "highlightsEn": [
        "⛔ 11:00 AM+ tours run 4–4.5 hrs—high risk of missing the 3:00 PM final tender",
        "⛔ Bumpy 4×4 Unimog dirt-road transfer is hard on a 60-year-old senior",
        "Excluded from Senior-Easy filter and Classic 5-Day Family Combo preset"
      ],
      "duration": "约 4 – 4.5 小时（12/26 时间过紧！）",
      "durationEn": "~4 – 4.5 hours (too tight for Dec 26 3 PM final tender!)",
      "priceHint": "约 $119 – $145 / 人（不建议 12/26 预订）",
      "priceHintEn": "~$119 – $145 / person (skip on Dec 26)",
      "effortLevel": 3,
      "kidRating": 5,
      "seniorRating": 2,
      "tags": [
        "12/26不推荐",
        "易误末班船",
        "4x4颠簸",
        "仅避坑参考"
      ],
      "tagsEn": [
        "Skip Dec 26",
        "Tender Risk",
        "Bumpy 4×4",
        "Avoid"
      ],
      "imageKey": "cabo-camel-safari",
      "links": [
        {
          "label": "Cabo Adventures 沙漠骑骆驼官网（仅供参考）",
          "labelEn": "Cabo Adventures Camel Safari (Info Only)",
          "url": "https://www.cabo-adventures.com/en/tour/outback-and-camel-safari",
          "source": "Cabo Adventures"
        },
        {
          "label": "洛斯卡沃斯旅游局：骑骆驼介绍",
          "labelEn": "Visit Los Cabos · Camel Ride Info",
          "url": "https://www.visitloscabos.travel/things-to-do/outdoor-adventures/camel-ride-tours/",
          "source": "Visit Los Cabos"
        }
      ]
    },
    {
      "id": "ensenada-paipai-bufadora",
      "port": "ensenada",
      "isTopPick": true,
      "availabilityStatus": "verified",
      "availabilityBadgeZh": "✅ 12/28 首选 · 推荐 8:30–9:00 AM 团（6岁+成人价）",
      "availabilityBadgeEn": "✅ Dec 28 Top Pick · Book 8:30–9:00 AM (Ages 6+ Adult Rate)",
      "availabilityNoteZh": "12月28日周一 8:00 AM – 4:00 PM 直接靠岸（同为 PST 无时差）；强烈推荐预订 **8:30–9:00 AM** 出发的 4 人私家包车或邮轮官方团，约 14:00 前稳稳回船。⚠️ 费用提示：PaiPai 动物园 **6 岁及以上按成人票价计费**，预算按 4 位成人计算。",
      "availabilityNoteEn": "Docked Mon Dec 28, 8:00 AM – 4:00 PM (PST, no time change). Book an **8:30–9:00 AM** private 4-person van or official ship tour to return comfortably before 2:00 PM. ⚠️ Pricing note: **ages 6+ pay the adult rate** at PaiPai Park (budget for 4 adult tickets).",
      "recommendedDay": "12月28日 周一 8:30–9:00 AM 首选",
      "recommendedDayEn": "Mon Dec 28 · 8:30–9:00 AM Top Pick",
      "titleZh": "PaiPai 生态动物园 + 海蚀喷泉组合",
      "titleEn": "PaiPai Ecotourism Park + La Bufadora",
      "subtitleEn": "PaiPai Conservation Center + La Bufadora Blowhole (Top Pick)",
      "emoji": "🐒",
      "kidPitchZh": "今天要当小小动物饲养员啦！早早出发去 PaiPai 动物园认识松鼠猴、小羊驼和毛茸茸的小浣熊，再去海边看大石头“打喷嚏”喷出十层楼高的彩虹水柱，买一根热乎乎的肉桂吉事果！",
      "kidPitchEn": "Be a junior zookeeper today! Head out early to meet adorable squirrel monkeys and fluffy animals at PaiPai Park, watch the ocean cliff 'sneeze' a giant rainbow water spout at La Bufadora, and share warm cinnamon churros!",
      "summaryZh": "恩塞纳达一家四口头号首选！恩塞纳达直接靠岸无需等接驳船，强烈建议预订 **8:30–9:00 AM 出发**的 4 人私家包车（带“准时回船保障”）或皇家加勒比官方行程，串联顺路的南部两大明星景点：① 口碑极佳的 PaiPai 生态动物园（PAIPAI Conservation Center）近距离动物科普与互动（⚠️ **注意 6 岁及以上按成人价收费**）；② 北美自然奇观海蚀喷泉（La Bufadora）看巨浪冲天并逛入口集市吃现炸吉事果（Churros），下午 14:00 左右即可轻松回到邮轮码头！",
      "summaryEn": "Our #1 Ensenada pick for a family of four! Since Ovation docks directly, book an **8:30–9:00 AM** private 4-person van (with Back-to-Ship guarantee) or official Royal Caribbean tour combining two scenic Punta Banda highlights (~35–45 min south): hands-on animal encounters at PAIPAI Conservation Center (**note: ages 6+ pay the adult ticket rate**) plus North America's famous marine blowhole, La Bufadora, with hot churros stalls—returning smoothly around 2:00 PM.",
      "kidNoteZh": "6岁女孩会爱疯的组合！注意 PaiPai 动物园 **6岁及以上即按成人票计费**（可在官网提前挑好含互动的套票）；海蚀喷泉观景台牵好小朋友并防海雾水花。",
      "kidNoteEn": "Pure joy for a 6-year-old! Just note **ages 6+ pay the adult rate** at PaiPai Park (pre-select your animal encounter tier online), and hold hands along the cliffside rail at La Bufadora.",
      "seniorNoteZh": "预订 **8:30–9:00 AM 4人私家包车** 最舒适——港口门外直接上车、中途随时休息拍照、避开中午大巴团高峰！12 月底海边 16–19°C 风较大，给长辈穿防风外套和舒适运动鞋走集市缓坡。",
      "seniorNoteEn": "An **8:30–9:00 AM private 4-person van** beats crowded buses hands-down—door-to-door pickup, flexible rest breaks, and cooler crowds before noon. Bring a warm windbreaker for the 61–66°F coastal breeze and gentle market slope.",
      "highlightsZh": [
        "推荐 8:30–9:00 AM 出发，避开大巴高峰且 14:00 左右从容回船",
        "⚠️ 预算贴士：PaiPai 动物园 6 岁及以上按成人价计费，提前按 4 成人核价",
        "动物园互动 + 海蚀喷泉 + 现炸肉桂吉事果，同在南部顺路不绕远"
      ],
      "highlightsEn": [
        "Book the 8:30–9:00 AM slot to beat tour buses and return smoothly by ~2:00 PM",
        "⚠️ Budget note: PaiPai Park charges the **adult rate for ages 6+**",
        "Wildlife encounters + dramatic ocean blowhole + hot churros on one easy loop"
      ],
      "duration": "约 4.5 – 5.5 小时（8:30–9:00 AM 出发，约 14:00 回港）",
      "durationEn": "~4.5 – 5.5 hrs (8:30–9:00 AM start, back ~2:00 PM)",
      "priceHint": "私家包车约 $160 – $260 / 车；PaiPai 套票约 $25 – $65 / 人（6岁+按成人价）",
      "priceHintEn": "Private van ~$160 – $260 total; PaiPai packages ~$25 – $65/person (ages 6+ = adult rate)",
      "effortLevel": 2,
      "kidRating": 5,
      "seniorRating": 4,
      "tags": [
        "恩塞纳达首选",
        "选8:30-9点场",
        "6岁+成人价",
        "建议4人包车"
      ],
      "tagsEn": [
        "Ensenada #1",
        "8:30–9 AM Slot",
        "Ages 6+ Adult Rate",
        "Private Van"
      ],
      "imageKey": "ensenada-paipai-bufadora",
      "links": [
        {
          "label": "PaiPai 生态动物园官网与套票（6岁+成人价）",
          "labelEn": "PaiPai Park Official Packages (Ages 6+ Adult)",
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
      "availabilityStatus": "verified",
      "availabilityBadgeZh": "✅ 周一开放：Adobe Guadalupe（10:00–16:30）",
      "availabilityBadgeEn": "✅ Open Mon: Adobe Guadalupe (10 AM–4:30 PM)",
      "availabilityNoteZh": "✅ 周一核实开放：**Adobe Guadalupe 酒庄与马场周一 10:00 AM – 4:30 PM 正常营业**！❌ 注意：网红餐厅 Finca Altozano 每周一歇业，已从本次周一行程链接中移除。",
      "availabilityNoteEn": "✅ Verified Monday Hours: **Adobe Guadalupe Winery & Stables is OPEN Mon 10:00 AM – 4:30 PM**! ❌ Note: Finca Altozano is **closed Mondays** and has been removed from this Monday itinerary.",
      "recommendedDay": "12月28日 周一备选（10:00 AM 后）",
      "recommendedDayEn": "Mon Dec 28 · Alternative (10:00 AM+)",
      "titleZh": "瓜达卢佩山谷酒庄轻松游（Adobe Guadalupe）",
      "titleEn": "Valle de Guadalupe Winery (Adobe Guadalupe)",
      "subtitleEn": "Adobe Guadalupe Winery & Horses — Verified Open Mondays",
      "emoji": "🍇",
      "kidPitchZh": "我们去阳光照耀的葡萄山谷城堡庄园吧！那里有毛发亮晶晶的阿兹特克大骏马在马厩里吃草，还有开阔的花园庭院和香喷喷的酒庄餐车美食！",
      "kidPitchEn": "Visit a sunny vineyard hacienda! Say hello to handsome Azteca horses in the stables, run around spacious sunny gardens, and enjoy tasty vineyard food-truck bites!",
      "summaryZh": "“墨西哥纳帕谷”瓜达卢佩山谷（Valle de Guadalupe）距恩塞纳达码头仅 35–45 分钟车程。由于 12月28日是**周一**（不少名厨餐厅如 **Finca Altozano 周一休业**），经核实最值得全家前往的是 **周一 10:00 AM – 4:30 PM 正常开放的 Adobe Guadalupe 酒庄**！既有西班牙风情拱廊庄园、精品 Baja 葡萄酒品鉴，更有著名的阿兹特克骏马马场和庄园轻食餐车，非常适合爸爸妈妈和 60 岁长辈慢悠悠度假。",
      "summaryEn": "Valle de Guadalupe ('Mexico's Napa Valley') sits just 35–45 minutes from the Ensenada cruise pier. Because Dec 28 falls on a **Monday** (**Finca Altozano is closed Mondays**), our verified Monday star is **Adobe Guadalupe Winery & Estates (open Mon 10:00 AM – 4:30 PM)**! Enjoy hacienda architecture, boutique Baja wine tastings, famous Azteca horse stables, and relaxed vineyard bites—perfect for parents and seniors.",
      "kidNoteZh": "Adobe Guadalupe 庄园里可以看到温顺帅气的阿兹特克骏马并在庭院里自由活动，比纯喝酒的酒庄有趣很多；不过相比 PaiPai 动物园，6 岁小朋友还是更偏爱动物园。",
      "kidNoteEn": "Meeting the Azteca horses and wandering Adobe Guadalupe's sunny hacienda courtyard keeps a 6-year-old happy, though animal-loving kids generally prefer PaiPai Park.",
      "seniorNoteZh": "60岁长辈会超级喜欢！周一山谷格外静谧、风景开阔，私家车点对点直达几乎零步行，品一杯红酒晒暖阳太惬意。12 月底山谷清晨凉，备件暖外套，14:15 前出发回码头即可。",
      "seniorNoteEn": "A dream day for seniors! Peaceful Monday vineyard views, minimal walking with private door-to-door transport, and wonderful wine & scenery. Bring a cozy sweater and head back to port by 2:15 PM.",
      "highlightsZh": [
        "✅ 周一实测营业：Adobe Guadalupe（Mon 10:00 AM – 4:30 PM）",
        "❌ 已排除周一休业的 Finca Altozano，绝不吃闭门羹",
        "阿兹特克骏马马场 + 精品美酒 + 庭院慢游，距码头 35–45 分钟"
      ],
      "highlightsEn": [
        "✅ Confirmed open Monday: Adobe Guadalupe (10:00 AM – 4:30 PM)",
        "❌ Finca Altozano removed (closed Mondays—no wasted drive!)",
        "Azteca horse stables, boutique wine & serene valley 35–45 min from port"
      ],
      "duration": "约 4 – 4.5 小时（9:30 出发，14:15 返程）",
      "durationEn": "~4 – 4.5 hrs (depart ~9:30 AM, head back by 2:15 PM)",
      "priceHint": "私家包车约 $180 – $260 / 车；品酒与轻食约 $25 – $55 / 人",
      "priceHintEn": "Private driver ~$180 – $260 / van; tastings & bites ~$25 – $55 / person",
      "effortLevel": 1,
      "kidRating": 3,
      "seniorRating": 5,
      "tags": [
        "周一营业核实",
        "长辈超爱",
        "庄园骏马",
        "避开周一休业"
      ],
      "tagsEn": [
        "Open Monday",
        "Senior Favorite",
        "Azteca Horses",
        "No Mon Closures"
      ],
      "imageKey": "ensenada-valle-wineries",
      "links": [
        {
          "label": "Adobe Guadalupe 酒庄官网（周一 10:00–16:30）",
          "labelEn": "Adobe Guadalupe Winery (Open Mon 10am–4:30pm)",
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
      "isTopPick": true,
      "availabilityStatus": "verified",
      "availabilityBadgeZh": "✅ 12/28 并列首推 · 7家周一营业老店 + 专属互动地图",
      "availabilityBadgeEn": "✅ Dec 28 Co-Top Pick · 7 Monday-Open Spots + Interactive Map",
      "availabilityNoteZh": "✅ 12/28 周一直接靠岸（无接驳船、无时差）：Tacos Fenix（8:00–20:30）、Mariscos El Güero（10:00–18:00）、La Guerrerense / Sabina（周一 10:00–17:00，周二才休！）、El Rey Sol（7:30–22:30）与 Café La Churrería（8:00–22:00）全营业！ℹ️ Bar Andaluz 与 Museo Histórico Regional 周一休，但里维埃拉白墙花园免费开放。港口外还有 ~$4–$5 往返接驳车直达第一街！",
      "availabilityNoteEn": "✅ Docked Mon Dec 28 (no tender, same PST time): Tacos Fenix (8am–8:30pm), Mariscos El Güero (10am–6pm), La Guerrerense / Sabina (OPEN Mon 10am–5pm!), El Rey Sol (7:30am–10:30pm) & Café La Churrería (8am–10pm) are ALL open! ℹ️ Bar Andaluz & Museo Histórico Regional are closed Mondays, while Riviera gardens remain OPEN. ~$4–$5 roundtrip Port Shuttle available!",
      "recommendedDay": "12月28日 周一上午逛吃 + 下午回船（并列首推）",
      "recommendedDayEn": "Mon Dec 28 · Morning Walk + Early Ship Fun (Co-Top Pick)",
      "titleZh": "港口老街逛吃 + 回船错峰玩爆赞礼号",
      "titleEn": "Downtown Walk, Fish Tacos & Early Ovation Ship Fun",
      "subtitleEn": "Malecón Flag · First St Churros · Riviera Gardens · Baja Tacos · North Star / SeaPlex",
      "emoji": "🌮",
      "kidPitchZh": "上午在海边看超大墨西哥国旗、逛白墙花园城堡、吃外酥里嫩的炸鱼塔可和热乎肉桂吉事果，中午早早跑回大邮轮！趁大家还没回来，免排队坐“北极星”大玻璃球飞上天空、再去开碰碰车啦！",
      "kidPitchEn": "See the giant Mexican flag, stroll a white garden palace, munch crispy fish tacos & hot cinnamon churros, then dash back to our ship early—soar sky-high in the North Star glass pod and drive SeaPlex bumper cars with almost no line!",
      "summaryZh": "高性价比、零舟车劳顿的恩塞纳达并列头号首选！恩塞纳达直接靠岸且无时差，上午 9:30 平走或花 **$4–$5 美金坐港口接驳车**直达海滨巨旗（Bandera Monumental）与第一街（Calle Primera）：买现炸肉桂吉事果（Café La Churrería）、逛 1947 百年面包房（El Rey Sol）、免费漫步 1930 年代白墙花园地标“太平洋里维埃拉文化中心”（ℹ️ **Bar Andaluz 周一休业**，但历史建筑与花园开放），再打卡周一营业的传奇巴哈炸鱼塔可（**Tacos Fenix**、**Mariscos El Güero**、**La Guerrerense / 米其林必比登 Sabina**）。13:30–14:00 提前回船，免排队畅玩北极星（North Star）和 SeaPlex 碰碰车！详见专属「恩塞纳达老街地图」。",
      "summaryEn": "Our stress-free, budget-friendly Ensenada co-top pick! Because Ovation docks directly (same PST time zone), walk flat or take the ~$4–$5 roundtrip Port Shuttle to the Giant Flag (Bandera Monumental) and Calle Primera (First Street) for hot churros (Café La Churrería), 1947 bakery treats (El Rey Sol), free sunlit gardens at Riviera del Pacífico (**Bar Andaluz closed Mon**, grounds open!), and Monday-open Baja legends (**Tacos Fenix**, **Mariscos El Güero**, **La Guerrerense & MICHELIN Bib Gourmand Sabina**). Return onboard ~1:30–2:00 PM for short lines at North Star & SeaPlex bumper cars! Explore every stop on our dedicated Ensenada Interactive Map.",
      "kidNoteZh": "上午吃热乎肉桂吉事果和不辣的酥脆炸鱼塔可（告诉老板 Sin picante），下午回到温暖的船上，6 岁女孩在 SeaPlex 室内馆玩碰碰车、坐北极星俯瞰海岸线！（提醒：在 Royal App 核对身高要求并提前预约免费港口时段。）",
      "kidNoteEn": "Warm cinnamon churros + mild crispy fish tacos ('sin picante') ashore, followed by cozy indoor fun onboard! Check height rules and reserve complimentary port-day North Star & SeaPlex bumper car sessions in the Royal Caribbean App.",
      "seniorNoteZh": "全程最省力零晕车！港口大门外花 $4–$5 乘官方接驳小巴 5 分钟直达第一街与里维埃拉平坦花园（省去 20 分钟出港步行），坐进 Sabina 或 El Rey Sol 吃热餐喝咖啡，13:30 轻松回船在全景落地窗 Two70 休息看海。",
      "seniorNoteEn": "Zero long rides and ultra-gentle pacing! Take the ~$4–$5 roundtrip Port Shuttle straight to First Street & Riviera's flat gardens (saving 20 min of pier walking), enjoy seated indoor dining at Sabina or El Rey Sol, and return early to relax in Two70.",
      "highlightsZh": [
        "✅ 7 家周一实测营业老店：Tacos Fenix、El Güero、La Guerrerense/Sabina、El Rey Sol 与热吉事果",
        "可步行或乘 $4–$5 往返港口接驳车，免费逛拍里维埃拉历史花园（Bar Andaluz 周一休）",
        "附专属双语互动地图页（ensenada-map.html）+ 下午 13:30 回船错峰玩北极星 & 碰碰车"
      ],
      "highlightsEn": [
        "✅ 7 verified Monday-open spots: Tacos Fenix, El Güero, La Guerrerense/Sabina, El Rey Sol & warm churros",
        "Flat walk or ~$4–$5 roundtrip Port Shuttle + free Riviera gardens (Bar Andaluz closed Mon)",
        "Paired with our dedicated Interactive Ensenada Map + early 1:30 PM ship return hack!"
      ],
      "duration": "岸上逛吃 2.5 – 3.5 小时 + 下午回船错峰玩 2 小时",
      "durationEn": "2.5–3.5 hrs downtown + 2 hrs short-line ship fun",
      "priceHint": "岸上逛吃极平价，约 $15 – $30 / 人（接驳车可选 $4–$5 往返；船上基础项目免费）",
      "priceHintEn": "Budget-friendly ~$15 – $30 / person ashore (optional $4–$5 RT shuttle; ship fun mostly included)",
      "effortLevel": 1,
      "kidRating": 5,
      "seniorRating": 5,
      "tags": [
        "恩塞纳达并列首推",
        "周一营业核实",
        "错峰玩邮轮",
        "含专属地图"
      ],
      "tagsEn": [
        "Co-Top Pick",
        "Open Monday",
        "Short Ship Lines",
        "Interactive Map"
      ],
      "imageKey": "ensenada-downtown-ship",
      "links": [
        {
          "label": "🗺️ 打开恩塞纳达老街步行 & 接驳车互动地图",
          "labelEn": "🗺️ Open Ensenada Walk & Shuttle Interactive Map",
          "url": "./ensenada-map.html#plan-walk",
          "source": "Ensenada Map",
          "internal": true
        },
        {
          "label": "🌮 查看 7 家周一实测营业老街美食指南",
          "labelEn": "🌮 View 7 Verified Monday-Open Downtown Eats",
          "url": "./ensenada-map.html#local-eats",
          "source": "Ensenada Map",
          "internal": true
        },
        {
          "label": "📍 Google Maps 恩塞纳达老街全程步行导航",
          "labelEn": "📍 Google Maps Ensenada Downtown Walking Route",
          "url": "https://www.google.com/maps/dir/?api=1&origin=Terminal+de+Cruceros,+Ensenada,+BC,+Mexico&destination=Terminal+de+Cruceros,+Ensenada,+BC,+Mexico&waypoints=Bandera+Monumental,+Ensenada,+BC,+Mexico%7CCalle+Primera+%26+Av.+Riveroll,+Ensenada,+BC,+Mexico%7CCentro+Cultural+Riviera,+Ensenada,+BC,+Mexico%7CMariscos+El+Guero,+Ensenada,+BC,+Mexico&travelmode=walking",
          "source": "Google Maps"
        },
        {
          "label": "Tacos Fenix 官网（周一 8:00–20:30）",
          "labelEn": "Tacos Fenix (Open Mon 8:00 AM–8:30 PM)",
          "url": "https://tacosfenix.com/",
          "source": "Tacos Fenix"
        },
        {
          "label": "里维埃拉文化中心官网（花园开放，酒吧周一休）",
          "labelEn": "Riviera Cultural Center (Grounds Open; Bar Closed Mon)",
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
    "altEn": "Warm storybook watercolor illustration of a cheerful white cruise ship decorated with festive bunting and golden stars sailing across sunny turquoise waters, greeted by a breaching humpback whale and smiling dolphin with Cabo's golden El Arco rock arch, palm trees, and a smiling sun.",
    "width": 1344,
    "height": 756,
    "aspectRatio": "16/9"
  },
  "catalina-front-street-walk": {
    "path": "./images/catalina-front-street-walk.jpg",
    "filename": "catalina-front-street-walk.jpg",
    "alt": "温暖水彩绘本插画：卡塔利娜岛阿瓦隆平坦明媚的Front Street海滨步道上，手拎粉色蝴蝶结彩色太妃糖袋的6岁小女孩与爸爸妈妈、戴草帽的奶奶手牵手欢快漫步；一侧是挂着条纹遮阳篷、橱窗摆满棒棒糖与糖果罐的百年糖果小屋，另一侧是碧蓝阿瓦隆湾、绿色休闲木栈桥、圆形卡塔利娜会堂与远方海面上的白色大邮轮。",
    "altEn": "Warm storybook watercolor illustration of the family of four holding hands along Avalon's flat, sunlit Front Street waterfront promenade on Catalina Island—the delighted 6-year-old girl carries a ribbon-tied bag of colorful saltwater taffy beside pastel candy shops filled with lollipops and jars, overlooking turquoise Avalon Bay, Green Pleasure Pier, the iconic round Catalina Casino, and a white cruise ship anchored offshore.",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  },
  "catalina-golfcart-avalon": {
    "path": "./images/catalina-golfcart-avalon.jpg",
    "filename": "catalina-golfcart-avalon.jpg",
    "alt": "温暖水彩绘本插画：卡塔利娜岛阿瓦隆海滨观景大道上停着一辆可爱的薄荷绿电动高尔夫球车，戴草帽、手拿粉色冰淇淋的6岁小女孩和爸爸妈妈、笑眯眯的奶奶在石栏杆前温馨合影，身后是点缀着白帆的碧蓝港湾、棕榈树海滨步道和色彩缤纷的山坡红顶小屋。",
    "altEn": "Warm storybook watercolor illustration of a pastel-mint electric golf cart parked along Avalon's palm-lined coastal overlook balustrade on Catalina Island, where a smiling 6-year-old girl in a sun hat holding a pink ice cream cone poses warmly with her parents and silver-haired grandma overlooking turquoise harbor sailboats and terracotta hillside cottages.",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  },
  "cabo-whales-arch": {
    "path": "./images/cabo-whales-arch.jpg",
    "filename": "cabo-whales-arch.jpg",
    "alt": "童话水彩插画：巨大的座头鲸在卡波金色情人拱门（El Arco）旁欢快跃出碧蓝海面溅起闪亮水花，宽敞平稳的白色双体帆船上，6岁小女孩、爸爸妈妈和笑眯眯的长辈一起挥手欢呼。",
    "altEn": "Playful storybook watercolor illustration of a breaching humpback whale splashing beside Cabo San Lucas's golden El Arco rock arch while a 6-year-old girl, her parents, and smiling grandmother wave happily from a stable white catamaran.",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  },
  "cabo-glass-boat": {
    "path": "./images/cabo-glass-boat.jpg",
    "filename": "cabo-glass-boat.jpg",
    "alt": "绘本水彩插画：一艘色彩缤纷的玻璃底观光船漂浮在清澈见底的碧蓝海水上，身穿救生衣的一家人惊喜地俯身观看船底游弋的黄色、橙色和蓝色热带鱼，远处金色礁石上躺着悠闲晒太阳的可爱海狮。",
    "altEn": "Joyful storybook watercolor illustration of a colorful glass-bottom boat floating on crystal-clear turquoise water as a family in life vests peers down at bright yellow, orange, and blue tropical fish, with cute sea lions sunbathing on golden rocks nearby.",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  },
  "cabo-dolphin": {
    "path": "./images/cabo-dolphin.jpg",
    "filename": "cabo-dolphin.jpg",
    "alt": "温馨水彩绘本插画：身穿粉色救生衣的6岁小女孩开心站在清澈的浅水木平台上，轻轻抚摸一只友好微笑的海豚，奶奶、妈妈和拿着相机的爸爸在旁边的茅草遮阳木露台上笑着加油合影。",
    "altEn": "Heartwarming storybook watercolor illustration of a 6-year-old girl in a pink life vest standing on a shallow wooden platform gently petting a smiling dolphin in turquoise lagoon water while her grandma, mom, and dad with a camera cheer from a shaded thatched wooden deck.",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  },
  "cabo-marina-walk": {
    "path": "./images/cabo-marina-walk.jpg",
    "filename": "cabo-marina-walk.jpg",
    "alt": "温暖圣诞绘本水彩插画：卡波圣卢卡斯游艇码头平坦明媚的临水步道上，手拿粉色冰淇淋的6岁小女孩与爸爸妈妈、戴草帽的奶奶手牵手悠闲漫步；一侧是盛开三角梅、点缀着金色圣诞星星灯饰的暖色拱廊商铺，另一侧是清澈碧蓝的游艇港湾、弯弯的金色免费沙滩、停在木桩上的可爱鹈鹕与探出水面好奇张望的野生小海狮。",
    "altEn": "Warm festive storybook watercolor illustration of the family of four holding hands along Cabo San Lucas Marina's flat sunlit boardwalk—the smiling 6-year-old girl holds a pink gelato cone alongside her parents and silver-haired grandma, framed by bougainvillea-draped terracotta arches with golden Christmas star garlands on the left and sparkling turquoise harbor yachts, a golden sandy cove, a friendly pelican on a pier piling, and a curious wild sea lion peeking out of the water on the right.",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  },
  "cabo-glass-factory-sjc": {
    "path": "./images/cabo-glass-factory-sjc.jpg",
    "filename": "cabo-glass-factory-sjc.jpg",
    "alt": "温暖水彩绘本插画：挂满五彩镂空剪纸彩旗与盛开三角梅的圣何塞艺术小镇暖陶庭院中，微笑的墨西哥手工吹玻璃匠人正捧着一只晶莹剔透的蓝金色玻璃鱼展示给6岁小女孩、爸爸妈妈和笑眯眯的奶奶，木桌上摆着小鸟和小狗玻璃摆件，后方是暖光盈盈的玻璃窑炉。",
    "altEn": "Warm storybook watercolor illustration of a sunlit terracotta San José del Cabo courtyard strung with colorful papel picado flags and bougainvillea, where a smiling Mexican glassblower presents a luminous blue-and-gold blown-glass fish to a delighted 6-year-old girl, her parents, and silver-haired grandma, with glass figurines on the table and a glowing furnace behind.",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  },
  "cabo-camel-safari": {
    "path": "./images/cabo-camel-safari.jpg",
    "filename": "cabo-camel-safari.jpg",
    "alt": "明快童话水彩插画：两只披着绚丽墨西哥民族风条纹流苏花毯、面带微笑的可爱骆驼正悠闲漫步在卡波金色沙滩边，一侧是点缀着仙人掌的金色沙丘，另一侧是翻涌着浪花的碧蓝太平洋海浪与远山海岸线。",
    "altEn": "Bright storybook watercolor illustration of two friendly smiling camels draped in colorful handwoven Mexican tasseled blankets strolling gently along a golden Cabo beach between cactus-dotted desert dunes and sparkling turquoise Pacific waves.",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  },
  "ensenada-paipai-bufadora": {
    "path": "./images/ensenada-paipai-bufadora.jpg",
    "filename": "ensenada-paipai-bufadora.jpg",
    "alt": "恩塞纳达海岸童话水彩插画：左侧翠绿的生态动物园草地上，戴草帽的6岁小女孩正温柔喂食枝头的可爱松鼠猴，身旁还有毛茸茸的小白兔与摆着金黄吉拿棒的野餐篮；右侧金色海崖边，著名的拉布法多拉海蚀喷泉喷出壮观水柱并折射出绚丽彩虹。",
    "altEn": "Playful Ensenada storybook watercolor scene combining a sunny ecotourism park where a 6-year-old girl feeds a cute squirrel monkey beside a fluffy bunny and a basket of golden churros with dramatic coastal cliffs where La Bufadora ocean blowhole sprays a shimmering rainbow mist.",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  },
  "ensenada-valle-wineries": {
    "path": "./images/ensenada-valle-wineries.jpg",
    "filename": "ensenada-valle-wineries.jpg",
    "alt": "阳光水彩绘本插画：瓜达卢佩山谷连绵翠绿的葡萄园与红瓦白墙酒庄庄园前，橄榄树荫下的木质野餐桌旁，爸爸妈妈和奶奶正悠闲品尝美酒、芝士与水果；草坪木栅栏旁，6岁小女孩开心向一匹温顺的栗色骏马挥手打招呼。",
    "altEn": "Sunny storybook watercolor illustration of Valle de Guadalupe's rolling green vineyards and terracotta-roofed Adobe hacienda, where parents and silver-haired grandma relax with wine, cheese, and grapes under olive trees while a joyful 6-year-old girl waves to a gentle chestnut horse beside a wooden fence.",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  },
  "ensenada-downtown-ship": {
    "path": "./images/ensenada-downtown-ship.jpg",
    "filename": "ensenada-downtown-ship.jpg",
    "alt": "温馨水彩绘本插画：恩塞纳达海滨步道上，爸爸妈妈、6岁小女孩和奶奶在粉蓝条纹墨西哥炸鱼塔可与金黄吉拿棒小摊前开怀共享美食，身旁是盛开三角梅的白色拱廊里维埃拉历史文化中心，身后港湾停靠着升起标志性北极星观景舱的海洋赞礼号大邮轮。",
    "altEn": "Warm storybook watercolor illustration of the family of four happily sharing Baja fish tacos and golden churros by a pastel-striped waterfront stand beside Ensenada's white arched Riviera del Pacífico landmark, with Royal Caribbean's Ovation of the Seas and its iconic North Star glass pod docked in the sunlit harbor behind.",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  },
  "onboard-hero-northstar": {
    "path": "./images/onboard-hero-northstar.jpg",
    "filename": "onboard-hero-northstar.jpg",
    "alt": "阳光童话水彩绘本插画：海洋赞礼号标志性的北极星全透明玻璃观景舱缓缓升至高空，舱内的6岁小女孩高举双手欢呼，爸爸妈妈和笑眯眯的奶奶一起挥手；下方是挂满圣诞彩旗与节日花环的甲板泳池、儿童戏水区以及波光粼粼的蔚蓝太平洋。",
    "altEn": "Sunny storybook watercolor illustration of Ovation of the Seas' iconic North Star glass observation capsule rising high above the ship, with the delighted 6-year-old girl cheering alongside her waving parents and silver-haired grandma above festive Christmas-bunting pool decks, a kids splash zone, and the sparkling blue Pacific.",
    "width": 1344,
    "height": 756,
    "aspectRatio": "16/9"
  },
  "onboard-seaplex-kids": {
    "path": "./images/onboard-seaplex-kids.jpg",
    "filename": "onboard-seaplex-kids.jpg",
    "alt": "明快水彩绘本插画：海洋赞礼号SeaPlex室内全景海景运动馆里，扎着双马尾的6岁小女孩开着薄荷珊瑚色碰碰车与开黄蓝色碰碰车的爸爸开心追逐，妈妈和奶奶在二层安全观景栏杆旁笑着挥手加油；落地海景窗外还能看到儿童水滑梯和甲板模拟跳伞风洞舱。",
    "altEn": "Bright storybook watercolor illustration inside Ovation of the Seas' sunlit SeaPlex indoor arena, where the laughing 6-year-old girl in a mint-and-coral bumper car races dad in a yellow-and-blue bumper car while mom and silver-haired grandma cheer from the upper railing, with the splash park and RipCord by iFLY glass wind tunnel visible through the ocean-view windows.",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  },
  "onboard-two70-christmas": {
    "path": "./images/onboard-two70-christmas.jpg",
    "filename": "onboard-two70-christmas.jpg",
    "alt": "梦幻圣诞夜水彩绘本插画：海洋赞礼号挑高玻璃穹顶海景剧场与温室酒廊内点亮了缀满暖灯与彩球的圣诞树，奶奶和爸爸妈妈捧着热可可温馨依偎在米色沙发上，身穿圣诞毛衣的6岁小女孩伏在落地海景窗栏杆前，惊喜仰望星空与海面上流光溢彩的奇幻极光光影秀。",
    "altEn": "Magical Christmas evening storybook watercolor illustration inside Ovation of the Seas' glass-domed ocean-view Two70 conservatory lounge decorated with twinkling fairy lights and a glowing Christmas tree; silver-haired grandma and parents sip warm cocoa on a cozy sofa while the 6-year-old girl in a holiday sweater gazes in wonder at shimmering rainbow starlight projections dancing across the panoramic night-ocean windows.",
    "width": 1152,
    "height": 864,
    "aspectRatio": "4/3"
  }
};

/* ==========================================================================
   海洋赞礼号 · 卡塔利娜 & 墨西哥圣诞奇幻大冒险
   Ovation of the Seas Catalina & Mexico Holiday Guide
   Offline-safe & file:// compatible interactive bilingual app.
   Modern Web Guidance: native <dialog> top-layer exit fallback, light-dismiss
   fallback, polite live announcer, accessible toggles, and zero runtime fetch.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_WISHLIST_KEY = 'ovation_mexico_wishlist_v1';
  const STORAGE_LANG_KEY = 'ovation_mexico_lang_v1';
  const CLASSIC_COMBO_IDS = Array.isArray(TRIP_DATA.trip.classicComboIds)
    ? TRIP_DATA.trip.classicComboIds
    : [
        'catalina-front-street-walk',
        'catalina-golfcart-avalon',
        'cabo-glass-boat',
        'cabo-whale-watching',
        'cabo-marina-walk',
        'cabo-glass-factory-sjc',
        'ensenada-paipai-bufadora',
      ];

  const OFFICIAL_ICONS = ['🚢', '⚓', '🎢', '🧭', '🗺️', '🍽️', '⛳', '🏝️', '🐳', '🗺️', '🦭', '🗺️', '⛵', '🏖️'];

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

  // XSS-safe inline emphasis converter for ***bold italic***, **bold**, and *italic* markers in curated copy
  function formatText(str) {
    return esc(str)
      .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*\n]+?)\*/g, '<em>$1</em>');
  }

  function stripMarkdownBold(str) {
    return String(str ?? '')
      .replace(/\*\*\*(.+?)\*\*\*/g, '$1')
      .replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/\*([^*\n]+?)\*/g, '$1');
  }

  function biBlock(zh, en, divider = false) {
    const cls = divider ? 'bilingual-block bilingual-block--divider' : 'bilingual-block';
    return `<span class="${cls}"><span class="t-zh">${formatText(zh)}</span><span class="t-en" lang="en">${formatText(en)}</span></span>`;
  }

  function biInline(zh, en, sep = ' · ') {
    return `<span class="bilingual-inline"><span class="t-zh">${formatText(zh)}</span><span class="t-sep" aria-hidden="true">${esc(sep)}</span><span class="t-en" lang="en">${formatText(en)}</span></span>`;
  }

  function biStack(zh, en) {
    return `<span class="bilingual-stack-compact"><span class="t-zh">${formatText(zh)}</span><span class="t-en" lang="en">${formatText(en)}</span></span>`;
  }

  function getImageInfo(imageKey) {
    const info = IMAGES_DATA[imageKey] || IMAGES_DATA['hero-cruise'];
    const combinedAlt = info.altEn ? `${info.alt} ${info.altEn}` : info.alt;
    return {
      src: info.path,
      width: info.width || 1152,
      height: info.height || 864,
      alt: combinedAlt,
    };
  }

  function getPortBadgeHtml(portId) {
    if (portId === 'catalina') {
      return { cls: 'sticker--catalina', html: biInline('🏝️ 卡塔利娜', 'Catalina', ' ') };
    }
    if (portId === 'cabo') {
      return { cls: 'sticker--cabo', html: biInline('🐳 卡波', 'Cabo', ' ') };
    }
    return { cls: 'sticker--ensenada', html: biInline('🦭 恩塞纳达', 'Ensenada', ' ') };
  }

  function renderAvailabilityBanner(act) {
    if (!act.availabilityNoteZh && !act.availabilityNoteEn) return '';
    const status = act.availabilityStatus || 'verified';
    let modCls = '';
    if (status === 'caution') modCls = ' availability-banner--caution';
    if (status === 'avoid' || act.notRecommended) modCls = ' availability-banner--avoid';

    const headZh = act.availabilityBadgeZh || '✅ 实时余位与时间核查';
    const headEn = act.availabilityBadgeEn || '✅ Live Availability Verified';

    return `
      <div class="availability-banner${modCls}">
        <div class="availability-banner-head">${biBlock(headZh, headEn)}</div>
        <p>${biBlock(act.availabilityNoteZh || '', act.availabilityNoteEn || '', true)}</p>
      </div>
    `;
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
    return { zh: '体力较高（路途颠簸）', en: 'Active (Bumpy 4×4)' };
  }

  function getDaySortRank(activity) {
    const day = activity.recommendedDay || '';
    if (activity.id === 'catalina-front-street-walk' || (day.includes('12月22日') && day.includes('方案A'))) return 0;
    if (day.includes('12月22日')) return 1;
    if (day.includes('12月24日')) return 2;
    if (day.includes('12月25日') && activity.id === 'cabo-whale-watching') return 3;
    if (day.includes('12月25日') && activity.id === 'cabo-marina-walk') return 4;
    if (day.includes('12月25日')) return 5;
    if (day.includes('12月26日') && !activity.notRecommended) return 6;
    if (day.includes('12月26日')) return 7;
    if (day.includes('12月28日') && day.includes('首选')) return 8;
    if (day.includes('12月28日')) return 9;
    return 10;
  }

  function getDayGroupMeta(activity) {
    const day = activity.recommendedDay || '';
    if (day.includes('12月22日')) {
      return { key: 'dec22', zh: '🏝️ 12月22日 · 周二（卡塔利娜岛）', en: 'Tue Dec 22 · Catalina Island' };
    }
    if (day.includes('12月24日')) {
      return { key: 'dec24', zh: '📅 12月24日 · 平安夜下午（卡波）', en: 'Thu Dec 24 · Christmas Eve PM (Cabo)' };
    }
    if (day.includes('12月25日')) {
      return { key: 'dec25', zh: '🎄 12月25日 · 圣诞节（卡波）', en: 'Fri Dec 25 · Christmas Day (Cabo)' };
    }
    if (day.includes('12月26日')) {
      return { key: 'dec26', zh: '🎨 12月26日 · 周六上午（卡波）', en: 'Sat Dec 26 · Saturday AM (Cabo)' };
    }
    return { key: 'dec28', zh: '🦭 12月28日 · 周一（恩塞纳达）', en: 'Mon Dec 28 · Ensenada' };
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
     Hero Sub-Sections: Family Cast, 7-Stop Route Timeline & 3 Ports Overview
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
        const isCatalina = stop.port.includes('卡塔利娜');
        const isCabo = stop.port.includes('卡波');
        const isEnsenada = stop.port.includes('恩塞纳达');

        if (isCatalina || isCabo || isEnsenada) {
          let targetPort = 'ensenada';
          let highlightCls = 'route-stop--highlight-ensenada';
          let ctaZh = '查看恩塞纳达3项 →';
          let ctaEn = '3 Ensenada picks →';

          if (isCatalina) {
            targetPort = 'catalina';
            highlightCls = 'route-stop--highlight-catalina';
            ctaZh = '查看卡塔利娜2项 →';
            ctaEn = '2 Catalina picks →';
          } else if (isCabo) {
            targetPort = 'cabo';
            highlightCls = 'route-stop--highlight-cabo';
            ctaZh = '查看卡波6项 →';
            ctaEn = '6 Cabo picks →';
          }

          return `
            <button type="button" class="route-stop ${highlightCls}" data-jump-port="${targetPort}">
              <span class="route-date">${biInline(stop.date, stop.dateEn, ' · ')}</span>
              <span class="route-place"><span aria-hidden="true">${esc(stop.emoji)}</span> ${biStack(stop.port, stop.portEn)}</span>
              <span class="route-cta">${biStack(ctaZh, ctaEn)}</span>
            </button>
          `;
        }

        if (stop.link) {
          const isBoarding = stop.link.includes('boarding');
          const ctaZh = isBoarding ? '登船抢位清单 →' : '查看船上攻略 →';
          const ctaEn = isBoarding ? 'Boarding Sprint →' : 'Onboard Guide →';
          return `
            <a class="route-stop route-stop--onboard" href="${esc(stop.link)}">
              <span class="route-date">${biInline(stop.date, stop.dateEn, ' · ')}</span>
              <span class="route-place"><span aria-hidden="true">${esc(stop.emoji)}</span> ${biStack(stop.port, stop.portEn)}</span>
              <span class="route-cta">${biStack(ctaZh, ctaEn)}</span>
            </a>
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
        let cls = 'port-postcard';
        if (port.id === 'catalina') cls = 'port-postcard port-postcard--catalina';
        if (port.id === 'ensenada') cls = 'port-postcard port-postcard--ensenada';

        const tzAlertHtml = port.id === 'cabo'
          ? `
            <div class="port-tz-callout">
              <span aria-hidden="true">⏰</span>
              ${biBlock(
                '重要时差：卡波当地时间（MST）比船上时间（PST）快 1 小时！',
                'Time Zone Alert: Cabo (MST) is 1 hour AHEAD of Ship Time (PST)!'
              )}
            </div>
          `
          : '';

        let mapCtaHtml = '';
        if (port.id === 'catalina') {
          mapCtaHtml = `
            <a class="port-map-cta" href="./catalina-map.html">
              <span aria-hidden="true">🗺️</span>
              ${biInline('打开卡塔利娜双路线互动地图 →', 'Open Catalina Route & Map →', ' / ')}
            </a>
          `;
        } else if (port.id === 'cabo') {
          mapCtaHtml = `
            <a class="port-map-cta" href="./cabo-marina-map.html">
              <span aria-hidden="true">⛵</span>
              ${biInline('查看卡波码头步行 & 免费沙滩地图 →', 'Open Cabo Marina & Free Beaches Map →', ' / ')}
            </a>
          `;
        } else if (port.id === 'ensenada') {
          mapCtaHtml = `
            <a class="port-map-cta" href="./ensenada-map.html">
              <span aria-hidden="true">🌮</span>
              ${biInline('查看恩塞纳达老街逛吃地图 →', 'Open Ensenada Walk & Eats Map →', ' / ')}
            </a>
          `;
        }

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
            ${tzAlertHtml}
            <p>${biBlock(port.datesZh, port.datesEn)}</p>
            <p>${biBlock(port.dockNoteZh, port.dockNoteEn)}</p>
            <p>${biBlock(port.vibeZh, port.vibeEn)}</p>
            ${mapCtaHtml}
          </article>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     5-Day Recommended Schedule Strip
     ------------------------------------------------------------------------ */
  function renderSchedule() {
    const container = document.getElementById('schedule-grid');
    if (!container) return;
    container.innerHTML = TRIP_DATA.trip.recommendedSchedule
      .map((slot) => {
        let cardMod = 'day-card--cabo';
        if (slot.port === 'catalina') cardMod = 'day-card--catalina';
        if (slot.dayLabel.includes('12/25')) cardMod = 'day-card--christmas';
        if (slot.port === 'ensenada') cardMod = 'day-card--ensenada';

        let portLabel = biInline('🐳 卡波', 'Cabo', ' ');
        if (slot.port === 'catalina') portLabel = biInline('🏝️ 卡塔利娜', 'Catalina', ' ');
        if (slot.port === 'ensenada') portLabel = biInline('🦭 恩塞纳达', 'Ensenada', ' ');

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
            <div class="day-card-actions">
              <button type="button" class="day-card-jump" style="margin-block-start:0;padding-block-start:0;" data-jump-port="${esc(slot.port)}">
                ${biInline('查看该港口活动 →', 'See port activities →', ' / ')}
              </button>
              ${slot.port === 'catalina'
                ? `<a class="day-card-map-link" href="./catalina-map.html"><span aria-hidden="true">🗺️</span> ${biInline('双路线互动地图 →', 'Interactive Map →', ' / ')}</a>`
                : ''}
              ${slot.dayLabel.includes('12/25')
                ? `<a class="day-card-map-link" href="./cabo-marina-map.html"><span aria-hidden="true">⛵</span> ${biInline('码头 & 免费沙滩地图 →', 'Marina & Beaches Map →', ' / ')}</a>`
                : ''}
              ${slot.port === 'ensenada'
                ? `<a class="day-card-map-link" href="./ensenada-map.html"><span aria-hidden="true">🌮</span> ${biInline('老街逛吃互动地图 →', 'Downtown Eats Map →', ' / ')}</a>`
                : ''}
            </div>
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
      case 'catalina':
        return list.filter((a) => a.port === 'catalina');
      case 'cabo':
        return list.filter((a) => a.port === 'cabo');
      case 'ensenada':
        return list.filter((a) => a.port === 'ensenada');
      case 'kid-fav':
        return list.filter((a) => a.kidRating === 5 && !a.notRecommended);
      case 'senior-easy':
        return list.filter((a) => a.seniorRating === 5 && !a.notRecommended);
      case 'wishlist':
        return list.filter((a) => state.wishlist.has(a.id));
      case 'all':
      default:
        return list;
    }
  }

  function updateFilterCounts() {
    const keys = ['all', 'catalina', 'cabo', 'ensenada', 'kid-fav', 'senior-easy', 'wishlist'];
    keys.forEach((key) => {
      const badge = document.querySelector(`[data-count-for="${key}"]`);
      if (badge) {
        badge.textContent = String(getFilteredActivities(key).length);
      }
    });
  }

  function renderExternalLinksHtml(links) {
    return links
      .map((link) => {
        const isInternal = Boolean(link.internal || String(link.url || '').startsWith('./'));
        if (isInternal) {
          return `
            <a
              href="${esc(link.url)}"
              class="ext-link-btn ext-link-btn--internal"
            >
              ${biStack(link.label, link.labelEn || link.source)}
              <span class="ext-link-arrow" aria-hidden="true">→</span>
            </a>
          `;
        }
        return `
          <a
            href="${esc(link.url)}"
            target="_blank"
            rel="noopener noreferrer"
            class="ext-link-btn"
          >
            ${biStack(link.label, link.labelEn || link.source)}
            <span class="ext-link-arrow" aria-hidden="true">↗</span>
          </a>
        `;
      })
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
            '点击任意活动卡片底部的「加入心愿单 ❤️」，或者直接一键填入我们为一家四口核对好的 5 天经典亲子组合吧！',
            'Tap "Save to Wishlist ❤️" on any activity card, or load our verified classic 5-day family combo in one click!'
          )}</p>
          <div class="hero-actions">
            <button type="button" class="btn btn-primary" data-apply-filter="all">
              ${biInline(`浏览全部 ${TRIP_DATA.activities.length} 个项目`, `Browse All ${TRIP_DATA.activities.length} Activities`, ' / ')}
            </button>
            <button type="button" class="btn btn-secondary" data-load-preset="true">
              ${biInline('🌟 一键填入经典5天推荐', 'Load Classic 5-Day Combo', ' / ')}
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
        const portMeta = getPortBadgeHtml(act.port);
        const effort = getEffortLabels(act.effortLevel);
        const status = act.availabilityStatus || 'verified';

        let cardExtraCls = '';
        if (isSaved) cardExtraCls += ' activity-card--saved';
        if (status === 'caution') cardExtraCls += ' activity-card--caution';
        if (status === 'avoid' || act.notRecommended) cardExtraCls += ' activity-card--avoid';

        let rightBottomSticker = '';
        if (status === 'avoid' || act.notRecommended) {
          rightBottomSticker = `<span class="sticker sticker--avoid"><span aria-hidden="true">⚠️</span> ${biInline('12/26 建议跳过', 'Skip Dec 26', ' · ')}</span>`;
        } else if (status === 'caution') {
          rightBottomSticker = `<span class="sticker sticker--caution"><span aria-hidden="true">⚠️</span> ${biInline('码头已满', 'Caution', ' · ')}</span>`;
        } else if (act.isTopPick) {
          rightBottomSticker = `<span class="sticker sticker--top"><span aria-hidden="true">👑</span> ${biInline('人气首推', 'Top Pick', ' · ')}</span>`;
        }

        const tagsHtml = (act.tags || [])
          .map((tagZh, idx) => {
            const tagEn = (act.tagsEn && act.tagsEn[idx]) || '';
            return `<li class="card-tag">${tagEn ? biInline(tagZh, tagEn, ' · ') : esc(tagZh)}</li>`;
          })
          .join('');

        return `
          <article class="activity-card${cardExtraCls}" data-activity-id="${esc(act.id)}">
            <div class="card-media">
              <img
                src="${esc(img.src)}"
                width="${img.width}"
                height="${img.height}"
                decoding="async"
                alt="${esc(img.alt)}"
              >
              <div class="card-stickers">
                <span class="sticker ${portMeta.cls}">${portMeta.html}</span>
                <span class="sticker sticker--day">
                  <span aria-hidden="true">📅</span>
                  ${biStack(act.recommendedDay, act.recommendedDayEn)}
                </span>
              </div>
              ${(rightBottomSticker || isSaved) ? `
                <div class="card-stickers-bottom">
                  ${isSaved ? `<span class="sticker sticker--saved"><span aria-hidden="true">❤️</span> ${biInline('已收藏', 'Saved', ' · ')}</span>` : ''}
                  ${rightBottomSticker}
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

              ${renderAvailabilityBanner(act)}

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
        const isInternal = Boolean(item.internal || String(item.url || '').startsWith('./'));
        const isOnboard = String(item.url || '').includes('onboard.html');
        const attrs = isInternal ? '' : 'target="_blank" rel="noopener noreferrer"';
        const cta = isOnboard
          ? biInline('打开船上玩乐全攻略 →', 'Open Onboard Guide →', ' · ')
          : isInternal
            ? biInline('打开专属互动地图页 →', 'Open Interactive Map Page →', ' · ')
            : biInline('点击前往官网 ↗', 'Open Official Portal ↗', ' · ');
        return `
          <a
            href="${esc(item.url)}"
            ${attrs}
            class="quick-link-card"
          >
            <div class="quick-link-top">
              <span class="quick-link-icon" aria-hidden="true">${icon}</span>
              <span class="quick-link-source">${esc(item.source)}</span>
            </div>
            <span class="quick-link-title">${biBlock(item.label, item.labelEn)}</span>
            <span class="quick-link-desc">${biBlock(item.description, item.descriptionEn)}</span>
            <span class="quick-link-go">${cta}</span>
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
      <h2 style="margin:0 0 0.5rem;">❤️ 一家四口已选圣诞航次心愿单 / Selected Family Wishlist (${saved.length})</h2>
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
    state.wishlist.clear();
    CLASSIC_COMBO_IDS.forEach((id) => state.wishlist.add(id));
    saveWishlist();
    updateWishlistUI();
    renderActivities();

    const wishlistDialog = document.getElementById('wishlist-dialog');
    if (wishlistDialog && wishlistDialog.open) {
      renderWishlistDialogContent();
    }

    showToast(
      `🌟 已填入 5 天实测无冲突经典组合（${CLASSIC_COMBO_IDS.length} 项）！`,
      `🌟 Loaded Verified 5-Day Family Combo (${CLASSIC_COMBO_IDS.length} picks)!`
    );
    announce('已填入5天经典亲子推荐组合 Loaded classic 5-day family combo');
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
      '🚢 海洋赞礼号 · 卡塔利娜 & 墨西哥圣诞奇幻大冒险 (Dec 21–29, 2026)',
      'Ovation of the Seas · Family of 4 Catalina & Mexico Shore Wishlist',
      '==================================================================',
    ];
    saved.forEach((act, idx) => {
      lines.push('');
      lines.push(`${idx + 1}. ${act.emoji} ${act.titleZh} | ${act.titleEn}`);
      lines.push(`   📅 ${act.recommendedDay} / ${act.recommendedDayEn}`);
      lines.push(`   ⏱️ ${act.duration} / ${act.durationEn}`);
      lines.push(`   💰 ${act.priceHint} / ${act.priceHintEn}`);
      if (act.availabilityNoteZh) {
        lines.push(`   ℹ️ ${stripMarkdownBold(act.availabilityNoteZh)}`);
        lines.push(`      ${stripMarkdownBold(act.availabilityNoteEn || '')}`);
      }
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

    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
      if (dialog.id === 'activity-dialog') {
        state.currentDialogActivityId = null;
      }
    });

    dialog.addEventListener('cancel', (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        closeDialogSmoothly(dialog);
      }
    });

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
    const portMeta = getPortBadgeHtml(act.port);

    titleEl.innerHTML = `<span aria-hidden="true">${esc(act.emoji)}</span> ${biBlock(act.titleZh, act.titleEn)}`;
    subEl.innerHTML = biInline(act.recommendedDay, act.recommendedDayEn, ' · ');

    const highlightsHtml = (act.highlightsZh || [])
      .map((hlZh, idx) => {
        const hlEn = (act.highlightsEn && act.highlightsEn[idx]) || '';
        return `<li>${hlEn ? biBlock(hlZh, hlEn) : formatText(hlZh)}</li>`;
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
        <span class="sticker ${portMeta.cls}">${portMeta.html}</span>
        <span class="spec-chip"><span aria-hidden="true">⏱️</span> ${biInline(act.duration, act.durationEn, ' / ')}</span>
        <span class="spec-chip"><span aria-hidden="true">👟</span> ${biInline(`体力：${effort.zh}`, `Effort: ${effort.en}`, ' · ')}</span>
        <span class="spec-chip"><span aria-hidden="true">💰</span> ${biInline(act.priceHint, act.priceHintEn, ' / ')}</span>
      </div>

      ${renderAvailabilityBanner(act)}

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
            '可以先试试「一键填入5天经典亲子组合」，看看卡塔利娜 + 卡波 3 天 + 恩塞纳达 1 天的实测无冲突黄金搭配，再按全家喜好自由增减！',
            'Try loading our verified Classic 5-Day Family Combo first for a non-conflicting Catalina + Cabo + Ensenada itinerary, then customize freely!'
          )}</p>
          <button type="button" class="btn btn-primary" data-load-preset="true">
            ${biInline('🌟 一键填入5天经典亲子组合', 'Load Classic 5-Day Combo', ' / ')}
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
