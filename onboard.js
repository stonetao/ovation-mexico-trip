/* ==========================================================================
   海洋赞礼号 · 船上玩乐与海上巡游全攻略
   Ovation of the Seas Onboard Fun & Sea-Day Guide
   Offline-safe & file:// compatible interactive bilingual app.
   ========================================================================== */

// Embedded verified bilingual Ovation onboard data & image manifest (zero runtime fetch for file:// compatibility)
const ONBOARD_DATA = {
  "meta": {
    "titleZh": "海洋赞礼号 · 船上玩乐与海上巡游全攻略",
    "titleEn": "Ovation of the Seas · Onboard Fun & Sea-Day Guide",
    "subtitleZh": "2026年12月21–29日 8晚航次一家四口（爸爸妈妈 + 6岁小公主 + 60岁长辈）专属：真实甲板层数、身高年龄核验、免费 vs 付费避坑、圣诞庆典、登船15分钟抢位清单与全船免费美食！",
    "subtitleEn": "Dec 21–29, 2026 (8 Nights) Quantum-Class Family Guide for 2 Adults, Our 6-Year-Old Princess & 60yo Senior: Verified Decks, Age/Height Rules, Free vs. Paid Tips, Christmas Events, Boarding App Sprint & Complimentary Dining!",
    "shipNameZh": "皇家加勒比 · 海洋赞礼号（量子级 Quantum Class · 16层甲板）",
    "shipNameEn": "Royal Caribbean Ovation of the Seas (Quantum Class · 16 Decks)",
    "heroImageKey": "onboard-hero-northstar",
    "sectionImages": {
      "kids": "onboard-seaplex-kids",
      "evening": "onboard-two70-christmas"
    },
    "quickBadges": [
      {
        "emoji": "🆓",
        "labelZh": "绝大多数项目 & 美食免费",
        "labelEn": "Most Activities & Dining FREE"
      },
      {
        "emoji": "👧",
        "labelZh": "6岁身高/年龄实测核验",
        "labelEn": "6yo Age & Height Rules Verified"
      },
      {
        "emoji": "👵",
        "labelZh": "60岁室内恒温度假天堂",
        "labelEn": "Heated Indoor Spaces for 60yo"
      },
      {
        "emoji": "🎄",
        "labelZh": "12/24–25 平安夜与圣诞庆典",
        "labelEn": "Dec 24–25 Christmas Festivities"
      }
    ]
  },
  "dayByDaySchedule": [
    {
      "id": "day-1-embark",
      "dayBadgeZh": "12/21 周一 · 登船日",
      "dayBadgeEn": "Day 1 · Mon Dec 21 Embarkation",
      "emoji": "🚢",
      "titleZh": "黄金 15 分钟 App 抢位 + 儿童俱乐部报到 + 启航派对",
      "titleEn": "First-15-Min App Booking Sprint + Adventure Ocean + Sail-Away",
      "summaryZh": "一踏上甲板连免费船上 Wi-Fi 打开 Royal App：先抢 **免费港口日北极星（强烈锁定 12/28 恩塞纳达下午！）**、**iFLY 跳伞** 与 **Two70 晚间黑科技秀**；午餐避开拥挤自助餐直奔 **5层 Café@Two70** 吃热烤牛肉三明治；13:00–15:30 带 6 岁宝贝去 **11层 Adventure Ocean** 开放日注册 Explorers（6–8岁）！",
      "summaryEn": "Connect to free ship Wi-Fi on boarding and open the Royal App immediately: reserve **FREE port-day North Star (target Mon Dec 28 Ensenada PM!)**, **RipCord by iFLY**, and the **Two70 evening show**. Skip crowded Windjammer for lunch at **Deck 5 Café@Two70**, then visit **Deck 11 Adventure Ocean** Open House (1–3:30 PM) to register our 6-year-old for Explorers (6–8)!"
    },
    {
      "id": "day-3-seaday1",
      "dayBadgeZh": "12/23 周三 · 海上巡游日 1",
      "dayBadgeEn": "Day 3 · Wed Dec 23 Sea Day 1",
      "emoji": "🌊",
      "titleZh": "室内玻璃顶温水泳池 + SeaPlex 碰碰车 + Two70 黑科技秀",
      "titleEn": "Indoor Heated Pool + SeaPlex Bumper Cars + Two70 RoboScreen Show",
      "summaryZh": "南下墨西哥途中海风微凉，量子级邮轮的室内优势全面爆发！上午全家畅玩 **14层玻璃顶室内家庭泳池** 与 **15层 SeaPlex 室内碰碰车**；下午 6 岁宝贝去 **Adventure Ocean** 玩科学手工，爸爸妈妈和 60 岁长辈去 **14层 18+ Solarium 玻璃穹顶日光浴场** 泡温水按摩池；晚上全家在 **Two70** 看 6 块机械臂巨幕秀！",
      "summaryEn": "Ocean breezes stay crisp sailing south—Ovation's indoor spaces shine! Enjoy the **Deck 14 Indoor Glass-Roof Family Pool** and **Deck 15 SeaPlex Bumper Cars** in the morning; let our 6-year-old join **Adventure Ocean** crafts while Mom, Dad & Grandma unwind in the **18+ heated Solarium (Deck 14)**; cap the night with **Two70's** dazzling RoboScreen show!"
    },
    {
      "id": "day-4-5-christmas",
      "dayBadgeZh": "12/24–25 · 平安夜 & 圣诞节",
      "dayBadgeEn": "Days 4–5 · Dec 24–25 Christmas",
      "emoji": "🎄",
      "titleZh": "皇家大道巨型圣诞树 + 平安夜颂歌 + 圣诞老人见面会 + 免费圣诞大餐",
      "titleEn": "Esplanade Christmas Tree + Eve Caroling + Santa Visit + Holiday Feast",
      "summaryZh": "白天玩转卡波圣卢卡斯，傍晚回船沉浸在浓浓节日魔法中！12/24 平安夜逛 **4–5层皇家大道巨型圣诞树**、听船员与宾客全船报佳音颂歌、在主餐厅享用免费圣诞主题晚宴（烤火鸡、蜜汁火腿、惠灵顿牛排、树干蛋糕 Bûche de Noël）；12/25 圣诞节上午别忘了在 App 核对 **圣诞老人见面合影** 场次！",
      "summaryEn": "Pair sunny Cabo days with pure holiday magic onboard! On Dec 24 Christmas Eve, gather around the **Royal Esplanade Christmas Tree** for festive caroling and enjoy the complimentary **Main Dining Room Holiday Feast** (Roasted Turkey, Glazed Ham, Beef Wellington & Bûche de Noël). Check the Royal App for **Santa Claus photo times** on Christmas morning (Dec 25)!"
    },
    {
      "id": "day-7-seaday2",
      "dayBadgeZh": "12/27 周日 · 海上巡游日 2",
      "dayBadgeEn": "Day 7 · Sun Dec 27 Sea Day 2",
      "emoji": "🎭",
      "titleZh": "日光浴场悠闲早午餐 + 6岁初试攀岩 + 机器人调饮 + 皇家剧院大秀",
      "titleEn": "Solarium Bistro Brunch + Age-6 Rock Wall + Bionic Bar + Farewell Show",
      "summaryZh": "慢节奏返程海上日！上午去 60 岁长辈最爱的 **14层 Solarium Bistro** 吃清淡阳光早午餐；6 岁小公主刚好达标免费打卡 **15层海上攀岩墙**，再围观 **5层 Bionic Bar** 机械臂摇无酒精果饮；晚上去 **3–5层皇家大剧院** 欣赏免费百老汇级制作秀（*Live. Love. Legs.* 或 *The Beautiful Dream*）与 Music Hall 现场乐队！",
      "summaryEn": "Unhurried sea day heading north! Enjoy a bright, calm brunch at **Solarium Bistro (Deck 14)**; let our 6-year-old conquer the **Rock Climbing Wall (age 6+!)** and watch robotic mixologists at **Bionic Bar (Deck 5)**; dress up for a complimentary **Royal Theater** production (*Live. Love. Legs.* or *The Beautiful Dream*) and live music in **Music Hall**!"
    },
    {
      "id": "day-8-ensenada-hack",
      "dayBadgeZh": "12/28 周一 · 恩塞纳达下午",
      "dayBadgeEn": "Day 8 · Mon Dec 28 Port-Day Hack",
      "emoji": "🚀",
      "titleZh": "恩塞纳达 13:30 提前回船 · 空船免排队刷爆免费北极星 & 碰碰车！",
      "titleEn": "1:30 PM Early Return Hack · Short Lines for FREE North Star & Bumper Cars!",
      "summaryZh": "全航程含金量最高的“错峰秘籍”！周一上午逛完恩塞纳达老街吃好炸鱼塔可与热吉事果，下午 **13:30** 提前回船——趁大半游客还在海蚀喷泉/酒庄，几乎零排队玩 **港口日免费版北极星（North Star）**、**免费 iFLY 模拟跳伞**、**SeaPlex 碰碰车** 和几乎包场的 **14层温水室内泳池**！",
      "summaryEn": "Our #1 insider hack of the whole cruise! Return onboard from Ensenada downtown around **1:30 PM** while crowds are still at La Bufadora—breeze onto **complimentary port-day North Star**, **FREE RipCord by iFLY**, **SeaPlex Bumper Cars**, and a nearly empty **Indoor Heated Pool** with almost zero lines!"
    }
  ],
  "activities": [
    {
      "id": "north-star",
      "category": "thrill",
      "categoryLabelZh": "招牌黑科技",
      "categoryLabelEn": "Signature Thrill",
      "emoji": "🔮",
      "deckZh": "15层 甲板船头（Deck 15 Forward）",
      "deckEn": "Deck 15 Forward",
      "costType": "mixed",
      "costNoteZh": "港口日基础垂直升降免费（强烈推荐 12/28 恩塞纳达下午！）；海上巡游日伸出船舷的加长版为付费项目。",
      "costNoteEn": "FREE basic vertical lift on port days (target Mon Dec 28 Ensenada PM!); Sea-day Extended Experience swinging over the side is paid.",
      "ageHeightRuleZh": "年龄 3岁+（12岁及以下须成人陪同）· 最低身高 42英寸（107 cm）· 体重上限 300 磅",
      "ageHeightRuleEn": "Ages 3+ (12 & under with adult) · Min height 42\" (107 cm) · Max weight 300 lbs",
      "bookingTipZh": "登船连免费 Wi-Fi 后第一时间在 Royal App 抢免费港口日名额（港口日免费位常在开航当天或港口前一天晚间放号，记得随时刷 App！）。",
      "bookingTipEn": "Book in the Royal Caribbean App as soon as you board (complimentary port-day slots release on embarkation day or the evening before port—check the App early!).",
      "bestTimeZh": "12/28 恩塞纳达下午 13:30–15:30（免费 + 排队极短！）",
      "bestTimeEn": "Mon Dec 28 Ensenada PM ~1:30–3:30 PM (FREE + shortest lines!)",
      "isTopPick": true,
      "kidRating": 5,
      "seniorRating": 5,
      "imageKey": "onboard-hero-northstar",
      "titleZh": "North Star® 北极星 360° 玻璃观景舱",
      "titleEn": "North Star® 360° Glass Observation Capsule",
      "kidPitchZh": "快钻进这颗亮晶晶的巨大玻璃宝石里！机械长臂会把我们轻轻举到 90 米高的天空中，像小鸟一样俯瞰整艘白色大邮轮和蓝色大海！",
      "kidPitchEn": "Step inside a sparkling glass jewel pod that gently lifts us 300 feet into the sky—so you can look down like a seagull over our whole cruise ship and the blue Pacific!",
      "summaryZh": "荣获吉尼斯世界纪录的“海上最高观景台”！全封闭玻璃宝石舱由巨型机械臂平稳升至海平面以上 300 英尺（约 90 米），360° 全景饱览邮轮甲板、大海与墨西哥海岸线。全程极稳、有空调玻璃遮风，6 岁小女孩和 60 岁长辈都能零恐惧安全体验！",
      "summaryEn": "Guinness World Record holder for tallest viewing deck on a cruise ship! This enclosed glass observation pod rises smoothly 300 feet above sea level for breathtaking 360° panoramas of Ovation, the ocean, and coastal ports—completely enclosed, steady, and exhilarating for both 6-year-olds and 60-year-olds.",
      "kidNoteZh": "大多数 6 岁女孩身高已轻松超过 42 英寸（107 cm）门槛！玻璃舱全封闭且上升非常平缓，孩子站在窗边看甲板泳池变小玩具超开心。",
      "kidNoteEn": "Most 6-year-olds easily clear the 42\" (107 cm) minimum height! The fully enclosed, gentle lift lets kids marvel at the tiny pools below without feeling scared.",
      "seniorNoteZh": "完全不摇晃、不刺激，舱内可扶扶手站立或靠边观景，有空调不怕高空海风吹，是 60 岁长辈必拍全家福的头号网红点！",
      "seniorNoteEn": "Smooth, enclosed, and wind-free with sturdy handrails—zero sudden drops, making it a top unforgettable family photo moment for a 60-year-old senior!",
      "links": [
        {
          "label": "皇家加勒比官网 · North Star 北极星介绍",
          "labelEn": "Royal Caribbean · North Star Official Page",
          "url": "https://www.royalcaribbean.com/cruise-activities/north-star",
          "source": "Royal Caribbean"
        },
        {
          "label": "Royal Caribbean App 预约攻略",
          "labelEn": "Royal Caribbean App Info",
          "url": "https://www.royalcaribbean.com/booked/royal-app",
          "source": "Royal Caribbean"
        }
      ]
    },
    {
      "id": "ripcord-ifly",
      "category": "thrill",
      "categoryLabelZh": "招牌黑科技",
      "categoryLabelEn": "Signature Thrill",
      "emoji": "🪂",
      "deckZh": "15层 甲板船尾（Deck 15 Aft）",
      "deckEn": "Deck 15 Aft",
      "costType": "mixed",
      "costNoteZh": "港口日 1 分钟初体验免费（须提前在 App 预约）；海上巡游日加长版或二次飞行收费。",
      "costNoteEn": "Complimentary 1-minute first-time flight on port days (App reservation required); sea-day extended sessions carry a fee.",
      "ageHeightRuleZh": "年龄 3岁+（6岁宝宝完全可以飞！13岁以下须家长在场）· 体重严格限重：身高不足 6 英尺限 230 磅内 / 6 英尺及以上限 250 磅内 · 须穿系带运动鞋 + 袜子",
      "ageHeightRuleEn": "Ages 3+ (6yo CAN fly! Under 13 requires parent present) · Strict weight limit: <230 lbs (under 6 ft) / <250 lbs (6 ft+) · Lace-up sneakers & socks required",
      "bookingTipZh": "免费名额极抢手！登船立刻在 Royal App 抢 12/28 恩塞纳达下午或卡波港口时段；每人飞行前现场称重并签电子免责声明，务必带齐运动鞋袜。",
      "bookingTipEn": "Free slots vanish fast—book port-day times in the Royal App right on boarding! Guests are weighed on-site before suiting up; wear lace-up sneakers and socks.",
      "bestTimeZh": "港口日（如 12/28 恩塞纳达下午或卡波上午）抢免费 1 分钟初体验",
      "bestTimeEn": "Port days (e.g., Dec 28 Ensenada PM) for the complimentary 1-minute flight",
      "isTopPick": true,
      "kidRating": 5,
      "seniorRating": 4,
      "imageKey": "onboard-hero-northstar",
      "titleZh": "RipCord by iFLY® 海上甲板模拟跳伞",
      "titleEn": "RipCord by iFLY® Skydiving Simulator",
      "kidPitchZh": "穿上酷酷的太空飞行服和护目镜，钻进超级大风筒里，6岁小超人就能张开手臂在半空中稳稳飞起来啦！奶奶就在玻璃外面给你疯狂拍照！",
      "kidPitchEn": "Zip into a cool superhero flight suit and goggles, step inside a giant glass wind tunnel, and float right in mid-air while Grandma snaps awesome photos right outside!",
      "summaryZh": "量子级邮轮独有的海上垂直风洞模拟跳伞！在专业教练全程手托护航下，6 岁小公主和爸爸妈妈都可以换上免费提供的飞行服、头盔和护目镜，在透明大风洞里安全漂浮 1 分钟，体验真正“飞翔”的感觉；60 岁长辈既可上场尝试，也可在风洞外的玻璃观景台超近距离拍视频！",
      "summaryEn": "A Quantum-class exclusive vertical skydiving wind tunnel right at sea! With a certified flight instructor holding on the entire time, kids as young as 3 (our 6-year-old qualifies!) and parents suit up in complimentary flight gear to float weightlessly for 1 thrilling minute—while Grandma gets crystal-clear front-row videos from the glass viewing gallery!",
      "kidNoteZh": "最低年龄仅 3 岁，6 岁小朋友体重轻、在风洞里飞得特别稳！教练全程手扶指导超级安全；记得提前给她穿好系带防滑运动鞋、袜子和长裤。",
      "kidNoteEn": "Minimum age is just 3! Lightweight 6-year-olds float effortlessly while the instructor guides them gently the whole time. Bring lace-up sneakers, socks, and pants.",
      "seniorNoteZh": "长辈如果不方便体验强风漂浮（有肩颈/腰背旧伤不建议飞），风洞外侧设有宽敞玻璃观景区域，不用花钱就能近距离看全家“飞天”大笑！",
      "seniorNoteEn": "If Grandma prefers to stay grounded (skip flying with shoulder/back sensitivity), the glass observation deck offers a super fun front-row seat for photos & laughs!",
      "links": [
        {
          "label": "皇家加勒比官网 · RipCord by iFLY 模拟跳伞",
          "labelEn": "Royal Caribbean · RipCord by iFLY",
          "url": "https://www.royalcaribbean.com/cruise-activities/ripcord-by-ifly",
          "source": "Royal Caribbean"
        }
      ]
    },
    {
      "id": "seaplex-bumper-cars",
      "category": "kids",
      "categoryLabelZh": "亲子爆款",
      "categoryLabelEn": "Family Fun",
      "emoji": "🚗",
      "deckZh": "15层 甲板船尾（Deck 15 Aft）",
      "deckEn": "Deck 15 Aft",
      "costType": "free",
      "costNoteZh": "100% 免费畅玩！含碰碰车、旱冰、篮球/匹克球、乒乓球、Xbox 游戏区及场内免费热狗屋。",
      "costNoteEn": "100% FREE! Includes bumper cars, roller skating, basketball/pickleball, table tennis, Xbox lounge & complimentary SeaPlex Dog House.",
      "ageHeightRuleZh": "碰碰车：5岁+ 且 42英寸（107 cm）可与成人同乘；8岁+ 且 48英寸（122 cm）方可独驾（6岁宝宝与爸妈合开一辆！）",
      "ageHeightRuleEn": "Bumper Cars: Ages 5+ & 42\" (107 cm) to ride with an adult; Ages 8+ & 48\" (122 cm) to drive solo (our 6yo rides with Mom or Dad!)",
      "bookingTipZh": "碰碰车通常为现场排队（无需提前 App 抢号，按每日 Cruise Compass 时段开放）；海上日排队较长，建议开门前 15 分钟到场或 12/28 恩塞纳达下午错峰连刷！",
      "bookingTipEn": "Bumper cars run first-come, first-served during scheduled sessions (check Royal App daily timetable). Arrive 15 min early on sea days—or breeze right on during Dec 28 Ensenada afternoon!",
      "bestTimeZh": "12/23 海上日早场 & 12/28 恩塞纳达下午（几乎免排队！）",
      "bestTimeEn": "Dec 23 Sea Day early session & Dec 28 Ensenada PM (short lines!)",
      "isTopPick": true,
      "kidRating": 5,
      "seniorRating": 4,
      "imageKey": "onboard-seaplex-kids",
      "titleZh": "SeaPlex® 海上最大室内运动馆（碰碰车 / 旱冰 / 游戏）",
      "titleEn": "SeaPlex® Indoor Sports Complex (Bumper Cars & More)",
      "kidPitchZh": "在大游轮里开彩色发光碰碰车追着爸爸妈妈撞来撞去，还能穿轮滑鞋转圈圈，玩饿了旁边车车里就能免费领香喷喷的热狗吃！",
      "kidPitchEn": "Zoom glowing bumper cars across the biggest indoor arena at sea, spin on roller skates, play games, and grab free hot dogs right inside the hall!",
      "summaryZh": "全海上最大的室内多功能活力馆，刮风下雨全不受影响！按时段神奇变身：最火爆的 **海上碰碰车**、复古四轮旱冰场、全场篮球/匹克球/足球场，二楼夹层还有乒乓球、桌上足球和免费 Xbox 电子游戏区，饿了旁边 **SeaPlex Dog House** 现点免费热狗！",
      "summaryEn": "The largest indoor active space at sea—completely weatherproof for cool December Pacific days! The arena transforms throughout the day between crowd-favorite **bumper cars**, roller skating, basketball/pickleball, mezzanine table tennis & Xbox lounges, plus complimentary hot dogs at **SeaPlex Dog House** right beside the court.",
      "kidNoteZh": "6 岁女孩刚好超过 5 岁 & 42 英寸要求，可以坐副驾和爸爸妈妈一起开碰碰车狂笑！旱冰场免费提供儿童轮滑鞋与护具。",
      "kidNoteEn": "At age 6 and 42\"+, she rides happily beside Mom or Dad in the bumper cars! Complimentary kids' roller skates and pads are provided during skating sessions.",
      "seniorNoteZh": "二楼环绕观景夹层配有软座空调区域，60 岁长辈不用挤队伍，舒舒服服俯瞰楼下全家开碰碰车、打乒乓球或顺手拿份热狗休息！",
      "seniorNoteEn": "The upstairs mezzanine offers comfy indoor seating looking straight down over the bumper-car arena—easy, warm viewing for Grandma!",
      "links": [
        {
          "label": "皇家加勒比官网 · SeaPlex 室内运动馆",
          "labelEn": "Royal Caribbean · SeaPlex Official Page",
          "url": "https://www.royalcaribbean.com/cruise-activities/seaplex",
          "source": "Royal Caribbean"
        }
      ]
    },
    {
      "id": "pools-splashaway-bay",
      "category": "kids",
      "categoryLabelZh": "亲子戏水",
      "categoryLabelEn": "Pools & Water Park",
      "emoji": "💦",
      "deckZh": "14层 泳池甲板（Deck 14 Midship）",
      "deckEn": "Deck 14 Midship",
      "costType": "free",
      "costNoteZh": "100% 免费！含全天候室内玻璃顶家庭泳池、室外主泳池、热按摩池、Splashaway Bay 儿童水上乐园与免费池畔大毛巾。",
      "costNoteEn": "100% FREE! Indoor climate-controlled family pool, outdoor main pool, whirlpools, Splashaway Bay kids aqua park & complimentary pool towels.",
      "ageHeightRuleZh": "全年龄开放（12岁以下须成人看护，须已戒尿不湿）；Splashaway Bay 彩色大水滑梯最低身高 42 英寸（107 cm）",
      "ageHeightRuleEn": "All ages (under 12 supervised; fully potty-trained required); Splashaway Bay larger slides min height 42\" (107 cm)",
      "bookingTipZh": "无需预约！12 月洛杉矶与恩塞纳达附近海风较凉，优先去 **14层玻璃屋顶室内家庭泳池** 恒温戏水；到了 24–27°C 暖和的卡波再尽情打卡室外 **Splashaway Bay** 水上乐园！",
      "bookingTipEn": "No reservation needed! On chilly LA/Catalina/Ensenada days, head straight to the **Deck 14 Indoor Glass-Roof Family Pool**; enjoy outdoor **Splashaway Bay** in warm 75–81°F Cabo!",
      "bestTimeZh": "海上日上午 9:30 前（避开午间人潮）& 12/28 下午包场体验",
      "bestTimeEn": "Sea-day mornings before 9:30 AM & Dec 28 Ensenada afternoon",
      "isTopPick": true,
      "kidRating": 5,
      "seniorRating": 5,
      "imageKey": "onboard-seaplex-kids",
      "titleZh": "室内恒温家庭泳池 & Splashaway Bay 儿童水上乐园",
      "titleEn": "Indoor Heated Family Pool & Splashaway Bay Aqua Park",
      "kidPitchZh": "就算外面海风凉凉的，大玻璃屋顶里面的蓝色泳池也暖呼呼的！到了暖和的卡波还能冲进 Splashaway Bay 玩彩色水滑梯、水炮和会翻倒的大水桶！",
      "kidPitchEn": "Splash in the warm glass-roofed indoor family pool even on breezy sea days—then dash into colorful Splashaway Bay's water slides, fountains, and giant tipping bucket in sunny Cabo!",
      "summaryZh": "海洋赞礼号 14 层泳池甲板特别适合 12 月冬季航线！除露天主泳池、大银幕星空影院和热按摩池外，还专门配有**全天候恒温玻璃屋顶室内家庭泳池**（带孩子全年不挨冻），以及现代升级版 **Splashaway Bay 儿童戏水乐园**（非老旧 H2O Zone，配备彩色迷你水滑梯、水炮喷泉与倾泻大水桶），旁边就是免费 **Sprinkles 软冰淇淋机**！",
      "summaryEn": "Ovation's Deck 14 pool deck is tailor-made for a December cruise! Alongside the outdoor main pool and giant movie screen, it features a **climate-controlled Indoor Glass-Roof Family Pool** (warm on cool California/Baja sea days!) and modern **Splashaway Bay** kids' aqua park (slides, water cannons & giant drench bucket)—steps from unlimited free **Sprinkles** soft-serve!",
      "kidNoteZh": "泳池边免费提供儿童浮力救生背心！6 岁小女孩穿泳衣在室内温水池游泳、到暖和海域玩 Splashaway Bay 滑梯，出来马上炫一支免费冰淇淋蛋筒！",
      "kidNoteEn": "Complimentary child swim vests are racked right poolside! Warm indoor swimming on cool days + Splashaway Bay slides in Cabo + free Sprinkles cones = 6-year-old heaven.",
      "seniorNoteZh": "室内玻璃屋顶家庭泳池周围摆满带软垫的温暖躺椅和热按摩池，60 岁长辈吹不到冷风，坐着喝热茶看孙女戏水超安心！",
      "seniorNoteEn": "Cushioned indoor loungers and warm whirlpools under the glass roof keep Grandma cozy out of the ocean wind while watching the kids swim.",
      "links": [
        {
          "label": "皇家加勒比官网 · Splashaway Bay 儿童戏水乐园",
          "labelEn": "Royal Caribbean · Splashaway Bay Aqua Park",
          "url": "https://www.royalcaribbean.com/cruise-activities/splashaway-bay",
          "source": "Royal Caribbean"
        },
        {
          "label": "海洋赞礼号 14 层甲板平面图",
          "labelEn": "Ovation of the Seas Deck Plans",
          "url": "https://www.royalcaribbean.com/cruise-ships/ovation-of-the-seas/deck-plans",
          "source": "Royal Caribbean"
        }
      ]
    },
    {
      "id": "adventure-ocean",
      "category": "kids",
      "categoryLabelZh": "免费托育乐园",
      "categoryLabelEn": "Kids Club",
      "emoji": "🧪",
      "deckZh": "11–12层 甲板船头（Decks 11–12 Forward）",
      "deckEn": "Decks 11–12 Forward",
      "costType": "free",
      "costNoteZh": "日间及晚间 22:00 前 100% 免费托管！（22:00–01:00 深夜托管为可选按小时收费）",
      "costNoteEn": "100% FREE daytime & evening sessions until 10:00 PM! (Optional Late Night Party Zone 10 PM–1 AM carries an hourly fee.)",
      "ageHeightRuleZh": "6岁女孩专属分组：**Explorers（6–8岁探索家组）** · 须在登船日办理家长注册",
      "ageHeightRuleEn": "Dedicated group for our 6-year-old: **Explorers (Ages 6–8)** · Parent registration required on Day 1",
      "bookingTipZh": "12/21 登船当天下午（约 13:00–15:30）带小朋友去 **11层船头** 参加 Open House 参观注册、认识老师，并提前了解圣诞特别手作场次！",
      "bookingTipEn": "Visit Deck 11 Forward during Day 1 Open House (~1:00–3:30 PM) so she can meet the friendly youth counselors, tour the playrooms & sign up for holiday crafts!",
      "bestTimeZh": "海上日下午（14:00–17:00）或晚间（19:00–22:00），解放爸妈与长辈！",
      "bestTimeEn": "Sea-day afternoons (2–5 PM) or evenings (7–10 PM) for adult relaxation time!",
      "isTopPick": true,
      "kidRating": 5,
      "seniorRating": 5,
      "imageKey": "onboard-seaplex-kids",
      "titleZh": "Adventure Ocean® 青少年俱乐部（6–8岁 Explorers）",
      "titleEn": "Adventure Ocean® Kids Club (Explorers 6–8)",
      "kidPitchZh": "欢迎来到 6 岁小小探险家的秘密基地！这里有好玩的泡泡科学实验、海盗寻宝游戏、圣诞手工画画，还能交到好多来自世界各地的小朋友！",
      "kidPitchEn": "Welcome to the 6-year-old Explorers clubhouse! Do cool volcano science experiments, craft Christmas ornaments, play pirate games, and make new cruise besties!",
      "summaryZh": "皇家加勒比屡获大奖的免费儿童俱乐部！由受过专业教育与急救培训的国际老师带队，6 岁女孩专属 **Explorers（6–8 岁）** 空间每天分上午、下午、晚间三段免费开放，涵盖趣味科学小实验、圣诞节庆手作、主题派对与互动游戏——既让孩子玩到不想走，又给爸爸妈妈和 60 岁长辈留出宝贵的 Solarium 成人日光浴场或晚间看秀独处时光！",
      "summaryEn": "Royal Caribbean's award-winning complimentary youth program staffed by degreed, CPR-certified counselors! Our 6-year-old joins the **Explorers (ages 6–8)** group for morning, afternoon, and evening sessions packed with hands-on science labs, Christmas crafts, themed parties, and group games—giving parents and Grandma stress-free time at the 18+ Solarium or evening lounges!",
      "kidNoteZh": "完全按同龄 6–8 岁分组，游戏既不会太幼稚也不会太难，圣诞航次通常还会安排特别的节日手作与圣诞派对！",
      "kidNoteEn": "Tailored right to 6–8 year olds (never too babyish!), with extra festive holiday crafts and themed parties throughout Christmas week.",
      "seniorNoteZh": "带娃家庭的超级充电神器！把孙女放心交给免费俱乐部 2 小时，60 岁长辈和爸爸妈妈就能安安静静去 14 层 18+ Solarium 泡按摩池或去餐厅悠闲喝下午茶。",
      "seniorNoteEn": "A sanity-saver for multi-generational cruising—gives Grandma and parents guilt-free peaceful hours in the 18+ Solarium or Two70 lounge!",
      "links": [
        {
          "label": "皇家加勒比官网 · Adventure Ocean 儿童俱乐部",
          "labelEn": "Royal Caribbean · Adventure Ocean",
          "url": "https://www.royalcaribbean.com/cruise-activities/adventure-ocean",
          "source": "Royal Caribbean"
        }
      ]
    },
    {
      "id": "rockwall-flowrider",
      "category": "thrill",
      "categoryLabelZh": "户外运动",
      "categoryLabelEn": "Deck Sports",
      "emoji": "🧗",
      "deckZh": "15层 甲板船尾（Deck 15 Aft）",
      "deckEn": "Deck 15 Aft",
      "costType": "free",
      "costNoteZh": "100% 免费！（FlowRider 一对一私教课为可选付费，公共排队体验完全免费）",
      "costNoteEn": "100% FREE! (Open stand-by queues are complimentary; optional private surf lessons are paid.)",
      "ageHeightRuleZh": "攀岩墙：最低 **6岁+**（6岁小公主刚好能爬！需干衣服+袜子）｜ FlowRider 冲浪：趴板 **52英寸（132 cm）** / 站立 **58英寸（147 cm）**（多数 6 岁宝宝不足 52 英寸！）",
      "ageHeightRuleEn": "Rock Wall: Min age **6+** (6yo qualifies! Dry clothes & socks) | FlowRider: **52\" (132 cm)** boogie board / **58\" (147 cm)** stand-up (most 6-year-olds are under 52\"!)",
      "bookingTipZh": "无需 App 预约，现场排队并由家长在现场/App 签免责声明即可；建议提前告诉 6 岁宝贝可以爬攀岩墙、但冲浪看台是给爸爸妈妈加油的，避免临场落差！",
      "bookingTipEn": "Walk-up lines with parent waiver required. Prep your 6-year-old beforehand: she gets to climb the Rock Wall, while FlowRider is for cheering on Mom & Dad from the bleachers!",
      "bestTimeZh": "暖和的卡波停靠日午后或 12/27 阳光海上日",
      "bestTimeEn": "Warm Cabo afternoons or sunny Dec 27 Sea Day",
      "isTopPick": false,
      "kidRating": 4,
      "seniorRating": 3,
      "imageKey": "onboard-hero-northstar",
      "titleZh": "海上攀岩墙（6岁达标！）& FlowRider® 甲板冲浪",
      "titleEn": "Rock Climbing Wall (Age 6+!) & FlowRider® Surf Simulator",
      "kidPitchZh": "6岁啦，终于长高到可以绑上安全绳爬海上彩色攀岩墙啦！爬到顶上叮咚敲响大铜铃，再去旁边看台给冲浪摔进大水花里的爸爸妈妈加油大笑！",
      "kidPitchEn": "Turning 6 means you're officially old enough to clip into the Rock Climbing Wall and ring the victory bell—then cheer and giggle from the bleachers while Mom & Dad ride the FlowRider waves!",
      "summaryZh": "15 层船尾的户外运动组合！30 英尺高的**海上攀岩墙**最低年龄刚好是 **6 岁**，免费提供安全带、头盔与攀岩鞋，新手线路对 6 岁孩子非常友好；旁边的 40 英尺 **FlowRider® 甲板冲浪池** 需身高满 **52 英寸（132 cm）** 才能趴板（满 58 英寸站立），大多数 6 岁孩子尚未达标，刚好适合爸爸妈妈挑战、小朋友和奶奶在看台加油拍照！",
      "summaryEn": "Deck 15 Aft's sunny outdoor action duo! Our 6-year-old just hits the **age 6+** minimum for the 30-ft **Rock Climbing Wall** (free harness, helmet & climbing shoes; beginner routes available). Next door, the 40-ft **FlowRider®** surf simulator requires **52\" (132 cm)** for boogie boarding (**58\"** stand-up)—usually too tall for a 6-year-old, making it a hilarious spectator event to cheer on Mom & Dad!",
      "kidNoteZh": "⚠️ 实用提醒：攀岩必须穿干爽衣服 + 袜子（船方提供攀岩鞋），建议上午先爬墙再下泳池！FlowRider 因 52 英寸限制，提前打好预防针避免宝贝失望。",
      "kidNoteEn": "⚠️ Parent Tip: Climb BEFORE swimming (dry clothes & socks required for Rock Wall), and set expectations early about FlowRider's strict 52\" height bar.",
      "seniorNoteZh": "两个项目旁都配有露天阶梯看台和栏杆观景位，60 岁长辈坐着晒暖阳拍孙女攀岩和爸妈冲浪跌水的搞笑瞬间特别欢乐（注意带防风外套）。",
      "seniorNoteEn": "Shaded and sunny stadium seating right beside FlowRider lets Grandma relax and capture hilarious wipeout videos!",
      "links": [
        {
          "label": "皇家加勒比官网 · 海上攀岩墙",
          "labelEn": "Royal Caribbean · Rock Climbing Wall",
          "url": "https://www.royalcaribbean.com/cruise-activities/rock-climbing-wall",
          "source": "Royal Caribbean"
        },
        {
          "label": "皇家加勒比官网 · FlowRider 甲板冲浪",
          "labelEn": "Royal Caribbean · FlowRider Surf Simulator",
          "url": "https://www.royalcaribbean.com/cruise-activities/flowrider",
          "source": "Royal Caribbean"
        }
      ]
    },
    {
      "id": "solarium-retreat",
      "category": "relax",
      "categoryLabelZh": "长辈最爱",
      "categoryLabelEn": "Senior Sanctuary",
      "emoji": "🌿",
      "deckZh": "14层 甲板船头（Deck 14 Forward · 跨越13–14层阶梯观景）",
      "deckEn": "Deck 14 Forward (Tiered Glass Conservatory)",
      "costType": "free",
      "costNoteZh": "100% 免费入场！含层叠无边感泳池、恒温按摩池、绿植软垫躺椅与日间茶水。",
      "costNoteEn": "100% FREE! Tiered cascading pools, heated whirlpools, lush conservatory loungers & panoramic ocean views.",
      "ageHeightRuleZh": "严格 **18岁及以上成人专属**（皇家加勒比最新全舰队政策已由 16+ 升至 18+；注：旁边的 Solarium Bistro 餐厅允许全年龄用餐）",
      "ageHeightRuleEn": "Strictly **18+ Adults-Only** (updated fleetwide from 16+ to 18+; note Solarium Bistro dining venue welcomes all ages)",
      "bookingTipZh": "无需预约！海上日 9:00 前去最容易占到面朝船头落地玻璃的黄金软垫躺椅；带娃时可趁 6 岁宝贝在 Adventure Ocean 玩耍时让长辈和爸妈一起来享受！",
      "bookingTipEn": "No reservation needed! Arrive before 9:00 AM on sea days for front-row forward ocean-view daybeds—pair effortlessly with our 6-year-old's Adventure Ocean sessions!",
      "bestTimeZh": "12/23 & 12/27 海上巡游日清晨/午后（外面凉风飕飕，里面温暖如春！）",
      "bestTimeEn": "Dec 23 & Dec 27 Sea Days (toasty warm inside while Pacific winds stay cool!)",
      "isTopPick": true,
      "kidRating": 1,
      "seniorRating": 5,
      "imageKey": "onboard-two70-christmas",
      "titleZh": "Solarium® 室内玻璃穹顶恒温日光浴场（60岁长辈最爱！）",
      "titleEn": "The Solarium® Heated Glass-Canopy Adult Retreat",
      "kidPitchZh": "这里是只给爷爷奶奶和爸爸妈妈休息的安静秘密玻璃大花园，我去 Adventure Ocean 玩科学小实验的时候，奶奶就可以来这里泡暖暖的泡泡池晒太阳！",
      "kidPitchEn": "This peaceful glass jungle is Grandma, Mom & Dad's grown-up retreat—while you play at Adventure Ocean, Grandma gets to soak in warm bubbly hot tubs overlooking the sea!",
      "summaryZh": "量子级海洋赞礼号被无数老邮轮客封神的王牌空间！位于船头最高处、全玻璃穹顶包裹的恒温热带植物日光浴场，彻底隔绝 12 月太平洋冷风：层叠跌水泳池、多个热气腾腾的按摩泡池、超舒适宽大软垫躺椅与 180° 无遮挡船头海景，安静优雅无喧嚣，对 60 岁长辈简直是天堂级享受！",
      "summaryEn": "Widely hailed as one of the finest adult sanctuaries at sea! Tucked beneath a soaring climate-controlled glass canopy at the very front of Ovation, the Solarium blocks chilly December Pacific winds while offering cascading pools, steaming whirlpools, plush daybeds, lush greenery, and uninterrupted 180° bow views—pure heaven for a 60-year-old senior!",
      "kidNoteZh": "⚠️ 泳池与躺椅区严格执行 **18+ 成人限定**，6 岁小朋友不可入内戏水（宝贝请去隔壁仅隔一道门的 14 层恒温室内家庭泳池！）。",
      "kidNoteEn": "⚠️ Strictly **18+ only** for pools and loungers—our 6-year-old enjoys the heated Indoor Family Pool right next door on Deck 14!",
      "seniorNoteZh": "60 岁长辈五星满分推荐！暖气充足、不晒黑、不吹风、无吵闹，泡完温水按摩池转个身就能在旁边的 Solarium Bistro 吃清淡健康的免费地中海早午餐！",
      "seniorNoteEn": "5-star senior highlight! Warm, serene, wind-free, and right beside Solarium Bistro for light, healthy complimentary breakfasts and lunches.",
      "links": [
        {
          "label": "皇家加勒比官网 · Solarium 成人日光浴场",
          "labelEn": "Royal Caribbean · The Solarium",
          "url": "https://www.royalcaribbean.com/cruise-activities/solarium",
          "source": "Royal Caribbean"
        }
      ]
    },
    {
      "id": "two70-show",
      "category": "shows",
      "categoryLabelZh": "必看黑科技秀",
      "categoryLabelEn": "Signature Show",
      "emoji": "✨",
      "deckZh": "4–5层 船尾（Decks 4–5 Aft，6层设观景夹层）",
      "deckEn": "Decks 4–5 Aft (with Deck 6 Balcony)",
      "costType": "free",
      "costNoteZh": "100% 免费！白天是绝美 270° 海景休息厅，夜晚变身世界级黑科技多媒体剧场。",
      "costNoteEn": "100% FREE! Sweeping 270° ocean lounge by day; cutting-edge multimedia RoboScreen theater by night.",
      "ageHeightRuleZh": "全年龄友好（演出灯光与音响绚丽震撼，建议提前 20 分钟挑视野好、离音响略远的中区座位）",
      "ageHeightRuleEn": "All ages welcome (dazzling visuals & music—arrive 20 min early for centered mid-tier seats)",
      "bookingTipZh": "登船后尽快在 Royal App 预约晚间主秀免费座位（名额抢手）；如果未抢到预约，开场前 15 分钟通常开放现场候补入场！",
      "bookingTipEn": "Reserve complimentary show seats in the Royal App on Day 1! Stand-by seating typically opens 15 minutes before showtime if booked full.",
      "bestTimeZh": "白天随时看海喝咖啡（旁连 Café@Two70）；12/23 海上日晚间看主秀！",
      "bestTimeEn": "Daytime ocean lounging anytime + Dec 23 Sea Day evening production show!",
      "isTopPick": true,
      "kidRating": 5,
      "seniorRating": 5,
      "imageKey": "onboard-two70-christmas",
      "titleZh": "Two70® 270°全景厅 & 机器人巨幕大秀（Pixels）",
      "titleEn": "Two70® Panoramic Lounge & RoboScreen Show (Pixels)",
      "kidPitchZh": "白天是一面三层楼高的超级大海景落地窗，天黑后魔法就启动啦！6 块会跳舞的大机器人屏幕加上空中飞人杂技，比动画电影还要酷炫！",
      "kidPitchEn": "By day it's a giant three-story ocean window—and after sunset, six dancing robotic screens, sparkling light projections, and flying acrobats turn the whole room into magic!",
      "summaryZh": "海洋赞礼号最惊艳的灵魂地标！白天透过三层楼高的 270° 弧形落地窗看邮轮尾流白浪翻滚、窝在软沙发看海；入夜后窗户化身巨幕投影 **Vistarama**，配合 6 块随机械臂凌空翻转共舞的 **RoboScreens**、现场歌手与高空杂技，上演赞礼号标志性黑科技多媒体大秀 ***Pixels***（具体轮换剧目如 *Pixels* / *Spectra's Cabaret* 以当航次 Royal App 为准），全程免费！",
      "summaryEn": "Ovation's architectural showstopper! By day, sink into plush armchairs facing three-story 270° panoramic sea windows; after dark, the glass transforms into seamless **Vistarama** digital projection walls paired with six dancing robotic **RoboScreens**, live vocalists, and aerialists for Ovation's signature high-tech production ***Pixels*** (confirm exact nightly rotation in the Royal App)—100% complimentary!",
      "kidNoteZh": "6 块会移动跳舞的巨型机器人屏幕 + 缤纷色彩投影 + 空中飞人，完全不需要懂英文就能把 6 岁小朋友看得目瞪口呆！",
      "kidNoteEn": "Zero language barrier—glowing visuals, dancing robotic screens, and soaring aerialists keep a 6-year-old completely spellbound!",
      "seniorNoteZh": "60 岁长辈白天和晚上都会爱上这里！白天紧挨着 5 层 Café@Two70 拿杯热茶免费看 270° 无敌尾流海景，晚上坐软包扶手椅舒舒服服赏世界级视觉大秀。",
      "seniorNoteEn": "Daytime paradise for Grandma (steps from Café@Two70 snacks with 270° wake views) and effortless seated spectacle at night!",
      "links": [
        {
          "label": "皇家加勒比官网 · Two70 全景黑科技剧场",
          "labelEn": "Royal Caribbean · Two70 Venue",
          "url": "https://www.royalcaribbean.com/cruise-activities/two-seventy",
          "source": "Royal Caribbean"
        }
      ]
    },
    {
      "id": "royal-theater-music-hall",
      "category": "shows",
      "categoryLabelZh": "免费大秀 & 乐队",
      "categoryLabelEn": "Theater & Music",
      "emoji": "🎭",
      "deckZh": "皇家大剧院 3–5层船头 ｜ Music Hall 3–4层船尾",
      "deckEn": "Royal Theater Decks 3–5 Fwd | Music Hall Decks 3–4 Aft",
      "costType": "free",
      "costNoteZh": "100% 免费！无需额外购票即可连看多场百老汇级大型歌舞制作秀与现场乐队。",
      "costNoteEn": "100% FREE! Multiple Broadway-caliber stage productions, headline guest entertainers & live bands included.",
      "ageHeightRuleZh": "全年龄欢迎（大剧院一般分 19:00/19:30 早场与 21:00/21:30 晚场，带 6 岁小朋友和长辈优选早场！）",
      "ageHeightRuleEn": "All ages welcome (typically early ~7:00/7:30 PM & late ~9:00/9:30 PM shows—pick early shows for 6yo & 60yo!)",
      "bookingTipZh": "海洋赞礼号皇家大剧院主秀通常先到先坐（开场前 20–25 分钟入场选一楼中段视野最佳），具体时间每日查看 Royal App。",
      "bookingTipEn": "Royal Theater shows are usually open seating—arrive 20–25 min early for prime main-floor center seats (check daily times in Royal App).",
      "bestTimeZh": "海上日或港口日晚餐后早场（约 19:00 / 20:00）",
      "bestTimeEn": "Early evening shows (~7:00/8:00 PM) on sea days & calm port nights",
      "isTopPick": false,
      "kidRating": 4,
      "seniorRating": 5,
      "imageKey": "onboard-two70-christmas",
      "titleZh": "皇家大剧院原创大秀 & Music Hall 现场乐队",
      "titleEn": "Royal Theater Production Shows & Music Hall Live Bands",
      "kidPitchZh": "换上漂亮的小裙子，走进超级气派的红丝绒大剧院，看穿着闪亮羽毛翅膀的舞者姐姐唱歌、翻跟头和空中飞舞！",
      "kidPitchEn": "Dress up for the big red-velvet theater to watch sparkling dancers, soaring acrobats, and colorful musical sets—just like a fairy-tale Broadway show!",
      "summaryZh": "海洋赞礼号两场招牌原创大型舞台制作均在皇家大剧院免费上演：充满拉斯维加斯华丽歌舞与高空杂技的 ***Live. Love. Legs.***，以及融合动人剧情、奇幻舞美与空中特技的 ***The Beautiful Dream***，此外还有特邀魔术师/喜剧/器乐大师客座秀！看完秀还可去双层 **Music Hall** 听现场致敬乐队演奏经典金曲。",
      "summaryEn": "Catch Ovation's complimentary full-scale original productions in the grand Royal Theater: high-energy Vegas-style spectacle ***Live. Love. Legs.*** (dazzling costumes, powerhouse vocals & aerialists) and visually enchanting ***The Beautiful Dream***, plus guest magicians & headliners—then enjoy live tribute bands in two-story **Music Hall**!",
      "kidNoteZh": "华丽灯光、旋转舞台、魔术与空中飞人视觉冲击力强，早场 45–50 分钟时长刚好不会让 6 岁宝宝犯困。",
      "kidNoteEn": "Sparkling costumes, magic acts, and crisp 45–50 minute show lengths keep a 6-year-old engaged at early evening performances.",
      "seniorNoteZh": "60 岁长辈最钟爱的邮轮晚间仪式感！大剧院配有软座扶手与空调，Music Hall 还能听经典摇滚/爵士现场演奏。",
      "seniorNoteEn": "A classic cruise highlight for seniors—plush theater seating, top-notch live musicians, and nostalgic tribute bands in Music Hall.",
      "links": [
        {
          "label": "皇家加勒比官网 · 海洋赞礼号演出与娱乐",
          "labelEn": "Royal Caribbean · Ovation Entertainment",
          "url": "https://www.royalcaribbean.com/cruise-ships/ovation-of-the-seas/things-to-do",
          "source": "Royal Caribbean"
        },
        {
          "label": "皇家加勒比官网 · Music Hall 音乐厅",
          "labelEn": "Royal Caribbean · Music Hall",
          "url": "https://www.royalcaribbean.com/cruise-activities/music-hall",
          "source": "Royal Caribbean"
        }
      ]
    },
    {
      "id": "bionic-bar-esplanade",
      "category": "kids",
      "categoryLabelZh": "趣味打卡",
      "categoryLabelEn": "Robot Show & Stroll",
      "emoji": "🤖",
      "deckZh": "5层 皇家大道（Deck 5 Midship · Royal Esplanade）",
      "deckEn": "Deck 5 Midship (Royal Esplanade)",
      "costType": "paid",
      "costNoteZh": "围观机器人调酒 100% 免费！点一杯无酒精果饮/鸡尾酒按单收费（或含在 Refreshment / Deluxe 饮品套餐内）。",
      "costNoteEn": "Watching the robots is 100% FREE! Custom mocktails/cocktails are priced per drink (or included in Refreshment/Deluxe drink packages).",
      "ageHeightRuleZh": "全年龄可围观；儿童可在平板上自己选果汁配方定制无酒精 Mocktail！",
      "ageHeightRuleEn": "All ages welcome to watch; kids can design custom non-alcoholic fruit mocktails on the tablet!",
      "bookingTipZh": "无需预约！选一个不拥挤的下午时段，让 6 岁小朋友亲手在平板上点一杯无酒精草莓芒果“太空特饮”，看两只巨型机械臂现场精准倒冰摇匀！",
      "bookingTipEn": "No booking needed—stop by in the afternoon so our 6-year-old can design a non-alcoholic fruity 'space mocktail' on the tablet and watch the twin robot arms shake it live!",
      "bestTimeZh": "海上日下午茶时段或晚饭前顺路打卡（5层中庭）",
      "bestTimeEn": "Sea-day afternoons or before dinner along Deck 5 Esplanade",
      "isTopPick": false,
      "kidRating": 5,
      "seniorRating": 4,
      "imageKey": "onboard-seaplex-kids",
      "titleZh": "Bionic Bar® 机器人调酒师 & 皇家大道漫步",
      "titleEn": "Bionic Bar® Robotic Mixologists & Royal Esplanade",
      "kidPitchZh": "快看！两只银闪闪的超级机器人手臂正在跟着音乐跳舞，还会咔嚓咔嚓加冰块、摇摇杯，亲手给你调出一杯粉色草莓太空果汁呢！",
      "kidPitchEn": "Watch two gleaming robotic arms dance to the beat, scoop ice, shake the tumbler, and pour your very own custom pink strawberry space mocktail!",
      "summaryZh": "海洋赞礼号 5 层中庭最具未来感的打卡点！两台精准机械臂根据平板订单自动取杯、加冰、倒果汁、摇晃装杯，大屏幕还会滚动显示配方与趣闻，周围就是贯通 4–5 层的 **Royal Esplanade 皇家大道**（免税店、Café Promenade 24小时咖啡点心、Sorrento's 免费披萨与圣诞大树全在这里！）。",
      "summaryEn": "One of the coolest stops along Ovation's vibrant two-story **Royal Esplanade (Decks 4–5)**! Twin robotic mixologists muddle, shake, and pour custom cocktails and non-alcoholic kid mocktails ordered via tablet while digital displays track every move—surrounded by duty-free shops, free Café Promenade snacks, Sorrento's Pizza, and the ship's Christmas tree!",
      "kidNoteZh": "6 岁小朋友对机械臂摇饮料简直着迷！点一杯无酒精果饮一家人分着尝，顺便就能录一条超可爱的互动短视频。",
      "kidNoteEn": "A huge 6-year-old crowd-pleaser—order one fun non-alcoholic fruit mocktail for the robotic show and capture a priceless reaction video!",
      "seniorNoteZh": "平坦室内空调步行大道，4–5 层逛店、喝免费热茶、吃披萨和看机器人全在几步之内，长辈雨天冷天散步超舒服。",
      "seniorNoteEn": "Level, climate-controlled indoor promenade linking shops, free Café Promenade tea/pastries, and easy seating—great for indoor strolling.",
      "links": [
        {
          "label": "皇家加勒比官网 · Bionic Bar 机器人酒吧",
          "labelEn": "Royal Caribbean · Bionic Bar",
          "url": "https://www.royalcaribbean.com/cruise-dining/bionic-bar",
          "source": "Royal Caribbean"
        }
      ]
    },
    {
      "id": "christmas-celebrations",
      "category": "holiday",
      "categoryLabelZh": "圣诞限定庆典",
      "categoryLabelEn": "Christmas Special",
      "emoji": "🎅",
      "deckZh": "4–5层 皇家大道 · 3–5层主餐厅 · 14层甲板",
      "deckEn": "Decks 4–5 Esplanade · Decks 3–5 MDR · Deck 14",
      "costType": "free",
      "costNoteZh": "圣诞树点灯、平安夜全船颂歌、圣诞老人见面会、节日电影与主餐厅圣诞晚宴全部免费！（专业合影冲印或姜饼屋手作课可能另收费）",
      "costNoteEn": "Christmas tree lighting, Eve caroling, Santa visit, holiday movies & MDR Christmas dinner are ALL FREE! (Pro photo prints or specialty gingerbread decorating may carry a fee.)",
      "ageHeightRuleZh": "全年龄全家同乐！6 岁小朋友过海上白色圣诞节的梦中情船！",
      "ageHeightRuleEn": "All ages—unforgettable holiday magic for our 6-year-old & 60-year-old!",
      "bookingTipZh": "12/24 早晨打开 Royal App 锁定当晚平安夜颂歌时刻与 12/25 圣诞老人见面合影时间（圣诞老人活动通常在 12/25 上午热门时段，排队略长建议提前 15 分钟！）。",
      "bookingTipEn": "Check the Royal App on Dec 24 morning for exact Christmas Eve caroling times and Dec 25 Santa Claus meet-and-greet hours (arrive 15 min early for Santa photos!).",
      "bestTimeZh": "12/24 平安夜傍晚/晚间 & 12/25 圣诞节早晨/晚宴",
      "bestTimeEn": "Dec 24 Christmas Eve & Dec 25 Christmas morning/dinner",
      "isTopPick": true,
      "kidRating": 5,
      "seniorRating": 5,
      "imageKey": "onboard-two70-christmas",
      "titleZh": "海洋赞礼号圣诞庆典（圣诞老人 · 报佳音 · 圣诞晚宴）",
      "titleEn": "Christmas Eve & Day Festivities (Santa, Caroling & Feast)",
      "kidPitchZh": "原来圣诞老人坐着魔法雪橇飞来大海中央啦！我们可以和圣诞老人拍合影、在闪闪发光的大圣诞树下唱《铃儿响叮当》，晚上还能吃到可爱的巧克力圣诞树干蛋糕！",
      "kidPitchEn": "Santa flies right out to our cruise ship! Snap a Christmas morning photo with Santa, sing Jingle Bells under the towering Esplanade Christmas tree, and eat chocolate Yule Log cake at dinner!",
      "summaryZh": "本次 12/21–29 圣诞航次最独一无二的灵魂体验！整艘海洋赞礼号化作海上圣诞童话城：皇家大道矗立璀璨巨型圣诞树与彩带灯饰；**12/24 平安夜**有热闹温馨的全船圣诞颂歌报佳音与节日主题电影；**12/25 圣诞节**圣诞老人惊喜现身派发节日祝福与合影；**主餐厅免费奉上圣诞节日限定大餐**（经典烤火鸡配蔓越莓酱、蜜汁菠萝烤火腿、惠灵顿牛排、传统巧克力圣诞树干蛋糕 Bûche de Noël）！",
      "summaryEn": "The heartwarming heart of our Dec 21–29 holiday sailing! Ovation transforms into a floating winter wonderland: a towering Christmas tree along the Royal Esplanade, **Dec 24 Christmas Eve caroling** & poolside holiday movies, **Dec 25 Santa Claus appearances & family photos**, holiday crafts/trivia, and a **complimentary Main Dining Room Christmas Feast** featuring Roasted Turkey, Glazed Ham, Beef Wellington & classic Bûche de Noël Yule Log!",
      "kidNoteZh": "给 6 岁小公主带一件红色/绿色圣诞小毛衣或圣诞发箍！和圣诞老人合影、穿睡衣看圣诞电影、在餐桌上吃树干蛋糕，仪式感直接拉满！",
      "kidNoteEn": "Pack a festive red sweater or reindeer headband! Meeting Santa at sea and eating Bûche de Noël Yule Log cake makes a core childhood memory.",
      "seniorNoteZh": "无需做饭洗碗就能享受全套仪式感拉满的三代同堂圣诞晚宴，晚饭后坐在温暖室内听圣诞颂歌，60 岁长辈一定笑得合不拢嘴！",
      "seniorNoteEn": "Zero holiday cooking or cleanup—just a joyful multi-generational Christmas feast and cozy indoor caroling together!",
      "links": [
        {
          "label": "皇家加勒比官网 · 平安夜圣诞颂歌与节日活动",
          "labelEn": "Royal Caribbean · Christmas Eve Caroling",
          "url": "https://www.royalcaribbean.com/cruise-activities/christmas-eve-caroling",
          "source": "Royal Caribbean"
        }
      ]
    },
    {
      "id": "vitality-spa-quiet-corners",
      "category": "relax",
      "categoryLabelZh": "长辈静享",
      "categoryLabelEn": "Wellness & Quiet",
      "emoji": "💆",
      "deckZh": "Vitality Spa 15–16层船头 ｜ 静谧阅读/海景角 5–6层",
      "deckEn": "Vitality Spa Decks 15–16 Fwd | Quiet Corners Decks 5–6",
      "costType": "mixed",
      "costNoteZh": "健身房（16层海景跑步机）、Two70 日间海景沙发、6层阅览/棋牌角落全部免费；Vitality Spa 按摩理疗与热疗房（Thermal Suite）为付费项目。",
      "costNoteEn": "Fitness Center (Deck 16 ocean-view gym), Two70 daytime armchairs & Deck 6 library/card nooks are FREE; Vitality Spa massages & Thermal Suite are paid.",
      "ageHeightRuleZh": "Spa 与健身房通常限 18+（健身房 16+ 或 13–15 岁须成人陪同）；静谧海景角全年龄开放",
      "ageHeightRuleEn": "Spa treatments & Thermal Suite 18+ (Fitness Center 16+); quiet lounges open to all ages",
      "bookingTipZh": "想给 60 岁长辈订一场肩颈放松按摩？港口日（Port Day）Vitality Spa 常常推出比海上日更划算的折扣套餐，或在登船前于 My Royal Cruise 预购更省！",
      "bookingTipEn": "Treating Grandma to a massage? Check My Royal Cruise pre-cruise deals or watch for discounted Port-Day Vitality Spa specials onboard!",
      "bestTimeZh": "海上日午后静享阅读看海，或港口日优惠时段做 Spa",
      "bestTimeEn": "Peaceful sea-day afternoons or discounted port-day spa slots",
      "isTopPick": false,
      "kidRating": 2,
      "seniorRating": 5,
      "imageKey": "onboard-two70-christmas",
      "titleZh": "Vitality Spa 舒缓水疗 & 静谧看海休闲角",
      "titleEn": "Vitality Spa, Ocean-View Gym & Quiet Sea-Day Nooks",
      "kidPitchZh": "如果爷爷奶奶想安静看书、打扑克或者做个香香的放松按摩，船上有好多软绵绵的大沙发和可以看海浪的秘密安静角落哦！",
      "kidPitchEn": "When Grandma wants quiet reading, card games, or a relaxing spa treat, the ship is full of cozy oceanfront armchairs and peaceful hideaways!",
      "summaryZh": "为 60 岁长辈和爸爸妈妈准备的“慢生活清单”！**15–16层船头 Vitality Spa & Fitness** 坐拥 180° 海景跑步机（免费）与专业热石按摩、水疗热床（付费）；不花一分钱也能在 **Two70 6层安静夹层（图书馆/棋牌桌）**、**Schooner Bar 钢琴吧（5层）** 或 **Vintages 静谧酒廊（5层）** 伴着海浪声喝茶看书打牌！",
      "summaryEn": "Slow-paced havens for our 60-year-old senior and parents! **Vitality Spa & Fitness (Decks 15–16 Forward)** pairs a complimentary ocean-view gym with paid massages and heated ceramic loungers. For 100% free serenity, unwind in **Two70's Deck 6 loft (library/cards)**, **Schooner Bar (Deck 5)**, or sunlit **Via** lounges!",
      "kidNoteZh": "长辈去 Spa 或安静阅读时，正好安排 6 岁宝贝去 Adventure Ocean 俱乐部或由另一位家长带去室内泳池/碰碰车。",
      "kidNoteEn": "Pairs seamlessly while our 6-year-old enjoys Adventure Ocean crafts or indoor pool time with Mom or Dad.",
      "seniorNoteZh": "邮轮旅行最迷人的就是“动静皆宜”——不必每小时赶活动，在全景落地窗前泡杯热茶看太平洋日落，是 60 岁长辈最难忘的享受。",
      "seniorNoteEn": "Cruising shines when you leave room to breathe—sipping hot tea beside panoramic ocean windows at sunset is pure senior bliss.",
      "links": [
        {
          "label": "My Royal Cruise 登船前 Spa 优惠预购入口",
          "labelEn": "My Royal Cruise Pre-Cruise Planner",
          "url": "https://www.royalcaribbean.com/booked",
          "source": "Royal Caribbean"
        },
        {
          "label": "海洋赞礼号全船甲板平面图（定位休闲角）",
          "labelEn": "Ovation of the Seas Deck Plans",
          "url": "https://www.royalcaribbean.com/cruise-ships/ovation-of-the-seas/deck-plans",
          "source": "Royal Caribbean"
        }
      ]
    }
  ],
  "boardingChecklist": [
    {
      "id": "chk-wifi-app",
      "priority": 1,
      "emoji": "📶",
      "titleZh": "连上免费船上 Wi-Fi（Royal-WiFi）并开飞行模式",
      "titleEn": "Connect to Free Ship Wi-Fi (Royal-WiFi) + Airplane Mode",
      "detailZh": "一进码头/踏上甲板立刻开启手机飞行模式（防天价海上漫游费！），连上船上 Wi-Fi 即可免费使用 Royal Caribbean App（无需买上网套餐，还能免费用 App 内全家文字聊天！）。",
      "detailEn": "Switch on Airplane Mode (avoids costly maritime roaming!) and join Royal-WiFi—the Royal Caribbean App and its built-in family chat work 100% FREE without an internet package!"
    },
    {
      "id": "chk-book-northstar-ifly",
      "priority": 2,
      "emoji": "🔮",
      "titleZh": "秒抢免费港口日 North Star 北极星 & RipCord by iFLY 名额",
      "titleEn": "Snag FREE Port-Day North Star & RipCord by iFLY Slots",
      "detailZh": "打开 Royal App → Activities 优先锁定 **12/28 恩塞纳达下午（约 13:30–15:30）** 的免费北极星和免费 1 分钟 iFLY 跳伞（以及卡波港口日免费位）——名额极抢手，手慢无！",
      "detailEn": "Open Royal App → Activities and immediately grab complimentary port-day North Star & 1-min iFLY slots (especially **Mon Dec 28 Ensenada afternoon ~1:30–3:30 PM**) before they fill!"
    },
    {
      "id": "chk-book-two70",
      "priority": 3,
      "emoji": "✨",
      "titleZh": "在 App 预约 Two70 晚间黑科技主秀免费座位",
      "titleEn": "Reserve Complimentary Two70 Evening Show Seats",
      "detailZh": "打开 Royal App → Entertainment 预约 Two70 晚间大秀（*Pixels* 等）早场座位，并把 12/24 平安夜颂歌与 12/25 圣诞老人见面会标星加入个人日程。",
      "detailEn": "In Royal App → Entertainment, reserve early-evening seats for Two70's RoboScreen show (*Pixels*) and bookmark Dec 24 Christmas Eve Caroling & Dec 25 Santa photo times."
    },
    {
      "id": "chk-emuster",
      "priority": 4,
      "emoji": "🦺",
      "titleZh": "5 分钟完成 eMuster 电子安全演习 + 集合点刷卡签到",
      "titleEn": "Complete eMuster Video + 2-Min Muster Station Check-In",
      "detailZh": "在 App 里看完简短安全视频并听完救生衣说明，顺路带全家去房卡标明的集合点（Muster Station）让船员扫一下房卡即可搞定，轻松开启假期！",
      "detailEn": "Watch the brief safety video in the App, then make a 2-minute stop at your assigned Muster Station so crew can scan your SeaPass cards—done!"
    },
    {
      "id": "chk-adventure-ocean",
      "priority": 5,
      "emoji": "🧪",
      "titleZh": "13:00–15:30 带 6 岁宝贝去 11 层 Adventure Ocean 注册",
      "titleEn": "Register 6yo at Deck 11 Adventure Ocean Open House (1–3:30 PM)",
      "detailZh": "趁登船日下午开放日带小朋友参观 **Explorers（6–8岁）** 活动室、认识老师并完成登记（写明家长接送授权与任何食物过敏），之后整趟航程都能丝滑托管！",
      "detailEn": "Tour **Explorers (ages 6–8)** on Deck 11 Forward on Day 1 to meet the counselors and complete pickup/allergy registration so drop-offs are effortless all week."
    },
    {
      "id": "chk-lunch-mdr",
      "priority": 6,
      "emoji": "🥪",
      "titleZh": "避开拥挤自助餐！去 5 层 Café@Two70 吃登船第一餐 + 核对主餐厅桌位",
      "titleEn": "Eat Embarkation Lunch at Quiet Deck 5 Café@Two70 + Check MDR Table",
      "detailZh": "登船日 14 层 Windjammer 往往人山人海，带 60 岁长辈和小朋友直接去 **5 层 Café@Two70** 或 **14 层 Solarium Bistro** 舒舒服服吃免费热烤牛肉三明治和沙拉，并顺路在 3–5 层主餐厅核对全家四口同桌及 12/24–25 圣诞晚宴安排！",
      "detailEn": "Skip packed Windjammer on Day 1—head to peaceful **Café@Two70 (Deck 5)** for complimentary Kümmelweck roast beef sandwiches or **Solarium Bistro (Deck 14)**, then confirm your family table & Dec 24–25 holiday dinner seating at the Main Dining Room!"
    }
  ],
  "freeDining": [
    {
      "id": "mdr",
      "emoji": "🍽️",
      "nameZh": "主餐厅 Main Dining Room（含圣诞晚宴！）",
      "nameEn": "Main Dining Room (Includes Christmas Feast!)",
      "deckZh": "3、4、5层 船尾（Decks 3–5 Aft）",
      "deckEn": "Decks 3, 4 & 5 Aft",
      "hoursNoteZh": "早餐 · 海上日早午餐 · 每晚多道式正餐（Silk / Chic / American Icon / The Grande 厅）",
      "hoursNoteEn": "Breakfast, sea-day brunch & nightly multi-course dinner (includes Dec 24–25 holiday feast!)",
      "kidFavZh": "专属儿童菜单（芝士意面、鸡块、薯条、热巧克力熔岩蛋糕）+ 圣诞树干蛋糕！",
      "kidFavEn": "Dedicated kids' menu (mac & cheese, chicken fingers, chocolate cake) + Christmas Bûche de Noël!",
      "seniorFavZh": "每天轮换精致正餐、贴心桌边服务，支持提前告知少油少盐/亚洲热汤需求，圣诞节火鸡牛排免费畅享。",
      "seniorFavEn": "Relaxed seated waiter service nightly with rotating menus, dietary accommodations & full complimentary Christmas dinner!"
    },
    {
      "id": "windjammer",
      "emoji": "🥘",
      "nameZh": "帆船自助餐厅 Windjammer Marketplace",
      "nameEn": "Windjammer Marketplace Buffet",
      "deckZh": "14层 船尾（Deck 14 Aft）",
      "deckEn": "Deck 14 Aft",
      "hoursNoteZh": "早、午、下午茶、晚餐超长时段供应",
      "hoursNoteEn": "Breakfast, lunch, afternoon snacks & casual dinner daily",
      "kidFavZh": "现做华夫饼、意面、新鲜水果、曲奇蛋糕，挑食小朋友也能找到心头好！",
      "kidFavEn": "Fresh waffles, pasta, fruit, and cookies—easy win even for picky 6-year-olds!",
      "seniorFavZh": "常设亚洲风味热食/米饭/清汤档口，特别照顾 60 岁长辈想吃口热米饭热汤的中国胃！",
      "seniorFavEn": "Usually features warm Asian rice, noodles & broths—wonderful comfort food for seniors!"
    },
    {
      "id": "cafe-two70",
      "emoji": "🥪",
      "nameZh": "Café @ Two70 景观咖啡馆（招牌热烤牛肉三明治！）",
      "nameEn": "Café @ Two70 (Famous Kümmelweck Roast Beef!)",
      "deckZh": "5层 船尾（Deck 5 Aft · 紧邻 Two70 落地窗）",
      "deckEn": "Deck 5 Aft (Adjacent to Two70)",
      "hoursNoteZh": "早餐 & 午餐（登船日与海上日宝藏躲人潮去处！）",
      "hoursNoteEn": "Breakfast & lunch (secret uncrowded gem on embarkation & sea days!)",
      "kidFavZh": "现烤帕尼尼热芝士三明治、松软玛芬、新鲜切水果杯与酸奶。",
      "kidFavEn": "Warm melted-cheese paninis, muffins, fruit cups & yogurt parfaits.",
      "seniorFavZh": "必点皇家加勒比传奇 **Royal Kümmelweck 现切热烤牛肉三明治**、热汤与现拌沙拉，端进 Two70 对着 270° 海景享用超惬意！",
      "seniorFavEn": "Don't miss the legendary **Royal Kümmelweck warm roast beef sandwich**, hot soups & custom salads—eat right beside Two70's 270° ocean windows!"
    },
    {
      "id": "solarium-bistro",
      "emoji": "🥗",
      "nameZh": "日光浴场小酒馆 Solarium Bistro（长辈最爱！）",
      "nameEn": "Solarium Bistro (All-Ages Dining · Senior Favorite!)",
      "deckZh": "14层 船头（Deck 14 Forward）",
      "deckEn": "Deck 14 Forward",
      "hoursNoteZh": "免费供应早餐与午餐（注：虽然 Solarium 泳池限 18+，但 Solarium Bistro 餐厅欢迎全年龄一家四口用餐！）",
      "hoursNoteEn": "Complimentary breakfast & lunch (open to ALL ages for dining, even though the adjacent Solarium pool is 18+!)",
      "kidFavZh": "新鲜水果、酸奶燕麦、烤鸡肉与松软小面包，环境明亮安静不拥挤。",
      "kidFavEn": "Fresh fruit, baked chicken & warm breads in a bright, calm setting without Windjammer crowds.",
      "seniorFavZh": "60 岁长辈五星好评！主打清爽少油的地中海风格烤鱼、烤蔬菜、燕麦粥与新鲜色拉，玻璃穹顶阳光洒满餐桌。",
      "seniorFavEn": "5-star senior favorite: lighter, fresh Mediterranean grilled fish, warm veggies, oatmeal & sunlit glass-canopy views!"
    },
    {
      "id": "sorrentos-pizza",
      "emoji": "🍕",
      "nameZh": "索伦托披萨屋 Sorrento's Pizza",
      "nameEn": "Sorrento's Pizza",
      "deckZh": "4层 中庭皇家大道（Deck 4 Midship · Esplanade）",
      "deckEn": "Deck 4 Midship (Royal Esplanade)",
      "hoursNoteZh": "中午一直开到深夜约凌晨 2:00 – 3:00！",
      "hoursNoteEn": "Midday straight through late night (~2:00–3:00 AM!)",
      "kidFavZh": "现烤拉丝芝士披萨与意大利辣肠披萨，游完泳或看完演出随手免费来两片，6 岁宝贝百吃不厌！",
      "kidFavEn": "Piping-hot NY-style cheese & pepperoni slices anytime after swimming or shows—a guaranteed 6-year-old hit!",
      "seniorFavZh": "逛完港口回到船上如果错过午饭点，这里随时有热腾腾现烤披萨垫肚子，零等待。",
      "seniorFavEn": "Quick, hot, no-wait bite if you return from port between main meal hours."
    },
    {
      "id": "cafe-promenade",
      "emoji": "☕",
      "nameZh": "皇家大道 24 小时咖啡馆 Café Promenade",
      "nameEn": "Café Promenade (24-Hour Snacks & Tea)",
      "deckZh": "4层 中庭皇家大道（Deck 4 Midship · Esplanade）",
      "deckEn": "Deck 4 Midship (Royal Esplanade)",
      "hoursNoteZh": "几乎全天 24 小时免费供应三明治、甜点、基础咖啡、热茶与冰水（特调意式咖啡收费）",
      "hoursNoteEn": "Nearly 24/7 complimentary mini sandwiches, pastries, regular coffee, hot tea & iced water (specialty espresso extra)",
      "kidFavZh": "随时领免费巧克力曲奇、小蛋糕和温牛奶/热可可粉冲泡！",
      "kidFavEn": "Complimentary warm cookies, tiny pastries & hot cocoa packets around the clock!",
      "seniorFavZh": "60 岁长辈早起或晚上睡前随时下楼接一杯热茶、拿两块低糖点心坐大道边看人来人往超舒心。",
      "seniorFavEn": "Always-open hot tea, coffee, and light finger sandwiches for early risers or quiet evening chats."
    },
    {
      "id": "seaplex-dog-house",
      "emoji": "🌭",
      "nameZh": "SeaPlex 热狗屋 SeaPlex Dog House",
      "nameEn": "SeaPlex Dog House",
      "deckZh": "15层 船尾 SeaPlex 馆内（Deck 15 Aft）",
      "deckEn": "Deck 15 Aft (Inside SeaPlex)",
      "hoursNoteZh": "午间至傍晚免费开放",
      "hoursNoteEn": "Complimentary midday through early evening",
      "kidFavZh": "刚开完碰碰车转身就能免费挑一根松软面包夹经典热狗肠！",
      "kidFavEn": "Step straight out of bumper cars for a fresh, warm classic hot dog on a soft bun!",
      "seniorFavZh": "提供多种德式/鸡肉/牛肉香肠配酸菜，热乎顶饱又省得跑去 14 层找吃的。",
      "seniorFavEn": "Choose from gourmet chicken, beef, or Bavarian sausages with sauerkraut right inside the indoor arena."
    },
    {
      "id": "sprinkles",
      "emoji": "🍦",
      "nameZh": "Sprinkles 池畔无限免费软冰淇淋",
      "nameEn": "Sprinkles Unlimited Soft-Serve Ice Cream",
      "deckZh": "14层 泳池甲板（Deck 14 Pool Deck）",
      "deckEn": "Deck 14 Pool Deck",
      "hoursNoteZh": "白天至傍晚免费无限供应",
      "hoursNoteEn": "Complimentary all afternoon poolside",
      "kidFavZh": "香草、巧克力、草莓双拼软冰淇淋蛋筒随便吃，6 岁小女孩每天必打卡的快乐源泉！",
      "kidFavEn": "Unlimited vanilla, chocolate & strawberry swirl cones—our 6-year-old's #1 daily cruise ritual!",
      "seniorFavZh": "游完泳或逛完港口回来拿一杯小份香草冰激凌解解馋，清爽开心！",
      "seniorFavEn": "A sweet, light poolside treat after warm Cabo afternoons."
    }
  ],
  "officialLinks": [
    {
      "label": "海洋赞礼号官网总览",
      "labelEn": "Ovation of the Seas Official Ship Page",
      "description": "查看船只亮点、舱房与最新官方资讯",
      "descriptionEn": "Official overview of Ovation of the Seas highlights & staterooms",
      "url": "https://www.royalcaribbean.com/cruise-ships/ovation-of-the-seas",
      "source": "Royal Caribbean"
    },
    {
      "label": "海洋赞礼号船上玩乐项目总览",
      "labelEn": "Ovation of the Seas Things to Do",
      "description": "北极星、iFLY、SeaPlex、Two70 演出与 Splashaway Bay 官方介绍",
      "descriptionEn": "Official directory of North Star, iFLY, SeaPlex, Two70 shows & Splashaway Bay",
      "url": "https://www.royalcaribbean.com/cruise-ships/ovation-of-the-seas/things-to-do",
      "source": "Royal Caribbean"
    },
    {
      "label": "海洋赞礼号 16 层交互式甲板平面图",
      "labelEn": "Ovation of the Seas Interactive Deck Plans",
      "description": "出发前提前熟悉 4–5 层大道、11 层儿童馆、14 层泳池与 15 层运动甲板位置",
      "descriptionEn": "Browse all 16 decks to locate Esplanade (4–5), Adventure Ocean (11), Pools/Solarium (14) & SeaPlex (15)",
      "url": "https://www.royalcaribbean.com/cruise-ships/ovation-of-the-seas/deck-plans",
      "source": "Royal Caribbean"
    },
    {
      "label": "皇家加勒比官方全船餐饮指南",
      "labelEn": "Royal Caribbean Dining & Restaurants Guide",
      "description": "对比免费主餐厅/自助餐/特色小吃与付费特色餐厅菜单",
      "descriptionEn": "Compare complimentary dining venues and optional specialty restaurants",
      "url": "https://www.royalcaribbean.com/cruise-dining",
      "source": "Royal Caribbean"
    },
    {
      "label": "Royal Caribbean App 官方下载与使用说明",
      "labelEn": "Royal Caribbean Mobile App Guide",
      "description": "登船前务必提前装好！用于免费抢北极星/iFLY/演出、查圣诞活动与全家免费聊天",
      "descriptionEn": "Download before boarding! Essential for free North Star/iFLY/Two70 bookings, daily schedule & free family chat",
      "url": "https://www.royalcaribbean.com/booked/royal-app",
      "source": "Royal Caribbean"
    },
    {
      "label": "My Royal Cruise 登船前预购门户",
      "labelEn": "My Royal Cruise Pre-Cruise Planner",
      "description": "登船前锁定饮品套餐、付费餐厅、岸上观光与 Vitality Spa 早鸟折扣",
      "descriptionEn": "Pre-book beverage packages, specialty dining, shore excursions & Vitality Spa deals",
      "url": "https://www.royalcaribbean.com/booked",
      "source": "Royal Caribbean"
    }
  ]
};

