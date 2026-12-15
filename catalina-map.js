// Embedded verified bilingual Catalina route & map data (zero runtime fetch for file:// compatibility)
const CATALINA_DATA = {
  "meta": {
    "titleZh": "卡塔利娜岛 · 步行逛吃 & 高尔夫球车双路线地图",
    "titleEn": "Catalina Island · Walk & Golf Cart Routes + Interactive Map",
    "subtitleZh": "2026年12月22日（周二 7:00 AM – 6:00 PM）阿瓦隆不坐船专属攻略 · 含实时互动地图、绘本路线图与每站 Google Maps 一键导航",
    "subtitleEn": "Tue, Dec 22, 2026 (7:00 AM – 6:00 PM) No-Boat-Tour Avalon Guide · Live Interactive Map, Storybook Diagram & One-Tap Google Maps for Every Stop",
    "portDateZh": "12月22日 周二 · 7:00 AM – 6:00 PM（接驳港 Tender · 与洛杉矶同为 PST 无时差）",
    "portDateEn": "Tue Dec 22 · 7:00 AM – 6:00 PM (Tender Port · Same PST Time Zone as Los Angeles)",
    "weatherZh": "16–19°C 加州冬季晴朗微凉（海滨散步很舒服，开球车上山风凉务必带防风外套）",
    "weatherEn": "61–66°F (16–19°C) crisp coastal winter—pleasant harbor stroll, bring windbreakers for open-air hillside golf cart rides",
    "mapCenter": {
      "lat": 33.3442,
      "lng": -118.3258,
      "zoom": 16
    },
    "overviewBounds": [
      [
        33.322,
        -118.344
      ],
      [
        33.3515,
        -118.3185
      ]
    ],
    "diningGuideUrl": "https://www.lovecatalina.com/where-to-eat/catalina-island-restaurants/restaurant-operating-hours/",
    "winterNoteZh": "❄️ 12月周二岛上贴士：① 网红餐厅 Avalon Grille 冬季周一/周二休业，请直接选下方 7 家周二稳妥营业店；② 支付注意“双轨”——岛上不少商家无现金刷卡/Apple Pay，但高尔夫球车租车押金（Cartopia $65 / Island Rentals $130）需付现金；③ 12 月开敞篷球车上山风明显偏凉，记得给 6 岁小朋友和 60 岁长辈穿轻便防风外套！",
    "winterNoteEn": "❄️ Dec Tuesday Island Tips: (1) Avalon Grille is closed Mon/Tue in winter—stick to our 7 reliable Tuesday picks below; (2) Bring BOTH cards and cash—many island venues are cashless, while golf cart deposits (Cartopia $65 / Island Rentals $130) require cash; (3) Open-air golf carts feel brisk on hillside overlooks, so pack light windbreakers for both our 6-year-old and 60-year-old!"
  },
  "comparison": {
    "titleZh": "两种轻松玩法怎么选？（全家实测都不坐游船）",
    "titleEn": "Compare Both No-Boat Plans at a Glance",
    "hintZh": "时间充裕（7:00–18:00 整整 11 小时），甚至可以上午先开 2 小时高尔夫球车看全景，还车后无缝接轨 Front Street 步行逛吃！",
    "hintEn": "With 11 full hours in port (7:00 AM–6:00 PM), you can easily enjoy Plan A alone—or combine a 2-hour morning Golf Cart Loop with an unhurried Front Street lunch & taffy walk!",
    "plans": [
      {
        "id": "plan-walk",
        "anchor": "#plan-walk",
        "emoji": "🚶",
        "badgeZh": "方案 A · 零爬坡最轻松",
        "badgeEn": "Plan A · 100% Flat & Easy",
        "titleZh": "码头 → Front Street 步行逛吃 + 糖果屋",
        "titleEn": "Pier → Front Street Stroll, Shopping & Local Eats",
        "durationZh": "约 3 – 4 小时（自由停走）",
        "durationEn": "~3 – 4 hours (flexible pace)",
        "distanceZh": "往返约 1.5 – 2 公里（全程平路）",
        "distanceEn": "~1.5 – 2 km roundtrip (100% flat)",
        "costZh": "免费漫步，仅餐饮糖果消费（约 $60–$120 / 全家）",
        "costEn": "Free walk; food & treats only (~$60–$120 for 4)",
        "kidHighlightZh": "码头免费看亮橙色加里波第鱼 + 看百年拉糖机拉盐水太妃糖 + 手工冰淇淋",
        "kidHighlightEn": "Spot bright orange Garibaldi fish from the pier + live taffy puller + scoops of ice cream",
        "seniorHighlightZh": "0 坡度平坦海滨大道、每隔几步就有海景长椅，随时进咖啡馆歇脚",
        "seniorHighlightEn": "Zero hills on flat Crescent Ave with oceanfront benches & cafés every few steps"
      },
      {
        "id": "plan-golfcart",
        "anchor": "#plan-golfcart",
        "emoji": "⛳",
        "badgeZh": "方案 B · 全家最酷环山自驾",
        "badgeEn": "Plan B · Scenic Hillside Loop",
        "titleZh": "2 小时高尔夫球车环山看邮轮 + 海滨午餐",
        "titleEn": "2-Hr Golf Cart Scenic Drive + Front Street Lunch",
        "durationZh": "约 2 小时自驾 + 1.5 小时逛吃",
        "durationEn": "~2 hrs driving + 1.5 hrs eating & shopping",
        "distanceZh": "约 10 公里环山海景公路（零爬坡步行）",
        "distanceEn": "~6 mi / 10 km paved hillside scenic loop",
        "costZh": "约 $70/小时，2小时封顶 $120–$135（+ $60–$65 现金押金）",
        "costEn": "~$70/hr, 2-hr max $120–$135 (+ $60–$65 refundable cash deposit)",
        "kidHighlightZh": "全家坐敞篷小车开上山顶俯瞰大邮轮，开进大植物园峡谷像探险一样好玩！",
        "kidHighlightEn": "Ride an open-air mini cart up to bird's-eye cruise-ship views & scenic cactus canyons!",
        "seniorHighlightZh": "不费腿力稳坐后排饱览全岛山海明信片视角，还车直接下楼吃海鲜午餐",
        "seniorHighlightEn": "Enjoy every dramatic mountain & bay overlook without climbing a single hill, then lunch by the bay"
      }
    ]
  },
  "planWalk": {
    "id": "plan-walk",
    "emoji": "🚶",
    "titleZh": "方案 A：码头 → Front Street 零爬坡步行逛吃路线",
    "titleEn": "Plan A: Pier → Front Street Flat Walking & Shopping Route",
    "taglineZh": "全程平坦铺装海滨道，不坐船也能在栈桥看橙色鱼、逛糖果屋、吃海鲜、拍复古地标！",
    "taglineEn": "100% flat paved waterfront stroll—spot orange fish right off the pier, watch vintage taffy pulling, and dine by the harbor with zero hills!",
    "durationZh": "约 3 – 4 小时（含午餐与甜品）",
    "durationEn": "~3 – 4 hours (including lunch & sweets)",
    "distanceZh": "往返约 1.5 – 2 公里（全程 0 爬坡）",
    "distanceEn": "~1.5 – 2 km roundtrip (100% flat)",
    "effortZh": "超级轻松 · 老少皆宜",
    "effortEn": "Super Easy · Ideal for 6yo & 60yo",
    "costHintZh": "路线免费，仅午餐及糖果冰淇淋开销",
    "costHintEn": "Free route; pay only for food & treats",
    "googleMapsRouteUrl": "https://www.google.com/maps/dir/?api=1&origin=Cabrillo+Mole,+Avalon,+CA+90704&destination=Catalina+Casino,+1+Casino+Way,+Avalon,+CA+90704&waypoints=Green+Pleasure+Pier,+Avalon,+CA+90704%7C315+Crescent+Ave,+Avalon,+CA+90704%7C205+Crescent+Ave,+Avalon,+CA+90704&travelmode=walking",
    "polyline": [
      [
        33.344093,
        -118.321664
      ],
      [
        33.343319,
        -118.323064
      ],
      [
        33.34272,
        -118.32402
      ],
      [
        33.34313,
        -118.325182
      ],
      [
        33.343554,
        -118.325031
      ],
      [
        33.344029,
        -118.324668
      ],
      [
        33.343554,
        -118.325031
      ],
      [
        33.34396,
        -118.326138
      ],
      [
        33.344332,
        -118.326136
      ],
      [
        33.34433,
        -118.327053
      ],
      [
        33.3458,
        -118.3272
      ],
      [
        33.3474,
        -118.3266
      ],
      [
        33.348899,
        -118.32559
      ]
    ],
    "stops": [
      {
        "id": "walk-1-mole",
        "code": "W1",
        "order": 1,
        "nameZh": "Cabrillo Mole 邮轮接驳船码头",
        "nameEn": "Cabrillo Mole (Cruise Tender Landing)",
        "address": "100 Catalina Express Rd / Cabrillo Mole, Avalon, CA 90704",
        "lat": 33.344093,
        "lng": -118.321664,
        "legFromPrevZh": "起点 · 邮轮接驳船上岸处",
        "legFromPrevEn": "Start · Cruise tender boat drop-off",
        "summaryZh": "海洋赞礼号接驳小船（约 10 分钟）在此靠岸，下船就是干净宽敞的海滨广场与洗手间，沿着平坦的 Pebbly Beach Rd 往前走 5 分钟即无缝进入 Crescent Ave（当地人称 Front Street）彩色海滨步行街！",
        "summaryEn": "Ovation's 10-minute tender boats land right here with clean restrooms and harbor views. Follow the flat bayfront walkway 5 minutes west onto Crescent Ave (locally known as Front Street).",
        "kidTipZh": "刚踏上小岛就能回头看到白色大邮轮停在蓝色海湾里，快和邮轮合张登岛第一拍！",
        "kidTipEn": "Wave back at our giant white cruise ship anchored in the bay for your first island family photo!",
        "seniorTipZh": "码头出口备有干净公共洗手间和遮阳亭，整理好外套和随身包后慢慢起步，零台阶。",
        "seniorTipEn": "Clean restrooms and shaded benches right at the landing—zero stairs as you start toward town.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Cabrillo+Mole,+Avalon,+CA+90704"
      },
      {
        "id": "walk-2-pier",
        "code": "W2",
        "order": 2,
        "nameZh": "Green Pleasure Pier 绿色欢乐码头",
        "nameEn": "Green Pleasure Pier (Fish Spotting & Harbor Views)",
        "address": "100 Green Pleasure Pier, Avalon, CA 90704",
        "lat": 33.344029,
        "lng": -118.324668,
        "legFromPrevZh": "平路步行约 6 分钟（~450 米）",
        "legFromPrevEn": "Flat 6-min walk (~450 m)",
        "summaryZh": "不用坐玻璃底船也能在阿瓦隆免费看鱼！走到标志性的绿色木质栈桥中段低头看清澈海水，经常能直接看到加州州鱼——亮橙色的加里波第鱼（Garibaldi）和海鸥！栈桥口就是人气快餐 Eric's on the Pier，买杯热可可或炸鱼薯条吹海风超惬意。",
        "summaryEn": "Spot colorful marine life without boarding a boat! Look down from Avalon's iconic green wooden pier into crystal-clear harbor water to see bright orange Garibaldi fish swimming below, and grab hot cocoa or snacks at Eric's on the Pier right at the pier entrance.",
        "kidTipZh": "比赛谁先在绿栈桥下找到亮闪闪的橙色加里波第小金鱼！还可以买袋鱼食在栏杆边看鱼群。",
        "kidTipEn": "Play 'spot the bright orange Garibaldi fish' straight from the wooden railing—no boat ride needed!",
        "seniorTipZh": "木栈桥平坦宽敞且沿途有栏杆和靠背长椅，吹吹海风拍整个月牙湾全景特别出片。",
        "seniorTipEn": "Flat, wide wooden pier with benches and panoramic curved views of Avalon Bay and pastel hillside homes.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Green+Pleasure+Pier,+Avalon,+CA+90704",
        "websiteUrl": "https://www.lovecatalina.com/listing/erics-on-the-pier/23/"
      },
      {
        "id": "walk-3-lloyds",
        "code": "W3",
        "order": 3,
        "nameZh": "Lloyd's of Avalon 百年糖果屋 & Scoops 手工冰淇淋",
        "nameEn": "Lloyd's of Avalon Confectionery & Scoops Ice Cream",
        "address": "315 Crescent Ave (& Scoops at 505 Crescent Ave), Avalon, CA 90704",
        "lat": 33.34396,
        "lng": -118.326138,
        "legFromPrevZh": "平路步行约 2 分钟（~150 米）",
        "legFromPrevEn": "Flat 2-min walk (~150 m)",
        "summaryZh": "创立于 1941 年的岛上传奇糖果屋！橱窗里摆着运转了数十年的复古盐水太妃糖拉糖机，小朋友贴着玻璃能看入迷；现做的焦糖苹果、手工软糖（Fudge）和几十种口味太妃糖超适合买作伴手礼。顺路 505 Crescent Ave 还有手工现烤华夫筒的 Scoops 冰淇淋店！",
        "summaryEn": "Operating since 1941, Lloyd's famous front-window taffy puller mesmerizes kids as ribbons of pastel saltwater taffy twist and stretch! Pick up fresh fudge, caramel apples, or assorted taffy—plus homemade waffle-cone gelato just two blocks east at Scoops (505 Crescent Ave).",
        "kidTipZh": "6 岁小女孩的最爱站点！站窗外看复古机器像变魔术一样拉太妃糖，再挑几颗草莓/西瓜味装小袋子。",
        "kidTipEn": "A 6-year-old's dream stop! Watch the vintage machine stretch rainbow saltwater taffy, then pick your favorite flavors.",
        "seniorTipZh": "就在最热闹平坦的 Front Street 步行主街上，周围满是彩色手工艺精品店和海边遮阴休息区。",
        "seniorTipEn": "Right in the heart of flat, pedestrian-only Front Street surrounded by gift boutiques and shaded waterfront seating.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Lloyd%27s+of+Avalon,+315+Crescent+Ave,+Avalon,+CA+90704",
        "websiteUrl": "https://www.lovecatalina.com/listing/lloyds-of-avalon/87/"
      },
      {
        "id": "walk-4-lunch",
        "code": "W4",
        "order": 4,
        "nameZh": "Front Street 海景午餐美食区",
        "nameEn": "Front Street Waterfront Lunch Zone",
        "address": "306–411 Crescent Ave & 128 Catalina Ave, Avalon, CA 90704",
        "lat": 33.344332,
        "lng": -118.326136,
        "legFromPrevZh": "就在对面 / 步行 1–2 分钟",
        "legFromPrevEn": "Steps away (1–2 min walk)",
        "summaryZh": "三大周二稳妥营业的海景与本地口碑餐厅全聚在 2 分钟步行圈内：① **Bluewater Avalon**（306 Crescent Ave，坐拥海湾水面露台，周二 11:00–20:00）；② **The Lobster Trap**（128 Catalina Ave，每周 7 天营业，周二 7:00–22:00 最稳妥，蛤蜊浓汤与海鲜超赞）；③ **El Galleon**（411 Crescent Ave，复古航海风，周二 11:00–20:00）。",
        "summaryEn": "Three reliable Tuesday-open lunch favorites within 2 minutes of each other: **Bluewater Avalon** (306 Crescent Ave, over-the-water patio, Tue 11am–8pm), **The Lobster Trap** (128 Catalina Ave, open 7 days 7am–10pm, beloved local seafood), and **El Galleon** (411 Crescent Ave, nautical comfort dining, Tue 11am–8pm).",
        "kidTipZh": "三家都有儿童友好的炸鱼薯条、意面或鸡柳；Bluewater 露台边吃饭还能数海湾里的白色小帆船。",
        "kidTipEn": "All three offer kid-friendly fish & chips, pasta, or chicken tenders—Bluewater's harbor deck lets kids count sailboats while eating!",
        "seniorTipZh": "室内温暖座位与海景露台兼备，坐下来喝碗热乎乎的酸面包蛤蜊浓汤（Clam Chowder）特别暖胃舒心。",
        "seniorTipEn": "Cozy indoor booths and heated harbor patios—a warm sourdough bowl of clam chowder is heavenly on a crisp December day.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Bluewater+Avalon,+306+Crescent+Ave,+Avalon,+CA+90704",
        "websiteUrl": "https://www.bluewatergrill.com/location/catalina-island/"
      },
      {
        "id": "walk-5-metropole",
        "code": "W5",
        "order": 5,
        "nameZh": "Catalina Coffee & Cookie Co. + Metropole 商业广场",
        "nameEn": "Catalina Coffee & Cookie Co. & Metropole Marketplace",
        "address": "205 Crescent Ave, Avalon, CA 90704",
        "lat": 33.34433,
        "lng": -118.327053,
        "legFromPrevZh": "平路步行约 2 分钟（~100 米）",
        "legFromPrevEn": "Flat 2-min walk (~100 m)",
        "summaryZh": "阿瓦隆最优雅的西班牙风格露天中庭商业广场！一楼就是人气超高的 Catalina Coffee & Cookie Co.（周二 6:00–18:00），主打现烤巨型巧克力曲奇、肉桂卷与拿铁咖啡；广场里还有精品纪念品店、度假服饰店和干净公共洗手间，非常顺路歇脚逛街。",
        "summaryEn": "Avalon's charming Spanish-courtyard shopping plaza! Grab warm giant cookies, cinnamon rolls, and lattes at Catalina Coffee & Cookie Co. (open Tue 6:00 AM–6:00 PM), browse sunlit island boutiques, and use the clean courtyard restrooms.",
        "kidTipZh": "来一块比小脸还大的温热现烤巧克力豆曲奇，顺便挑一张可爱的卡塔利娜海岛明信片！",
        "kidTipEn": "Share a warm giant chocolate-chip cookie and pick out colorful Catalina island stickers or postcards!",
        "seniorTipZh": "露天中庭避风暖和，有很多喷泉旁座椅和整洁洗手间，喝杯热茶热咖啡歇歇腿超惬意。",
        "seniorTipEn": "Wind-sheltered sunny courtyard with fountain seating, clean restrooms, and warm tea/coffee.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Catalina+Coffee+%26+Cookie+Co.,+205+Crescent+Ave,+Avalon,+CA+90704",
        "websiteUrl": "https://www.lovecatalina.com/listing/metropole-market-place/473/"
      },
      {
        "id": "walk-6-casino",
        "code": "W6",
        "order": 6,
        "nameZh": "Catalina Casino 复古圆顶剧院 & Descanso 观海步道（可选）",
        "nameEn": "Catalina Casino & Descanso Beach Overlook (Optional)",
        "address": "1 Casino Way, Avalon, CA 90704",
        "lat": 33.348899,
        "lng": -118.32559,
        "legFromPrevZh": "沿平坦海湾步道走约 8–10 分钟（~600 米，可选）",
        "legFromPrevEn": "Optional flat 8–10 min waterfront walk (~600 m)",
        "summaryZh": "如果大家体力充裕，强烈推荐沿着海湾弧线平路漫步 10 分钟走到 1929 年落成的 Art Deco 传奇建筑 Catalina Casino（其实不是赌场，而是历史大舞厅和电影院！）。绕到圆顶外围彩色壁画廊拍照，再往前几步就是清澈安静的 Descanso Beach 海湾观景处，随后按原平路轻松折返码头。",
        "summaryEn": "If everyone still feels energized, take the flat 10-minute waterfront curve out to the iconic 1929 Art Deco Catalina Casino (a historic ballroom & movie palace—not a gambling casino!). Admire the vibrant tiled murals around the rotunda and peek at peaceful Descanso Beach just beyond before strolling back.",
        "kidTipZh": "大圆城堡外墙画着美人鱼和彩色大鱼壁画，海边石墙下也常常能看见清澈海水里的小鱼游来游去！",
        "kidTipEn": "Spot colorful underwater tile murals around the giant round palace and look over the stone seawall for shimmering fish!",
        "seniorTipZh": "全程 100% 平路无坡道，沿途每隔几十米就有面海长椅；若累了也可随时在 Metropole 提前折返，完全随心。",
        "seniorTipEn": "Completely flat oceanfront path with benches every few yards—and totally optional if you'd rather head back early from Front Street.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Catalina+Casino,+1+Casino+Way,+Avalon,+CA+90704",
        "websiteUrl": "https://www.visitcatalinaisland.com/things-to-do/catalina-casino/"
      }
    ]
  },
  "planGolfCart": {
    "id": "plan-golfcart",
    "emoji": "⛳",
    "titleZh": "方案 B：2 小时高尔夫球车环山自驾 + Front Street 逛吃",
    "titleEn": "Plan B: 2-Hr Golf Cart Scenic Drive + Front Street Eats",
    "taglineZh": "不爬坡也能打卡阿瓦隆最震撼的山海明信片视角！2 小时轻松开完官方黄色环线，还车直接吃海鲜买太妃糖！",
    "taglineEn": "Conquer Avalon's breathtaking coastal hills without breaking a sweat—complete the official 2-hour scenic loop, then walk straight onto Front Street for lunch & taffy!",
    "durationZh": "约 2 小时自驾 + 1.5 小时 Front Street 午餐逛吃",
    "durationEn": "~2 hrs scenic drive + 1.5 hrs Front Street lunch & shopping",
    "distanceZh": "环线约 10 公里（含拍照停靠恰为 1.5–2 小时）",
    "distanceEn": "~6 mi / 10 km loop (fits comfortably inside 1.5–2 hrs with photo stops)",
    "effortZh": "零爬坡 · 全家同车超有趣",
    "effortEn": "Zero Uphill Walking · Huge Fun for All 4",
    "costHintZh": "约 $70/小时，2 小时封顶 $120–$135（+ $60–$65 可退现金押金）",
    "costHintEn": "~$70/hr, 2-hr max $120–$135 (+ $60–$65 refundable cash deposit)",
    "googleMapsRouteUrl": "https://www.google.com/maps/dir/?api=1&origin=625+Crescent+Ave,+Avalon,+CA+90704&destination=306+Crescent+Ave,+Avalon,+CA+90704&waypoints=398+Wrigley+Terrace+Rd,+Avalon,+CA+90704%7C1400+Avalon+Canyon+Rd,+Avalon,+CA+90704%7CChimes+Tower+Rd,+Avalon,+CA+90704&travelmode=driving",
    "rentalRules": {
      "titleZh": "租高尔夫球车必看实用规则（已核实 2026 标准）",
      "titleEn": "Essential Golf Cart Rental Rules & Pricing (Verified)",
      "rateZh": "约 $70 / 小时，最长限租 2 小时（约 $120–$135 总价；一家四口共租一辆 4 座车超划算）",
      "rateEn": "~$70/hr with a strict 2-hour maximum (~$120–$135 total for one 4-seat cart covering all 4)",
      "depositZh": "现场需交约 $60–$65 可退现金押金（Island Rentals 2 小时押金模式为 $70 首小时 + $60 第二小时现金押金，按实际时长多退）",
      "depositEn": "~$60–$65 refundable cash deposit at check-in (Island Rentals collects $70 hr 1 + $60 hr 2 cash deposit, prorated upon return)",
      "driverZh": "驾驶人须年满 25 周岁，携带有效驾照及汽车保险证明（手机电子保单也可备好）",
      "driverEn": "Driver must be 25+ years old with a valid driver's license and proof of auto insurance",
      "childSeatZh": "加州交通法规定：6 岁以下或体重不足 60 磅儿童必须使用儿童安全座椅/增高垫；车行通常免费借出 1 个安全座椅（先到先得，预约时备注或下船尽早去领！）",
      "childSeatEn": "California law requires a car seat/booster for children under age 6 OR under 60 lbs; rental lots lend 1 child seat free (first-come, first-served—request early!)",
      "lots": [
        {
          "nameZh": "Catalina Island Golf Cart Rentals（Cartopia · 可提前网约）",
          "nameEn": "Catalina Island Golf Cart Rentals (Cartopia · Reservations)",
          "address": "625 Crescent Ave, Avalon, CA 90704",
          "lat": 33.342641,
          "lng": -118.323925,
          "noteZh": "距接驳码头步行约 4–5 分钟（Crescent Ave 与 Pebbly Beach Rd 拐角），支持提前 24 小时以上网约 2 小时电瓶车（$135 + 网约服务费，现场 $65 现金押金），还车就在海滨商业街口！",
          "noteEn": "4–5 min flat walk from Cabrillo Mole (Crescent Ave & Pebbly Beach Rd). Offers online 2-hr reservations 24h+ ahead ($135 + booking fee; $65 cash deposit); drop-off sits right at the start of Front Street!",
          "url": "https://www.lovecatalina.com/listing/catalina-island-golf-cart/51/",
          "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=625+Crescent+Ave,+Avalon,+CA+90704"
        },
        {
          "nameZh": "Island Rentals（码头最近 · 现场先到先得）",
          "nameEn": "Island Rentals (Closest to Pier · Walk-Up Only)",
          "address": "125 Pebbly Beach Rd, Avalon, CA 90704",
          "lat": 33.343319,
          "lng": -118.323064,
          "noteZh": "距接驳码头仅约 150 米（步行 2 分钟），1981 年老字号！不接受预约、纯现场先到先得；首小时 $70 + 第二小时 $60 押金（共 $130 现金，1 小时内还车退 $60），免费提供儿童安全座椅。",
          "noteEn": "Just ~500 ft (2-min walk) from Cabrillo Mole, operating since 1981! Walk-up only (no reservations): $70 first hour + $60 second-hour cash deposit ($130 cash upfront; unused time refunded). Free child seats available.",
          "url": "https://catalinagolfcartrentals.com/",
          "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=125+Pebbly+Beach+Rd,+Avalon,+CA+90704"
        }
      ]
    },
    "polyline": [
      [
        33.344093,
        -118.321664
      ],
      [
        33.343319,
        -118.323064
      ],
      [
        33.342641,
        -118.323925
      ],
      [
        33.3418,
        -118.3215
      ],
      [
        33.341195,
        -118.320086
      ],
      [
        33.3375,
        -118.3205
      ],
      [
        33.3328,
        -118.3282
      ],
      [
        33.3282,
        -118.3358
      ],
      [
        33.323774,
        -118.341885
      ],
      [
        33.3315,
        -118.3345
      ],
      [
        33.3395,
        -118.3288
      ],
      [
        33.3448,
        -118.3292
      ],
      [
        33.347599,
        -118.328323
      ],
      [
        33.3452,
        -118.3274
      ],
      [
        33.342641,
        -118.323925
      ],
      [
        33.3441,
        -118.32605
      ]
    ],
    "stops": [
      {
        "id": "cart-1-pickup",
        "code": "G1",
        "order": 1,
        "nameZh": "Cabrillo Mole 步行 2–5 分钟 → 高尔夫球车取车点",
        "nameEn": "Cabrillo Mole → Golf Cart Rental Lot (2–5 Min Walk)",
        "address": "625 Crescent Ave (Cartopia) / 125 Pebbly Beach Rd (Island Rentals), Avalon, CA 90704",
        "lat": 33.342641,
        "lng": -118.323925,
        "legFromPrevZh": "下接驳船平路走 2–5 分钟取车",
        "legFromPrevEn": "2–5 min flat walk from tender pier",
        "summaryZh": "上岸后直接步行到 Island Rentals（2 分钟，纯现场排队）或 Cartopia（4–5 分钟，支持提前网约）。办手续领官方黄色观景环线纸质地图、装好儿童安全座椅，确认好 2 小时还车时间，一家四口系好安全带出发！",
        "summaryEn": "Stroll straight from Cabrillo Mole to Island Rentals (2 min, walk-up) or Cartopia (4–5 min, reservations). Grab the yellow scenic-loop map, secure the complimentary child car seat/booster, note your 2-hour return time, and buckle up!",
        "kidTipZh": "系好安全带坐在专属增高椅上当小小副驾，帮忙看地图找下一个拍照观景台！",
        "kidTipEn": "Buckle into your cozy booster seat as official junior co-pilot and help spot the scenic map stops!",
        "seniorTipZh": "出发前先套好防风外套和遮阳帽（帽子系绳防吹走），上车平缓低矮很容易迈步入座。",
        "seniorTipEn": "Zip up a light windbreaker before heading uphill; the low step-in height makes boarding easy.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=625+Crescent+Ave,+Avalon,+CA+90704",
        "websiteUrl": "https://www.lovecatalina.com/listing/catalina-island-golf-cart/51/"
      },
      {
        "id": "cart-2-buenavista",
        "code": "G2",
        "order": 2,
        "nameZh": "Buena Vista Point / Wrigley Terrace 邮轮全景台",
        "nameEn": "Buena Vista Point & Wrigley Terrace Cruise Overlook",
        "address": "Wrigley Terrace Rd (near 398 Wrigley Rd / Mt. Ada), Avalon, CA 90704",
        "lat": 33.341195,
        "lng": -118.320086,
        "legFromPrevZh": "球车缓缓爬坡约 8–10 分钟",
        "legFromPrevEn": "8–10 min scenic uphill drive",
        "summaryZh": "全阿瓦隆最震撼的第一打卡点！顺着 Wrigley Terrace Rd 开上南侧山脊观景台，俯瞰整个碧蓝月牙海湾、对面圆顶 Catalina Casino，以及正下方停泊在太平洋里的**海洋赞礼号大邮轮**——一张就能拍齐海岛、小镇与自家邮轮的顶级全家福！",
        "summaryEn": "The #1 postcard viewpoint in all of Avalon! Cruise up Wrigley Terrace Rd past historic Mt. Ada for sweeping bird's-eye panoramas of Avalon Bay, the round Catalina Casino across the water, and **Ovation of the Seas** anchored right below—the ultimate family photo stop!",
        "kidTipZh": "快从山顶往下找一找我们的大邮轮！从这里看下去，大邮轮就像一只漂在果冻海里的白色玩具船！",
        "kidTipEn": "Spot our giant cruise ship from way up high—it looks like a sparkling white toy boat floating in turquoise jelly!",
        "seniorTipZh": "路边设有平整观景停靠位，下车走几步就是围栏观景台，无需任何爬楼梯即可拍出大片。",
        "seniorTipEn": "Flat roadside pull-outs right beside the overlook rail—stunning views with zero stairs.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=398+Wrigley+Terrace+Rd,+Avalon,+CA+90704"
      },
      {
        "id": "cart-3-wrigley",
        "code": "G3",
        "order": 3,
        "nameZh": "Wrigley Memorial & 植物园峡谷观光线",
        "nameEn": "Wrigley Memorial & Botanic Garden Canyon Drive",
        "address": "1400 Avalon Canyon Rd, Avalon, CA 90704",
        "lat": 33.323774,
        "lng": -118.341885,
        "legFromPrevZh": "沿海山公路转入绿色峡谷约 15–20 分钟",
        "legFromPrevEn": "15–20 min coastal ridge & canyon drive",
        "summaryZh": "沿着官方环线开进安静翠绿的阿瓦隆峡谷（Avalon Canyon）尽头，打卡 38 英亩的加州海峡群岛原生植物园与 130 英尺高的石砌箭牌纪念塔（Wrigley Memorial）。时间紧也可在入口草坪和仙人掌园周边拍照打卡即掉头返程，确保 2 小时内从容还车！（注：禁止将高尔夫球车驶出柏油路进入内陆土路。）",
        "summaryEn": "Follow the scenic loop into lush Avalon Canyon to reach the 38-acre native California desert & island botanic garden and the towering 130-ft stone Wrigley Memorial. Enjoy a quick stroll among giant succulents or snap canyon photos right by the entrance to stay comfortably within your 2-hour rental window!",
        "kidTipZh": "峡谷里长着好多奇形怪状的巨型多肉和仙人掌，像走进了恐龙时代的绿色秘密花园！",
        "kidTipEn": "Discover giant wild cactuses and funny spiky desert plants tucked inside a quiet green island canyon!",
        "seniorTipZh": "若想省力省时，无需攀登纪念塔的高台阶，在山脚平缓入口花园拍照歇脚呼吸清甜空气就很值。",
        "seniorTipEn": "Skip the long memorial stairs to save knees and time—the lower garden terrace is lovely and peaceful.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Wrigley+Memorial+%26+Botanic+Garden,+1400+Avalon+Canyon+Rd,+Avalon,+CA+90704",
        "websiteUrl": "https://catalinaconservancy.org/recreation/wrigley-memorial-and-botanic-garden/"
      },
      {
        "id": "cart-4-chimes",
        "code": "G4",
        "order": 4,
        "nameZh": "Chimes Tower 百年钟楼观景台",
        "nameEn": "Chimes Tower Overlook (Casino & Descanso Views)",
        "address": "Chimes Tower Rd / Sunnyside Ln, Avalon, CA 90704",
        "lat": 33.347599,
        "lng": -118.328323,
        "legFromPrevZh": "穿出峡谷转上北侧山坡约 15 分钟",
        "legFromPrevEn": "15 min drive up the north hillside",
        "summaryZh": "建于 1925 年的西班牙风情历史钟楼，高踞在阿瓦隆湾北坡！每到整点和刻点常会响起悠扬清脆的 20 音编钟声传遍海湾；从钟楼旁山路向下俯瞰 Catalina Casino 圆顶屋脊、蓝色 Descanso 海湾与彩色山坡小屋，视角与南坡截然不同、美得像意大利阿马尔菲！",
        "summaryEn": "Perched on Avalon's north ridge since 1925, this Spanish-style bell tower chimes sweet melodies across the bay! Pause along Chimes Tower Rd for close-up elevated views straight over Catalina Casino's red-tiled rotunda and turquoise Descanso Beach—pure Amalfi-coast magic.",
        "kidTipZh": "竖起小耳朵听听看！每过 15 分钟高高的白钟楼就会叮叮当当奏响好听的音乐盒钟声哦！",
        "kidTipEn": "Listen closely—the tall white bell tower plays magical music-box chimes over the harbor every 15 minutes!",
        "seniorTipZh": "车停路旁即可平视俯拍 Catalina Casino 经典机位，停留 5–10 分钟后下坡仅 5 分钟即可回到海滨街还车。",
        "seniorTipEn": "Easy roadside stop right at eye-level with the Catalina Casino roof—then an effortless 5-minute glide back down to the waterfront.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Catalina+Chimes+Tower,+Avalon,+CA+90704",
        "websiteUrl": "https://www.lovecatalina.com/things-to-do/historic-landmarks/catalina-chimes-tower/"
      },
      {
        "id": "cart-5-return-lunch",
        "code": "G5",
        "order": 5,
        "nameZh": "Crescent Ave 入口还车 → 无缝衔接 Front Street 午餐 & 太妃糖",
        "nameEn": "Return Cart at Crescent Ave → Front Street Lunch & Taffy",
        "address": "625 → 306–315 Crescent Ave, Avalon, CA 90704",
        "lat": 33.3441,
        "lng": -118.32605,
        "legFromPrevZh": "下坡 5 分钟还车 → 平路步行 3 分钟开吃",
        "legFromPrevEn": "5 min drive to drop-off → 3 min flat walk to lunch",
        "summaryZh": "按时将高尔夫球车还回 Crescent Ave / Pebbly Beach Rd 租车场取回现金押金，迈出一步就是平坦的 Front Street 海滨步行街！接着直奔 Bluewater Avalon 或 The Lobster Trap 吃热乎海鲜午餐，去 Lloyd's 买现拉盐水太妃糖、Scoops 吃冰淇淋，最后 5 分钟平路回 Cabrillo Mole 搭接驳船，完美串联两条精华！",
        "summaryEn": "Drop off your cart, collect your cash deposit, and step straight onto flat pedestrian Front Street! Reward everyone with hot clam chowder or seafood at Bluewater Avalon or The Lobster Trap, grab saltwater taffy at Lloyd's and ice cream at Scoops, then take a breezy 5-minute stroll back to the tender pier.",
        "kidTipZh": "开完小小探险车肚子咕咕叫啦！去吃香脆炸鱼薯条，再奖励一根太妃糖或两球冰激凌！",
        "kidTipEn": "Adventure drivers earn a treat—crispy fish & chips by the harbor plus saltwater taffy or homemade ice cream!",
        "seniorTipZh": "租车场就在步行街起点，还车后完全无需折返绕路，吃完喝完慢悠悠走 5 分钟就能登船返程。",
        "seniorTipEn": "The drop-off lot connects directly to flat Front Street—dine, shop, and take a 5-minute level walk back to the tender dock.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=315+Crescent+Ave,+Avalon,+CA+90704",
        "websiteUrl": "https://www.lovecatalina.com/where-to-eat/catalina-island-restaurants/restaurant-operating-hours/"
      }
    ]
  },
  "localEats": [
    {
      "id": "bluewater-avalon",
      "category": "seafood",
      "categoryLabelZh": "海景正餐",
      "categoryLabelEn": "Waterfront Seafood",
      "emoji": "🐟",
      "nameZh": "Bluewater Avalon 蓝水海景海鲜餐厅",
      "nameEn": "Bluewater Avalon",
      "address": "306 Crescent Ave, Avalon, CA 90704",
      "lat": 33.344332,
      "lng": -118.326136,
      "tueDecStatusZh": "✅ 周二营业：11:00 AM – 8:00 PM（海湾水上露台景观极佳）",
      "tueDecStatusEn": "✅ Open Tue: 11:00 AM – 8:00 PM (Over-the-water bayfront patio)",
      "mustOrderZh": "新英格兰蛤蜊浓汤、当地鲜烤剑鱼/海鲈鱼、香脆炸鱼薯条、海鲜塔可",
      "mustOrderEn": "New England clam chowder, local grilled swordfish/sea bass, crispy fish & chips, fish tacos",
      "kidSeniorNoteZh": "有专属儿童餐单与画笔；坐落在海湾正上方视野绝美，室内温暖卡座对 60 岁长辈非常舒适。",
      "kidSeniorNoteEn": "Kid-friendly menu with Harbor views; cozy indoor tables and heated waterfront patio keep seniors warm.",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Bluewater+Avalon,+306+Crescent+Ave,+Avalon,+CA+90704",
      "websiteUrl": "https://www.bluewatergrill.com/location/catalina-island/"
    },
    {
      "id": "lobster-trap",
      "category": "seafood",
      "categoryLabelZh": "海景正餐",
      "categoryLabelEn": "Local Classic Seafood",
      "emoji": "🦞",
      "nameZh": "The Lobster Trap 龙虾笼老字号",
      "nameEn": "The Lobster Trap",
      "address": "128 Catalina Ave, Avalon, CA 90704",
      "lat": 33.342738,
      "lng": -118.325669,
      "tueDecStatusZh": "✅ 周二超稳妥：每周 7 天营业，7:00 AM – 10:00 PM（早午晚餐全时段！）",
      "tueDecStatusEn": "✅ Super Reliable Tue: Open 7 days, 7:00 AM – 10:00 PM (breakfast, lunch & dinner!)",
      "mustOrderZh": "本地鲜捕海鲜、奶油蛤蜊浓汤、烤鱼三明治、经典美式早午餐",
      "mustOrderEn": "Fresh local catch, creamy clam chowder, grilled fish sandwiches & hearty island breakfasts",
      "kidSeniorNoteZh": "从 Front Street 拐进 Catalina Ave 仅走 1 分钟平路；本地渔民与回头客最爱的暖心餐厅，菜品热乎不踩雷。",
      "kidSeniorNoteEn": "Just 1 flat minute off Crescent Ave—a beloved local staple with generous warm plates that never disappoint on winter Tuesdays.",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=The+Lobster+Trap,+128+Catalina+Ave,+Avalon,+CA+90704",
      "websiteUrl": "https://www.catalinalobstertrap.com/"
    },
    {
      "id": "el-galleon",
      "category": "seafood",
      "categoryLabelZh": "海景正餐",
      "categoryLabelEn": "Harborfront Dining",
      "emoji": "⚓",
      "nameZh": "El Galleon 帆船主题海滨餐厅",
      "nameEn": "El Galleon",
      "address": "411 Crescent Ave, Avalon, CA 90704",
      "lat": 33.3436,
      "lng": -118.325743,
      "tueDecStatusZh": "✅ 周二营业：11:00 AM – 8:00 PM（就在 Crescent Ave 海滨正街）",
      "tueDecStatusEn": "✅ Open Tue: 11:00 AM – 8:00 PM (Right on Crescent Ave waterfront)",
      "mustOrderZh": "经典海陆双拼、烤三文鱼、美式汉堡、海鲜意面与浓汤",
      "mustOrderEn": "Steak & seafood combos, grilled salmon, classic burgers, seafood pasta & chowder",
      "kidSeniorNoteZh": "木质复古大帆船装潢让 6 岁小朋友觉得像海盗船餐厅！位置宽敞不拥挤，长辈上下座很舒服。",
      "kidSeniorNoteEn": "Fun vintage nautical-ship interior that 6-year-olds adore, with spacious comfy booths right on Front Street.",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=El+Galleon,+411+Crescent+Ave,+Avalon,+CA+90704",
      "websiteUrl": "https://www.elgalleonrestaurant.com/"
    },
    {
      "id": "erics-on-the-pier",
      "category": "casual",
      "categoryLabelZh": "码头快餐",
      "categoryLabelEn": "Pier Casual Eats",
      "emoji": "🍔",
      "nameZh": "Eric's on the Pier 绿色栈桥小食亭",
      "nameEn": "Eric's on the Pier",
      "address": "#4 Green Pleasure Pier, Avalon, CA 90704",
      "lat": 33.343554,
      "lng": -118.325031,
      "tueDecStatusZh": "✅ 周二营业：9:00 AM – 10:00 PM（露天点餐快取，随买随吃）",
      "tueDecStatusEn": "✅ Open Tue: 9:00 AM – 10:00 PM (Quick counter service at the pier entrance)",
      "mustOrderZh": "酸面包碗蛤蜊浓汤、招牌美式/野牛汉堡、炸鱼薯条、早餐卷饼",
      "mustOrderEn": "Sourdough bread-bowl clam chowder, classic or buffalo burgers, fish & chips, breakfast burritos",
      "kidSeniorNoteZh": "不想坐大餐厅耗时间时的最佳平价热食！坐在栈桥旁露天海景桌边啃薯条边看海鸥游艇，性价比超高。",
      "kidSeniorNoteEn": "Fast, budget-friendly hot comfort food right at the foot of Green Pleasure Pier—grab a sunny harbor bench and enjoy!",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Eric%27s+on+the+Pier,+Green+Pleasure+Pier,+Avalon,+CA+90704",
      "websiteUrl": "https://www.lovecatalina.com/listing/erics-on-the-pier/23/"
    },
    {
      "id": "lloyds-of-avalon",
      "category": "sweet",
      "categoryLabelZh": "咖啡甜品",
      "categoryLabelEn": "Sweets & Taffy",
      "emoji": "🍬",
      "nameZh": "Lloyd's of Avalon 百年盐水太妃糖屋",
      "nameEn": "Lloyd's of Avalon Confectionery",
      "address": "315 Crescent Ave, Avalon, CA 90704",
      "lat": 33.34396,
      "lng": -118.326138,
      "tueDecStatusZh": "✅ 冬季平日白天开放（邮轮停靠日通常营业；季节时段略浮动，建议午前/午后前往）",
      "tueDecStatusEn": "✅ Seasonal weekday daytime hours (typically open on cruise ship Tuesdays; visit midday)",
      "mustOrderZh": "橱窗现拉彩虹盐水太妃糖、焦糖裹苹果、手工巧克力软糖（Fudge）、焦糖爆米花",
      "mustOrderEn": "Fresh-pulled saltwater taffy, caramel apples, creamy homemade fudge & gourmet popcorn",
      "kidSeniorNoteZh": "6 岁小朋友绝对走不动道的童话糖果屋！站在窗外免费看复古机器拉糖，选一小袋伴手礼带回船上慢慢吃。",
      "kidSeniorNoteEn": "Kids love pressing noses to the window to watch the 1940s taffy puller—grab a souvenir bag to share back onboard!",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Lloyd%27s+of+Avalon,+315+Crescent+Ave,+Avalon,+CA+90704",
      "websiteUrl": "https://www.lovecatalina.com/listing/lloyds-of-avalon/87/"
    },
    {
      "id": "catalina-coffee-cookie",
      "category": "sweet",
      "categoryLabelZh": "咖啡甜品",
      "categoryLabelEn": "Coffee & Bakery",
      "emoji": "🍪",
      "nameZh": "Catalina Coffee & Cookie Co. 现烤曲奇咖啡馆",
      "nameEn": "Catalina Coffee & Cookie Co.",
      "address": "205 Crescent Ave (Metropole Market Place), Avalon, CA 90704",
      "lat": 33.34433,
      "lng": -118.327053,
      "tueDecStatusZh": "✅ 周二营业：6:00 AM – 6:00 PM（早上登岛第一杯热咖啡超方便）",
      "tueDecStatusEn": "✅ Open Tue: 6:00 AM – 6:00 PM (Perfect warm coffee & pastry stop all day)",
      "mustOrderZh": "现烤巨型巧克力豆曲奇、温热肉桂卷、香草拿铁、儿童热巧克力",
      "mustOrderEn": "Warm giant chocolate-chip cookies, cinnamon rolls, espresso lattes & kids' hot chocolate",
      "kidSeniorNoteZh": "藏在 Metropole 避风阳光中庭里，60 岁长辈喝热拿铁/热茶歇脚、6 岁宝宝啃热曲奇喝热可可，全家都幸福！",
      "kidSeniorNoteEn": "Tucked in sunny, wind-sheltered Metropole courtyard—warm tea/latte for Grandma and warm cookies + hot cocoa for our 6-year-old!",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Catalina+Coffee+%26+Cookie+Co.,+205+Crescent+Ave,+Avalon,+CA+90704",
      "websiteUrl": "https://www.catcookieco.com/"
    },
    {
      "id": "scoops-catalina",
      "category": "sweet",
      "categoryLabelZh": "咖啡甜品",
      "categoryLabelEn": "Homemade Ice Cream",
      "emoji": "🍦",
      "nameZh": "Scoops Homemade Ice Cream 手工冰淇淋屋",
      "nameEn": "Scoops Homemade Ice Cream",
      "address": "505 Crescent Ave, Avalon, CA 90704",
      "lat": 33.34313,
      "lng": -118.325182,
      "tueDecStatusZh": "✅ 周二营业：约 8:00 AM – 8:00 PM（冬季时段略有微调，就在回码头顺路处）",
      "tueDecStatusEn": "✅ Open Tue: ~8:00 AM – 8:00 PM (seasonal hours; right on the walk back to the pier)",
      "mustOrderZh": "现烤脆皮华夫筒手工冰淇淋、意大利手工 Gelato、清爽水果雪芭（Sorbet）",
      "mustOrderEn": "Fresh-baked waffle cone homemade ice cream, Italian gelato & refreshing fruit sorbets",
      "kidSeniorNoteZh": "就在 Crescent Ave 靠近码头与租车场一侧，回船前买一球现烤蛋筒冰淇淋当卡塔利娜岛甜蜜收尾最完美！",
      "kidSeniorNoteEn": "Conveniently located near the Cartopia/pier end of Crescent Ave—the sweetest finale before strolling back to the tender boat!",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Scoops+Homemade+Ice+Cream,+505+Crescent+Ave,+Avalon,+CA+90704",
      "websiteUrl": "https://scoopscatalina.com/"
    }
  ]
};

