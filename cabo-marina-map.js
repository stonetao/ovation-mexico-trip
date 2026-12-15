// Embedded verified bilingual Cabo Marina walk & free public beaches data (zero runtime fetch for file:// compatibility)
const CABO_DATA = {
  "meta": {
    "titleZh": "卡波游艇码头 · 平路步行逛吃 & 附近免费沙滩地图",
    "titleEn": "Cabo San Lucas Marina · Waterfront Walk & Free Public Beaches Map",
    "subtitleZh": "2026年12月24–26日卡波圣诞过夜专属攻略 · 0 打车、无需买度假村日票、100% 平坦木栈道 + 2 处免费公共沙滩 + 每站 Google Maps 一键导航",
    "subtitleEn": "Dec 24–26, 2026 Cabo Holiday Guide · Zero Taxis, No Resort Day Pass Needed, 100% Flat Boardwalk + 2 Free Public Beaches + One-Tap Google Maps for Every Stop",
    "portDateZh": "12月24日 ~13:00 抵港（过夜）· 12月25日 圣诞节全天（过夜）· 12月26日 ~17:00 离港（15:00 末班接驳船）",
    "portDateEn": "Dec 24 arrive ~1:00 PM (overnight) · Dec 25 Christmas Day (overnight) · Dec 26 sail-away ~5:00 PM (3:00 PM final tender)",
    "timeZoneAlertZh": "⚠️ 关键 1 小时时差：卡波当地时间（MST）比船上时间（PST）快 1 小时！所有回船与末班接驳船务必以船上时间（Ship Time）为准。",
    "timeZoneAlertEn": "⚠️ CRITICAL TIME DIFFERENCE: Cabo local time (MST) is 1 hour AHEAD of Ship Time (PST)! Always follow Ship Time for tender deadlines.",
    "weatherZh": "24–27°C 暖冬晴朗阳光（早晚海风微凉约 18–20°C，备遮阳帽、防晒霜与墨镜）",
    "weatherEn": "75–81°F (24–27°C) sunny & warm—bring sun hats, reef-safe sunscreen, sunglasses & light evening layers",
    "mapCenter": {
      "lat": 22.8832,
      "lng": -109.9088,
      "zoom": 16
    },
    "overviewBounds": [
      [
        22.8778,
        -109.9145
      ],
      [
        22.8902,
        -109.904
      ]
    ],
    "marinaGuideUrl": "https://www.visitloscabos.travel/blog/post/fun-starts-at-the-cabo-san-lucas-marina/",
    "beachesGuideUrl": "https://www.cabosanlucasbeaches.com/cabo-cruise-port-beaches/",
    "beachSafetyNoteZh": "🌊 海滩安全必读（给爸爸妈妈与 6 岁小朋友）：本攻略推荐的 **Playa Empacadora（罐头厂海滩）** 与 **Playa El Médano（梅达诺公共海滩）** 均面向平静的科尔特斯海湾，可免费踩沙戏水（罐头厂海滩留意港口感船只，请贴近岸边浅水玩）。⚠️ 切记：码头西侧仅几分钟远的太平洋侧海滩（如 **Playa Solmar / Playa Grande / 离婚海滩 Divorce Beach**）暗流极强、巨浪危险，**严禁下水游泳！**",
    "beachSafetyNoteEn": "🌊 Beach Safety Must-Read (Parents & 6yo): Both **Playa Empacadora (Cannery Beach)** and **Playa El Médano Public Beach** face the calm Sea of Cortez bay—free for sandcastles & wading (at Cannery Beach, stay close to shore away from harbor boat traffic). ⚠️ STRICT WARNING: Pacific-side beaches just west of the Marina (**Playa Solmar / Playa Grande / Divorce Beach**) have deadly undertow and crashing waves—**NEVER swim on the Pacific side!**",
    "holidayTipsZh": "🎄 12月25日圣诞节码头贴士：① **正餐早预约**：圣诞节当天码头临水餐厅（Solomon's Landing / Captain Tony's / The Office）午晚餐很抢手，建议提前订位或错峰 11:30 用餐；② **最舒服的空调与洗手间**：就在马蹄形码头北端的 **Puerto Paraíso 室内大商场**（有圣诞树装饰、免费空调、整洁家庭洗手间和哈根达斯！）；③ **礼貌婉拒拉客**：码头木栈道沿途有不少热情推销游船或分时度假的小贩，微笑说一句 **“No, gracias”** 继续往前走即可；④ **小面额美金 & 瓶装水**：备足 $1/$5/$10/$20 美金（买纪念品、塔可、5 美元水上出租车），从邮轮带足密封瓶装水。",
    "holidayTipsEn": "🎄 Dec 25 Christmas Day Marina Tips: (1) **Reserve Sit-Down Lunch**: Popular waterfront tables (Solomon's Landing, Captain Tony's, The Office) fill up on Christmas Day—reserve ahead or dine early at 11:30 AM; (2) **Best A/C & Restrooms**: Recharge inside air-conditioned **Puerto Paraíso Mall** (festive Christmas tree, clean family restrooms & Häagen-Dazs!); (3) **Boardwalk Vendors**: Friendly boat/timeshare reps line the dock—a polite smile and **\"No, gracias\"** works every time; (4) **Small USD Cash & Water**: Bring $1–$20 bills (for tacos, crafts & optional $5 water taxis) plus sealed bottled water from the ship."
  },
  "comparison": {
    "titleZh": "游艇码头平路环线 + 附近免费沙滩怎么搭配？",
    "titleEn": "Core Marina Boardwalk vs. Free Public Beach Extensions",
    "hintZh": "完全不用花几百美元买酒店一日通票，也无需打车！下接驳船就能边逛游艇看野生海狮、进空调商场吹冷气吃冰淇淋，还能顺路免费踩进两处平静金色沙滩！",
    "hintEn": "Skip pricey Resort Day Passes and taxis! Step straight off the tender to stroll the flat yacht boardwalk, spot wild sea lions, cool off in an air-conditioned mall, and dip toes at two 100% FREE calm beaches!",
    "plans": [
      {
        "id": "plan-marina",
        "anchor": "#plan-marina",
        "emoji": "🚶",
        "badgeZh": "核心路线 · 0 打车全平路",
        "badgeEn": "Core Loop · 100% Flat & Zero Taxis",
        "titleZh": "卡波游艇码头马蹄湾步行逛吃环线",
        "titleEn": "Cabo Marina Horseshoe Boardwalk Walk & Mall",
        "durationZh": "约 2 – 3 小时（完美衔接观鲸！）",
        "durationEn": "~2 – 3 hours (pairs effortlessly with Whale Watching!)",
        "distanceZh": "约 1.5 – 2 公里平坦木栈道",
        "distanceEn": "~1.5 – 2 km flat paved boardwalk",
        "costZh": "漫步免费，仅午餐、手工艺品与冰淇淋花费",
        "costEn": "Free walk; pay only for lunch, souvenirs & gelato",
        "kidHighlightZh": "渔船码头看野生大海狮 & 鹈鹕、免费隔栏看海豚池、商场圣诞树与哈根达斯！",
        "kidHighlightEn": "Wild sea lions & pelicans by fishing docks, free dolphin lagoon peek, Christmas tree & Häagen-Dazs!",
        "seniorHighlightZh": "零坡度宽敞栈道 + Puerto Paraíso 室内空调商场、干净洗手间与临水舒适餐厅",
        "seniorHighlightEn": "Flat boardwalk + air-conditioned Puerto Paraíso Mall, clean restrooms & shaded harbor dining"
      },
      {
        "id": "plan-beach",
        "anchor": "#plan-beach",
        "emoji": "🏖️",
        "badgeZh": "免费沙滩延伸 · 无需日票！",
        "badgeEn": "FREE Public Beaches · No Day Pass!",
        "titleZh": "码头旁 2 处免费公共沙滩（罐头厂 & 梅达诺）",
        "titleEn": "2 Free Calm Public Beaches Right Next to Marina",
        "durationZh": "罐头厂步行 6–8 分钟 ｜ 梅达诺从商场步行 10–12 分钟",
        "durationEn": "Cannery Beach: 6–8 min walk | Médano Public: 10–12 min walk",
        "distanceZh": "全平路直达免费金色细沙，无需花钱买酒店日票",
        "distanceEn": "Flat public access to golden sand—$0 beach entry!",
        "kidHighlightZh": "在平静果冻海水里免费踩沙堆城堡、远眺情人拱门与自家大邮轮！",
        "kidHighlightEn": "Build sandcastles and splash in calm turquoise water with El Arco & our cruise ship in view!",
        "seniorHighlightZh": "梅达诺海滩旁有 The Office 彩色遮阳伞餐厅可点冰沙歇脚，回程可乘 $5 水上出租车省脚力",
        "seniorHighlightEn": "Optional shaded umbrellas & restrooms at The Office on Médano, plus cheap $5 water taxis back to pier!"
      }
    ]
  },
  "planMarina": {
    "id": "plan-marina",
    "emoji": "🚶",
    "titleZh": "核心路线：卡波游艇码头平路步行环线（M1 – M6）",
    "titleEn": "Core Loop: Cabo Marina Flat Waterfront Walk (M1 – M6)",
    "taglineZh": "下邮轮接驳船零交通无缝开逛！一圈串联海豚池远眺、野生海狮、游艇大道、天堂港空调商场、临水午餐与入海口灯塔！",
    "taglineEn": "Zero-taxi boardwalk loop straight from the cruise tender pier—dolphin lagoon peek, wild sea lions, artisan stalls, A/C mall, family dining & harbor lighthouse!",
    "durationZh": "约 2 – 3 小时（随时可折返，完美衔接 12/25 观鲸）",
    "durationEn": "~2 – 3 hours (flexible loop; ideal before or after Dec 25 Whale Watching)",
    "distanceZh": "约 1.5 – 2 公里（100% 平坦铺装步道）",
    "distanceEn": "~1.5 – 2 km (100% flat paved promenade)",
    "effortZh": "超级轻松 · 老少皆宜",
    "effortEn": "Super Easy · Senior & Kid Friendly",
    "costHintZh": "全程免费逛拍（仅餐饮与冰淇淋自费）",
    "costHintEn": "Free boardwalk & sights (food & treats only)",
    "googleMapsRouteUrl": "https://www.google.com/maps/dir/?api=1&origin=API+CSL,+Cabo+San+Lucas,+BCS,+Mexico&destination=Puerto+Paraiso,+Cabo+San+Lucas,+BCS,+Mexico&waypoints=Cabo+Dolphins,+Cabo+San+Lucas,+BCS,+Mexico%7CSolomon%27s+Landing,+Cabo+San+Lucas,+BCS,+Mexico%7CBaja+Cantina+Marina,+Cabo+San+Lucas,+BCS,+Mexico%7CMarina+Fiesta+Resort+%26+Spa,+Cabo+San+Lucas,+BCS,+Mexico&travelmode=walking",
    "polyline": [
      [
        22.878567,
        -109.909285
      ],
      [
        22.87855,
        -109.910487
      ],
      [
        22.87945,
        -109.91075
      ],
      [
        22.88058,
        -109.911556
      ],
      [
        22.881855,
        -109.910688
      ],
      [
        22.8835,
        -109.91035
      ],
      [
        22.88495,
        -109.9096
      ],
      [
        22.886853,
        -109.909537
      ],
      [
        22.886327,
        -109.908736
      ],
      [
        22.885092,
        -109.908451
      ],
      [
        22.883917,
        -109.907273
      ]
    ],
    "stops": [
      {
        "id": "marina-1-tender",
        "code": "M1",
        "order": 1,
        "nameZh": "Cabo 邮轮接驳船码头（API Terminal）",
        "nameEn": "Cabo Cruise Tender Pier (API Terminal)",
        "address": "Muelle de Cruceros / API CSL, Blvd. Paseo de la Marina, Cabo San Lucas, BCS",
        "lat": 22.878567,
        "lng": -109.909285,
        "legFromPrevZh": "起点 & 终点 · 邮轮接驳船登岸处",
        "legFromPrevEn": "Start / End · Ovation Tender Landing",
        "summaryZh": "海洋赞礼号接驳小船在此安全靠岸！出码头闸口就是热闹的 Marina Mercado 手工艺广场：往**右（北）**走进入核心马蹄形游艇码头步行环线；若想先花 6–8 分钟去最近的免费沙滩踩水，出闸口往**左（东）**拐即可直达 Playa Empacadora（罐头厂免费海滩，见下方 B1）！",
        "summaryEn": "Ovation of the Seas tenders drop off right here beside colorful Marina Mercado! Turn **right (north)** to start the core Marina boardwalk loop—or turn **left (east)** for a quick 6–8 minute flat walk to free Playa Empacadora (Cannery Beach, stop B1 below)!",
        "kidTipZh": "踏上墨西哥土地第一眼就能看见满港白色大游艇和头顶盘旋的大嘴鹈鹕！",
        "kidTipEn": "Spot gleaming yachts and huge swooping pelicans the moment you step ashore!",
        "seniorTipZh": "上岸前务必核对好船上时间（Ship Time）与末班接驳船时刻（卡波当地 MST 比船上 PST 快 1 小时）。",
        "seniorTipEn": "Confirm Ship Time & last tender before heading out (Cabo MST is +1 hr ahead of Ship Time PST).",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=API+CSL+Cabo+San+Lucas,+BCS,+Mexico"
      },
      {
        "id": "marina-2-sealion-dolphin",
        "code": "M2",
        "order": 2,
        "nameZh": "渔船码头看野生海狮 & 免费远看海豚池",
        "nameEn": "Fishing Docks (Wild Sea Lions) & Public Dolphin Lagoon Peek",
        "address": "Cabo Dolphins & West Marina Fishing Docks, Blvd. Paseo de la Marina, Cabo San Lucas",
        "lat": 22.87945,
        "lng": -109.91075,
        "legFromPrevZh": "平路步行约 3 分钟（~200 米）",
        "legFromPrevEn": "Flat 3-min walk (~200 m)",
        "summaryZh": "6 岁小朋友会尖叫欢呼的一段！先路过 **Cabo Dolphins** 海豚中心外围公共通道，常常能隔着木栏杆免费瞥见海豚在水池里跃水游动；再往前几十步就是海钓返航码头，胖乎乎的野生加州海狮和大嘴鹈鹕常常直接游到船尾讨鱼吃，不用买票就能近距离看动物秀！",
        "summaryEn": "Pure magic for a 6-year-old! Pass the public walkway along **Cabo Dolphins** for a fun free glimpse of playful dolphins in the lagoon, then watch chunky wild sea lions and comical pelicans swim right beside returning fishing boats hoping for snacks!",
        "kidTipZh": "看看谁先数到 3 只游在游艇旁边的大海狮和站在木桩上的大嘴鹈鹕！（只看不喂更安全哦）",
        "kidTipEn": "Count how many wild sea lions and perched pelicans you spot beside the boats! (Watch safely from the railing—no feeding.)",
        "seniorTipZh": "宽阔平缓的砖石步道完全无台阶，站在港湾护栏边拍照赏游艇非常轻松。",
        "seniorTipEn": "Wide, level waterfront promenade with sturdy railings for effortless wildlife watching and photos.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Cabo+Dolphins,+Cabo+San+Lucas,+BCS,+Mexico"
      },
      {
        "id": "marina-3-lunch-strip",
        "code": "M3",
        "order": 3,
        "nameZh": "码头临水家庭餐厅区（Mega Yacht Row）",
        "nameEn": "Marina Waterfront Family Lunch Strip & Mega Yacht Row",
        "address": "Solomon's Landing / Captain Tony's / Baja Cantina, Blvd. Paseo de la Marina",
        "lat": 22.881855,
        "lng": -109.910688,
        "legFromPrevZh": "平路步行约 4 分钟（~300 米）",
        "legFromPrevEn": "Flat 4-min walk (~300 m)",
        "summaryZh": "卡波码头最舒适的家庭临水就餐带！绕过喧闹酒吧，精选三大环境友好、正对豪华游艇的招牌餐厅：**Solomon's Landing**（早午餐/墨西哥菜一绝）、**Captain Tony's**（渔船码头传奇鲜鱼与披萨，深受孩子喜爱）、**Baja Cantina Marina**（Mega Yacht Row 招牌海鲜露台）。",
        "summaryEn": "Skip loud party bars and enjoy Cabo's most welcoming waterfront dining row! Three beloved family classics sit side-by-side overlooking mega yachts: **Solomon's Landing** (Mexican favorites & breakfast), **Captain Tony's** (fresh catch & wood-fired pizza kids love), and **Baja Cantina Marina** (iconic yacht-front seafood terrace).",
        "kidTipZh": "Captain Tony's 的现烤芝士披萨和温和烤鱼卷饼超级适合 6 岁小朋友，边吃还能看巨大游艇进出港！",
        "kidTipEn": "Captain Tony's crispy pizza and mild fish tacos are instant kid hits right next to gleaming mega yachts!",
        "seniorTipZh": "三家餐厅均带遮阳棚大露台和干净洗手间，坐下来喝杯冰柠檬水吃海鲜午餐极其惬意（12/25 建议提前订位）。",
        "seniorTipEn": "Shaded dockside patios, comfortable chairs, and clean restrooms—reserve ahead for Dec 25 Christmas lunch.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Baja+Cantina+Marina,+Cabo+San+Lucas,+BCS,+Mexico",
        "websiteUrl": "https://bajacantinamarina.com/"
      },
      {
        "id": "marina-4-golden-zone",
        "code": "M4",
        "order": 4,
        "nameZh": "码头金街 & 彩色墨西哥手工艺走廊",
        "nameEn": "Marina Golden Zone & Colorful Artisan Stalls",
        "address": "Marina Golden Zone / Paseo de la Marina (Plaza Bonita – Marina Fiesta)",
        "lat": 22.88495,
        "lng": -109.9096,
        "legFromPrevZh": "平路步行约 5 分钟（~350 米）",
        "legFromPrevEn": "Flat 5-min walk (~350 m)",
        "summaryZh": "沿着马蹄湾北段继续平走，穿过彩色陶艺、手工编织毛毯、墨西哥彩绘骷髅小摆件和遮阳拱廊小店组成的 Marina Golden Zone！沿途树荫和走廊遮阴充足，可给小朋友挑一只手绘陶瓷小海龟或彩色编织小挎包（记得准备小面额美金，不想买时微笑说 “No, gracias” 即可）。",
        "summaryEn": "Follow the northern curve of the Marina boardwalk through shaded archways, souvenir boutiques, colorful Talavera ceramics, and hand-woven crafts along the Marina Golden Zone. Great for picking up a cute painted ceramic turtle for our 6-year-old!",
        "kidTipZh": "满眼都是像《寻梦环游记》一样五彩斑斓的彩绘陶瓷小动物、刺绣小包包和漂亮发卡！",
        "kidTipEn": "Spot brightly painted ceramic turtles, embroidered mini bags, and colorful Mexican crafts around every corner!",
        "seniorTipZh": "走廊遮阴很好且几乎全平路，逛逛本地手工艺品很有圣诞度假氛围。",
        "seniorTipEn": "Shaded flat colonnades with plenty of relaxed browsing and zero steep steps.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Marina+Fiesta+Resort+%26+Spa,+Cabo+San+Lucas,+BCS,+Mexico",
        "websiteUrl": "https://www.visitloscabos.travel/blog/post/fun-starts-at-the-cabo-san-lucas-marina/"
      },
      {
        "id": "marina-5-puerto-paraiso",
        "code": "M5",
        "order": 5,
        "nameZh": "Puerto Paraíso 天堂港室内空调商场 & 哈根达斯",
        "nameEn": "Puerto Paraíso Mall & Luxury Avenue (A/C, Restrooms & Gelato)",
        "address": "Blvd. Lázaro Cárdenas & Paseo de la Marina, Cabo San Lucas, BCS",
        "lat": 22.886853,
        "lng": -109.909537,
        "legFromPrevZh": "平路步行约 3 分钟（~220 米）",
        "legFromPrevEn": "Flat 3-min walk (~220 m)",
        "summaryZh": "全卡波码头最宝藏的“中场充电站”！宽敞明亮的室内全空调大商场，12 月底中庭会竖起璀璨节日圣诞树，设有**全码头最干净的免费家庭洗手间**、电梯、咖啡馆和面向码头的 **Häagen-Dazs 哈根达斯冰淇淋店（Local 55，圣诞节通常照常营业）**。想吃地道平民塔可？从商场北门走 3–4 分钟即达传奇老店 **Tacos Gardenias** 或 **Tacos Guss**！",
        "summaryEn": "The #1 mid-walk recharge oasis on the entire Marina! Step into cool air-conditioning with festive Christmas tree decor, elevators, the **cleanest family restrooms on the harbor**, boutique shopping, and **Häagen-Dazs (Local 55, typically open Christmas Day!)**. Craving authentic street tacos? Legendary **Tacos Gardenias** and **Tacos Guss** sit just 3–4 flat minutes away!",
        "kidTipZh": "在商场超大圣诞树下拍圣诞合影，再吃一球香甜的草莓或芒果哈根达斯冰淇淋降温！",
        "kidTipEn": "Snap a festive photo by the giant indoor Christmas tree and cool down with a scoop of Häagen-Dazs!",
        "seniorTipZh": "60 岁长辈最喜欢的休息点：室内 22°C 舒爽空调、干净现代洗手间、随处可坐的休息椅和无障碍电梯，彻底摆脱烈日疲惫。",
        "seniorTipEn": "A senior lifesaver: crisp indoor A/C, spotless modern restrooms, elevators, and plenty of comfy seating out of the midday sun.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Puerto+Paraiso+Mall,+Cabo+San+Lucas,+BCS,+Mexico",
        "websiteUrl": "https://www.haagen-dazs.global/en-mx/mx-bcs/loscabos/cabo-1-via-paraiso"
      },
      {
        "id": "marina-6-lighthouse",
        "code": "M6",
        "order": 6,
        "nameZh": "东码头入海口灯塔视角 & 悠闲返程 / 衔接免费沙滩",
        "nameEn": "East Marina Harbor Channel & Lighthouse Overlook",
        "address": "East Marina Promenade (near Marina Channel Lighthouses), Cabo San Lucas",
        "lat": 22.883917,
        "lng": -109.907273,
        "legFromPrevZh": "沿东侧码头步道平走约 5 分钟（~380 米）",
        "legFromPrevEn": "Flat 5-min walk along East Marina (~380 m)",
        "summaryZh": "从 Luxury Avenue 沿着东码头清静优雅的棕榈步道向南走到游艇入海口视角，近距离看帆船与双体船穿过红绿灯塔航道驶向情人拱门！在此可自由二选一：① 往东平走 5 分钟直奔 **Playa El Médano 免费公共海滩（B2）** 踩沙看海；② 或按原平坦步道悠闲散步约 15 分钟返回接驳码头（也可花约 $5/人坐水上小艇直接横渡港口省脚力！）。",
        "summaryEn": "Stroll south along East Marina's breezy palm-lined promenade to watch catamarans and yachts glide past the red-and-green channel lighthouses toward El Arco! From here you can either continue 5 flat minutes east onto **free Playa El Médano beach (stop B2)** OR stroll leisurely back around the basin (~15 min) / hop a quick ~$5 water taxi straight across to the tender pier!",
        "kidTipZh": "站在港口大门口挥手跟出海观鲸的大船打招呼，还能看见红绿两座指路小灯塔！",
        "kidTipEn": "Wave at whale-watching sailboats passing right between the red and green harbor lighthouses!",
        "seniorTipZh": "如果走累了不想原路绕回西码头，从东码头或梅达诺海滩花几美金坐水上小艇横渡港湾 3 分钟就回接驳区，超级省力。",
        "seniorTipEn": "Tired feet? Skip walking back around the horseshoe—a quick 3-minute water taxi (~$5/person) zips right back to the tender pier!",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=22.883917,-109.907273"
      }
    ]
  },
  "planBeachExt": {
    "id": "plan-beach",
    "emoji": "🏖️",
    "titleZh": "免费公共沙滩延伸：码头旁 2 处 0 元平静沙滩（B1 – B3）",
    "titleEn": "FREE Public Beaches Right Next to Marina (B1 – B3 · No Day Pass!)",
    "taglineZh": "墨西哥所有海滩依法均为联邦免费公共沙滩！无需花几百美金买酒店日票，从码头步行 6–15 分钟就能让 6 岁宝宝在平静果冻海免费踩沙堆城堡！",
    "taglineEn": "All beaches in Mexico are 100% FREE federal public beaches! Walk 6–15 flat minutes from the Marina to dip toes and build sandcastles in calm turquoise water—zero Resort Day Pass needed!",
    "durationZh": "罐头厂海滩距码头 6–8 分钟 ｜ 梅达诺公共入口距商场 10–12 分钟",
    "durationEn": "Cannery Beach: 6–8 min from pier | Médano Public Access: 10–12 min from Mall",
    "distanceZh": "全平路直达金色沙滩（回程可选步行或 $5 水上小艇）",
    "distanceEn": "Flat walks straight to golden sand (walk back or take a $5 water taxi)",
    "effortZh": "轻松灵活 · 0 门票花费",
    "effortEn": "Easy & Flexible · $0 Beach Entry",
    "costHintZh": "沙滩 100% 免费！（仅可选在 The Office 点饮品/午餐）",
    "costHintEn": "Beaches 100% FREE! (Optional food/smoothies at The Office)",
    "googleMapsRouteUrl": "https://www.google.com/maps/dir/?api=1&origin=Puerto+Paraiso,+Cabo+San+Lucas,+BCS,+Mexico&destination=The+Office+on+the+Beach,+Cabo+San+Lucas,+BCS,+Mexico&waypoints=Hacienda+Beach+Club+%26+Resorts,+Cabo+San+Lucas,+BCS,+Mexico&travelmode=walking",
    "polyline": [
      [
        22.878567,
        -109.909285
      ],
      [
        22.879186,
        -109.907912
      ],
      [
        22.879318,
        -109.907108
      ],
      [
        22.879813,
        -109.904966
      ]
    ],
    "medanoPolyline": [
      [
        22.886853,
        -109.909537
      ],
      [
        22.886327,
        -109.908736
      ],
      [
        22.885092,
        -109.908451
      ],
      [
        22.886368,
        -109.906594
      ],
      [
        22.88635,
        -109.90555
      ],
      [
        22.887048,
        -109.904955
      ]
    ],
    "stops": [
      {
        "id": "beach-1-empacadora",
        "code": "B1",
        "order": 1,
        "isFreeBeach": true,
        "swimmableBadgeZh": "🆓 免费公共沙滩 · 距邮轮码头仅 6–8 分钟 · 避风浅湾（留意航道船只）",
        "swimmableBadgeEn": "🆓 FREE Public Beach · 6–8 Min from Pier · Sheltered Cove (Watch Boats)",
        "nameZh": "Playa Empacadora（罐头厂免费公共海滩 / Cannery Beach）",
        "nameEn": "Playa Empacadora (Cannery Beach — FREE Public Cove)",
        "address": "Playa Empacadora / Playa Coral Negro, West Harbor Mouth, Cabo San Lucas, BCS",
        "lat": 22.879813,
        "lng": -109.904966,
        "legFromPrevZh": "从 M1 接驳码头出闸口左转平走 6–8 分钟（~550 米）",
        "legFromPrevEn": "Turn left out of M1 Tender Pier · flat 6–8 min walk (~550 m)",
        "summaryZh": "离邮轮接驳码头**最近**的免费天然沙滩！从 API 接驳码头出来往左沿着海湾人行道绕过 Marina Mercado 和海军码头即达这片被当地家庭偏爱的安静港湾小沙滩（紧邻 Playa Coral Negro 礁石湾）。避开太平洋巨浪、海水较平缓，可以一边让 6 岁小朋友免费踩沙踏浪、一边近距离看游艇穿梭入港并远眺海湾里的海洋赞礼号！⚠️ 贴士：纯自然公共沙滩几乎无遮阳棚和商业设施，请自带邮轮大毛巾、瓶装水与防晒霜，且因紧邻进港航道，戏水务必贴近岸边浅水区留意船只。",
        "summaryEn": "The **closest FREE sandy beach** to the Cabo Cruise Tender Pier! Exit the pier, turn left past Marina Mercado and the naval dock for 6–8 flat minutes to reach this local-favorite sheltered cove (beside Playa Coral Negro). Much calmer than Pacific beaches, with awesome views of Ovation of the Seas anchored offshore! ⚠️ Tips: Natural public beach with minimal shade/facilities—bring ship beach towels, bottled water & sunscreen, and wade close to shore due to marina boat traffic.",
        "kidTipZh": "下船走几分钟就能光脚踩上暖暖的细沙、收集小贝壳，还能指着海上说：“看，那是我们住的大邮轮！”",
        "kidTipEn": "Wiggle toes in warm golden sand just 6–8 minutes off the tender, hunt for tiny shells, and wave right at our cruise ship!",
        "seniorTipZh": "零打车零门票！如果长辈只是想陪小朋友踩 20–30 分钟沙滩吹吹海风、不想绕远去梅达诺，这里省时省力得多。",
        "seniorTipEn": "No taxi or resort pass needed! Ideal for a quick 20–30 minute beach visit right beside the pier without a longer walk.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Playa+Empacadora,+Cabo+San+Lucas,+BCS,+Mexico",
        "websiteUrl": "https://www.cabosanlucasbeaches.com/cabo-cruise-port-beaches/"
      },
      {
        "id": "beach-2-medano-public",
        "code": "B2",
        "order": 2,
        "isFreeBeach": true,
        "swimmableBadgeZh": "🆓 100% 免费联邦公共海滩 · 卡波最平静可游泳海湾 · 0 元日票",
        "swimmableBadgeEn": "🆓 100% FREE Federal Beach · Cabo's Calmest Swimmable Bay · $0 Pass",
        "nameZh": "Playa El Médano 梅达诺免费公共海滩入口",
        "nameEn": "Playa El Médano Public Sand Access (100% FREE)",
        "address": "Public Beach Access near Hacienda Beach Club & East Marina, Playa El Médano, Cabo San Lucas",
        "lat": 22.88635,
        "lng": -109.90555,
        "legFromPrevZh": "从 M5 天堂港商场 / 东码头平走约 10–12 分钟（~650 米）",
        "legFromPrevEn": "Flat 10–12 min walk from M5 Puerto Paraíso / East Marina (~650 m)",
        "summaryZh": "卡波最著名、海浪最平缓、最适合小朋友游泳玩沙的金色海湾——而且**铺上自带浴巾就是 100% 免费联邦公共沙滩，完全不需要买几百美金的度假村一日通票**！从 Puerto Paraíso 商场东侧穿过 Luxury Avenue 顺着 Hacienda Beach Club 旁的公共海滩通道步行 10–12 分钟即可踩上松软白沙，抬头正对标志性的情人拱门岩石轮廓，清澈果冻海水波澜不惊！",
        "summaryEn": "Cabo's most iconic, calmest, family-swimmable bay—and **100% FREE public beach access with zero Resort Day Pass needed!** Walk 10–12 flat minutes east from Puerto Paraíso / Luxury Avenue via the public beach path beside Hacienda Beach Club to spread your ship towels on soft golden sand facing El Arco and calm turquoise waves!",
        "kidTipZh": "海浪软软小小的，6 岁小公主提个小桶就能堆超大沙堡、踩清澈透明的蓝绿海水！",
        "kidTipEn": "Gentle turquoise waves and powdery golden sand—pure sandcastle heaven for a 6-year-old with postcard El Arco views!",
        "seniorTipZh": "沙滩边走两步就是平坦海滨餐饮区，累了随时去旁边 The Office 坐阴凉遮阳伞下喝果汁吹海风，回程还可坐水上小艇直回码头。",
        "seniorTipEn": "Steps from shaded beachfront cafés if Grandma wants a chair or restroom; easy $5 water taxi option back to the Marina.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Playa+El+Medano,+22.886350,-109.905550",
        "websiteUrl": "https://www.cabosanlucasbeaches.com/cabo-cruise-port-beaches/"
      },
      {
        "id": "beach-3-the-office",
        "code": "B3",
        "order": 3,
        "isFreeBeach": false,
        "nameZh": "The Office on the Beach 彩色遮阳伞海滩落脚点（可选）",
        "nameEn": "The Office on the Beach (Optional Shaded Lunch & Smoothies)",
        "address": "Playa El Médano, Cabo San Lucas, BCS 23450",
        "lat": 22.887048,
        "lng": -109.904955,
        "legFromPrevZh": "沿梅达诺沙滩平走 2 分钟（~100 米）",
        "legFromPrevEn": "2-min stroll along Médano sand (~100 m)",
        "summaryZh": "如果踩完免费沙滩想坐下遮阳吃顿地道墨西哥海滩餐或点杯热带冰沙，顺沙滩走 2 分钟就是卡波传奇网红餐厅 **The Office on the Beach**！五彩遮阳伞和彩色餐桌直接摆在金色细沙上，抬头直面情人拱门与蓝色海湾，提供干净餐厅洗手间与遮阴座位（12/25 圣诞节人气极高，强烈建议提前在官网预订！）。",
        "summaryEn": "Want shaded tables, restrooms, and smoothies right after free sandcastle time? Stroll 2 minutes along the sand to legendary **The Office on the Beach**—vibrant colorful umbrellas set right in the sand facing El Arco! Great guacamole, tacos, and tropical mocktails (reserve ahead online for Dec 25 Christmas Day).",
        "kidTipZh": "光着小脚丫踩在沙子里吃脆脆的玉米片蘸牛油果酱，喝一杯粉红草莓芒果无酒精冰沙！",
        "kidTipEn": "Wiggle your toes in the sand under rainbow umbrellas while sipping a frosty mango smoothie and munching warm chips!",
        "seniorTipZh": "不用花几百美金买全天日票，点一顿午饭或两杯饮品就能享受梅达诺正海景遮阳座与餐厅洗手间，超值舒适！",
        "seniorTipEn": "Enjoy prime Médano Beach shade, ocean views, and clean restrooms for the price of lunch or smoothies—no pricey Day Pass required!",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=The+Office+on+the+Beach,+Cabo+San+Lucas,+BCS,+Mexico",
        "websiteUrl": "https://www.theofficeonthebeach.com/"
      }
    ]
  },
  "marinaEats": [
    {
      "id": "solomons-landing",
      "category": "waterfront",
      "categoryLabelZh": "临水餐厅",
      "categoryLabelEn": "Waterfront Dining",
      "emoji": "🌊",
      "nameZh": "Solomon's Landing 所罗门码头露台餐厅",
      "nameEn": "Solomon's Landing",
      "address": "Blvd. Paseo de la Marina (West Boardwalk), Cabo San Lucas, BCS",
      "lat": 22.88058,
      "lng": -109.911556,
      "holidayNoteZh": "🎄 码头口碑常青树（距接驳码头步行 5 分钟）；12/25 圣诞节建议官网提前订座或 11:30 错峰入座。",
      "holidayNoteEn": "🎄 Beloved Marina staple (5-min flat walk from tender pier); reserve online or arrive early at 11:30 AM on Dec 25.",
      "mustOrderZh": "现烤墨西哥鲜鱼塔可、招牌早午餐松饼、烤大虾拼盘、新鲜牛油果酱玉米片",
      "mustOrderEn": "Grilled Baja fish tacos, fluffy breakfast pancakes, garlic shrimp & fresh tableside guacamole",
      "kidSeniorNoteZh": "氛围温馨不吵闹（非喧嚣派对酒吧），全遮阳临水木露台，既有孩子爱吃的煎饼鸡柳也有长辈爱的清淡烤鱼。",
      "kidSeniorNoteEn": "Warm, non-party family vibe with full patio shade—pancakes & mild tacos for kids, grilled catch for seniors.",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Solomon%27s+Landing,+Cabo+San+Lucas,+BCS,+Mexico",
      "websiteUrl": "https://solomonslanding.com.mx/"
    },
    {
      "id": "captain-tonys",
      "category": "waterfront",
      "categoryLabelZh": "临水餐厅",
      "categoryLabelEn": "Waterfront Dining",
      "emoji": "🍕",
      "nameZh": "Captain Tony's 托尼船长码头餐厅",
      "nameEn": "Captain Tony's Restaurant",
      "address": "Blvd. Paseo de la Marina (Tesoro / Fishing Dock Front), Cabo San Lucas, BCS",
      "lat": 22.88145,
      "lng": -109.9111,
      "holidayNoteZh": "🎄 紧邻海钓游艇码头与酒店区，节假日通常照常营业；早午晚餐全天友好。",
      "holidayNoteEn": "🎄 Prime yacht-front terrace by the fishing docks—typically open holidays for casual breakfast, lunch & dinner.",
      "mustOrderZh": "柴火薄底芝士披萨、现烹鲜鱼三明治、脆炸大虾塔可、清爽柠檬汁",
      "mustOrderEn": "Wood-fired cheese pizza, fresh-catch fish sandwiches, crispy shrimp tacos & fresh lemonade",
      "kidSeniorNoteZh": "既有墨西哥海鲜又有 6 岁宝宝百吃不厌的现烤披萨和薯条！正对码头看大船进出，完全不无聊。",
      "kidSeniorNoteEn": "Wood-fired pizza & fries for picky 6-year-olds alongside fresh Cabo seafood for adults & seniors right on the dock.",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Captain+Tony%27s+Restaurant,+Cabo+San+Lucas,+BCS,+Mexico",
      "websiteUrl": "https://www.captain-tonys.com/"
    },
    {
      "id": "the-office-beach",
      "category": "waterfront",
      "categoryLabelZh": "临水餐厅",
      "categoryLabelEn": "Beachfront Dining",
      "emoji": "⛱️",
      "nameZh": "The Office on the Beach 梅达诺沙滩餐厅",
      "nameEn": "The Office on the Beach",
      "address": "Playa El Médano, Cabo San Lucas, BCS 23450",
      "lat": 22.887048,
      "lng": -109.904955,
      "holidayNoteZh": "🎄 梅达诺海滩头号地标，12/25 圣诞节人气极高，务必提前在官网预订海滩遮阳桌！",
      "holidayNoteEn": "🎄 Iconic Médano Beach dining right in the sand—very popular on Dec 25, so book ahead via their website!",
      "mustOrderZh": "鲜虾芝士玉米饼（Quesadilla）、传统巴哈炸鱼塔可、芒果无酒精冰沙、墨西哥鲜汤",
      "mustOrderEn": "Shrimp quesadillas, classic Baja fish tacos, virgin mango smoothies & warm tortilla soup",
      "kidSeniorNoteZh": "彩色遮阳伞正对情人拱门！结合免费梅达诺公共沙滩一起玩，长辈吹海风歇脚、小朋友在脚边玩沙两全其美。",
      "kidSeniorNoteEn": "Rainbow umbrellas facing El Arco! Pair directly with free Médano Beach play—grandma relaxes in shade while kids play in the sand.",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=The+Office+on+the+Beach,+Cabo+San+Lucas,+BCS,+Mexico",
      "websiteUrl": "https://www.theofficeonthebeach.com/"
    },
    {
      "id": "tacos-gardenias",
      "category": "tacos",
      "categoryLabelZh": "地道塔可",
      "categoryLabelEn": "Authentic Tacos",
      "emoji": "🌮",
      "nameZh": "Tacos Gardenias 传奇巴哈炸鱼塔可",
      "nameEn": "Tacos Gardenias",
      "address": "Paseo de la Marina (~3 min walk north of Puerto Paraíso), Cabo San Lucas, BCS",
      "lat": 22.889472,
      "lng": -109.908254,
      "holidayNoteZh": "ℹ️ 创立数十年的本地口碑传奇（距天堂港商场平走 3 分钟）；12/25 圣诞节可能调整或缩短时段，建议 12/24 或 12/26 上午打卡最稳！",
      "holidayNoteEn": "ℹ️ Beloved multi-decade local legend (3 flat min north of Puerto Paraíso); holiday hours may vary Dec 25—best visited Dec 24 PM or Dec 26 AM!",
      "mustOrderZh": "金黄酥脆炸鱼塔可、鲜虾塔可、芝士虾肉卷饼（可嘱咐不放辣酱）",
      "mustOrderEn": "Golden battered fish tacos, crispy shrimp tacos & mild cheese quesadillas (salsas served on the side)",
      "kidSeniorNoteZh": "干净明亮的室内遮阳座、价格实惠亲民、辣酱全部分开自取，6 岁小朋友和 60 岁长辈吃不辣原味酥鱼超香！",
      "kidSeniorNoteEn": "Clean shaded seating, gentle prices, and all salsas on the side—mild crispy fish tacos delight both 6-year-olds and seniors.",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Tacos+Gardenias,+Cabo+San+Lucas,+BCS,+Mexico",
      "websiteUrl": "https://www.tacosgardenias.mx/2020/"
    },
    {
      "id": "tacos-guss",
      "category": "tacos",
      "categoryLabelZh": "地道塔可",
      "categoryLabelEn": "Authentic Tacos",
      "emoji": "🌯",
      "nameZh": "Tacos Guss 人气街头烤肉 & 鲜虾塔可",
      "nameEn": "Tacos Guss",
      "address": "Blvd. Lázaro Cárdenas & Melchor Ocampo (~4 min walk from Puerto Paraíso), Cabo San Lucas",
      "lat": 22.885431,
      "lng": -109.912743,
      "holidayNoteZh": "ℹ️ 距 Puerto Paraíso 西侧仅 4 分钟平路，现金（美金/比索）最方便；12/25 午后营业时间可能微调，12/24 与 12/26 全天稳妥。",
      "holidayNoteEn": "ℹ️ 4 flat minutes west of Puerto Paraíso (small USD/MXN cash handy); Dec 25 hours may shift, super reliable Dec 24 & Dec 26.",
      "mustOrderZh": "现切菠萝烤猪肉 Al Pastor、碳烤牛肉 Carne Asada、奶香芝士鲜虾塔可",
      "mustOrderEn": "Pineapple-kissed tacos al pastor, tender carne asada & cheesy grilled shrimp tacos",
      "kidSeniorNoteZh": "配菜和辣酱都在自助吧台分开，可以给小朋友点纯芝士烤肉卷饼，大人再加烤洋葱和青柠汁，香气扑鼻！",
      "kidSeniorNoteEn": "Self-serve toppings bar keeps spices separate—order plain cheesy carne asada tacos for kids while adults load up on lime & salsa!",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Tacos+Guss,+Cabo+San+Lucas,+BCS,+Mexico"
    },
    {
      "id": "haagen-dazs-paraiso",
      "category": "sweet",
      "categoryLabelZh": "冰淇淋咖啡",
      "categoryLabelEn": "Gelato & Sweets",
      "emoji": "🍦",
      "nameZh": "Häagen-Dazs 哈根达斯（天堂港空调商场店）",
      "nameEn": "Häagen-Dazs (Puerto Paraíso Mall)",
      "address": "Plaza Puerto Paraíso, Local 55 (Marina Side), Cabo San Lucas, BCS",
      "lat": 22.886853,
      "lng": -109.909537,
      "holidayNoteZh": "🎄 12月25日圣诞节码头最稳妥开门的冰淇淋店！位于天堂港室内空调商场内（常规 10:00–21:00，圣诞当日午后最稳）。",
      "holidayNoteEn": "🎄 Most reliable Christmas Day ice cream stop on the Marina! Inside air-conditioned Puerto Paraíso Mall (Local 55; holiday hours typically open by midday).",
      "mustOrderZh": "芒果雪芭、草莓奶油球、现烤华夫筒圣代、冰拿铁与奶昔",
      "mustOrderEn": "Mango sorbet, strawberry cream scoops, waffle-cone sundaes & frosty milkshakes",
      "kidSeniorNoteZh": "自带商场凉爽空调、舒适座椅和超干净洗手间，逛完码头热了累了，进来吹冷气吃一球冰激凌瞬间满血复活！",
      "kidSeniorNoteEn": "Air-conditioned comfort, easy seating, and spotless mall restrooms right nearby—the happiest cool-down break for 6yo & 60yo!",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Haagen-Dazs+Puerto+Paraiso,+Cabo+San+Lucas,+BCS,+Mexico",
      "websiteUrl": "https://www.haagen-dazs.global/en-mx/mx-bcs/loscabos/cabo-1-via-paraiso"
    },
    {
      "id": "cabo-coffee-company",
      "category": "sweet",
      "categoryLabelZh": "冰淇淋咖啡",
      "categoryLabelEn": "Coffee & Pastries",
      "emoji": "☕",
      "nameZh": "The Cabo Coffee Company 精品咖啡烘焙馆",
      "nameEn": "The Cabo Coffee Company",
      "address": "Calle Miguel Hidalgo (3 min flat walk off West Marina), Cabo San Lucas, BCS",
      "lat": 22.882358,
      "lng": -109.913901,
      "holidayNoteZh": "ℹ️ 墨西哥本地精品手冲与冰拿铁好口碑店（距西码头仅走 3 分钟）；12/24 与 12/26 早午最稳，12/25 建议先看当日门口时段。",
      "holidayNoteEn": "ℹ️ Beloved local Mexican coffee roaster (3 flat min off West Marina); super reliable Dec 24 & Dec 26 mornings (check Dec 25 holiday hours).",
      "mustOrderZh": "墨西哥肉桂冰拿铁（Mexican Mocha）、手冲单品咖啡、新鲜水果冰沙、烘焙松饼",
      "mustOrderEn": "Mexican spiced mocha, iced lattes, fresh fruit smoothies & warm bakery muffins",
      "kidSeniorNoteZh": "远离喧嚣酒吧的安静清凉咖啡角，给爸爸妈妈和长辈续一杯香浓墨西哥咖啡，给小朋友点一杯鲜果冰沙配松饼！",
      "kidSeniorNoteEn": "Calm, cozy break away from party noise—rich Mexican coffee for adults & seniors, fruity smoothies and muffins for our 6-year-old.",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=The+Cabo+Coffee+Company,+Cabo+San+Lucas,+BCS,+Mexico",
      "websiteUrl": "https://cabocoffee.com/"
    }
  ]
};