const ONBOARD_IMAGES = {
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

(function () {
  'use strict';

  const STORAGE_LANG_KEY = 'ovation_mexico_lang_v1';
  const STORAGE_SHIP_WISHLIST_KEY = 'ovation_onboard_wishlist_v1';
  const STORAGE_CHECKLIST_KEY = 'ovation_boarding_checklist_v1';

  const OFFICIAL_ICONS = ['🚢', '🔮', '🗺️', '🍽️', '📱', '🧭'];

  const state = {
    langMode: loadLangMode(),
    filter: 'all',
    wishlist: loadShipWishlist(),
    checkedSteps: loadChecklist(),
    currentDialogActivityId: null,
  };

  let toastTimer = null;
  let cachedSupportsDisplayTransition;

  /* ------------------------------------------------------------------------
     Storage Helpers (Safe under file:// and strict privacy modes)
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

  function loadShipWishlist() {
    try {
      const raw = window.localStorage.getItem(STORAGE_SHIP_WISHLIST_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return new Set();
      const validIds = new Set(ONBOARD_DATA.activities.map((a) => a.id));
      return new Set(parsed.filter((id) => validIds.has(id)));
    } catch {
      return new Set();
    }
  }

  function saveShipWishlist() {
    try {
      window.localStorage.setItem(STORAGE_SHIP_WISHLIST_KEY, JSON.stringify([...state.wishlist]));
    } catch {
      // Ignore storage errors
    }
  }

  function loadChecklist() {
    try {
      const raw = window.localStorage.getItem(STORAGE_CHECKLIST_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return new Set();
      const validIds = new Set(ONBOARD_DATA.boardingChecklist.map((c) => c.id));
      return new Set(parsed.filter((id) => validIds.has(id)));
    } catch {
      return new Set();
    }
  }

  function saveChecklist() {
    try {
      window.localStorage.setItem(STORAGE_CHECKLIST_KEY, JSON.stringify([...state.checkedSteps]));
    } catch {
      // Ignore storage errors
    }
  }

  /* ------------------------------------------------------------------------
     HTML, Markdown & Bilingual Markup Helpers
     ------------------------------------------------------------------------ */
  function esc(str) {
    return String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function formatText(str) {
    return esc(str)
      .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*\n]+?)\*/g, '<em>$1</em>');
  }

  function stripMarkdown(str) {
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
    const info = ONBOARD_IMAGES[imageKey] || ONBOARD_IMAGES['onboard-hero-northstar'];
    const combinedAlt = info.altEn ? `${info.alt} ${info.altEn}` : info.alt;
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

  function getCostBadgeHtml(costType) {
    if (costType === 'free') {
      return `<span class="ob-cost-badge ob-cost-badge--free"><span aria-hidden="true">🆓</span> ${biInline('免费包含', 'FREE Included', ' · ')}</span>`;
    }
    if (costType === 'mixed') {
      return `<span class="ob-cost-badge ob-cost-badge--mixed"><span aria-hidden="true">🎟️</span> ${biInline('港口日/基础免费', 'Free Port / Base', ' · ')}</span>`;
    }
    return `<span class="ob-cost-badge ob-cost-badge--paid"><span aria-hidden="true">💳</span> ${biInline('围观免费·消费自费', 'Watch Free / Paid', ' · ')}</span>`;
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
     Language Mode Switching (Shared across all 5 pages)
     ------------------------------------------------------------------------ */
  function applyLangMode(mode, shouldAnnounce = false) {
    state.langMode = mode;
    document.documentElement.dataset.langMode = mode;
    document.documentElement.lang = mode === 'en' ? 'en' : 'zh-CN';
    saveLangMode(mode);

    document.querySelectorAll('[data-lang-choice]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.langChoice === mode));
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
     Hero Meta & 5-Period Onboard Schedule
     ------------------------------------------------------------------------ */
  function renderHeroMeta() {
    const subtitleEl = document.getElementById('ob-hero-subtitle');
    if (subtitleEl) {
      subtitleEl.innerHTML = `<span class="t-zh">${formatText(ONBOARD_DATA.meta.subtitleZh)}</span><span class="t-en" lang="en">${formatText(ONBOARD_DATA.meta.subtitleEn)}</span>`;
    }

    const badgesEl = document.getElementById('ob-hero-badges');
    if (badgesEl) {
      const pillStyles = ['cast-pill--senior', 'cast-pill--kid', 'cast-pill--weather', ''];
      badgesEl.innerHTML = ONBOARD_DATA.meta.quickBadges
        .map((b, idx) => `
          <span class="cast-pill ${pillStyles[idx] || ''}">
            <span aria-hidden="true">${esc(b.emoji)}</span>
            ${biInline(b.labelZh, b.labelEn, ' · ')}
          </span>
        `)
        .join('');
    }
  }

  function renderSchedule() {
    const grid = document.getElementById('ob-schedule-grid');
    if (!grid) return;

    const modMap = {
      'day-1-embark': 'ob-day-card--embark',
      'day-3-seaday1': 'ob-day-card--seaday1',
      'day-4-5-christmas': 'ob-day-card--christmas',
      'day-7-seaday2': 'ob-day-card--seaday2',
      'day-8-ensenada-hack': 'ob-day-card--hack',
    };

    grid.innerHTML = ONBOARD_DATA.dayByDaySchedule
      .map((slot) => {
        const modCls = modMap[slot.id] || 'ob-day-card--embark';
        let extraAction = '';
        if (slot.id === 'day-1-embark') {
          extraAction = `
            <div class="day-card-actions">
              <a class="day-card-map-link" href="#boarding-checklist">
                <span aria-hidden="true">📋</span>
                ${biInline('打开登船 15 分钟清单 →', 'Open Boarding Checklist →', ' / ')}
              </a>
            </div>
          `;
        } else if (slot.id === 'day-8-ensenada-hack') {
          extraAction = `
            <div class="day-card-actions">
              <a class="day-card-map-link" href="./ensenada-map.html">
                <span aria-hidden="true">🌮</span>
                ${biInline('联动查看恩塞纳达老街地图 →', 'Pair w/ Ensenada Map →', ' / ')}
              </a>
            </div>
          `;
        }

        return `
          <article class="ob-day-card ${modCls}">
            <div class="day-card-top">
              <span class="day-stamp">
                <span aria-hidden="true">${esc(slot.emoji)}</span>
                ${biStack(slot.dayBadgeZh, slot.dayBadgeEn)}
              </span>
            </div>
            <h3>${biBlock(slot.titleZh, slot.titleEn)}</h3>
            <p>${biBlock(slot.summaryZh, slot.summaryEn, true)}</p>
            ${extraAction}
          </article>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     Filterable 12 Onboard Activity Cards
     ------------------------------------------------------------------------ */
  function getFilteredActivities(filterKey) {
    const list = ONBOARD_DATA.activities;
    switch (filterKey) {
      case 'free':
        return list.filter((a) => a.costType === 'free');
      case 'kid-fav':
        return list.filter((a) => a.kidRating === 5);
      case 'senior-relax':
        return list.filter((a) => a.seniorRating === 5);
      case 'shows-holiday':
        return list.filter((a) => a.category === 'shows' || a.category === 'holiday');
      case 'wishlist':
        return list.filter((a) => state.wishlist.has(a.id));
      case 'all':
      default:
        return list;
    }
  }

  function updateFilterCounts() {
    const keys = ['all', 'free', 'kid-fav', 'senior-relax', 'shows-holiday', 'wishlist'];
    keys.forEach((key) => {
      const badge = document.querySelector(`[data-ob-count="${key}"]`);
      if (badge) {
        badge.textContent = String(getFilteredActivities(key).length);
      }
    });
  }

  function renderExternalLinksHtml(links) {
    return (links || [])
      .map((link) => `
        <a
          href="${esc(link.url)}"
          target="_blank"
          rel="noopener noreferrer"
          class="ext-link-btn"
        >
          ${biStack(link.label, link.labelEn || link.source)}
          <span class="ext-link-arrow" aria-hidden="true">↗</span>
        </a>
      `)
      .join('');
  }

  function renderActivities() {
    const grid = document.getElementById('ob-activities-grid');
    const statusText = document.getElementById('ob-filter-status');
    if (!grid) return;

    updateFilterCounts();
    const items = getFilteredActivities(state.filter);

    if (statusText) {
      statusText.innerHTML = biInline(
        `当前显示 ${items.length} 个船上项目 · 已加入船上心愿单 ${state.wishlist.size} 个`,
        `Showing ${items.length} onboard venues · ${state.wishlist.size} saved to Ship List`,
        ' · '
      );
    }

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-emoji" aria-hidden="true">🚢</div>
          <h3>${biBlock('船上心愿单还是空的哦！', 'Your Ship Wishlist is Empty!')}</h3>
          <p>${biBlock(
            '点击任意船上项目底部的「加入船上心愿单 ❤️」，或者一键填入适合 6 岁小公主与 60 岁长辈的经典船上必玩组合！',
            'Tap "Save to Ship List ❤️" on any card, or load our curated family must-do ship combo in one click!'
          )}</p>
          <div class="hero-actions">
            <button type="button" class="btn btn-primary" data-apply-ob-filter="all">
              ${biInline(`浏览全部 ${ONBOARD_DATA.activities.length} 个项目`, `Browse All ${ONBOARD_DATA.activities.length} Venues`, ' / ')}
            </button>
            <button type="button" class="btn btn-secondary" data-load-ob-preset="true">
              ${biInline('🌟 一键填入全家必玩组合', 'Load Family Must-Do Combo', ' / ')}
            </button>
          </div>
        </div>
      `;
      return;
    }

    grid.innerHTML = items
      .map((act) => {
        const isSaved = state.wishlist.has(act.id);
        const ribbonCls = `ob-card-ribbon ob-card-ribbon--${esc(act.category)}`;

        return `
          <article class="activity-card${isSaved ? ' activity-card--saved' : ''}" data-ob-activity-id="${esc(act.id)}">
            <div class="${ribbonCls}">
              <div class="ob-ribbon-left">
                <span class="ob-deck-badge">
                  <span aria-hidden="true">🧭</span>
                  ${biInline(act.deckZh, act.deckEn, ' · ')}
                </span>
                ${getCostBadgeHtml(act.costType)}
              </div>
              <div class="ob-ribbon-right">
                ${act.isTopPick ? `<span class="sticker sticker--top"><span aria-hidden="true">👑</span> ${biInline('必玩首推', 'Top Pick', ' · ')}</span>` : ''}
                ${isSaved ? `<span class="sticker sticker--saved"><span aria-hidden="true">❤️</span> ${biInline('已收藏', 'Saved', ' · ')}</span>` : ''}
              </div>
            </div>

            <div class="card-body">
              <header class="card-header">
                <div class="card-title-row">
                  <span class="card-emoji" aria-hidden="true">${esc(act.emoji)}</span>
                  <h3 class="card-title">${biBlock(act.titleZh, act.titleEn)}</h3>
                </div>
                <ul class="card-tags" role="list">
                  <li class="card-tag">${biInline(act.categoryLabelZh, act.categoryLabelEn, ' · ')}</li>
                  <li class="card-tag"><span aria-hidden="true">⏰</span> ${biInline(act.bestTimeZh, act.bestTimeEn, ' · ')}</li>
                </ul>
              </header>

              <div class="ob-info-stack">
                <div class="ob-rule-box">
                  <strong><span aria-hidden="true">📏</span> ${biInline('年龄与身高规则：', 'Age & Height Rules:', ' ')}</strong>
                  <span>${biBlock(act.ageHeightRuleZh, act.ageHeightRuleEn)}</span>
                </div>
                <div class="ob-cost-note-line">
                  <strong><span aria-hidden="true">💰</span> ${biInline('费用说明：', 'Cost:', ' ')}</strong>
                  <span>${biBlock(act.costNoteZh, act.costNoteEn)}</span>
                </div>
              </div>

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
                <div class="meter-item" aria-label="长辈舒适度 ${act.seniorRating} 分（满分 5 分），Senior comfort ${act.seniorRating} out of 5">
                  <span class="meter-label">${biInline('👵 长辈舒适度', 'Senior Comfort', ' · ')}</span>
                  <span class="meter-icons">${renderHeartMeter(act.seniorRating)}</span>
                  <span class="meter-score">${act.seniorRating} / 5</span>
                </div>
              </div>

              <div class="ob-booking-box">
                <strong><span aria-hidden="true">📱</span> ${biInline('App 预约与错峰攻略：', 'Royal App Booking Tip:', ' ')}</strong>
                <span>${biBlock(act.bookingTipZh, act.bookingTipEn, true)}</span>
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
                  ${biInline('皇家加勒比官方页面', 'Official Royal Caribbean Pages', ' · ')}
                </div>
                <div class="ext-links-list">
                  ${renderExternalLinksHtml(act.links)}
                </div>
              </div>

              <footer class="card-footer">
                <button
                  type="button"
                  class="card-action-btn"
                  data-open-ob-detail="${esc(act.id)}"
                >
                  <span aria-hidden="true">📖</span>
                  ${biStack('查看详情 & 插画', 'Full Details')}
                  <span class="visually-hidden">：${esc(act.titleZh)} ${esc(act.titleEn)}</span>
                </button>

                <button
                  type="button"
                  class="card-action-btn card-wishlist-btn"
                  data-toggle-ob-wishlist="${esc(act.id)}"
                  aria-pressed="${isSaved}"
                >
                  <span aria-hidden="true">${isSaved ? '⭐' : '❤️'}</span>
                  ${isSaved
                    ? biStack('已在船上清单', 'In Ship List')
                    : biStack('加入船上心愿单', 'Save to Ship List')}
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
     Interactive Boarding-Day First-15-Min Checklist
     ------------------------------------------------------------------------ */
  function renderChecklist() {
    const listEl = document.getElementById('ob-checklist-items');
    const labelEl = document.getElementById('ob-checklist-progress-label');
    const barEl = document.getElementById('ob-checklist-progressbar');
    const fillEl = document.getElementById('ob-checklist-progress-fill');
    const celebrateEl = document.getElementById('ob-checklist-celebrate');
    if (!listEl) return;

    const total = ONBOARD_DATA.boardingChecklist.length;
    const doneCount = state.checkedSteps.size;
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

    if (labelEl) {
      labelEl.innerHTML = `<span aria-hidden="true">${doneCount === total ? '🎉' : '📋'}</span> ${biInline(
        `已完成 ${doneCount} / ${total} 项（${pct}%）`,
        `Completed ${doneCount} of ${total} (${pct}%)`,
        ' · '
      )}`;
    }
    if (barEl) {
      barEl.setAttribute('aria-valuemax', String(total));
      barEl.setAttribute('aria-valuenow', String(doneCount));
    }
    if (fillEl) {
      fillEl.style.inlineSize = `${pct}%`;
    }
    if (celebrateEl) {
      celebrateEl.hidden = doneCount !== total;
    }

    listEl.innerHTML = ONBOARD_DATA.boardingChecklist
      .map((item) => {
        const checked = state.checkedSteps.has(item.id);
        return `
          <li>
            <label class="ob-check-card${checked ? ' ob-check-card--done' : ''}">
              <input
                type="checkbox"
                class="ob-check-input"
                data-check-step="${esc(item.id)}"
                ${checked ? 'checked' : ''}
              >
              <span class="ob-check-body">
                <span class="ob-check-step-pill">
                  <span aria-hidden="true">${esc(item.emoji)}</span>
                  ${biInline(`第 ${item.priority} 步`, `Step ${item.priority}`, ' · ')}
                  ${checked ? ' ✓' : ''}
                </span>
                <span class="ob-check-title">${biBlock(item.titleZh, item.titleEn)}</span>
                <span class="ob-check-detail">${biBlock(item.detailZh, item.detailEn, true)}</span>
              </span>
            </label>
          </li>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     Free Family Dining & Snacks Guide (8 Complimentary Venues)
     ------------------------------------------------------------------------ */
  function renderFreeDining() {
    const grid = document.getElementById('ob-dining-grid');
    if (!grid) return;

    grid.innerHTML = ONBOARD_DATA.freeDining
      .map((spot) => `
        <article class="ob-dining-card" id="dining-${esc(spot.id)}">
          <div class="ob-dining-head">
            <h3 class="ob-dining-title">
              <span aria-hidden="true">${esc(spot.emoji)}</span>
              ${biBlock(spot.nameZh, spot.nameEn)}
            </h3>
            <span class="ob-deck-badge">
              <span aria-hidden="true">🧭</span>
              ${biInline(spot.deckZh, spot.deckEn, ' · ')}
            </span>
          </div>

          <p class="ob-dining-hours">
            <span aria-hidden="true">🕒</span>
            ${biBlock(spot.hoursNoteZh, spot.hoursNoteEn)}
          </p>

          <div class="ob-dining-favs family-notes-mini">
            <p class="family-note-line family-note-line--kid">
              <strong><span aria-hidden="true">👧</span> ${biInline('6岁宝贝最爱：', '6yo Favorite:', ' ')}</strong>
              ${biBlock(spot.kidFavZh, spot.kidFavEn)}
            </p>
            <p class="family-note-line">
              <strong><span aria-hidden="true">👵</span> ${biInline('60岁长辈最爱：', '60yo Favorite:', ' ')}</strong>
              ${biBlock(spot.seniorFavZh, spot.seniorFavEn)}
            </p>
          </div>
        </article>
      `)
      .join('');
  }

  /* ------------------------------------------------------------------------
     Official Royal Caribbean Ovation Portals
     ------------------------------------------------------------------------ */
  function renderOfficialLinks() {
    const grid = document.getElementById('ob-official-links-grid');
    if (!grid) return;

    grid.innerHTML = ONBOARD_DATA.officialLinks
      .map((item, idx) => `
        <a
          href="${esc(item.url)}"
          target="_blank"
          rel="noopener noreferrer"
          class="quick-link-card"
        >
          <div class="quick-link-top">
            <span class="quick-link-icon" aria-hidden="true">${OFFICIAL_ICONS[idx] || '🔗'}</span>
            <span class="quick-link-source">${esc(item.source)}</span>
          </div>
          <span class="quick-link-title">${biBlock(item.label, item.labelEn)}</span>
          <span class="quick-link-desc">${biBlock(item.description, item.descriptionEn)}</span>
          <span class="quick-link-go">${biInline('点击前往官网 ↗', 'Open Official Portal ↗', ' · ')}</span>
        </a>
      `)
      .join('');
  }

  /* ------------------------------------------------------------------------
     Ship Wishlist Sync (Header Badge, Floating Bar, Print Summary & Dialog)
     ------------------------------------------------------------------------ */
  function getSavedShipActivities() {
    return ONBOARD_DATA.activities.filter((a) => state.wishlist.has(a.id));
  }

  function updateWishlistUI() {
    const saved = getSavedShipActivities();
    const count = saved.length;

    const headerCount = document.getElementById('ob-header-wishlist-count');
    if (headerCount) headerCount.textContent = String(count);

    const floatBar = document.getElementById('ob-wishlist-float');
    const floatTitle = document.getElementById('ob-float-wishlist-title');
    const floatPreview = document.getElementById('ob-float-wishlist-preview');

    if (floatBar) {
      const isEmpty = count === 0;
      floatBar.classList.toggle('wishlist-float--hidden', isEmpty);
      floatBar.inert = isEmpty;
    }

    if (floatTitle) {
      floatTitle.innerHTML = `<span class="t-zh">船上心愿单已选 ${count} 项</span><span class="t-sep" aria-hidden="true"> · </span><span class="t-en" lang="en">Ship List: ${count} Saved</span>`;
    }

    if (floatPreview) {
      if (count > 0) {
        const zh = saved.map((a) => `${a.emoji} ${a.titleZh}`).join(' · ');
        const en = saved.map((a) => `${a.emoji} ${a.titleEn}`).join(' · ');
        floatPreview.innerHTML = `<span class="t-zh">${esc(zh)}</span><span class="t-sep" aria-hidden="true"> | </span><span class="t-en" lang="en">${esc(en)}</span>`;
      } else {
        floatPreview.textContent = '';
      }
    }

    updateFilterCounts();
    renderPrintSummary(saved);
  }

  function renderPrintSummary(saved) {
    const box = document.getElementById('ob-print-wishlist-summary');
    if (!box) return;
    if (saved.length === 0) {
      box.innerHTML = '';
      return;
    }
    const rows = saved
      .map((a) => `<li><strong>${esc(a.emoji)} ${esc(a.titleZh)} / ${esc(a.titleEn)}</strong> — ${esc(a.deckZh)} · ${esc(stripMarkdown(a.bestTimeZh))}</li>`)
      .join('');
    box.innerHTML = `
      <h2 style="margin:0 0 0.5rem;">❤️ 海洋赞礼号船上必玩清单 / Ovation Ship Wishlist (${saved.length})</h2>
      <ul style="margin:0; padding-inline-start:1.25rem; display:grid; gap:0.35rem;">${rows}</ul>
    `;
  }

  function toggleShipWishlist(activityId) {
    const act = ONBOARD_DATA.activities.find((a) => a.id === activityId);
    if (!act) return;

    if (state.wishlist.has(activityId)) {
      state.wishlist.delete(activityId);
      showToast(`已移出船上心愿单：${act.titleZh}`, `Removed: ${act.titleEn}`);
      announce(`已移出船上心愿单 ${act.titleZh}`);
    } else {
      state.wishlist.add(activityId);
      showToast(`已加入船上心愿单 ❤️ ${act.titleZh}`, `Saved ❤️ ${act.titleEn}`);
      announce(`已加入船上心愿单 ${act.titleZh}`);
    }

    saveShipWishlist();
    updateWishlistUI();
    renderActivities();

    if (state.currentDialogActivityId === activityId) {
      const dialog = document.getElementById('ob-activity-dialog');
      if (dialog && dialog.open) {
        populateActivityDialog(activityId);
      }
    }

    const wDialog = document.getElementById('ob-wishlist-dialog');
    if (wDialog && wDialog.open) {
      populateWishlistDialog();
    }
  }

  function loadFamilyShipPreset() {
    ONBOARD_DATA.activities
      .filter((a) => a.isTopPick)
      .forEach((a) => state.wishlist.add(a.id));
    saveShipWishlist();
    updateWishlistUI();
    renderActivities();
    showToast(
      `🌟 已填入 ${state.wishlist.size} 个海洋赞礼号全家必玩王牌项目！`,
      `🌟 Loaded ${state.wishlist.size} top Ovation family must-do venues!`
    );
    announce('已填入海洋赞礼号全家船上必玩组合');
  }

  /* ------------------------------------------------------------------------
     Native <dialog> Modern Web Guidance Helpers
     ------------------------------------------------------------------------ */
  function supportsDisplayTransition() {
    if (cachedSupportsDisplayTransition !== undefined) {
      return cachedSupportsDisplayTransition;
    }
    const el = document.createElement('div');
    el.style.cssText = 'transition: display 1s allow-discrete';
    cachedSupportsDisplayTransition = el.style.transition.includes('allow-discrete');
    return cachedSupportsDisplayTransition;
  }

  function openModalDialog(dialog) {
    if (!dialog || dialog.open) return;
    dialog.classList.remove('closing');
    dialog.showModal();
  }

  function closeModalDialog(dialog) {
    if (!dialog || !dialog.open) return;
    if (supportsDisplayTransition() || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dialog.close();
      return;
    }
    if (dialog.classList.contains('closing')) return;
    dialog.classList.add('closing');
    dialog.addEventListener(
      'transitionend',
      () => {
        dialog.classList.remove('closing');
        dialog.close();
      },
      { once: true }
    );
  }

  function setupDialogFallbacks(dialog) {
    if (!dialog) return;
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        closeModalDialog(dialog);
      }
    });
    dialog.addEventListener('cancel', (event) => {
      if (!supportsDisplayTransition() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        event.preventDefault();
        closeModalDialog(dialog);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Activity Detail Modal
     ------------------------------------------------------------------------ */
  function populateActivityDialog(activityId) {
    const act = ONBOARD_DATA.activities.find((a) => a.id === activityId);
    if (!act) return;

    state.currentDialogActivityId = activityId;
    const img = getImageInfo(act.imageKey);
    const isSaved = state.wishlist.has(act.id);

    const titleEl = document.getElementById('ob-dialog-activity-title');
    const subEl = document.getElementById('ob-dialog-activity-subtitle');
    const bodyEl = document.getElementById('ob-dialog-activity-body');
    const footerEl = document.getElementById('ob-dialog-activity-footer');

    titleEl.innerHTML = `<span aria-hidden="true">${esc(act.emoji)}</span> ${biInline(act.titleZh, act.titleEn, ' · ')}`;
    subEl.innerHTML = `<span aria-hidden="true">🧭</span> ${biInline(act.deckZh, act.deckEn, ' · ')}`;

    bodyEl.innerHTML = `
      <img
        class="dialog-hero-img"
        src="${esc(img.src)}"
        width="${img.width}"
        height="${img.height}"
        alt="${esc(img.alt)}"
      >

      <div class="dialog-badges">
        ${getCostBadgeHtml(act.costType)}
        <span class="spec-chip"><span aria-hidden="true">⏰</span> ${biInline(act.bestTimeZh, act.bestTimeEn, ' · ')}</span>
      </div>

      <div class="ob-rule-box">
        <strong><span aria-hidden="true">📏</span> ${biInline('年龄与身高实测规则：', 'Verified Age & Height Rules:', ' ')}</strong>
        <span>${biBlock(act.ageHeightRuleZh, act.ageHeightRuleEn, true)}</span>
      </div>

      <div class="ob-booking-box">
        <strong><span aria-hidden="true">📱</span> ${biInline('Royal App 预约与错峰攻略：', 'Royal App Booking Tip:', ' ')}</strong>
        <span>${biBlock(act.bookingTipZh, act.bookingTipEn, true)}</span>
      </div>

      <div class="kid-bubble">
        <div class="kid-bubble-label">
          <span aria-hidden="true">👧</span>
          ${biInline('给6岁宝贝的童话介绍', 'Storybook Note for Our 6-Year-Old', ' · ')}
        </div>
        <p>${biBlock(act.kidPitchZh, act.kidPitchEn, true)}</p>
      </div>

      <p class="card-summary">${biBlock(act.summaryZh, act.summaryEn, true)}</p>

      <div class="dialog-notes-grid">
        <div class="dialog-note-box dialog-note-box--kid">
          <h2><span aria-hidden="true">👧</span> ${biInline('6岁宝贝贴士', '6-Year-Old Tips', ' · ')}</h2>
          <p>${biBlock(act.kidNoteZh, act.kidNoteEn, true)}</p>
        </div>
        <div class="dialog-note-box">
          <h2><span aria-hidden="true">👵</span> ${biInline('60岁长辈贴士', '60yo Senior Tips', ' · ')}</h2>
          <p>${biBlock(act.seniorNoteZh, act.seniorNoteEn, true)}</p>
        </div>
      </div>

      <div class="card-links-block">
        <div class="card-links-heading">
          <span aria-hidden="true">🔗</span>
          ${biInline('皇家加勒比官方直达页面', 'Official Royal Caribbean Pages', ' · ')}
        </div>
        <div class="ext-links-list">
          ${renderExternalLinksHtml(act.links)}
        </div>
      </div>
    `;

    footerEl.innerHTML = `
      <div class="dialog-footer-actions">
        <button
          type="button"
          class="btn ${isSaved ? 'btn-coral' : 'btn-primary'}"
          data-toggle-ob-wishlist="${esc(act.id)}"
        >
          <span aria-hidden="true">${isSaved ? '⭐' : '❤️'}</span>
          ${isSaved
            ? biStack('已在船上清单（移出）', 'In Ship List (Remove)')
            : biStack('加入船上心愿单', 'Save to Ship List')}
        </button>
      </div>
      <button type="button" class="btn btn-outline" data-close-dialog="ob-activity-dialog">
        ${biStack('关闭窗口', 'Close')}
      </button>
    `;
  }

  /* ------------------------------------------------------------------------
     Ship Wishlist Modal + Copy & Print
     ------------------------------------------------------------------------ */
  function populateWishlistDialog() {
    const bodyEl = document.getElementById('ob-wishlist-dialog-body');
    const footerEl = document.getElementById('ob-wishlist-dialog-footer');
    const saved = getSavedShipActivities();

    if (saved.length === 0) {
      bodyEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-emoji" aria-hidden="true">🚢</div>
          <h3>${biBlock('还没有挑选船上心愿项目哦！', 'No Ship Activities Saved Yet!')}</h3>
          <p>${biBlock(
            '您可以关闭窗口逐个挑选，或直接点击下方按钮一键加载海洋赞礼号全家必玩王牌项目！',
            'Close to browse all 12 venues, or load our curated top Ovation family must-do venues in one click!'
          )}</p>
          <button type="button" class="btn btn-primary" data-load-ob-preset="true">
            <span aria-hidden="true">🌟</span>
            ${biInline('一键填入全家必玩组合', 'Load Family Must-Do Combo', ' / ')}
          </button>
        </div>
      `;

      footerEl.innerHTML = `
        <span></span>
        <button type="button" class="btn btn-outline" data-close-dialog="ob-wishlist-dialog">
          ${biStack('去逛项目', 'Browse')}
        </button>
      `;
      return;
    }

    bodyEl.innerHTML = `
      <div class="wishlist-group">
        ${saved
          .map((act) => `
            <div class="wishlist-item-row">
              <div class="wishlist-item-main">
                <div class="wishlist-item-title">
                  <span aria-hidden="true">${esc(act.emoji)}</span>
                  ${biInline(act.titleZh, act.titleEn, ' · ')}
                </div>
                <div class="wishlist-item-meta">
                  🧭 ${biInline(act.deckZh, act.deckEn, ' · ')} · ⏰ ${biInline(act.bestTimeZh, act.bestTimeEn, ' · ')}
                </div>
                <div class="wishlist-item-links">
                  ${renderExternalLinksHtml(act.links)}
                </div>
              </div>
              <button
                type="button"
                class="wishlist-remove-btn"
                data-toggle-ob-wishlist="${esc(act.id)}"
              >
                ${biInline('移出', 'Remove', ' / ')}
              </button>
            </div>
          `)
          .join('')}
      </div>
    `;

    footerEl.innerHTML = `
      <div class="dialog-footer-actions">
        <button type="button" class="btn btn-primary" id="ob-copy-wishlist-btn">
          <span aria-hidden="true">📋</span>
          ${biStack('复制清单文字', 'Copy List')}
        </button>
        <button type="button" class="btn btn-secondary" id="ob-print-wishlist-btn">
          <span aria-hidden="true">🖨️</span>
          ${biStack('打印船上攻略', 'Print Sheet')}
        </button>
        <button type="button" class="btn btn-outline" id="ob-clear-wishlist-btn">
          <span aria-hidden="true">🗑️</span>
          ${biStack('清空清单', 'Clear All')}
        </button>
      </div>
      <button type="button" class="btn btn-outline" data-close-dialog="ob-wishlist-dialog">
        ${biStack('完成', 'Done')}
      </button>
    `;
  }

  function buildPlainTextShipWishlist() {
    const saved = getSavedShipActivities();
    const lines = [
      '🚢 海洋赞礼号船上玩乐心愿单 | Ovation of the Seas Ship Wishlist (Dec 21–29, 2026)',
      '👨‍👩‍👧‍👵 2 Adults + 6yo Girl + 60yo Senior',
      '',
    ];
    saved.forEach((act, idx) => {
      lines.push(`${idx + 1}. ${act.emoji} ${act.titleZh} / ${act.titleEn}`);
      lines.push(`   🧭 ${act.deckZh} | ${act.deckEn}`);
      lines.push(`   📏 ${stripMarkdown(act.ageHeightRuleZh)} | ${stripMarkdown(act.ageHeightRuleEn)}`);
      lines.push(`   📱 ${stripMarkdown(act.bookingTipZh)}`);
      if (act.links && act.links[0]) {
        lines.push(`   🔗 ${act.links[0].url}`);
      }
      lines.push('');
    });
    return lines.join('\n').trim();
  }

  async function copyShipWishlist() {
    const text = buildPlainTextShipWishlist();
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast('✅ 船上心愿单已复制！快发到家庭群吧', '✅ Ship Wishlist copied to clipboard!');
      announce('船上心愿单已复制到剪贴板');
    } catch {
      showToast('复制未成功，可尝试直接打印保存', 'Copy failed—please try Print instead');
    }
  }

  /* ------------------------------------------------------------------------
     Filter Helper & Event Delegation
     ------------------------------------------------------------------------ */
  function setFilter(filterKey, scrollToSection = false) {
    state.filter = filterKey;
    document.querySelectorAll('[data-ob-filter]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.obFilter === filterKey));
    });
    renderActivities();
    if (scrollToSection) {
      const target = document.querySelector('#onboard-activities .filter-shell');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function bindEvents() {
    const activityDialog = document.getElementById('ob-activity-dialog');
    const wishlistDialog = document.getElementById('ob-wishlist-dialog');
    setupDialogFallbacks(activityDialog);
    setupDialogFallbacks(wishlistDialog);

    document.addEventListener('click', (event) => {
      const langBtn = event.target.closest('[data-lang-choice]');
      if (langBtn) {
        applyLangMode(langBtn.dataset.langChoice, true);
        return;
      }

      const filterBtn = event.target.closest('[data-ob-filter]');
      if (filterBtn) {
        setFilter(filterBtn.dataset.obFilter, false);
        return;
      }

      const applyBtn = event.target.closest('[data-apply-ob-filter]');
      if (applyBtn) {
        setFilter(applyBtn.dataset.applyObFilter, false);
        return;
      }

      const quickFilterBtn = event.target.closest('[data-quick-filter]');
      if (quickFilterBtn) {
        setFilter(quickFilterBtn.dataset.quickFilter, true);
        return;
      }

      const detailBtn = event.target.closest('[data-open-ob-detail]');
      if (detailBtn) {
        populateActivityDialog(detailBtn.dataset.openObDetail);
        openModalDialog(activityDialog);
        return;
      }

      const wishToggle = event.target.closest('[data-toggle-ob-wishlist]');
      if (wishToggle) {
        toggleShipWishlist(wishToggle.dataset.toggleObWishlist);
        return;
      }

      if (event.target.closest('#ob-preset-btn') || event.target.closest('[data-load-ob-preset]')) {
        loadFamilyShipPreset();
        if (wishlistDialog && wishlistDialog.open) {
          populateWishlistDialog();
        }
        return;
      }

      if (
        event.target.closest('#ob-header-wishlist-btn') ||
        event.target.closest('#ob-float-wishlist-btn') ||
        event.target.closest('#ob-footer-wishlist-btn')
      ) {
        populateWishlistDialog();
        openModalDialog(wishlistDialog);
        return;
      }

      const closeBtn = event.target.closest('[data-close-dialog]');
      if (closeBtn) {
        const targetDialog = document.getElementById(closeBtn.dataset.closeDialog);
        closeModalDialog(targetDialog);
        return;
      }

      if (event.target.closest('#ob-copy-wishlist-btn')) {
        copyShipWishlist();
        return;
      }

      if (event.target.closest('#ob-print-wishlist-btn')) {
        closeModalDialog(wishlistDialog);
        window.setTimeout(() => window.print(), 220);
        return;
      }

      if (event.target.closest('#ob-clear-wishlist-btn')) {
        state.wishlist.clear();
        saveShipWishlist();
        updateWishlistUI();
        renderActivities();
        populateWishlistDialog();
        showToast('已清空船上心愿单', 'Ship Wishlist cleared');
        return;
      }

      if (event.target.closest('#ob-checklist-reset-btn')) {
        state.checkedSteps.clear();
        saveChecklist();
        renderChecklist();
        showToast('已重置登船 15 分钟清单', 'Boarding checklist reset');
        announce('已重置登船 15 分钟清单');
      }
    });

    document.addEventListener('change', (event) => {
      const checkInput = event.target.closest('[data-check-step]');
      if (!checkInput) return;
      const stepId = checkInput.dataset.checkStep;
      if (checkInput.checked) {
        state.checkedSteps.add(stepId);
      } else {
        state.checkedSteps.delete(stepId);
      }
      saveChecklist();
      renderChecklist();

      const total = ONBOARD_DATA.boardingChecklist.length;
      if (state.checkedSteps.size === total) {
        showToast('🎉 登船 15 分钟 6 项任务全部完成！', '🎉 All 6 boarding tasks complete!');
      }
    });
  }

  function init() {
    applyLangMode(state.langMode, false);
    renderHeroMeta();
    renderSchedule();
    renderActivities();
    renderChecklist();
    renderFreeDining();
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