/* ==========================================================================
   卡塔利娜岛双路线互动地图 · Catalina Island Walk & Golf Cart Route Map
   Offline-safe & file:// compatible interactive bilingual app (zero fetch).
   Shares localStorage language preference with index.html.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_LANG_KEY = 'ovation_mexico_lang_v1';

  const state = {
    langMode: loadLangMode(),
    mapTab: 'leaflet',
    layer: 'all',
    eatFilter: 'all',
    selectedSvgId: 'walk-1-mole',
  };

  let toastTimer = null;
  let leafletMap = null;
  let leafletReady = false;
  const layerGroups = {
    walk: null,
    golfcart: null,
    eats: null,
  };
  const markerById = new Map();

  // Coordinates on the 960x540 storybook SVG canvas for Avalon Bay & Hills
  const SVG_NODE_POS = {
    'walk-1-mole': { x: 765, y: 230, labelX: 770, labelY: 204, anchor: 'middle' },
    'walk-2-pier': { x: 585, y: 235, labelX: 585, labelY: 208, anchor: 'middle' },
    'walk-3-lloyds': { x: 482, y: 262, labelX: 486, labelY: 296, anchor: 'middle' },
    'walk-4-lunch': { x: 405, y: 218, labelX: 405, labelY: 190, anchor: 'middle' },
    'walk-5-metropole': { x: 305, y: 238, labelX: 292, labelY: 274, anchor: 'middle' },
    'walk-6-casino': { x: 255, y: 122, labelX: 255, labelY: 94, anchor: 'middle' },
    'cart-1-pickup': { x: 695, y: 288, labelX: 705, labelY: 320, anchor: 'middle' },
    'cart-2-buenavista': { x: 830, y: 360, labelX: 830, labelY: 394, anchor: 'middle' },
    'cart-3-wrigley': { x: 470, y: 468, labelX: 470, labelY: 502, anchor: 'middle' },
    'cart-4-chimes': { x: 160, y: 235, labelX: 160, labelY: 206, anchor: 'middle' },
    'cart-5-return-lunch': { x: 525, y: 328, labelX: 525, labelY: 362, anchor: 'middle' },
  };

  /* ------------------------------------------------------------------------
     Storage & Helpers
     ------------------------------------------------------------------------ */
  function loadLangMode() {
    try {
      const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === 'bilingual' || saved === 'zh' || saved === 'en') {
        return saved;
      }
    } catch {
      // Fallback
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

  function esc(str) {
    return String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function formatText(str) {
    return esc(str).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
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

  function announce(msg) {
    const el = document.getElementById('live-announcer');
    if (!el) return;
    el.textContent = '';
    window.setTimeout(() => {
      el.textContent = msg;
    }, 30);
  }

  function showToast(zh, en) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    if (state.langMode === 'zh') toast.textContent = zh;
    else if (state.langMode === 'en') toast.textContent = en;
    else toast.textContent = `${zh} · ${en}`;
    toast.classList.add('toast--visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('toast--visible');
    }, 2400);
  }

  function applyLangMode(mode, shouldAnnounce = false) {
    state.langMode = mode;
    document.documentElement.dataset.langMode = mode;
    document.documentElement.lang = mode === 'en' ? 'en' : 'zh-CN';
    saveLangMode(mode);

    document.querySelectorAll('[data-lang-choice]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.langChoice === mode));
    });

    renderSvgMap();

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

  function getAllNodesById() {
    const map = new Map();
    CATALINA_DATA.planWalk.stops.forEach((s) => map.set(s.id, { type: 'walk', data: s }));
    CATALINA_DATA.planGolfCart.stops.forEach((s) => map.set(s.id, { type: 'golfcart', data: s }));
    CATALINA_DATA.localEats.forEach((e) => map.set(e.id, { type: 'eats', data: e }));
    return map;
  }

  /* ------------------------------------------------------------------------
     Hero Actions & Side-by-Side Comparison
     ------------------------------------------------------------------------ */
  function renderHeroAndComparison() {
    const heroActions = document.getElementById('hero-gmaps-actions');
    if (heroActions) {
      heroActions.innerHTML = `
        <a
          href="${esc(CATALINA_DATA.planWalk.googleMapsRouteUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-gmaps"
        >
          <span aria-hidden="true">🧭</span>
          ${biStack('在 Google Maps 打开步行全程路线', 'Open Walking Route in Google Maps')}
          <span aria-hidden="true">↗</span>
        </a>
        <a
          href="${esc(CATALINA_DATA.planGolfCart.googleMapsRouteUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-gmaps--cart"
        >
          <span aria-hidden="true">⛳</span>
          ${biStack('在 Google Maps 打开高尔夫球车路线', 'Open Golf Cart Scenic Loop in Google Maps')}
          <span aria-hidden="true">↗</span>
        </a>
      `;
    }

    const hintEl = document.getElementById('compare-hint');
    if (hintEl) {
      hintEl.innerHTML = `
        <span class="t-zh">${formatText(CATALINA_DATA.comparison.hintZh)}</span>
        <span class="t-en" lang="en">${formatText(CATALINA_DATA.comparison.hintEn)}</span>
      `;
    }

    const grid = document.getElementById('cm-compare-grid');
    if (!grid) return;

    grid.innerHTML = CATALINA_DATA.comparison.plans
      .map((plan) => {
        const isCart = plan.id === 'plan-golfcart';
        const routeUrl = isCart
          ? CATALINA_DATA.planGolfCart.googleMapsRouteUrl
          : CATALINA_DATA.planWalk.googleMapsRouteUrl;
        return `
          <article class="cm-plan-card ${isCart ? 'cm-plan-card--cart' : ''}">
            <div class="cm-plan-card-head">
              <span class="cm-plan-pill">
                <span aria-hidden="true">${esc(plan.emoji)}</span>
                ${biInline(plan.badgeZh, plan.badgeEn, ' · ')}
              </span>
            </div>
            <h2>${biBlock(plan.titleZh, plan.titleEn)}</h2>
            <div class="cm-plan-metrics">
              <span class="spec-chip"><span aria-hidden="true">⏱️</span> ${biInline(plan.durationZh, plan.durationEn, ' / ')}</span>
              <span class="spec-chip"><span aria-hidden="true">📏</span> ${biInline(plan.distanceZh, plan.distanceEn, ' / ')}</span>
              <span class="spec-chip"><span aria-hidden="true">💰</span> ${biInline(plan.costZh, plan.costEn, ' / ')}</span>
            </div>
            <div class="family-notes-mini">
              <p class="family-note-line family-note-line--kid">
                <strong><span aria-hidden="true">👧</span> ${biInline('6岁宝贝亮点：', '6yo Highlight:', ' ')}</strong>
                ${biBlock(plan.kidHighlightZh, plan.kidHighlightEn)}
              </p>
              <p class="family-note-line">
                <strong><span aria-hidden="true">👵</span> ${biInline('60岁长辈体验：', '60yo Comfort:', ' ')}</strong>
                ${biBlock(plan.seniorHighlightZh, plan.seniorHighlightEn)}
              </p>
            </div>
            <div class="cm-plan-actions">
              <a href="${esc(plan.anchor)}" class="btn btn-outline">
                ${biInline('查看分步路线 ↓', 'See Step-by-Step ↓', ' / ')}
              </a>
              <a
                href="${esc(routeUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn ${isCart ? 'btn-gmaps--cart' : 'btn-gmaps'}"
              >
                <span aria-hidden="true">📍</span>
                ${biInline('Google Maps 全程导航 ↗', 'Google Maps Route ↗', ' / ')}
              </a>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     Step-by-Step Route Flowcharts (Plan A Walk & Plan B Golf Cart)
     ------------------------------------------------------------------------ */
  function renderStopCards(listEl, stops, isCart) {
    if (!listEl) return;
    listEl.innerHTML = stops
      .map((stop) => {
        const websiteBtn = stop.websiteUrl
          ? `
            <a
              href="${esc(stop.websiteUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="ext-link-btn"
            >
              ${biStack('官方信息 / 介绍', 'Official Info')}
              <span class="ext-link-arrow" aria-hidden="true">↗</span>
            </a>
          `
          : '';

        return `
          <li class="cm-stop-card ${isCart ? 'cm-stop-card--cart' : ''}" id="${esc(stop.id)}">
            <div class="cm-stop-badge" aria-hidden="true">${esc(stop.code)}</div>
            <div class="cm-stop-content">
              <div class="cm-stop-top">
                <h3 class="cm-stop-title">${biBlock(stop.nameZh, stop.nameEn)}</h3>
                <span class="cm-stop-leg">${biInline(stop.legFromPrevZh, stop.legFromPrevEn, ' · ')}</span>
              </div>
              <p class="cm-stop-addr"><span aria-hidden="true">📍</span> ${esc(stop.address)}</p>
              <p class="card-summary">${biBlock(stop.summaryZh, stop.summaryEn, true)}</p>
              <div class="family-notes-mini">
                <p class="family-note-line family-note-line--kid">
                  <strong><span aria-hidden="true">👧</span> ${biInline('宝贝贴士：', 'Kid Tip:', ' ')}</strong>
                  ${biBlock(stop.kidTipZh, stop.kidTipEn)}
                </p>
                <p class="family-note-line">
                  <strong><span aria-hidden="true">👵</span> ${biInline('长辈贴士：', 'Senior Tip:', ' ')}</strong>
                  ${biBlock(stop.seniorTipZh, stop.seniorTipEn)}
                </p>
              </div>
              <div class="cm-stop-actions">
                <a
                  href="${esc(stop.googleMapsUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="ext-link-btn ext-link-btn--internal"
                >
                  <span aria-hidden="true">📍</span>
                  ${biStack('Google Maps 导航', 'Open in Google Maps')}
                  <span class="ext-link-arrow" aria-hidden="true">↗</span>
                </a>
                ${websiteBtn}
                <button
                  type="button"
                  class="cm-focus-map-btn"
                  data-focus-pin="${esc(stop.id)}"
                >
                  <span aria-hidden="true">🗺️</span>
                  ${biInline('在地图上查看', 'Show on Map', ' / ')}
                  <span class="visually-hidden">：${esc(stop.nameZh)} ${esc(stop.nameEn)}</span>
                </button>
              </div>
            </div>
          </li>
        `;
      })
      .join('');
  }

  function renderPlanSections() {
    const walkTitle = document.getElementById('walk-section-title');
    const walkTagline = document.getElementById('walk-section-tagline');
    const walkCta = document.getElementById('walk-route-cta');
    if (walkTitle) {
      walkTitle.innerHTML = `<span class="t-zh">${esc(CATALINA_DATA.planWalk.titleZh)}</span><span class="t-en" lang="en">${esc(CATALINA_DATA.planWalk.titleEn)}</span>`;
    }
    if (walkTagline) {
      walkTagline.innerHTML = `<span class="t-zh">${formatText(CATALINA_DATA.planWalk.taglineZh)}</span><span class="t-en" lang="en">${formatText(CATALINA_DATA.planWalk.taglineEn)}</span>`;
    }
    if (walkCta) {
      walkCta.innerHTML = `
        <a
          href="${esc(CATALINA_DATA.planWalk.googleMapsRouteUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-gmaps"
        >
          <span aria-hidden="true">🧭</span>
          ${biInline('Google Maps 一键开启 6 站步行导航 ↗', 'Launch 6-Stop Walking Route in Google Maps ↗', ' / ')}
        </a>
      `;
    }
    renderStopCards(document.getElementById('walk-stops-list'), CATALINA_DATA.planWalk.stops, false);

    const cartTitle = document.getElementById('cart-section-title');
    const cartTagline = document.getElementById('cart-section-tagline');
    const cartCta = document.getElementById('cart-route-cta');
    if (cartTitle) {
      cartTitle.innerHTML = `<span class="t-zh">${esc(CATALINA_DATA.planGolfCart.titleZh)}</span><span class="t-en" lang="en">${esc(CATALINA_DATA.planGolfCart.titleEn)}</span>`;
    }
    if (cartTagline) {
      cartTagline.innerHTML = `<span class="t-zh">${formatText(CATALINA_DATA.planGolfCart.taglineZh)}</span><span class="t-en" lang="en">${formatText(CATALINA_DATA.planGolfCart.taglineEn)}</span>`;
    }
    if (cartCta) {
      cartCta.innerHTML = `
        <a
          href="${esc(CATALINA_DATA.planGolfCart.googleMapsRouteUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-gmaps--cart"
        >
          <span aria-hidden="true">⛳</span>
          ${biInline('Google Maps 一键开启高尔夫球车环线导航 ↗', 'Launch Golf Cart Scenic Loop in Google Maps ↗', ' / ')}
        </a>
      `;
    }

    const rulesBox = document.getElementById('cart-rules-box');
    const rules = CATALINA_DATA.planGolfCart.rentalRules;
    if (rulesBox && rules) {
      const lotsHtml = (rules.lots || [])
        .map(
          (lot) => `
            <li class="cm-rule-item">
              <strong><span aria-hidden="true">⛳</span> ${biBlock(lot.nameZh, lot.nameEn)}</strong>
              <span style="font-size:0.8rem;color:var(--ink-muted);">📍 ${esc(lot.address)}</span>
              <span>${biBlock(lot.noteZh, lot.noteEn)}</span>
              <div class="cm-stop-actions">
                <a href="${esc(lot.googleMapsUrl)}" target="_blank" rel="noopener noreferrer" class="ext-link-btn">
                  ${biStack('Google Maps 定位', 'Google Maps')}
                  <span aria-hidden="true">↗</span>
                </a>
                <a href="${esc(lot.url)}" target="_blank" rel="noopener noreferrer" class="ext-link-btn">
                  ${biStack('租车行官网/详情', 'Rental Details')}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </li>
          `
        )
        .join('');

      rulesBox.innerHTML = `
        <h3><span aria-hidden="true">📋</span> ${biInline(rules.titleZh, rules.titleEn, ' · ')}</h3>
        <ul class="cm-rules-grid" role="list">
          <li class="cm-rule-item">
            <strong><span aria-hidden="true">💵</span> ${biInline('租金与时长', 'Rate & Max Time', ' · ')}</strong>
            ${biBlock(rules.rateZh, rules.rateEn)}
          </li>
          <li class="cm-rule-item">
            <strong><span aria-hidden="true">🪙</span> ${biInline('现金押金', 'Refundable Cash Deposit', ' · ')}</strong>
            ${biBlock(rules.depositZh, rules.depositEn)}
          </li>
          <li class="cm-rule-item">
            <strong><span aria-hidden="true">🪪</span> ${biInline('驾驶人资格', 'Driver Requirements', ' · ')}</strong>
            ${biBlock(rules.driverZh, rules.driverEn)}
          </li>
          <li class="cm-rule-item">
            <strong><span aria-hidden="true">👧</span> ${biInline('儿童安全座椅法规', 'CA Child Car Seat Law', ' · ')}</strong>
            ${biBlock(rules.childSeatZh, rules.childSeatEn)}
          </li>
        </ul>
        <ul class="cm-rules-grid" role="list">${lotsHtml}</ul>
      `;
    }

    renderStopCards(document.getElementById('cart-stops-list'), CATALINA_DATA.planGolfCart.stops, true);
  }

  /* ------------------------------------------------------------------------
     Local Eats & Sweets Guide (Filterable by Category)
     ------------------------------------------------------------------------ */
  function renderLocalEats() {
    const grid = document.getElementById('local-eats-grid');
    if (!grid) return;

    const allEats = CATALINA_DATA.localEats;
    const counts = {
      all: allEats.length,
      seafood: allEats.filter((e) => e.category === 'seafood').length,
      casual: allEats.filter((e) => e.category === 'casual').length,
      sweet: allEats.filter((e) => e.category === 'sweet').length,
    };
    Object.entries(counts).forEach(([k, v]) => {
      const el = document.querySelector(`[data-eat-count="${k}"]`);
      if (el) el.textContent = String(v);
    });

    const filtered = state.eatFilter === 'all'
      ? allEats
      : allEats.filter((e) => e.category === state.eatFilter);

    grid.innerHTML = filtered
      .map((eat) => {
        const catCls = `cm-eat-cat cm-eat-cat--${esc(eat.category)}`;
        const websiteBtn = eat.websiteUrl
          ? `
            <a
              href="${esc(eat.websiteUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="ext-link-btn"
            >
              ${biStack('官网 / 菜单详情', 'Official Site / Info')}
              <span class="ext-link-arrow" aria-hidden="true">↗</span>
            </a>
          `
          : '';
        return `
          <article class="cm-eat-card" id="eat-${esc(eat.id)}">
            <div class="cm-eat-head">
              <h3 class="cm-eat-title"><span aria-hidden="true">${esc(eat.emoji)}</span> ${biBlock(eat.nameZh, eat.nameEn)}</h3>
              <span class="${catCls}">${biInline(eat.categoryLabelZh, eat.categoryLabelEn, ' · ')}</span>
            </div>
            <p class="cm-stop-addr"><span aria-hidden="true">📍</span> ${esc(eat.address)}</p>
            <div class="availability-banner" style="padding:0.55rem 0.78rem;">
              <p>${biBlock(eat.tueDecStatusZh, eat.tueDecStatusEn)}</p>
            </div>
            <p class="card-summary">
              <strong><span aria-hidden="true">⭐</span> ${biInline('招牌必点：', 'Must-Order:', ' ')}</strong>
              ${biBlock(eat.mustOrderZh, eat.mustOrderEn)}
            </p>
            <div class="family-notes-mini">
              <p class="family-note-line">
                <strong><span aria-hidden="true">👨‍👩‍👧‍👵</span> ${biInline('亲子 & 长辈贴士：', 'Family Tip:', ' ')}</strong>
                ${biBlock(eat.kidSeniorNoteZh, eat.kidSeniorNoteEn)}
              </p>
            </div>
            <div class="cm-stop-actions" style="margin-block-start:auto;">
              <a
                href="${esc(eat.googleMapsUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="ext-link-btn ext-link-btn--internal"
              >
                <span aria-hidden="true">📍</span>
                ${biStack('Google Maps 导航', 'Google Maps')}
                <span class="ext-link-arrow" aria-hidden="true">↗</span>
              </a>
              ${websiteBtn}
              <button
                type="button"
                class="cm-focus-map-btn"
                data-focus-pin="${esc(eat.id)}"
              >
                <span aria-hidden="true">🗺️</span>
                ${biInline('在地图上查看', 'Show on Map', ' / ')}
                <span class="visually-hidden">：${esc(eat.nameZh)}</span>
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    const winterBox = document.getElementById('winter-note-box');
    if (winterBox) {
      winterBox.innerHTML = `
        <h3><span aria-hidden="true">❄️</span> ${biInline('12月周二登岛餐饮与支付提醒', 'December Tuesday Island Dining & Cash Tips', ' · ')}</h3>
        <p>${biBlock(CATALINA_DATA.meta.winterNoteZh, CATALINA_DATA.meta.winterNoteEn, true)}</p>
        <div style="margin-block-start:0.45rem;">
          <a
            href="${esc(CATALINA_DATA.meta.diningGuideUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="ext-link-btn"
          >
            ${biStack('Love Catalina 官方实时餐厅营业表', 'Love Catalina Official Restaurant Hours')}
            <span class="ext-link-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      `;
    }
  }

  /* ------------------------------------------------------------------------
     Illustrated Offline Bilingual Storybook SVG Route Map
     ------------------------------------------------------------------------ */
  function renderSvgMap() {
    const container = document.getElementById('svg-map-container');
    if (!container) return;

    const showWalk = state.layer === 'all' || state.layer === 'walk' || state.layer === 'eats';
    const showCart = state.layer === 'all' || state.layer === 'golfcart';

    const walkNodesSvg = CATALINA_DATA.planWalk.stops
      .map((s) => {
        const p = SVG_NODE_POS[s.id];
        if (!p) return '';
        const selected = state.selectedSvgId === s.id;
        return `
          <g
            class="cm-svg-node"
            data-svg-node="${esc(s.id)}"
            tabindex="0"
            role="button"
            aria-label="${esc(s.code)} ${esc(s.nameZh)} ${esc(s.nameEn)}"
            opacity="${showWalk ? '1' : '0.25'}"
          >
            <circle cx="${p.x}" cy="${p.y}" r="${selected ? 21 : 17}" fill="#0f766e" stroke="${selected ? '#ffd166' : '#ffffff'}" stroke-width="${selected ? 4 : 3}" />
            <text x="${p.x}" y="${p.y + 5}" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800" font-family="Fredoka, sans-serif">${esc(s.code)}</text>
            <rect x="${p.labelX - 72}" y="${p.labelY - 14}" width="144" height="22" rx="11" fill="#ffffff" fill-opacity="0.92" stroke="#99e5da" stroke-width="1.2" />
            <text x="${p.labelX}" y="${p.labelY + 1}" text-anchor="${p.anchor}" fill="#1e3a5f" font-size="10.5" font-weight="700" font-family="Noto Sans SC, sans-serif">${esc(shortSvgLabel(s.id))}</text>
          </g>
        `;
      })
      .join('');

    const cartNodesSvg = CATALINA_DATA.planGolfCart.stops
      .map((s) => {
        const p = SVG_NODE_POS[s.id];
        if (!p) return '';
        const selected = state.selectedSvgId === s.id;
        return `
          <g
            class="cm-svg-node"
            data-svg-node="${esc(s.id)}"
            tabindex="0"
            role="button"
            aria-label="${esc(s.code)} ${esc(s.nameZh)} ${esc(s.nameEn)}"
            opacity="${showCart ? '1' : '0.25'}"
          >
            <circle cx="${p.x}" cy="${p.y}" r="${selected ? 21 : 17}" fill="#ea580c" stroke="${selected ? '#ffd166' : '#ffffff'}" stroke-width="${selected ? 4 : 3}" />
            <text x="${p.x}" y="${p.y + 5}" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800" font-family="Fredoka, sans-serif">${esc(s.code)}</text>
            <rect x="${p.labelX - 78}" y="${p.labelY - 14}" width="156" height="22" rx="11" fill="#fffaf0" fill-opacity="0.94" stroke="#fdba74" stroke-width="1.2" />
            <text x="${p.labelX}" y="${p.labelY + 1}" text-anchor="${p.anchor}" fill="#7c2d12" font-size="10.5" font-weight="700" font-family="Noto Sans SC, sans-serif">${esc(shortSvgLabel(s.id))}</text>
          </g>
        `;
      })
      .join('');

    container.innerHTML = `
      <svg class="cm-svg-map" viewBox="0 0 960 540" role="img" aria-label="卡塔利娜岛阿瓦隆双路线绘本示意图 Illustrated Catalina Avalon Bay Walk and Golf Cart Route Map">
        <defs>
          <linearGradient id="oceanGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#bae6fd" />
            <stop offset="55%" stop-color="#7dd3fc" />
            <stop offset="100%" stop-color="#5eead4" />
          </linearGradient>
          <linearGradient id="hillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fef3c7" />
            <stop offset="45%" stop-color="#dcfce7" />
            <stop offset="100%" stop-color="#bbf7d0" />
          </linearGradient>
        </defs>

        <!-- Ocean Background -->
        <rect x="0" y="0" width="960" height="540" fill="url(#oceanGrad)" />
        <!-- Gentle decorative ocean waves -->
        <path d="M510,58 Q540,48 570,58 T630,58 T690,58" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.55" />
        <path d="M620,136 Q650,126 680,136 T740,136 T800,136" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.55" />
        <path d="M350,82 Q380,72 410,82 T470,82" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.5" />

        <!-- Avalon Island Coastline & Hills -->
        <path d="M0,155 Q120,125 225,112 Q285,108 292,155 Q315,215 435,235 Q560,248 675,244 Q770,238 845,258 L960,295 L960,540 L0,540 Z" fill="url(#hillGrad)" stroke="#f6c453" stroke-width="6" />
        <!-- Inner green canyon shading -->
        <path d="M220,380 Q460,330 760,410 L760,540 L220,540 Z" fill="#86efac" opacity="0.32" />

        <!-- Cruise Ship offshore (Ovation of the Seas) -->
        <g transform="translate(705, 58)">
          <rect x="18" y="14" width="114" height="22" rx="8" fill="#ffffff" stroke="#1e3a5f" stroke-width="2.2" />
          <rect x="34" y="3" width="76" height="13" rx="5" fill="#e0f2fe" stroke="#1e3a5f" stroke-width="2" />
          <path d="M8,36 L142,36 L130,50 L20,50 Z" fill="#0369a1" />
          <circle cx="46" cy="24" r="3" fill="#0ea5e9" />
          <circle cx="64" cy="24" r="3" fill="#0ea5e9" />
          <circle cx="82" cy="24" r="3" fill="#0ea5e9" />
          <circle cx="100" cy="24" r="3" fill="#0ea5e9" />
          <text x="75" y="67" text-anchor="middle" fill="#0c4a6e" font-size="11" font-weight="800" font-family="Noto Sans SC, sans-serif">🚢 海洋赞礼号 Ovation</text>
        </g>

        <!-- Tender boat dotted line from Ship to Cabrillo Mole -->
        <path d="M775,126 Q792,175 768,215" fill="none" stroke="#0369a1" stroke-width="2.5" stroke-dasharray="5 5" />
        <text x="844" y="172" text-anchor="middle" fill="#0c4a6e" font-size="10.5" font-weight="700" font-family="Noto Sans SC, sans-serif">🚤 Tender 10m</text>

        <!-- Green Pleasure Pier jutting into bay -->
        <path d="M585,244 L585,180" stroke="#15803d" stroke-width="9" stroke-linecap="round" />
        <text x="585" y="168" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="800" font-family="Noto Sans SC, sans-serif">🐠 橙色鱼 Garibaldi</text>

        <!-- Catalina Casino rotunda silhouette -->
        <circle cx="255" cy="122" r="28" fill="#fff7ed" stroke="#ea580c" stroke-width="2.5" opacity="0.65" />

        <!-- Bay Title Watermark -->
        <text x="455" y="138" text-anchor="middle" fill="#0369a1" font-size="17" font-weight="800" opacity="0.72" font-family="Fredoka, Noto Sans SC, sans-serif">Avalon Bay · 阿瓦隆湾</text>
        <text x="470" y="420" text-anchor="middle" fill="#166534" font-size="13" font-weight="700" opacity="0.7" font-family="Fredoka, Noto Sans SC, sans-serif">🌵 Avalon Canyon · 植物园峡谷</text>

        <!-- Plan A: Solid Teal Flat Waterfront Walk Route -->
        <path
          d="M765,230 Q675,242 585,235 Q532,254 482,262 Q445,236 405,218 Q355,228 305,238 Q278,185 255,122"
          fill="none"
          stroke="#0f766e"
          stroke-width="5.5"
          stroke-linecap="round"
          opacity="${showWalk ? '0.92' : '0.2'}"
        />

        <!-- Plan B: Dashed Coral-Orange 2-Hr Golf Cart Hillside Loop -->
        <path
          d="M765,230 L695,288 Q772,310 830,360 Q730,455 470,468 Q250,445 160,235 Q290,305 525,328 Q615,315 695,288"
          fill="none"
          stroke="#ea580c"
          stroke-width="4.5"
          stroke-dasharray="10 7"
          stroke-linecap="round"
          opacity="${showCart ? '0.9' : '0.2'}"
        />

        <!-- Clickable Stop Nodes -->
        ${walkNodesSvg}
        ${cartNodesSvg}
      </svg>
    `;

    renderSvgInspector(state.selectedSvgId);
  }

  function shortSvgLabel(stopId) {
    const labels = {
      'walk-1-mole': { bilingual: 'W1 接驳码头 Mole', zh: 'W1 接驳船码头', en: 'W1 Cabrillo Mole' },
      'walk-2-pier': { bilingual: 'W2 绿栈桥 Pier', zh: 'W2 绿栈桥看鱼', en: 'W2 Pleasure Pier' },
      'walk-3-lloyds': { bilingual: 'W3 糖果屋 Lloyd\'s', zh: 'W3 百年糖果屋', en: 'W3 Lloyd\'s Taffy' },
      'walk-4-lunch': { bilingual: 'W4 海景午餐 Lunch', zh: 'W4 海景午餐区', en: 'W4 Front St Lunch' },
      'walk-5-metropole': { bilingual: 'W5 曲奇 Metropole', zh: 'W5 曲奇咖啡广场', en: 'W5 Metropole Plaza' },
      'walk-6-casino': { bilingual: 'W6 复古剧院 Casino', zh: 'W6 复古圆顶剧院', en: 'W6 Catalina Casino' },
      'cart-1-pickup': { bilingual: 'G1 租车场 Lots', zh: 'G1 球车租车点', en: 'G1 Cart Rental Lots' },
      'cart-2-buenavista': { bilingual: 'G2 邮轮全景 View', zh: 'G2 邮轮全景台', en: 'G2 Buena Vista Pt' },
      'cart-3-wrigley': { bilingual: 'G3 植物园 Wrigley', zh: 'G3 植物园峡谷', en: 'G3 Wrigley Canyon' },
      'cart-4-chimes': { bilingual: 'G4 钟楼 Chimes', zh: 'G4 百年钟楼', en: 'G4 Chimes Tower' },
      'cart-5-return-lunch': { bilingual: 'G5 还车开吃 Lunch', zh: 'G5 还车吃海鲜', en: 'G5 Drop-Off & Eat' },
    };
    const item = labels[stopId];
    if (!item) return stopId;
    return item[state.langMode] || item.bilingual;
  }

  function renderSvgInspector(nodeId) {
    const el = document.getElementById('svg-inspector');
    if (!el) return;
    const allNodes = getAllNodesById();
    const entry = allNodes.get(nodeId) || allNodes.get('walk-1-mole');
    if (!entry) return;
    const item = entry.data;
    const titleZh = item.code ? `${item.code} · ${item.nameZh}` : `${item.emoji} ${item.nameZh}`;
    const titleEn = item.code ? `${item.code} · ${item.nameEn}` : item.nameEn;
    const descZh = item.summaryZh || item.tueDecStatusZh || '';
    const descEn = item.summaryEn || item.tueDecStatusEn || '';

    el.innerHTML = `
      <div class="cm-svg-inspector-body">
        <h3 class="cm-svg-inspector-title">${biBlock(titleZh, titleEn)}</h3>
        <p class="cm-stop-addr" style="margin:0;">📍 ${esc(item.address)}</p>
        <p class="cm-svg-inspector-desc">${biBlock(descZh, descEn, true)}</p>
      </div>
      <div class="cm-stop-actions">
        <a
          href="${esc(item.googleMapsUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-gmaps"
        >
          <span aria-hidden="true">📍</span>
          ${biInline('Google Maps 导航 ↗', 'Open in Google Maps ↗', ' / ')}
        </a>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Live Leaflet Interactive OpenStreetMap
     ------------------------------------------------------------------------ */
  function buildPopupHtml(titleZh, titleEn, addr, noteZh, noteEn, gmapsUrl) {
    return `
      <div class="cm-popup">
        <h3 class="cm-popup-title">${biBlock(titleZh, titleEn)}</h3>
        <p class="cm-popup-note">📍 ${esc(addr)}</p>
        <p class="cm-popup-note">${biBlock(noteZh, noteEn)}</p>
        <a href="${esc(gmapsUrl)}" target="_blank" rel="noopener noreferrer" class="cm-popup-link">
          📍 ${biInline('Google Maps 导航', 'Google Maps', ' / ')} ↗
        </a>
      </div>
    `;
  }

  function initLeafletMap() {
    const mapEl = document.getElementById('leaflet-map');
    const noticeEl = document.getElementById('map-fallback-notice');
    if (!mapEl) return;

    if (typeof window.L === 'undefined') {
      leafletReady = false;
      if (noticeEl) {
        noticeEl.hidden = false;
        noticeEl.innerHTML = biBlock(
          '当前处于离线模式或地图组件未加载，已自动为您切换至可 100% 离线使用的「绘本路线示意图」（所有 Google Maps 导航按钮联网后均可直接使用）。',
          'Offline mode or map library unavailable—automatically switched to our 100% offline Illustrated Storybook SVG Map (all Google Maps buttons work once online).'
        );
      }
      switchMapTab('svg');
      return;
    }

    try {
      const L = window.L;
      const c = CATALINA_DATA.meta.mapCenter;
      leafletMap = L.map(mapEl, { scrollWheelZoom: false }).setView([c.lat, c.lng], c.zoom);

      const tileLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors',
      });

      let tileErrorCount = 0;
      tileLayer.on('tileerror', () => {
        tileErrorCount += 1;
        if (tileErrorCount >= 4 && noticeEl && noticeEl.hidden) {
          noticeEl.hidden = false;
          noticeEl.innerHTML = biBlock(
            '街景地图瓦片当前加载较慢（离线/弱网环境），您可随时点击上方「🎨 绘本路线示意图」查看离线版完整路线！',
            'Map tiles are slow or unavailable offline—tap "Illustrated Storybook SVG Map" above anytime for our 100% offline route diagram!'
          );
        }
      });
      tileLayer.addTo(leafletMap);

      // Layer 1: Walking Route (Teal)
      const walkGroup = L.layerGroup();
      L.polyline(CATALINA_DATA.planWalk.polyline, {
        color: '#0f766e',
        weight: 5,
        opacity: 0.9,
      }).addTo(walkGroup);

      CATALINA_DATA.planWalk.stops.forEach((s) => {
        const icon = L.divIcon({
          className: 'cm-pin-icon',
          html: `<div class="cm-pin-badge cm-pin-badge--walk">${esc(s.code)}</div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16],
          popupAnchor: [0, -16],
        });
        const marker = L.marker([s.lat, s.lng], { icon })
          .bindPopup(buildPopupHtml(`${s.code} · ${s.nameZh}`, `${s.code} · ${s.nameEn}`, s.address, s.legFromPrevZh, s.legFromPrevEn, s.googleMapsUrl));
        marker.addTo(walkGroup);
        markerById.set(s.id, { marker, layer: 'walk', lat: s.lat, lng: s.lng });
      });

      // Layer 2: Golf Cart Scenic Loop (Coral-Orange Dashed)
      const cartGroup = L.layerGroup();
      L.polyline(CATALINA_DATA.planGolfCart.polyline, {
        color: '#ea580c',
        weight: 4.5,
        opacity: 0.9,
        dashArray: '10 7',
      }).addTo(cartGroup);

      CATALINA_DATA.planGolfCart.stops.forEach((s) => {
        const icon = L.divIcon({
          className: 'cm-pin-icon',
          html: `<div class="cm-pin-badge cm-pin-badge--cart">${esc(s.code)}</div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16],
          popupAnchor: [0, -16],
        });
        const marker = L.marker([s.lat, s.lng], { icon })
          .bindPopup(buildPopupHtml(`${s.code} · ${s.nameZh}`, `${s.code} · ${s.nameEn}`, s.address, s.legFromPrevZh, s.legFromPrevEn, s.googleMapsUrl));
        marker.addTo(cartGroup);
        markerById.set(s.id, { marker, layer: 'golfcart', lat: s.lat, lng: s.lng });
      });

      // Layer 3: Local Eats & Sweets (Rose Emoji Pins)
      const eatsGroup = L.layerGroup();
      CATALINA_DATA.localEats.forEach((e) => {
        const icon = L.divIcon({
          className: 'cm-pin-icon',
          html: `<div class="cm-pin-badge cm-pin-badge--eat">${esc(e.emoji)}</div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16],
          popupAnchor: [0, -16],
        });
        const marker = L.marker([e.lat, e.lng], { icon })
          .bindPopup(buildPopupHtml(`${e.emoji} ${e.nameZh}`, e.nameEn, e.address, e.tueDecStatusZh, e.tueDecStatusEn, e.googleMapsUrl));
        marker.addTo(eatsGroup);
        markerById.set(e.id, { marker, layer: 'eats', lat: e.lat, lng: e.lng });
      });

      layerGroups.walk = walkGroup;
      layerGroups.golfcart = cartGroup;
      layerGroups.eats = eatsGroup;

      leafletReady = true;
      applyMapLayer('all', false);
    } catch {
      leafletReady = false;
      switchMapTab('svg');
    }
  }

  function applyMapLayer(layerKey, shouldFit = true) {
    state.layer = layerKey;
    document.querySelectorAll('[data-layer]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.layer === layerKey));
    });

    if (leafletReady && leafletMap) {
      ['walk', 'golfcart', 'eats'].forEach((k) => {
        const grp = layerGroups[k];
        if (!grp) return;
        const visible = layerKey === 'all' || layerKey === k;
        if (visible && !leafletMap.hasLayer(grp)) grp.addTo(leafletMap);
        if (!visible && leafletMap.hasLayer(grp)) leafletMap.removeLayer(grp);
      });

      if (shouldFit) {
        if (layerKey === 'walk') {
          leafletMap.fitBounds(CATALINA_DATA.planWalk.polyline, { padding: [36, 36] });
        } else if (layerKey === 'golfcart') {
          leafletMap.fitBounds(CATALINA_DATA.planGolfCart.polyline, { padding: [32, 32] });
        } else if (layerKey === 'eats') {
          const eatCoords = CATALINA_DATA.localEats.map((e) => [e.lat, e.lng]);
          leafletMap.fitBounds(eatCoords, { padding: [44, 44], maxZoom: 17 });
        } else {
          leafletMap.fitBounds(CATALINA_DATA.meta.overviewBounds, { padding: [26, 26] });
        }
      }
    }

    renderSvgMap();
  }

  function switchMapTab(tabKey) {
    state.mapTab = tabKey;
    const panelLeaflet = document.getElementById('panel-leaflet');
    const panelSvg = document.getElementById('panel-svg');
    const tabLeaflet = document.getElementById('tab-leaflet');
    const tabSvg = document.getElementById('tab-svg');

    const isLeaflet = tabKey === 'leaflet';
    if (panelLeaflet) panelLeaflet.hidden = !isLeaflet;
    if (panelSvg) panelSvg.hidden = isLeaflet;
    if (tabLeaflet) tabLeaflet.setAttribute('aria-selected', String(isLeaflet));
    if (tabSvg) tabSvg.setAttribute('aria-selected', String(!isLeaflet));

    if (isLeaflet && leafletReady && leafletMap) {
      window.setTimeout(() => {
        leafletMap.invalidateSize();
      }, 60);
    }
  }

  function focusPinOnMap(pinId) {
    const mapSection = document.getElementById('interactive-map');
    if (mapSection) {
      mapSection.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
    }

    if (state.mapTab === 'leaflet' && leafletReady && leafletMap && markerById.has(pinId)) {
      const entry = markerById.get(pinId);
      if (state.layer !== 'all' && state.layer !== entry.layer) {
        applyMapLayer('all', false);
      }
      leafletMap.setView([entry.lat, entry.lng], 17, { animate: !window.matchMedia('(prefers-reduced-motion: reduce)').matches });
      window.setTimeout(() => {
        entry.marker.openPopup();
      }, 240);
      return;
    }

    // Fallback or SVG mode: highlight node in SVG inspector
    if (SVG_NODE_POS[pinId]) {
      state.selectedSvgId = pinId;
      renderSvgMap();
    } else {
      renderSvgInspector(pinId);
    }
  }

  /* ------------------------------------------------------------------------
     Event Delegation & Init
     ------------------------------------------------------------------------ */
  function bindEvents() {
    document.addEventListener('click', (event) => {
      const langBtn = event.target.closest('[data-lang-choice]');
      if (langBtn) {
        applyLangMode(langBtn.dataset.langChoice, true);
        return;
      }

      const tabBtn = event.target.closest('[data-map-tab]');
      if (tabBtn) {
        switchMapTab(tabBtn.dataset.mapTab);
        return;
      }

      const layerBtn = event.target.closest('[data-layer]');
      if (layerBtn) {
        applyMapLayer(layerBtn.dataset.layer, true);
        return;
      }

      const eatFilterBtn = event.target.closest('[data-eat-filter]');
      if (eatFilterBtn) {
        state.eatFilter = eatFilterBtn.dataset.eatFilter;
        document.querySelectorAll('[data-eat-filter]').forEach((b) => {
          b.setAttribute('aria-pressed', String(b.dataset.eatFilter === state.eatFilter));
        });
        renderLocalEats();
        return;
      }

      const focusBtn = event.target.closest('[data-focus-pin]');
      if (focusBtn) {
        focusPinOnMap(focusBtn.dataset.focusPin);
        return;
      }

      const svgNode = event.target.closest('[data-svg-node]');
      if (svgNode) {
        state.selectedSvgId = svgNode.dataset.svgNode;
        renderSvgMap();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const svgNode = event.target.closest('[data-svg-node]');
      if (!svgNode) return;
      event.preventDefault();
      state.selectedSvgId = svgNode.dataset.svgNode;
      renderSvgMap();
    });
  }

  function init() {
    applyLangMode(state.langMode, false);
    renderHeroAndComparison();
    renderPlanSections();
    renderLocalEats();
    renderSvgMap();
    initLeafletMap();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