/* ==========================================================================
   卡波游艇码头步行 & 附近免费沙滩互动地图 · Cabo Marina Walk & Free Beaches Map
   Offline-safe & file:// compatible interactive bilingual app (zero fetch).
   Shares localStorage language preference with index.html & catalina-map.html.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_LANG_KEY = 'ovation_mexico_lang_v1';

  const state = {
    langMode: loadLangMode(),
    mapTab: 'leaflet',
    layer: 'all',
    eatFilter: 'all',
    selectedSvgId: 'marina-1-tender',
  };

  let toastTimer = null;
  let leafletMap = null;
  let leafletReady = false;
  const layerGroups = {
    marina: null,
    beach: null,
    eats: null,
  };
  const markerById = new Map();

  // Geometry on the 960x560 north-up Cabo Marina Horseshoe + Free Beaches SVG canvas
  const SVG_NODE_POS = {
    'marina-1-tender': { x: 445, y: 425, labelX: 350, labelY: 458, width: 162 },
    'marina-2-sealion-dolphin': { x: 335, y: 365, labelX: 222, labelY: 365, width: 164 },
    'marina-3-lunch-strip': { x: 325, y: 275, labelX: 214, labelY: 275, width: 164 },
    'marina-4-golden-zone': { x: 355, y: 175, labelX: 242, labelY: 175, width: 162 },
    'marina-5-puerto-paraiso': { x: 455, y: 95, labelX: 455, labelY: 62, width: 172 },
    'marina-6-lighthouse': { x: 590, y: 275, labelX: 590, labelY: 310, width: 162 },
    'beach-1-empacadora': { x: 655, y: 425, labelX: 655, labelY: 462, width: 178 },
    'beach-2-medano-public': { x: 735, y: 145, labelX: 735, labelY: 112, width: 178 },
    'beach-3-the-office': { x: 845, y: 215, labelX: 845, labelY: 252, width: 164 },
  };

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
    CABO_DATA.planMarina.stops.forEach((s) => map.set(s.id, { type: 'marina', data: s }));
    CABO_DATA.planBeachExt.stops.forEach((s) => map.set(s.id, { type: 'beach', data: s }));
    CABO_DATA.marinaEats.forEach((e) => map.set(e.id, { type: 'eats', data: e }));
    return map;
  }

  /* ------------------------------------------------------------------------
     Hero Alerts, Actions & Side-by-Side Comparison
     ------------------------------------------------------------------------ */
  function renderHeroAndComparison() {
    const tzEl = document.getElementById('hero-tz-alert');
    if (tzEl) {
      tzEl.innerHTML = `
        <span aria-hidden="true">⏰</span>
        ${biBlock(CABO_DATA.meta.timeZoneAlertZh, CABO_DATA.meta.timeZoneAlertEn)}
      `;
    }

    const heroActions = document.getElementById('hero-gmaps-actions');
    if (heroActions) {
      heroActions.innerHTML = `
        <a
          href="${esc(CABO_DATA.planMarina.googleMapsRouteUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-gmaps"
        >
          <span aria-hidden="true">🧭</span>
          ${biStack('Google Maps 码头步行全程路线', 'Open Marina Boardwalk Route in Google Maps')}
          <span aria-hidden="true">↗</span>
        </a>
        <a
          href="${esc(CABO_DATA.planBeachExt.googleMapsRouteUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-gmaps--cart"
        >
          <span aria-hidden="true">🏖️</span>
          ${biStack('Google Maps 延至梅达诺免费沙滩', 'Open Free Médano Beach Walk in Google Maps')}
          <span aria-hidden="true">↗</span>
        </a>
      `;
    }

    const hintEl = document.getElementById('compare-hint');
    if (hintEl) {
      hintEl.innerHTML = `
        <span class="t-zh">${formatText(CABO_DATA.comparison.hintZh)}</span>
        <span class="t-en" lang="en">${formatText(CABO_DATA.comparison.hintEn)}</span>
      `;
    }

    const grid = document.getElementById('cm-compare-grid');
    if (!grid) return;

    grid.innerHTML = CABO_DATA.comparison.plans
      .map((plan) => {
        const isBeach = plan.id === 'plan-beach';
        const routeUrl = isBeach
          ? CABO_DATA.planBeachExt.googleMapsRouteUrl
          : CABO_DATA.planMarina.googleMapsRouteUrl;
        return `
          <article class="cm-plan-card ${isBeach ? 'cm-plan-card--cart' : ''}">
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
                class="btn ${isBeach ? 'btn-gmaps--cart' : 'btn-gmaps'}"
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
     Step-by-Step Visual Flowcharts (Core Marina M1-M6 & Free Beaches B1-B3)
     ------------------------------------------------------------------------ */
  function renderStopCards(listEl, stops, isBeach) {
    if (!listEl) return;
    listEl.innerHTML = stops
      .map((stop) => {
        const freeBeachBanner = stop.isFreeBeach && stop.swimmableBadgeZh
          ? `
            <div class="availability-banner" style="padding:0.55rem 0.85rem;">
              <div class="availability-banner-head">${biBlock(stop.swimmableBadgeZh, stop.swimmableBadgeEn || '')}</div>
            </div>
          `
          : '';

        const websiteBtn = stop.websiteUrl
          ? `
            <a
              href="${esc(stop.websiteUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="ext-link-btn"
            >
              ${biStack('官方信息 / 攻略', 'Official Info')}
              <span class="ext-link-arrow" aria-hidden="true">↗</span>
            </a>
          `
          : '';

        return `
          <li class="cm-stop-card ${isBeach ? 'cm-stop-card--cart' : ''}" id="${esc(stop.id)}">
            <div class="cm-stop-badge" aria-hidden="true">${esc(stop.code)}</div>
            <div class="cm-stop-content">
              <div class="cm-stop-top">
                <h3 class="cm-stop-title">${biBlock(stop.nameZh, stop.nameEn)}</h3>
                <span class="cm-stop-leg">${biInline(stop.legFromPrevZh, stop.legFromPrevEn, ' · ')}</span>
              </div>
              <p class="cm-stop-addr"><span aria-hidden="true">📍</span> ${esc(stop.address)}</p>
              ${freeBeachBanner}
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
    const mTitle = document.getElementById('marina-section-title');
    const mTag = document.getElementById('marina-section-tagline');
    const mCta = document.getElementById('marina-route-cta');
    if (mTitle) {
      mTitle.innerHTML = `<span class="t-zh">${esc(CABO_DATA.planMarina.titleZh)}</span><span class="t-en" lang="en">${esc(CABO_DATA.planMarina.titleEn)}</span>`;
    }
    if (mTag) {
      mTag.innerHTML = `<span class="t-zh">${formatText(CABO_DATA.planMarina.taglineZh)}</span><span class="t-en" lang="en">${formatText(CABO_DATA.planMarina.taglineEn)}</span>`;
    }
    if (mCta) {
      mCta.innerHTML = `
        <a
          href="${esc(CABO_DATA.planMarina.googleMapsRouteUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-gmaps"
        >
          <span aria-hidden="true">🧭</span>
          ${biInline('Google Maps 一键开启码头步行全程 ↗', 'Launch Marina Walking Loop in Google Maps ↗', ' / ')}
        </a>
      `;
    }
    renderStopCards(document.getElementById('marina-stops-list'), CABO_DATA.planMarina.stops, false);

    const bTitle = document.getElementById('beach-section-title');
    const bTag = document.getElementById('beach-section-tagline');
    const bCta = document.getElementById('beach-route-cta');
    if (bTitle) {
      bTitle.innerHTML = `<span class="t-zh">${esc(CABO_DATA.planBeachExt.titleZh)}</span><span class="t-en" lang="en">${esc(CABO_DATA.planBeachExt.titleEn)}</span>`;
    }
    if (bTag) {
      bTag.innerHTML = `<span class="t-zh">${formatText(CABO_DATA.planBeachExt.taglineZh)}</span><span class="t-en" lang="en">${formatText(CABO_DATA.planBeachExt.taglineEn)}</span>`;
    }
    if (bCta) {
      bCta.innerHTML = `
        <a
          href="${esc(CABO_DATA.planBeachExt.googleMapsRouteUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-gmaps--cart"
        >
          <span aria-hidden="true">🏖️</span>
          ${biInline('Google Maps 商场 → 梅达诺免费沙滩路线 ↗', 'Launch Free Médano Beach Walk in Google Maps ↗', ' / ')}
        </a>
      `;
    }

    const safetyBox = document.getElementById('beach-safety-box');
    if (safetyBox) {
      safetyBox.innerHTML = `
        <div class="availability-banner availability-banner--avoid" style="padding:1rem 1.2rem;">
          <div class="availability-banner-head">${biBlock('⚠️ 海滩下水安全必读：选平静海湾，远离西侧太平洋暗流！', '⚠️ Beach Safety Must-Read: Calm Bay Only — NEVER Swim on Pacific Side!')}</div>
          <p>${biBlock(CABO_DATA.meta.beachSafetyNoteZh, CABO_DATA.meta.beachSafetyNoteEn, true)}</p>
        </div>
      `;
    }

    renderStopCards(document.getElementById('beach-stops-list'), CABO_DATA.planBeachExt.stops, true);
  }

  /* ------------------------------------------------------------------------
     Cabo Marina Family Eats & Holiday Tips
     ------------------------------------------------------------------------ */
  function renderMarinaEats() {
    const grid = document.getElementById('marina-eats-grid');
    if (!grid) return;

    const allEats = CABO_DATA.marinaEats;
    const counts = {
      all: allEats.length,
      waterfront: allEats.filter((e) => e.category === 'waterfront').length,
      tacos: allEats.filter((e) => e.category === 'tacos').length,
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
              ${biStack('官网 / 菜单详情', 'Official Site')}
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
              <p>${biBlock(eat.holidayNoteZh, eat.holidayNoteEn)}</p>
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

    const tipsBox = document.getElementById('holiday-tips-box');
    if (tipsBox) {
      tipsBox.innerHTML = `
        <h3><span aria-hidden="true">🎄</span> ${biInline('12月25日圣诞节码头实用攻略（空调洗手间 & 礼貌防推销）', 'Dec 25 Christmas Day Marina Survival Tips', ' · ')}</h3>
        <p>${biBlock(CABO_DATA.meta.holidayTipsZh, CABO_DATA.meta.holidayTipsEn, true)}</p>
        <div class="cm-stop-actions" style="margin-block-start:0.45rem;">
          <a
            href="${esc(CABO_DATA.meta.marinaGuideUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="ext-link-btn"
          >
            ${biStack('洛斯卡沃斯旅游局 · 码头攻略', 'Visit Los Cabos Marina Guide')}
            <span class="ext-link-arrow" aria-hidden="true">↗</span>
          </a>
          <a
            href="${esc(CABO_DATA.meta.beachesGuideUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="ext-link-btn"
          >
            ${biStack('卡波邮轮码头附近免费海滩指南', 'Cabo Cruise Port Free Beaches Guide')}
            <span class="ext-link-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      `;
    }
  }

  /* ------------------------------------------------------------------------
     Illustrated Offline Bilingual Storybook SVG Map (Cabo Marina + 2 Beaches)
     ------------------------------------------------------------------------ */
  function shortSvgLabel(stopId) {
    const labels = {
      'marina-1-tender': { bilingual: 'M1 接驳码头 Pier', zh: 'M1 邮轮接驳码头', en: 'M1 Tender Pier' },
      'marina-2-sealion-dolphin': { bilingual: 'M2 海狮&海豚池', zh: 'M2 野生海狮&海豚池', en: 'M2 Sea Lions & Dolphins' },
      'marina-3-lunch-strip': { bilingual: 'M3 临水家庭餐厅', zh: 'M3 码头临水餐厅区', en: 'M3 Waterfront Dining' },
      'marina-4-golden-zone': { bilingual: 'M4 金街手工艺', zh: 'M4 码头金街手工艺', en: 'M4 Golden Zone Crafts' },
      'marina-5-puerto-paraiso': { bilingual: 'M5 空调商场 Mall', zh: 'M5 天堂港空调商场', en: 'M5 Puerto Paraíso Mall' },
      'marina-6-lighthouse': { bilingual: 'M6 入海口灯塔', zh: 'M6 东码头灯塔视角', en: 'M6 Harbor Lighthouses' },
      'beach-1-empacadora': { bilingual: 'B1 🆓 罐头厂沙滩', zh: 'B1 🆓 罐头厂免费沙滩', en: 'B1 🆓 Cannery Beach' },
      'beach-2-medano-public': { bilingual: 'B2 🆓 梅达诺沙滩', zh: 'B2 🆓 梅达诺免费沙滩', en: 'B2 🆓 Médano Public' },
      'beach-3-the-office': { bilingual: 'B3 The Office 餐厅', zh: 'B3 The Office 沙滩餐', en: 'B3 The Office Beach' },
    };
    const item = labels[stopId];
    if (!item) return stopId;
    return item[state.langMode] || item.bilingual;
  }

  function renderSvgMap() {
    const container = document.getElementById('svg-map-container');
    if (!container) return;

    const showMarina = state.layer === 'all' || state.layer === 'marina' || state.layer === 'eats';
    const showBeach = state.layer === 'all' || state.layer === 'beach';

    const marinaNodesSvg = CABO_DATA.planMarina.stops
      .map((s) => {
        const p = SVG_NODE_POS[s.id];
        if (!p) return '';
        const selected = state.selectedSvgId === s.id;
        const halfW = p.width / 2;
        return `
          <g
            class="cm-svg-node"
            data-svg-node="${esc(s.id)}"
            tabindex="0"
            role="button"
            aria-label="${esc(s.code)} ${esc(s.nameZh)} ${esc(s.nameEn)}"
            opacity="${showMarina ? '1' : '0.25'}"
          >
            <circle cx="${p.x}" cy="${p.y}" r="${selected ? 21 : 17}" fill="#0f766e" stroke="${selected ? '#ffd166' : '#ffffff'}" stroke-width="${selected ? 4 : 3}" />
            <text x="${p.x}" y="${p.y + 5}" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800" font-family="Fredoka, sans-serif">${esc(s.code)}</text>
            <rect x="${p.labelX - halfW}" y="${p.labelY - 14}" width="${p.width}" height="22" rx="11" fill="#ffffff" fill-opacity="0.95" stroke="#99e5da" stroke-width="1.3" />
            <text x="${p.labelX}" y="${p.labelY + 1}" text-anchor="middle" fill="#1e3a5f" font-size="10.5" font-weight="700" font-family="Noto Sans SC, sans-serif">${esc(shortSvgLabel(s.id))}</text>
          </g>
        `;
      })
      .join('');

    const beachNodesSvg = CABO_DATA.planBeachExt.stops
      .map((s) => {
        const p = SVG_NODE_POS[s.id];
        if (!p) return '';
        const selected = state.selectedSvgId === s.id;
        const halfW = p.width / 2;
        return `
          <g
            class="cm-svg-node"
            data-svg-node="${esc(s.id)}"
            tabindex="0"
            role="button"
            aria-label="${esc(s.code)} ${esc(s.nameZh)} ${esc(s.nameEn)}"
            opacity="${showBeach ? '1' : '0.25'}"
          >
            <circle cx="${p.x}" cy="${p.y}" r="${selected ? 21 : 17}" fill="#d97706" stroke="${selected ? '#ffd166' : '#ffffff'}" stroke-width="${selected ? 4 : 3}" />
            <text x="${p.x}" y="${p.y + 5}" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800" font-family="Fredoka, sans-serif">${esc(s.code)}</text>
            <rect x="${p.labelX - halfW}" y="${p.labelY - 14}" width="${p.width}" height="22" rx="11" fill="#fffbeb" fill-opacity="0.96" stroke="#fcd34d" stroke-width="1.3" />
            <text x="${p.labelX}" y="${p.labelY + 1}" text-anchor="middle" fill="#78350f" font-size="10.5" font-weight="700" font-family="Noto Sans SC, sans-serif">${esc(shortSvgLabel(s.id))}</text>
          </g>
        `;
      })
      .join('');

    const pacificLabel = state.langMode === 'en'
      ? '⛔ Pacific Side (No Swimming!)'
      : state.langMode === 'zh'
        ? '⛔ 太平洋侧（暗流严禁下水）'
        : '⛔ 太平洋暗流禁泳 · No Swim';

    container.innerHTML = `
      <svg class="cm-svg-map" viewBox="0 0 960 560" role="img" aria-label="卡波圣卢卡斯游艇码头步行环线与免费公共沙滩绘本示意图 Illustrated Cabo San Lucas Marina Horseshoe Walk and Free Public Beaches Map">
        <defs>
          <linearGradient id="caboOcean" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#a5f3fc" />
            <stop offset="55%" stop-color="#38bdf8" />
            <stop offset="100%" stop-color="#14b8a6" />
          </linearGradient>
          <linearGradient id="caboSand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fff7db" />
            <stop offset="100%" stop-color="#fde68a" />
          </linearGradient>
        </defs>

        <!-- Ocean Background (Sea of Cortez) -->
        <rect x="0" y="0" width="960" height="560" fill="url(#caboOcean)" />

        <!-- Golden Landmass surrounding Horseshoe Marina Basin -->
        <path d="M0,0 L960,0 L960,115 Q870,130 780,155 Q700,180 650,245 Q620,295 628,335 L580,335 Q560,210 535,145 Q470,118 395,145 Q355,215 360,340 Q385,405 465,405 Q555,400 660,388 Q710,410 665,455 Q540,515 385,530 L0,560 Z" fill="url(#caboSand)" stroke="#f59e0b" stroke-width="4" />

        <!-- Inner Marina Yacht Basin (Calm Turquoise Harbor Water) -->
        <path d="M395,145 Q470,118 535,145 Q560,210 580,335 L635,375 Q555,400 465,405 Q385,405 360,340 Q355,215 395,145 Z" fill="#67e8f9" stroke="#0f766e" stroke-width="2" opacity="0.88" />

        <!-- Pacific No-Swim Caution Strip on Far Left -->
        <rect x="14" y="476" width="212" height="34" rx="17" fill="#fef2f2" stroke="#fca5a5" stroke-width="2" />
        <text x="120" y="497" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="800" font-family="Noto Sans SC, sans-serif">${esc(pacificLabel)}</text>

        <!-- Water Labels -->
        <text x="466" y="255" text-anchor="middle" fill="#0f766e" font-size="14" font-weight="800" font-family="Fredoka, Noto Sans SC, sans-serif">⛵ Cabo Marina</text>
        <text x="466" y="274" text-anchor="middle" fill="#0f766e" font-size="11.5" font-weight="700" font-family="Noto Sans SC, sans-serif">卡波游艇港湾</text>
        <text x="805" y="325" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" opacity="0.92" font-family="Fredoka, Noto Sans SC, sans-serif">Sea of Cortez · 科尔特斯海</text>

        <!-- Golden El Arco silhouette in lower bay distance -->
        <g transform="translate(835, 345)">
          <path d="M0,44 Q18,2 42,6 Q68,10 82,44 L62,44 Q52,22 40,22 Q28,22 20,44 Z" fill="#f59e0b" stroke="#b45309" stroke-width="2" />
          <text x="41" y="59" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="800" font-family="Noto Sans SC, sans-serif">🪨 El Arco 情人拱门</text>
        </g>

        <!-- Cruise Ship offshore (Ovation of the Seas) -->
        <g transform="translate(778, 456)">
          <rect x="18" y="14" width="114" height="22" rx="8" fill="#ffffff" stroke="#1e3a5f" stroke-width="2.2" />
          <rect x="34" y="3" width="76" height="13" rx="5" fill="#e0f2fe" stroke="#1e3a5f" stroke-width="2" />
          <path d="M8,36 L142,36 L130,50 L20,50 Z" fill="#0369a1" />
          <circle cx="46" cy="24" r="3" fill="#0ea5e9" />
          <circle cx="64" cy="24" r="3" fill="#0ea5e9" />
          <circle cx="82" cy="24" r="3" fill="#0ea5e9" />
          <circle cx="100" cy="24" r="3" fill="#0ea5e9" />
          <text x="75" y="67" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800" font-family="Noto Sans SC, sans-serif">🚢 海洋赞礼号 Ovation</text>
        </g>

        <!-- Core Marina Solid Teal Flat Walk Path (M1 -> M2 -> M3 -> M4 -> M5 -> M6) -->
        <path
          d="M445,425 Q372,415 335,365 Q318,320 325,275 Q332,222 355,175 Q390,115 455,95 Q540,108 572,185 Q586,232 590,275"
          fill="none"
          stroke="#0f766e"
          stroke-width="5.5"
          stroke-linecap="round"
          opacity="${showMarina ? '0.94' : '0.2'}"
        />

        <!-- Free Beach Extension 1: M1 Tender Pier -> B1 Cannery Beach (6-8 min flat walk) -->
        <path
          d="M445,425 Q545,442 655,425"
          fill="none"
          stroke="#d97706"
          stroke-width="4.5"
          stroke-dasharray="9 6"
          stroke-linecap="round"
          opacity="${showBeach ? '0.94' : '0.2'}"
        />

        <!-- Free Beach Extension 2: M5 Mall -> B2 Médano Public Beach -> B3 The Office -->
        <path
          d="M455,95 Q605,98 735,145 Q798,175 845,215"
          fill="none"
          stroke="#d97706"
          stroke-width="4.5"
          stroke-dasharray="9 6"
          stroke-linecap="round"
          opacity="${showBeach ? '0.94' : '0.2'}"
        />

        <!-- Clickable Stop Nodes -->
        ${marinaNodesSvg}
        ${beachNodesSvg}
      </svg>
    `;

    renderSvgInspector(state.selectedSvgId);
  }

  function renderSvgInspector(nodeId) {
    const el = document.getElementById('svg-inspector');
    if (!el) return;
    const allNodes = getAllNodesById();
    const entry = allNodes.get(nodeId) || allNodes.get('marina-1-tender');
    if (!entry) return;
    const item = entry.data;
    const titleZh = item.code ? `${item.code} · ${item.nameZh}` : `${item.emoji} ${item.nameZh}`;
    const titleEn = item.code ? `${item.code} · ${item.nameEn}` : item.nameEn;
    const descZh = item.summaryZh || item.holidayNoteZh || '';
    const descEn = item.summaryEn || item.holidayNoteEn || '';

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
      const c = CABO_DATA.meta.mapCenter;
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

      // Layer 1: Core Marina Boardwalk Loop (Teal Solid)
      const marinaGroup = L.layerGroup();
      L.polyline(CABO_DATA.planMarina.polyline, {
        color: '#0f766e',
        weight: 5,
        opacity: 0.92,
      }).addTo(marinaGroup);

      CABO_DATA.planMarina.stops.forEach((s) => {
        const icon = L.divIcon({
          className: 'cm-pin-icon',
          html: `<div class="cm-pin-badge cm-pin-badge--walk">${esc(s.code)}</div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16],
          popupAnchor: [0, -16],
        });
        const marker = L.marker([s.lat, s.lng], { icon })
          .bindPopup(buildPopupHtml(`${s.code} · ${s.nameZh}`, `${s.code} · ${s.nameEn}`, s.address, s.legFromPrevZh, s.legFromPrevEn, s.googleMapsUrl));
        marker.addTo(marinaGroup);
        markerById.set(s.id, { marker, layer: 'marina', lat: s.lat, lng: s.lng });
      });

      // Layer 2: Free Public Beach Extensions (Amber Dashed — both Cannery & Médano polylines!)
      const beachGroup = L.layerGroup();
      if (Array.isArray(CABO_DATA.planBeachExt.polyline)) {
        L.polyline(CABO_DATA.planBeachExt.polyline, {
          color: '#d97706',
          weight: 4.5,
          opacity: 0.92,
          dashArray: '10 7',
        }).addTo(beachGroup);
      }
      if (Array.isArray(CABO_DATA.planBeachExt.medanoPolyline)) {
        L.polyline(CABO_DATA.planBeachExt.medanoPolyline, {
          color: '#d97706',
          weight: 4.5,
          opacity: 0.92,
          dashArray: '10 7',
        }).addTo(beachGroup);
      }

      CABO_DATA.planBeachExt.stops.forEach((s) => {
        const icon = L.divIcon({
          className: 'cm-pin-icon',
          html: `<div class="cm-pin-badge cm-pin-badge--beach">${esc(s.code)}</div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16],
          popupAnchor: [0, -16],
        });
        const noteZh = s.swimmableBadgeZh || s.legFromPrevZh;
        const noteEn = s.swimmableBadgeEn || s.legFromPrevEn;
        const marker = L.marker([s.lat, s.lng], { icon })
          .bindPopup(buildPopupHtml(`${s.code} · ${s.nameZh}`, `${s.code} · ${s.nameEn}`, s.address, noteZh, noteEn, s.googleMapsUrl));
        marker.addTo(beachGroup);
        markerById.set(s.id, { marker, layer: 'beach', lat: s.lat, lng: s.lng });
      });

      // Layer 3: Family Eats & Gelato (Rose Emoji Pins)
      const eatsGroup = L.layerGroup();
      CABO_DATA.marinaEats.forEach((e) => {
        const icon = L.divIcon({
          className: 'cm-pin-icon',
          html: `<div class="cm-pin-badge cm-pin-badge--eat">${esc(e.emoji)}</div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16],
          popupAnchor: [0, -16],
        });
        const marker = L.marker([e.lat, e.lng], { icon })
          .bindPopup(buildPopupHtml(`${e.emoji} ${e.nameZh}`, e.nameEn, e.address, e.holidayNoteZh, e.holidayNoteEn, e.googleMapsUrl));
        marker.addTo(eatsGroup);
        markerById.set(e.id, { marker, layer: 'eats', lat: e.lat, lng: e.lng });
      });

      layerGroups.marina = marinaGroup;
      layerGroups.beach = beachGroup;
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
      ['marina', 'beach', 'eats'].forEach((k) => {
        const grp = layerGroups[k];
        if (!grp) return;
        const visible = layerKey === 'all' || layerKey === k;
        if (visible && !leafletMap.hasLayer(grp)) grp.addTo(leafletMap);
        if (!visible && leafletMap.hasLayer(grp)) leafletMap.removeLayer(grp);
      });

      if (shouldFit) {
        if (layerKey === 'marina') {
          leafletMap.fitBounds(CABO_DATA.planMarina.polyline, { padding: [36, 36] });
        } else if (layerKey === 'beach') {
          const allBeachPts = [
            ...(CABO_DATA.planBeachExt.polyline || []),
            ...(CABO_DATA.planBeachExt.medanoPolyline || []),
          ];
          leafletMap.fitBounds(allBeachPts, { padding: [36, 36] });
        } else if (layerKey === 'eats') {
          const eatCoords = CABO_DATA.marinaEats.map((e) => [e.lat, e.lng]);
          leafletMap.fitBounds(eatCoords, { padding: [44, 44], maxZoom: 17 });
        } else {
          leafletMap.fitBounds(CABO_DATA.meta.overviewBounds, { padding: [26, 26] });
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

    if (SVG_NODE_POS[pinId]) {
      state.selectedSvgId = pinId;
      renderSvgMap();
    } else {
      renderSvgInspector(pinId);
    }
  }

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
        renderMarinaEats();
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
    renderMarinaEats();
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
