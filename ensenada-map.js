// Embedded verified bilingual Ensenada port walk, shuttle & Monday eats data (zero runtime fetch for file:// compatibility)
const ENSENADA_DATA = {
  "meta": {
    "titleZh": "恩塞纳达港口老街 · 步行逛吃 & 省力接驳车地图",
    "titleEn": "Ensenada Port & Downtown · Walk, Monday Eats & Shuttle Map",
    "subtitleZh": "2026年12月28日（周一 8:00 AM – 4:00 PM）直接靠岸免接驳船 · 全程平路逛老街、吃周一营业传奇塔可与热吉事果、下午提前回船免排队玩北极星 & 碰碰车！",
    "subtitleEn": "Mon, Dec 28, 2026 (8:00 AM – 4:00 PM) Direct Docked Port · Flat Waterfront Stroll, Verified Monday-Open Fish Tacos & Warm Churros, Plus Early Return for Short Ship Lines!",
    "portDateZh": "12月28日 周一 · 8:00 AM – 4:00 PM（直接靠岸 Docked · 全员登船约 3:30 PM · 与洛杉矶/邮轮同为 PST 无时差！）",
    "portDateEn": "Mon Dec 28 · 8:00 AM – 4:00 PM (Docked Directly — NO Tender · All-Aboard ~3:30 PM · Same PST Time Zone as Ship!)",
    "weatherZh": "16–19°C 清凉海风（早午体感微凉，6 岁宝宝与 60 岁长辈务必穿防风外套 + 舒适运动鞋）",
    "weatherEn": "61–66°F (16–19°C) crisp coastal breeze—pack light windbreakers & comfy walking sneakers for everyone",
    "mapCenter": {
      "lat": 31.8602,
      "lng": -116.6224,
      "zoom": 15
    },
    "overviewBounds": [
      [
        31.855,
        -116.629
      ],
      [
        31.866,
        -116.6145
      ]
    ],
    "rivieraUrl": "https://rivieradeensenada.com.mx/",
    "ovationThingsUrl": "https://www.royalcaribbean.com/cruise-ships/ovation-of-the-seas/things-to-do",
    "mondayNoteZh": "📅 12月28日（周一）实测休业避坑：① 里维埃拉文化中心内的 **Bar Andaluz 酒吧周一休业**（但 1930 年代历史白墙建筑与棕榈花园免费照常开放！）；② **恩塞纳达地区历史博物馆（Museo Histórico Regional）周一闭馆**；③ 网红海鲜 **Muelle Tres** 与山谷名店 **Finca Altozano** 均周一休业。✅ 好消息：世界闻名的 **La Guerrerense / Sabina（周二才休！）** 以及本页全部 **7 家老街塔可、餐厅与吉事果甜品店** 周一均核实正常营业！",
    "mondayNoteEn": "📅 Verified Monday (Dec 28) Closures to Skip: (1) **Bar Andaluz** inside Riviera del Pacífico is **closed Mondays** (the historic white-walled grounds & gardens remain **OPEN & free**!); (2) **Museo Histórico Regional** is closed Mondays; (3) **Muelle Tres** & Valle's **Finca Altozano** are closed Mondays. ✅ Great News: World-famous **La Guerrerense & Sabina** (closed Tuesdays, **OPEN Mondays!**) plus ALL **7 downtown food & sweet spots** below are verified OPEN on Mondays!",
    "practicalTipsZh": "💡 恩塞纳达一家四口实用贴士：① **直接靠岸 + 无时差**：走下舷梯即上岸、无需抢接驳船号，与船上同为 PST，全员最晚约 3:30 PM 登船；② **省力港口接驳车**：码头出口有约 **$4–$5 美金/人往返**的官方接驳车直达第一街（Calle Primera），替 60 岁长辈省去约 10–15 分钟出港步行；③ **穿防风外套 + 带小面额美金**：12 月底 16–19°C 海风凉，备足 $1/$5/$10/$20 美金买塔可、吉事果、付接驳车和小费，饮用水请从邮轮带密封瓶装水；④ **黄金错峰秘籍**：13:30–14:00 提前回海洋赞礼号，趁大部分游客还在海蚀喷泉/酒庄，几乎免排队畅玩**北极星（North Star）**与 **SeaPlex 碰碰车**！",
    "practicalTipsEn": "💡 Ensenada Family Tips: (1) **Docked & Zero Time Change**: Walk straight off the gangway with zero tender queues—same PST time as the ship (All-Aboard ~3:30 PM); (2) **Senior-Easy Port Shuttle**: ~$4–$5 USD roundtrip vans right outside the terminal gate drop you directly on First Street, skipping the 10–15 min pier walk; (3) **Windbreakers, Cash & Water**: Dress in layers for 61–66°F breezes, bring $1–$20 USD bills for tacos/churros/shuttles, and carry sealed bottled water from the ship; (4) **Early-Return Ship Hack**: Board back by ~1:30–2:00 PM while crowds are away at La Bufadora to enjoy short lines on **North Star** & **SeaPlex bumper cars**!"
  },
  "comparison": {
    "titleZh": "恩塞纳达老街两种轻松玩法对比（12月28日周一）",
    "titleEn": "Compare Both Easy Downtown Plans (Mon Dec 28)",
    "hintZh": "恩塞纳达直接靠岸且停靠 8 小时（8:00–16:00），上午花 2.5–3.5 小时逛老街吃炸鱼塔可与现炸吉事果，下午 13:30 回船错峰玩爆海洋赞礼号，一家四口零压力！",
    "hintEn": "Because Ovation docks directly (8:00 AM–4:00 PM), spend 2.5–3.5 relaxed morning hours strolling downtown for fish tacos & warm churros, then return onboard by ~1:30 PM for short ship lines!",
    "plans": [
      {
        "id": "plan-walk",
        "anchor": "#plan-walk",
        "emoji": "🚶",
        "badgeZh": "方案 A · 0 车费全平路环线",
        "badgeEn": "Plan A · $0 Flat Waterfront Loop",
        "titleZh": "港口 → 海滨大道巨旗 → 第一街逛吃 → 里维埃拉花园",
        "titleEn": "Pier → Malecón & Giant Flag → First St → Riviera Gardens → Tacos",
        "durationZh": "约 2.5 – 3.5 小时（13:30–14:00 提前回船）",
        "durationEn": "~2.5 – 3.5 hours (back onboard ~1:30–2:00 PM)",
        "distanceZh": "约 2.2 – 2.5 公里（全程 100% 平坦路面）",
        "distanceEn": "~2.2 – 2.5 km (100% flat sidewalks & boardwalk)",
        "costZh": "步行免费，仅塔可、吉事果与纪念品消费（约 $40–$80/全家）",
        "costEn": "Free walk; tacos, churros & souvenirs only (~$40–$80 for 4)",
        "kidHighlightZh": "海滨广场看超大墨西哥国旗 & 海狮、吃热乎肉桂吉事果、回船免排队玩碰碰车和北极星！",
        "kidHighlightEn": "Giant Mexican flag & sea lions by the boardwalk, warm cinnamon churros, plus short lines on North Star & bumper cars!",
        "seniorHighlightZh": "零陡坡宽敞海滨步道，沿途花园长椅与老字号烘焙咖啡馆密集，走累随时改坐接驳车回船",
        "seniorHighlightEn": "Flat scenic Malecón with shaded Riviera garden benches and historic cafés—easy to hop a shuttle back anytime"
      },
      {
        "id": "plan-shuttle",
        "anchor": "#plan-shuttle",
        "emoji": "🚐",
        "badgeZh": "方案 B · 长辈省力接驳车版",
        "badgeEn": "Plan B · Senior-Easy Port Shuttle",
        "titleZh": "$4–$5 往返港口接驳车直达第一街 + 花园美食精简走",
        "titleEn": "~$4–$5 Roundtrip Port Shuttle to First St + Compact Walk",
        "durationZh": "约 2 – 3 小时（省去往返 20 分钟出港步行）",
        "durationEn": "~2 – 3 hours (saves ~20 min of pier exit/return walking)",
        "distanceZh": "核心商圈仅步走约 800 米 – 1.2 公里",
        "distanceEn": "Only ~800 m – 1.2 km flat browsing around First St & Riviera",
        "costZh": "接驳车约 $4–$5/人往返 + 塔可甜品（约 $60–$100/全家）",
        "costEn": "~$4–$5/person roundtrip shuttle + local eats (~$60–$100 for 4)",
        "kidHighlightZh": "坐小巴几分钟直达彩色商业街，下车就买现炸吉事果、吃炸鱼塔可、逛白墙花园！",
        "kidHighlightEn": "Quick 5-min shuttle straight to First Street for warm churros, crispy fish tacos & sunny garden exploring!",
        "seniorHighlightZh": "免去码头出入口长距离步行，把体力全留给老城逛拍、El Rey Sol 喝咖啡吃甜点与轻松回船",
        "seniorHighlightEn": "Skips the long port walk completely—save steps for Riviera gardens, El Rey Sol bakery & an effortless ride back to the ship"
      }
    ]
  },
  "planWalk": {
    "id": "plan-walk",
    "emoji": "🚶",
    "titleZh": "方案 A：港口 → 海滨大道 → 第一街 & 里维埃拉全程步行线（E1 – E6）",
    "titleEn": "Plan A: Full Flat Waterfront & Downtown Loop (E1 – E6)",
    "taglineZh": "直接走下海洋赞礼号舷梯开逛！一圈集齐巨型墨西哥国旗、黑鱼市场、第一街现炸吉事果、里维埃拉复古花园与传奇巴哈炸鱼塔可，下午早早回船错峰玩！",
    "taglineEn": "Walk straight off Ovation's gangway! Loop past the Giant Mexican Flag, Mercado Negro fish market, First Street churros, Riviera gardens & legendary Baja fish tacos—then return early for short ship lines!",
    "durationZh": "约 2.5 – 3.5 小时（建议 9:30 出发，13:30–14:00 回船）",
    "durationEn": "~2.5 – 3.5 hours (depart ~9:30 AM, return ~1:30–2:00 PM)",
    "distanceZh": "约 2.2 – 2.5 公里（全程平路无爬坡）",
    "distanceEn": "~2.2 – 2.5 km (100% flat paved route)",
    "effortZh": "平缓轻松 · 可随时打车/坐接驳车回船",
    "effortEn": "Flat & Relaxed · Shuttle/Taxi Back Anytime",
    "costHintZh": "路线免费，仅塔可、吉事果与纪念品开销",
    "costHintEn": "Free walk; pay only for local food & crafts",
    "googleMapsRouteUrl": "https://www.google.com/maps/dir/?api=1&origin=Terminal+de+Cruceros,+Ensenada,+BC,+Mexico&destination=Terminal+de+Cruceros,+Ensenada,+BC,+Mexico&waypoints=Bandera+Monumental,+Ensenada,+BC,+Mexico%7CCalle+Primera+%26+Av.+Riveroll,+Ensenada,+BC,+Mexico%7CCentro+Cultural+Riviera,+Ensenada,+BC,+Mexico%7CMariscos+El+Guero,+Ensenada,+BC,+Mexico&travelmode=walking",
    "polyline": [
      [
        31.855948,
        -116.624089
      ],
      [
        31.855997,
        -116.622195
      ],
      [
        31.85935,
        -116.624164
      ],
      [
        31.861359,
        -116.628046
      ],
      [
        31.863891,
        -116.628094
      ],
      [
        31.8618,
        -116.624356
      ],
      [
        31.86105,
        -116.62221
      ],
      [
        31.85985,
        -116.619442
      ],
      [
        31.858412,
        -116.619307
      ],
      [
        31.86055,
        -116.623515
      ],
      [
        31.855997,
        -116.622195
      ],
      [
        31.855948,
        -116.624089
      ]
    ],
    "stops": [
      {
        "id": "ens-1-terminal",
        "code": "E1",
        "order": 1,
        "nameZh": "恩塞纳达邮轮码头（Terminal de Cruceros）",
        "nameEn": "Ensenada Cruise Ship Terminal",
        "address": "Terminal de Cruceros / Cruiseport Marina, Blvd. Teniente Azueta, Ensenada, BC",
        "lat": 31.855948,
        "lng": -116.624089,
        "legFromPrevZh": "起点 · 邮轮直接靠岸，走下舷梯即达",
        "legFromPrevEn": "Start · Direct docked gangway (NO tender!)",
        "summaryZh": "海洋赞礼号直接停靠恩塞纳达邮轮码头，不用等接驳船！走出安检大门即可二选一：沿着平坦海滨栈道向北走 5 分钟直达巨型国旗广场（本方案）；或在大门外直接花约 **$4–$5 美金/人往返**搭乘官方港口接驳车直达第一街（方案 B）！",
        "summaryEn": "Ovation of the Seas docks directly—step straight off the gangway with zero tender waiting! Right outside the security gate you can either stroll 5 flat minutes north to the Malecón & Giant Flag (Plan A) or hop the ~$4–$5 USD roundtrip Port Shuttle straight to First Street (Plan B).",
        "kidTipZh": "走出大门回头仰望 18 层楼高的海洋赞礼号停在陆地码头旁，比在海上看还要巨大壮观！",
        "kidTipEn": "Look back at our giant 18-deck cruise ship parked right beside the pier—it looks gigantic up close!",
        "seniorTipZh": "切记与洛杉矶/邮轮同为太平洋时间（PST）无时差，全员登船时间约 3:30 PM；备好防风外套与小面额美金出发。",
        "seniorTipEn": "Same PST time zone as the ship (All-Aboard ~3:30 PM); zip up light windbreakers and carry small USD bills.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Terminal+de+Cruceros+Ensenada,+BC,+Mexico"
      },
      {
        "id": "ens-2-malecon",
        "code": "E2",
        "order": 2,
        "nameZh": "海滨大道巨型墨西哥国旗（Bandera Monumental）& 黑鱼市场",
        "nameEn": "Malecón Waterfront, Giant Mexican Flag & Mercado Negro Fish Market",
        "address": "Plaza Ventana al Mar & Mercado Negro, Blvd. Lázaro Cárdenas, Ensenada, BC",
        "lat": 31.85935,
        "lng": -116.624164,
        "legFromPrevZh": "平坦海滨道步行约 6–8 分钟（~450 米）",
        "legFromPrevEn": "Flat 6–8 min boardwalk walk (~450 m)",
        "summaryZh": "恩塞纳达最标志性的海滨广场 **Plaza Ventana al Mar**！广场中央矗立着全墨西哥最大的巨型三色国旗之一（Bandera Monumental），旁边有海鸥喷泉、渔港游艇与大嘴鹈鹕；顺海滨木栈道再往西北平走 4 分钟即可顺逛百年热闹海鲜集市 **Mercado Negro（黑鱼市场）**，看满满一排新鲜海鱼、大龙虾与码头海狮！",
        "summaryEn": "Stroll onto scenic **Plaza Ventana al Mar** right beneath one of Mexico's largest monumental flags (**Bandera Monumental**), framed by harbor fountains, fishing boats, and pelicans. Continue 4 flat minutes along the Malecón boardwalk to peek into colorful **Mercado Negro**, Ensenada's lively open-air fish market!",
        "kidTipZh": "抬头仰望像大楼一样高高飘扬的巨型墨西哥国旗，再去黑鱼市场码头找大嘴鹈鹕和晒太阳的海狮！",
        "kidTipEn": "Marvel at the giant skyscraper-sized Mexican flag waving in the breeze, then spot pelicans & harbor sea lions by Mercado Negro!",
        "seniorTipZh": "海滨步行道宽阔平坦无台阶，沿途长椅充足，拍巨型国旗与大邮轮同框超有纪念意义。",
        "seniorTipEn": "Wide, flat oceanfront promenade with benches—great spot for a family photo with both the giant flag and cruise ship!",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Bandera+Monumental,+Ventana+al+Mar,+Ensenada,+BC,+Mexico"
      },
      {
        "id": "ens-3-first-street",
        "code": "E3",
        "order": 3,
        "nameZh": "第一街（Calle Primera / Av. López Mateos）老街逛店 & 现炸吉事果",
        "nameEn": "Calle Primera / First Street Shopping, Murals & Warm Churros",
        "address": "Av. Adolfo López Mateos (Calle Primera) & Av. Riveroll, Zona Centro, Ensenada",
        "lat": 31.8618,
        "lng": -116.624356,
        "legFromPrevZh": "平路步行约 5 分钟（~350 米）",
        "legFromPrevEn": "Flat 5-min stroll (~350 m)",
        "summaryZh": "恩塞纳达最热闹好逛的彩色商业主街（当地称 **Calle Primera / Av. Adolfo López Mateos**）！平街两旁满是手绘墨西哥彩陶、银饰小店、色彩缤纷的街头壁画与老字号面包房。拐进 Riveroll 街半分钟就是周一营业的 **Café La Churrería**（现炸肉桂/焦糖奶酱吉事果 + 热巧克力！），顺街东行 2 分钟则是 1947 年传奇烘焙店 **Panadería El Rey Sol**！（ℹ️ 提醒：旁边的 Museo Histórico Regional 周一闭馆，直接逛街吃甜点更惬意！）",
        "summaryEn": "Ensenada's classic flat tourist avenue (**Calle Primera / Av. Adolfo López Mateos**), lined with Talavera pottery shops, vibrant murals, silver boutiques, and cozy bakeries! Duck half a block onto Riveroll for warm cinnamon & cajeta churros at Monday-open **Café La Churrería**, or stop by historic 1947 bakery **El Rey Sol**! (ℹ️ Note: nearby Museo Histórico Regional is closed Mondays.)",
        "kidTipZh": "给 6 岁小公主来一根刚出锅热乎乎、裹满肉桂糖霜的现炸吉事果，配一杯暖暖的墨西哥热可可！",
        "kidTipEn": "Treat our 6-year-old to hot, crispy cinnamon-sugar churros and cozy Mexican hot chocolate at Café La Churrería!",
        "seniorTipZh": "全平街购物逛吃氛围轻松，如果长辈想少走路，El Rey Sol 烘焙咖啡馆干净雅致，坐着喝咖啡歇脚超舒服。",
        "seniorTipEn": "Completely flat shopping corridor; El Rey Sol's historic café offers comfortable seating and warm pastries anytime.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Calle+Primera+%26+Av.+Riveroll,+Ensenada,+BC,+Mexico",
        "websiteUrl": "https://www.elreysol.com/"
      },
      {
        "id": "ens-4-riviera",
        "code": "E4",
        "order": 4,
        "nameZh": "太平洋里维埃拉文化中心 & 白墙棕榈花园（Riviera del Pacífico）",
        "nameEn": "Riviera del Pacífico Cultural Center & Historic Gardens",
        "address": "Blvd. Lázaro Cárdenas #1421, Zona Centro, 22800 Ensenada, BC",
        "lat": 31.858412,
        "lng": -116.619307,
        "legFromPrevZh": "沿平街步行约 6–7 分钟（~550 米）",
        "legFromPrevEn": "Flat 6–7 min walk (~550 m)",
        "summaryZh": "建于 1930 年的恩塞纳达头号历史地标！曾是好莱坞黄金年代明星云集的奢华度假宫殿，如今变身免费的公共文化花园中心：洁白的西班牙殖民风拱廊、彩绘瓷砖喷泉与翠绿棕榈中庭美得像电影片场！⚠️ **周一特别提醒：馆内著名的玛格丽特诞生地 Bar Andaluz 酒吧每周一休业，但外部历史白墙建筑与庭院花园全部免费照常开放逛拍！**",
        "summaryEn": "Ensenada's crown jewel landmark built in 1930! Once a glamorous Prohibition-era Hollywood resort palace, today its sunlit white Spanish-colonial arches, tiled fountains, and lush palm gardens are free to stroll and photograph. ⚠️ **Monday Note: Famous Bar Andaluz inside is CLOSED Mondays, while the historic grounds & gardens remain OPEN & free!**",
        "kidTipZh": "像一座童话里的白色花园城堡！在彩绘小喷泉和绿草坪边自由跑跑跳跳拍公主大片！",
        "kidTipEn": "Feels like a storybook white palace! Explore colorful tiled courtyards, palm gardens & sunlit arches for princess photos!",
        "seniorTipZh": "庭院全平缓、避风安静且树荫长椅多，60 岁长辈特别喜欢这里的复古建筑与宁静氛围（完全免费进入）。",
        "seniorTipEn": "Quiet, flat, wind-sheltered historic gardens with plentiful shaded benches—a favorite peaceful stop for seniors (free entry).",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Centro+Social+Civico+y+Cultural+Riviera,+Ensenada,+BC,+Mexico",
        "websiteUrl": "https://rivieradeensenada.com.mx/"
      },
      {
        "id": "ens-5-tacos-hub",
        "code": "E5",
        "order": 5,
        "nameZh": "传奇巴哈炸鱼塔可美食圈（El Güero · La Guerrerense · Tacos Fenix）",
        "nameEn": "Legendary Baja Fish Tacos & Seafood Hub",
        "address": "Av. Alvarado & Blvd. Lázaro Cárdenas / Calle Sexta & Espinoza (Tacos Fenix)",
        "lat": 31.86055,
        "lng": -116.623515,
        "legFromPrevZh": "平走约 5 分钟回到美食核心区（Tacos Fenix 另可 $4 打车 4 分钟）",
        "legFromPrevEn": "Flat 5-min walk to Alvarado food hub (or 4-min $4 taxi to Tacos Fenix)",
        "summaryZh": "世界公认的“巴哈炸鱼塔可发源地”！沿着回码头顺路的 Alvarado 街口就聚齐三大周一稳妥营业传奇：① **Mariscos El Güero**（周一 10:00–18:00，巨旗对面传奇海鲜餐车）；② **La Guerrerense & 米其林必比登 Sabina 室内店**（周一 10:00–17:00，周二才休！）；③ 若专程打卡米其林推荐老店 **Tacos Fenix**（周一 8:00–20:30，位于 Calle Sexta & Espinoza），从里维埃拉向北平走约 10 分钟或花 $4 坐出租车 4 分钟直达，外酥里嫩的传奇炸鱼塔可绝对值回票价！",
        "summaryEn": "Welcome to the birthplace of the Baja fish taco! Right along your walk back sit two verified Monday legends: **Mariscos El Güero** (Mon 10:00 AM–6:00 PM) and **La Guerrerense / MICHELIN Bib Gourmand Sabina** (OPEN Mon 10:00 AM–5:00 PM—closed Tuesdays!). Plus, for MICHELIN-selected crispy fish tacos at **Tacos Fenix** (Mon 8:00 AM–8:30 PM, Calle Sexta & Espinoza), take an easy 10-min flat walk or 4-min $4 taxi from Riviera!",
        "kidTipZh": "嘱咐老板“Sin picante（不要辣酱）”，6 岁小朋友啃金黄酥脆的现炸鱼肉小塔可香到舔手指！",
        "kidTipEn": "Ask for 'sin picante' (no spicy salsa)—golden crispy Baja fish tacos on warm corn tortillas are a total 6-year-old hit!",
        "seniorTipZh": "不想站着吃路边餐车？推荐直接走进 **Sabina Restaurante**、**Mariscos Bahía** 或 **El Rey Sol**，有温暖室内桌椅和干净洗手间！",
        "seniorTipEn": "Prefer seated indoor comfort over standing street carts? **Sabina Restaurante**, **Mariscos Bahía**, or **El Rey Sol** offer cozy tables & restrooms!",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Mariscos+El+Guero+Ensenada+Mexico",
        "websiteUrl": "https://tacosfenix.com/"
      },
      {
        "id": "ens-6-ship-return",
        "code": "E6",
        "order": 6,
        "nameZh": "13:30–14:00 提前回船 · 错峰畅玩北极星 & SeaPlex 碰碰车！",
        "nameEn": "Early Return to Ovation (~1:30–2:00 PM) for Short Ship Lines!",
        "address": "Ovation of the Seas, Ensenada Cruise Pier (All-Aboard ~3:30 PM PST)",
        "lat": 31.855997,
        "lng": -116.622195,
        "legFromPrevZh": "平路漫步约 8 分钟回码头登船（距 15:30 截止超充裕！）",
        "legFromPrevEn": "Easy 8-min flat walk back to ship (plenty of buffer before 3:30 PM!)",
        "summaryZh": "本次恩塞纳达最聪明的隐藏大招！中午逛吃完老街和塔可，下午 **13:30–14:00** 从容走回温暖的海洋赞礼号（比 15:30 全员登船早足足一个半小时！）。此时大部分乘客还在海蚀喷泉或山谷酒庄，船上招牌的 **北极星高空玻璃舱（North Star）**、**SeaPlex 室内碰碰车**、恒温室内泳池与 Two70 景观厅排队极短，一家四口舒舒服服玩转邮轮！",
        "summaryEn": "Our smartest Ensenada cruise hack! Stroll back onboard around **1:30–2:00 PM** (well ahead of the 3:30 PM All-Aboard!) while most passengers are still out at La Bufadora or wineries. Enjoy super short lines on Ovation's signature **North Star glass pod**, **SeaPlex indoor bumper cars**, indoor pool, and panoramic Two70 lounge!",
        "kidTipZh": "回到温暖的大邮轮上不用排长队就能开碰碰车、坐北极星大玻璃球升到 90 米高空看大海啦！",
        "kidTipEn": "Zoom straight into SeaPlex bumper cars and soar 300 feet above the sea in the North Star glass pod with tiny port-day lines!",
        "seniorTipZh": "完全不赶船！回船吃顿热乎午餐/下午茶，坐在全景落地窗 Two70 喝热茶看恩塞纳达海湾启航。",
        "seniorTipEn": "Zero rush! Enjoy a warm onboard afternoon tea and watch Ensenada sail-away from the panoramic Two70 lounge.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Cruiseport+Marina+Ensenada,+BC,+Mexico",
        "websiteUrl": "https://www.royalcaribbean.com/cruise-ships/ovation-of-the-seas/things-to-do"
      }
    ]
  },
  "planShuttle": {
    "id": "plan-shuttle",
    "emoji": "🚐",
    "titleZh": "方案 B：长辈超省力港口接驳车路线（S1 – S4）",
    "titleEn": "Plan B: Senior-Easy Port Shuttle Loop (S1 – S4)",
    "taglineZh": "每人仅约 $4–$5 美金往返！免去出港与回港各 10–15 分钟步行，把体力全留给第一街、里维埃拉花园与地道美食！",
    "taglineEn": "Just ~$4–$5 USD roundtrip per person! Skip the 10–15 min pier walk each way and save every step for First Street, Riviera gardens & Baja tacos!",
    "durationZh": "约 2 – 3 小时（超轻步量，轻松衔接下午船上活动）",
    "durationEn": "~2 – 3 hours (minimal walking; easy afternoon return to ship)",
    "distanceZh": "车接车送 + 核心街区平走约 800 米 – 1.2 公里",
    "distanceEn": "Shuttle both ways + only ~800 m – 1.2 km flat strolling",
    "effortZh": "超级省力 · 60 岁长辈首选",
    "effortEn": "Ultra-Easy · Best for 60yo Senior",
    "costHintZh": "接驳车约 $4–$5/人往返（小面额美金现金最方便）",
    "costHintEn": "~$4–$5 USD/person roundtrip (small USD cash handy)",
    "googleMapsRouteUrl": "https://www.google.com/maps/dir/?api=1&origin=Cruiseport+Marina,+Ensenada,+BC,+Mexico&destination=Centro+Cultural+Riviera,+Ensenada,+BC,+Mexico&waypoints=Calle+Primera+%26+Av.+Riveroll,+Ensenada,+BC,+Mexico%7CEl+Rey+Sol,+Av.+Adolfo+Lopez+Mateos+1000,+Ensenada,+BC,+Mexico&travelmode=driving",
    "polyline": [
      [
        31.855997,
        -116.622195
      ],
      [
        31.8602,
        -116.6238
      ],
      [
        31.8618,
        -116.624356
      ],
      [
        31.86105,
        -116.62221
      ],
      [
        31.85985,
        -116.619442
      ],
      [
        31.858412,
        -116.619307
      ],
      [
        31.8618,
        -116.624356
      ],
      [
        31.855948,
        -116.624089
      ]
    ],
    "stops": [
      {
        "id": "shuttle-1-gate",
        "code": "S1",
        "order": 1,
        "nameZh": "邮轮码头大门外 · 官方港口接驳车上车点",
        "nameEn": "Cruise Terminal Gate → Port Shuttle Pickup (~$4–$5 RT)",
        "address": "Cruiseport Marina Gate, Ensenada, BC",
        "lat": 31.855997,
        "lng": -116.622195,
        "legFromPrevZh": "下舷梯即见接驳小巴亭（约 $4–$5/人往返）",
        "legFromPrevEn": "Shuttle kiosk right outside gangway (~$4–$5/person roundtrip)",
        "summaryZh": "不想顶着清凉海风走过港区长廊？直接在大门外买官方红色/白色港口接驳小巴票（约 $4–$5 美金/人往返，收美金现金），5 分钟吹着暖气直接送到第一街商业中心核心口，60 岁长辈和 6 岁小朋友零耗费体力！",
        "summaryEn": "Skip walking through the breezy port corridor! Grab ~$4–$5 USD roundtrip shuttle tickets right outside the cruise gate for a quick 5-minute ride straight into the heart of First Street—zero wasted steps for Grandma or our 6-year-old!",
        "kidTipZh": "坐上彩色小巴士几分钟就进城啦，车窗外一路都能看见巨大的墨西哥国旗！",
        "kidTipEn": "Hop on the mini-shuttle for a 5-minute ride into town, waving at the giant Mexican flag through the window!",
        "seniorTipZh": "妥善保管往返票根并记住下车点，等会玩完回到同一地点随时凭票坐车回邮轮门口。",
        "seniorTipEn": "Keep your return ticket stub handy and note the drop-off corner for an easy ride straight back to the pier.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Cruiseport+Marina+Ensenada,+BC,+Mexico"
      },
      {
        "id": "shuttle-2-first-st",
        "code": "S2",
        "order": 2,
        "nameZh": "第一街下车点 · 现炸吉事果 + 老街逛店 + 百年烘焙坊",
        "nameEn": "First Street Drop-Off · Churros, Shopping & El Rey Sol Bakery",
        "address": "Calle Primera (Av. López Mateos) & Av. Riveroll, Zona Centro, Ensenada",
        "lat": 31.8618,
        "lng": -116.624356,
        "legFromPrevZh": "接驳车约 5 分钟直达",
        "legFromPrevEn": "5-min shuttle ride right to First Street",
        "summaryZh": "下车就是平坦宽敞的第一街主干道！3 分钟步行圈内即可买到现炸肉桂吉事果（Café La Churrería）、尝 1947 年老字号面包房 El Rey Sol 的热咖啡与松软甜面包，顺便挑选墨西哥彩陶和手工小礼品。",
        "summaryEn": "Step off the shuttle right onto flat First Street! Within 3 flat minutes you have fresh cinnamon churros at Café La Churrería, historic pastries & coffee at El Rey Sol (since 1947), and colorful craft shops.",
        "kidTipZh": "一下车就闻到甜甜的肉桂油条和热面包香味，先买一根热吉事果暖暖小手！",
        "kidTipEn": "Follow the sweet cinnamon smell right off the shuttle for warm churros and Mexican hot chocolate!",
        "seniorTipZh": "全程平坦大马路，想坐下歇脚随时进 El Rey Sol 雅致室内餐厅喝杯热咖啡。",
        "seniorTipEn": "Level wide sidewalks with comfortable indoor seating at El Rey Sol whenever you want a warm break.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=El+Rey+Sol,+Av.+Adolfo+Lopez+Mateos+1000,+Ensenada,+BC,+Mexico",
        "websiteUrl": "https://www.elreysol.com/"
      },
      {
        "id": "shuttle-3-riviera-eats",
        "code": "S3",
        "order": 3,
        "nameZh": "里维埃拉花园逛拍 + 顺路吃 Sabina / El Güero 午餐",
        "nameEn": "Riviera del Pacífico Gardens + Seated Baja Lunch Nearby",
        "address": "Blvd. Lázaro Cárdenas #1421 & Av. Alvarado #149, Zona Centro, Ensenada",
        "lat": 31.85985,
        "lng": -116.619442,
        "legFromPrevZh": "从 El Rey Sol 沿平路漫步约 4–5 分钟（~350 米）",
        "legFromPrevEn": "Flat 4–5 min stroll from El Rey Sol (~350 m)",
        "summaryZh": "沿着平坦的 López Mateos / Blvd. Costero 慢走 4–5 分钟就到白墙红瓦的里维埃拉文化中心免费花园（⚠️ 馆内 Bar Andaluz 周一休业，但花园建筑全开放！）。拍完复古大片后往回走 4 分钟到 **Sabina Restaurante（米其林必比登室内坐享）** 或 **Mariscos El Güero** 享用周一营业的鲜美巴哈海鲜午餐！",
        "summaryEn": "Take a gentle 4–5 min flat walk to Riviera del Pacífico's free sunlit arches & palm gardens (⚠️ Bar Andaluz closed Mon; grounds OPEN!). Then stroll 4 min back for a relaxed Monday lunch at indoor MICHELIN Bib Gourmand **Sabina Restaurante** or **Mariscos El Güero**!",
        "kidTipZh": "在白色拱廊花园里拍完全家福，去吃香喷喷的不辣炸鱼塔可或海鲜芝士卷！",
        "kidTipEn": "Snap family photos under the white garden arches, then dig into mild crispy fish tacos or cheesy quesadillas!",
        "seniorTipZh": "这是全恩塞纳达最轻松的精华短圈——只走几百米平路就能集齐文化建筑、花园与米其林美食。",
        "seniorTipEn": "The gentlest mini-loop in Ensenada—historic architecture, peaceful gardens & MICHELIN-recognized dining within a few flat blocks.",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Sabina+Restaurante+Ensenada,+BC,+Mexico",
        "websiteUrl": "https://rivieradeensenada.com.mx/"
      },
      {
        "id": "shuttle-4-return",
        "code": "S4",
        "order": 4,
        "nameZh": "第一街坐接驳车轻松回船 · 畅玩下午邮轮项目！",
        "nameEn": "Shuttle Back from First Street → Early Ovation Ship Fun!",
        "address": "First Street Shuttle Pickup → Terminal de Cruceros, Ensenada",
        "lat": 31.855948,
        "lng": -116.624089,
        "legFromPrevZh": "回到第一街上车点，5 分钟直达邮轮门口",
        "legFromPrevEn": "Return to First St shuttle corner · 5-min ride to ship gangway",
        "summaryZh": "约 13:15–13:30 回到第一街接驳车点凭往返票乘车，5 分钟直达海洋赞礼号舷梯口！全程不累脚、不吹冷风，下午回到暖暖的邮轮免排队玩北极星和 SeaPlex 碰碰车，完美收官墨西哥航程最后一站！",
        "summaryEn": "Hop back on the shuttle around 1:15–1:30 PM using your return stub for a 5-minute ride right back to Ovation's gangway! Arrive warm and rested to enjoy short lines at North Star and SeaPlex bumper cars!",
        "kidTipZh": "腿脚一点都不酸，回船活力满满去开碰碰车、吃免费冰激凌啦！",
        "kidTipEn": "Fresh legs ready for SeaPlex bumper cars and free soft-serve ice cream back onboard!",
        "seniorTipZh": "预留 2 小时缓冲绝不赶 3:30 PM 末班登船，省心又舒坦。",
        "seniorTipEn": "Two full hours of comfort buffer before 3:30 PM All-Aboard—totally stress-free!",
        "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Terminal+de+Cruceros+Ensenada,+BC,+Mexico",
        "websiteUrl": "https://www.royalcaribbean.com/cruise-ships/ovation-of-the-seas/things-to-do"
      }
    ]
  },
  "localEats": [
    {
      "id": "tacos-fenix",
      "category": "tacos",
      "categoryLabelZh": "传奇塔可",
      "categoryLabelEn": "Legendary Tacos",
      "emoji": "🌮",
      "nameZh": "Tacos Fenix（Tacos Mi Ranchito El Fenix · 米其林推荐）",
      "nameEn": "Tacos Fenix (Tacos Mi Ranchito El Fenix · MICHELIN)",
      "address": "Calle Sexta & Av. Espinoza #603, Zona Centro / Obrera, Ensenada, BC",
      "lat": 31.86505,
      "lng": -116.615539,
      "mondayHoursZh": "✅ 周一实测营业：8:00 AM – 8:30 PM（距里维埃拉平走约 10 分钟或打车 4 分钟 / $4）",
      "mondayHoursEn": "✅ Verified Open Mon: 8:00 AM – 8:30 PM (~10-min flat walk or 4-min $4 taxi from Riviera)",
      "mustOrderZh": "现炸金黄酥脆巴哈鱼塔可（Taco de Pescado）、鲜虾塔可（Taco de Camarón），配清爽卷心菜丝与青柠",
      "mustOrderEn": "Original golden battered Baja fish tacos & crispy shrimp tacos with fresh cabbage slaw & lime",
      "kidSeniorNoteZh": "开业 55+ 年的米其林入选传奇！辣酱都在自助台分开，给 6 岁宝宝点原味不辣炸鱼塔可香脆不油腻；长辈怕多走可直接从里维埃拉花 $4 打车 4 分钟直达。",
      "kidSeniorNoteEn": "55+ year MICHELIN-selected legend! Salsas stay separate at the bar so 6-year-olds love plain crispy fish tacos; seniors can take a quick $4 taxi from Riviera.",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Tacos+Mi+Ranchito+El+Fenix+Ensenada,+BC,+Mexico",
      "websiteUrl": "https://tacosfenix.com/"
    },
    {
      "id": "mariscos-el-guero",
      "category": "tacos",
      "categoryLabelZh": "传奇塔可",
      "categoryLabelEn": "Harbor Seafood Cart",
      "emoji": "🦐",
      "nameZh": "Mariscos El Güero 1981 传奇海鲜餐车",
      "nameEn": "Mariscos El Güero (Since 1981)",
      "address": "Blvd. Lázaro Cárdenas & Av. Alvarado (across from Giant Flag), Zona Centro, Ensenada",
      "lat": 31.86055,
      "lng": -116.623515,
      "mondayHoursZh": "✅ 周一实测营业：10:00 AM – 6:00 PM（就在巨型墨西哥国旗正对面，离码头超近！）",
      "mondayHoursEn": "✅ Verified Open Mon: 10:00 AM – 6:00 PM (Right across from the Giant Flag—closest legend to pier!)",
      "mustOrderZh": "现拌鲜鱼/鲜虾海鲜塔可与脆饼（Tostadas）、海鲜鸡尾酒杯（Cóctel Mixto）、烤蛤蜊",
      "mustOrderEn": "Fresh fish & cooked-shrimp tostadas, mixed seafood cocktails & fresh local ceviche",
      "kidSeniorNoteZh": "恩塞纳达 1981 年招牌海鲜餐车，位置最顺路！现金（美金/比索）最方便；注：餐车主要站立享用，想坐下吃可走 1 分钟去旁边的 Sabina 室内店。",
      "kidSeniorNoteEn": "Iconic 1981 harbor seafood cart right on your walking path (bring small USD cash); stand-up counter style—for comfy indoor chairs, step 1 min north to Sabina!",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Mariscos+El+Guero+Ensenada+Mexico"
    },
    {
      "id": "la-guerrerense",
      "category": "tacos",
      "categoryLabelZh": "传奇塔可",
      "categoryLabelEn": "World-Famous Cart",
      "emoji": "🐙",
      "nameZh": "La Guerrerense Carreta 全球知名海鲜脆饼车",
      "nameEn": "La Guerrerense Street Cart (Open Mon!)",
      "address": "Av. Adolfo López Mateos & Av. Alvarado, Zona Centro, Ensenada, BC",
      "lat": 31.861444,
      "lng": -116.623183,
      "mondayHoursZh": "✅ 周一实测营业：10:00 AM – 5:00 PM（平时周二休业，12/28 周一正好开门！）",
      "mondayHoursEn": "✅ Verified Open Mon: 10:00 AM – 5:00 PM (Closed Tuesdays—so Mon Dec 28 is OPEN!)",
      "mustOrderZh": "招牌海胆蛤蜊脆饼（Tostada de Erizo）、鲜鱼柠檬腌脆饼、熟虾配招牌手工花生/芒果酱",
      "mustOrderEn": "Famous sea urchin & Pismo clam tostada, mild fish ceviche tostada & cooked shrimp with house salsas",
      "kidSeniorNoteZh": "美食大师安东尼·波登盛赞的传奇小车，就在第一街与 Alvarado 拐角！若 60 岁长辈想舒舒服服坐室内，马路斜对面就是同一家开的 **Sabina 室内餐厅**！",
      "kidSeniorNoteEn": "Anthony Bourdain's favorite Ensenada cart right on First St & Alvarado! Want indoor tables & restrooms? Step across the street to their sit-down **Sabina Restaurante**!",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=La+Guerrerense+Ensenada,+BC,+Mexico",
      "websiteUrl": "https://www.laguerrerense.com.mx/"
    },
    {
      "id": "sabina-restaurante",
      "category": "sitdown",
      "categoryLabelZh": "坐享正餐",
      "categoryLabelEn": "MICHELIN Sit-Down",
      "emoji": "🍽️",
      "nameZh": "Sabina Restaurante（La Guerrerense 室内店 · 米其林必比登）",
      "nameEn": "Sabina Restaurante (MICHELIN Bib Gourmand)",
      "address": "Av. Alvarado #149 (half block off First St), Zona Centro, Ensenada, BC",
      "lat": 31.86139,
      "lng": -116.62288,
      "mondayHoursZh": "✅ 周一实测营业：10:00 AM – 5:00 PM（温暖室内坐席 + 干净洗手间！）",
      "mondayHoursEn": "✅ Verified Open Mon: 10:00 AM – 5:00 PM (Warm indoor dining room & clean restrooms!)",
      "mustOrderZh": "全套 La Guerrerense 招牌海鲜脆饼、热腾腾海鲜汤、现烤鲜鱼卷饼、儿童温和鲜虾塔可",
      "mustOrderEn": "Full La Guerrerense tostada menu, warm Baja seafood broth, grilled fish tacos & mild shrimp plates",
      "kidSeniorNoteZh": "60 岁长辈与 6 岁小朋友强推的室内正餐首选！不用在海风里站着吃路边摊，坐享米其林必比登品质、有热菜热汤也有干净洗手间。",
      "kidSeniorNoteEn": "Top indoor sit-down choice for seniors & kids! Skip chilly sidewalk standing while enjoying MICHELIN Bib Gourmand flavor, warm soups & spotless restrooms.",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Sabina+Restaurante+Ensenada,+BC,+Mexico",
      "websiteUrl": "https://guide.michelin.com/ca/en/baja-california/ensenada_2059847/restaurant/sabina"
    },
    {
      "id": "mariscos-bahia",
      "category": "sitdown",
      "categoryLabelZh": "坐享正餐",
      "categoryLabelEn": "Family Seafood",
      "emoji": "🐟",
      "nameZh": "Mariscos Bahía de Ensenada 巴哈海鲜老店",
      "nameEn": "Mariscos Bahía de Ensenada",
      "address": "Av. Riveroll #109 (between Calle Primera & Segunda), Zona Centro, Ensenada",
      "lat": 31.86225,
      "lng": -116.62414,
      "mondayHoursZh": "✅ 周一实测营业：10:00 AM – 10:00 PM（距第一街主路与接驳车点仅 50 米！）",
      "mondayHoursEn": "✅ Verified Open Mon: 10:00 AM – 10:00 PM (Just 50m off First Street & shuttle stop!)",
      "mustOrderZh": "香酥炸鱼薯条/鱼塔可、蒜香黄油烤大虾、热蛤蜊海鲜汤、墨西哥鲜鱼片",
      "mustOrderEn": "Crispy fish tacos, garlic-butter grilled shrimp, warm seafood soup & mild sautéed fish fillets",
      "kidSeniorNoteZh": "位置就在第一街拐角半分钟，热炒热烤海鲜菜品丰富、份量实在，非常符合中国家庭和 60 岁长辈想吃口热乎饭菜的胃口！",
      "kidSeniorNoteEn": "Steps off First Street with plenty of hot cooked seafood dishes—ideal for families and seniors craving a warm, hearty sit-down lunch.",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Mariscos+Bahia+de+Ensenada,+Riveroll+109,+Ensenada,+BC,+Mexico"
    },
    {
      "id": "el-rey-sol",
      "category": "sweet",
      "categoryLabelZh": "甜品油条咖啡",
      "categoryLabelEn": "1947 Bakery & Café",
      "emoji": "🥐",
      "nameZh": "Panadería & Restaurante El Rey Sol 1947 百年烘焙馆",
      "nameEn": "El Rey Sol Historic Bakery & Restaurant (Since 1947)",
      "address": "Av. Adolfo López Mateos #1000 (Calle Primera), Zona Centro, Ensenada",
      "lat": 31.86105,
      "lng": -116.62221,
      "mondayHoursZh": "✅ 周一实测营业：7:30 AM – 10:30 PM（全年每日营业，就在第一街去里维埃拉必经之路！）",
      "mondayHoursEn": "✅ Verified Open Mon: 7:30 AM – 10:30 PM (Open 7 days right on First Street en route to Riviera!)",
      "mustOrderZh": "现烤墨西哥甜面包（Conchas / Pan Dulce）、法式黄油可颂、香浓热咖啡、墨西哥热可可与法式早午餐",
      "mustOrderEn": "Fresh-baked Mexican conchas & pan dulce, buttery croissants, rich coffee, hot chocolate & French-Mexican brunch",
      "kidSeniorNoteZh": "1947 年创立的恩塞纳达传奇！进门是飘香的面包柜台、往里是复古优雅的桌椅餐厅，给 6 岁小朋友挑只酥软贝壳甜面包、给长辈来杯热咖啡暖身超级治愈。",
      "kidSeniorNoteEn": "Beloved since 1947! Pick fresh warm conchas at the bakery counter or linger over coffee and pastries in the cozy dining room.",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=El+Rey+Sol,+Av.+Adolfo+Lopez+Mateos+1000,+Ensenada,+BC,+Mexico",
      "websiteUrl": "https://www.elreysol.com/"
    },
    {
      "id": "cafe-la-churreria",
      "category": "sweet",
      "categoryLabelZh": "甜品油条咖啡",
      "categoryLabelEn": "Fresh Warm Churros",
      "emoji": "🍩",
      "nameZh": "Café La Churrería 现炸肉桂吉事果咖啡屋",
      "nameEn": "Café La Churrería (Warm Churros & Cocoa)",
      "address": "Av. Riveroll #122 (half block off Calle Primera), Zona Centro, Ensenada",
      "lat": 31.86245,
      "lng": -116.62404,
      "mondayHoursZh": "✅ 周一实测营业：8:00 AM – 10:00 PM（紧邻第一街与接驳车点！）",
      "mondayHoursEn": "✅ Verified Open Mon: 8:00 AM – 10:00 PM (Steps off First Street & Port Shuttle drop-off!)",
      "mustOrderZh": "现点现炸肉桂糖吉事果（Churros）、焦糖牛奶酱（Cajeta）夹心吉事果、冰淇淋吉事果、浓郁墨西哥热巧克力",
      "mustOrderEn": "Made-to-order cinnamon sugar churros, warm cajeta-filled churros, churro sundaes & spiced Mexican hot chocolate",
      "kidSeniorNoteZh": "12 月底微凉海风里，6 岁小女孩捧着一袋刚出锅热脆脆的吉事果配浓香热巧克力简直幸福到冒泡！室内外皆有座位休息。",
      "kidSeniorNoteEn": "On a crisp 61–66°F December morning, hot made-to-order churros dipped in Mexican hot chocolate are pure 6-year-old magic!",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Cafe+La+Churreria,+Av.+Riveroll+122,+Ensenada,+BC,+Mexico"
    }
  ]
};

/* ==========================================================================
   恩塞纳达港口老街步行 & 周一美食互动地图 · Ensenada Port Walk & Monday Eats Map
   Offline-safe & file:// compatible interactive bilingual app (zero fetch).
   Shares localStorage language preference across all 4 pages.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_LANG_KEY = 'ovation_mexico_lang_v1';

  const state = {
    langMode: loadLangMode(),
    mapTab: 'leaflet',
    layer: 'all',
    eatFilter: 'all',
    selectedSvgId: 'ens-1-terminal',
  };

  let toastTimer = null;
  let leafletMap = null;
  let leafletReady = false;
  const layerGroups = {
    walk: null,
    shuttle: null,
    eats: null,
  };
  const markerById = new Map();

  // Geometry on the 960x560 Ensenada Harbor & Downtown SVG canvas (verified zero overlap)
  const SVG_NODE_POS = {
    'ens-1-terminal': { x: 245, y: 445, labelX: 262, labelY: 482, width: 164 },
    'ens-2-malecon': { x: 265, y: 260, labelX: 162, labelY: 226, width: 178 },
    'ens-3-first-street': { x: 415, y: 122, labelX: 415, labelY: 88, width: 176 },
    'ens-4-riviera': { x: 790, y: 315, labelX: 790, labelY: 350, width: 180 },
    'ens-5-tacos-hub': { x: 575, y: 225, labelX: 605, labelY: 188, width: 182 },
    'ens-6-ship-return': { x: 430, y: 445, labelX: 462, labelY: 482, width: 182 },
    'shuttle-1-gate': { x: 342, y: 392, labelX: 342, labelY: 360, width: 166 },
    'shuttle-2-first-st': { x: 500, y: 145, labelX: 615, labelY: 126, width: 174 },
    'shuttle-3-riviera-eats': { x: 685, y: 292, labelX: 645, labelY: 256, width: 168 },
    'shuttle-4-return': { x: 655, y: 445, labelX: 695, labelY: 482, width: 174 },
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
    ENSENADA_DATA.planWalk.stops.forEach((s) => map.set(s.id, { type: 'walk', data: s }));
    ENSENADA_DATA.planShuttle.stops.forEach((s) => map.set(s.id, { type: 'shuttle', data: s }));
    ENSENADA_DATA.localEats.forEach((e) => map.set(e.id, { type: 'eats', data: e }));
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
          href="${esc(ENSENADA_DATA.planWalk.googleMapsRouteUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-gmaps"
        >
          <span aria-hidden="true">🧭</span>
          ${biStack('Google Maps 老街逛吃全程步行路线', 'Open Full Downtown Walking Route in Google Maps')}
          <span aria-hidden="true">↗</span>
        </a>
        <a
          href="${esc(ENSENADA_DATA.planShuttle.googleMapsRouteUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-gmaps--cart"
        >
          <span aria-hidden="true">🚐</span>
          ${biStack('Google Maps 接驳车省力版路线', 'Open Port Shuttle Compact Route in Google Maps')}
          <span aria-hidden="true">↗</span>
        </a>
      `;
    }

    const hintEl = document.getElementById('compare-hint');
    if (hintEl) {
      hintEl.innerHTML = `
        <span class="t-zh">${formatText(ENSENADA_DATA.comparison.hintZh)}</span>
        <span class="t-en" lang="en">${formatText(ENSENADA_DATA.comparison.hintEn)}</span>
      `;
    }

    const grid = document.getElementById('cm-compare-grid');
    if (!grid) return;

    grid.innerHTML = ENSENADA_DATA.comparison.plans
      .map((plan) => {
        const isShuttle = plan.id === 'plan-shuttle';
        const routeUrl = isShuttle
          ? ENSENADA_DATA.planShuttle.googleMapsRouteUrl
          : ENSENADA_DATA.planWalk.googleMapsRouteUrl;
        return `
          <article class="cm-plan-card ${isShuttle ? 'cm-plan-card--cart' : ''}">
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
                class="btn ${isShuttle ? 'btn-gmaps--cart' : 'btn-gmaps'}"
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
     Step-by-Step Visual Flowcharts (Walk E1-E6 & Port Shuttle S1-S4)
     ------------------------------------------------------------------------ */
  function renderStopCards(listEl, stops, isShuttle) {
    if (!listEl) return;
    listEl.innerHTML = stops
      .map((stop) => {
        const isRiviera = stop.id === 'ens-4-riviera' || stop.id === 'shuttle-3-riviera-eats';
        const rivieraBanner = isRiviera
          ? `
            <div class="availability-banner availability-banner--caution" style="padding:0.55rem 0.85rem;">
              <div class="availability-banner-head">${biBlock('ℹ️ 周一提示：馆内 Bar Andaluz 酒吧周一休业，历史白墙建筑与棕榈花园免费正常开放！', 'ℹ️ Monday Note: Bar Andaluz is CLOSED Mondays — historic grounds & palm gardens remain OPEN & free!')}</div>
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
              ${biStack('官方信息 / 介绍', 'Official Site')}
              <span class="ext-link-arrow" aria-hidden="true">↗</span>
            </a>
          `
          : '';

        return `
          <li class="cm-stop-card ${isShuttle ? 'cm-stop-card--cart' : ''}" id="${esc(stop.id)}">
            <div class="cm-stop-badge" aria-hidden="true">${esc(stop.code)}</div>
            <div class="cm-stop-content">
              <div class="cm-stop-top">
                <h3 class="cm-stop-title">${biBlock(stop.nameZh, stop.nameEn)}</h3>
                <span class="cm-stop-leg">${biInline(stop.legFromPrevZh, stop.legFromPrevEn, ' · ')}</span>
              </div>
              <p class="cm-stop-addr"><span aria-hidden="true">📍</span> ${esc(stop.address)}</p>
              ${rivieraBanner}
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
    const wTitle = document.getElementById('walk-section-title');
    const wTag = document.getElementById('walk-section-tagline');
    const wCta = document.getElementById('walk-route-cta');
    if (wTitle) {
      wTitle.innerHTML = `<span class="t-zh">${esc(ENSENADA_DATA.planWalk.titleZh)}</span><span class="t-en" lang="en">${esc(ENSENADA_DATA.planWalk.titleEn)}</span>`;
    }
    if (wTag) {
      wTag.innerHTML = `<span class="t-zh">${formatText(ENSENADA_DATA.planWalk.taglineZh)}</span><span class="t-en" lang="en">${formatText(ENSENADA_DATA.planWalk.taglineEn)}</span>`;
    }
    if (wCta) {
      wCta.innerHTML = `
        <a
          href="${esc(ENSENADA_DATA.planWalk.googleMapsRouteUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-gmaps"
        >
          <span aria-hidden="true">🧭</span>
          ${biInline('Google Maps 一键开启 6 站步行环线 ↗', 'Launch 6-Stop Walking Loop in Google Maps ↗', ' / ')}
        </a>
      `;
    }
    renderStopCards(document.getElementById('walk-stops-list'), ENSENADA_DATA.planWalk.stops, false);

    const sTitle = document.getElementById('shuttle-section-title');
    const sTag = document.getElementById('shuttle-section-tagline');
    const sCta = document.getElementById('shuttle-route-cta');
    if (sTitle) {
      sTitle.innerHTML = `<span class="t-zh">${esc(ENSENADA_DATA.planShuttle.titleZh)}</span><span class="t-en" lang="en">${esc(ENSENADA_DATA.planShuttle.titleEn)}</span>`;
    }
    if (sTag) {
      sTag.innerHTML = `<span class="t-zh">${formatText(ENSENADA_DATA.planShuttle.taglineZh)}</span><span class="t-en" lang="en">${formatText(ENSENADA_DATA.planShuttle.taglineEn)}</span>`;
    }
    if (sCta) {
      sCta.innerHTML = `
        <a
          href="${esc(ENSENADA_DATA.planShuttle.googleMapsRouteUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-gmaps--cart"
        >
          <span aria-hidden="true">🚐</span>
          ${biInline('Google Maps 开启省力接驳车路线 ↗', 'Launch Port Shuttle Route in Google Maps ↗', ' / ')}
        </a>
      `;
    }
    renderStopCards(document.getElementById('shuttle-stops-list'), ENSENADA_DATA.planShuttle.stops, true);
  }

  /* ------------------------------------------------------------------------
     Verified Monday-Open Local Eats & Practical Tips
     ------------------------------------------------------------------------ */
  function renderLocalEats() {
    const grid = document.getElementById('local-eats-grid');
    if (!grid) return;

    const allEats = ENSENADA_DATA.localEats;
    const counts = {
      all: allEats.length,
      tacos: allEats.filter((e) => e.category === 'tacos').length,
      sitdown: allEats.filter((e) => e.category === 'sitdown').length,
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
              ${biStack('官网 / 米其林介绍', 'Official Site / Info')}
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
              <p>${biBlock(eat.mondayHoursZh, eat.mondayHoursEn)}</p>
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

    const mondayBox = document.getElementById('monday-closures-box');
    if (mondayBox) {
      mondayBox.innerHTML = `
        <div class="availability-banner availability-banner--caution" style="padding:1rem 1.2rem;">
          <div class="availability-banner-head">${biBlock('📅 12月28日（周一）休业避坑核对清单', '📅 Verified Monday (Dec 28) Closures vs. Open Picks')}</div>
          <p>${biBlock(ENSENADA_DATA.meta.mondayNoteZh, ENSENADA_DATA.meta.mondayNoteEn, true)}</p>
        </div>
      `;
    }

    const tipsBox = document.getElementById('practical-tips-box');
    if (tipsBox) {
      tipsBox.innerHTML = `
        <h3><span aria-hidden="true">💡</span> ${biInline('恩塞纳达直接靠岸 & 下午回船错峰贴士', 'Ensenada Direct-Dock & Early Ship Return Tips', ' · ')}</h3>
        <p>${biBlock(ENSENADA_DATA.meta.practicalTipsZh, ENSENADA_DATA.meta.practicalTipsEn, true)}</p>
        <div class="cm-stop-actions" style="margin-block-start:0.45rem;">
          <a
            href="${esc(ENSENADA_DATA.meta.rivieraUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="ext-link-btn"
          >
            ${biStack('里维埃拉文化中心官网', 'Riviera del Pacífico Official Site')}
            <span class="ext-link-arrow" aria-hidden="true">↗</span>
          </a>
          <a
            href="${esc(ENSENADA_DATA.meta.ovationThingsUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="ext-link-btn"
          >
            ${biStack('海洋赞礼号北极星 & SeaPlex 玩乐', 'Ovation North Star & SeaPlex Guide')}
            <span class="ext-link-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      `;
    }
  }

  /* ------------------------------------------------------------------------
     Illustrated Offline Bilingual Storybook SVG Route Map (Ensenada)
     ------------------------------------------------------------------------ */
  function shortSvgLabel(stopId) {
    const labels = {
      'ens-1-terminal': { bilingual: 'E1 邮轮码头 Dock', zh: 'E1 邮轮直接靠岸', en: 'E1 Cruise Terminal' },
      'ens-2-malecon': { bilingual: 'E2 巨旗&黑鱼市', zh: 'E2 巨型国旗&黑鱼市', en: 'E2 Flag & Fish Market' },
      'ens-3-first-street': { bilingual: 'E3 第一街&吉事果', zh: 'E3 第一街逛吃吉事果', en: 'E3 First St & Churros' },
      'ens-4-riviera': { bilingual: 'E4 里维埃拉花园', zh: 'E4 里维埃拉白墙花园', en: 'E4 Riviera Gardens' },
      'ens-5-tacos-hub': { bilingual: 'E5 传奇塔可美食圈', zh: 'E5 传奇炸鱼塔可圈', en: 'E5 Baja Fish Tacos' },
      'ens-6-ship-return': { bilingual: 'E6 13:30 回船错峰', zh: 'E6 提前回船玩北极星', en: 'E6 Early Ship Return' },
      'shuttle-1-gate': { bilingual: 'S1 $4-5 接驳车点', zh: 'S1 港口接驳车上车', en: 'S1 $4-5 Port Shuttle' },
      'shuttle-2-first-st': { bilingual: 'S2 第一街下车点', zh: 'S2 第一街&百年烘焙', en: 'S2 First St Drop-Off' },
      'shuttle-3-riviera-eats': { bilingual: 'S3 花园+Sabina餐', zh: 'S3 花园+室内海鲜餐', en: 'S3 Gardens & Lunch' },
      'shuttle-4-return': { bilingual: 'S4 接驳车回邮轮', zh: 'S4 坐接驳车轻松回船', en: 'S4 Shuttle to Ship' },
    };
    const item = labels[stopId];
    if (!item) return stopId;
    return item[state.langMode] || item.bilingual;
  }

  function renderSvgMap() {
    const container = document.getElementById('svg-map-container');
    if (!container) return;

    const showWalk = state.layer === 'all' || state.layer === 'walk' || state.layer === 'eats';
    const showShuttle = state.layer === 'all' || state.layer === 'shuttle';

    const walkNodesSvg = ENSENADA_DATA.planWalk.stops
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
            opacity="${showWalk ? '1' : '0.25'}"
          >
            <circle cx="${p.x}" cy="${p.y}" r="${selected ? 21 : 17}" fill="#0f766e" stroke="${selected ? '#ffd166' : '#ffffff'}" stroke-width="${selected ? 4 : 3}" />
            <text x="${p.x}" y="${p.y + 5}" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800" font-family="Fredoka, sans-serif">${esc(s.code)}</text>
            <rect x="${p.labelX - halfW}" y="${p.labelY - 14}" width="${p.width}" height="22" rx="11" fill="#ffffff" fill-opacity="0.95" stroke="#99e5da" stroke-width="1.3" />
            <text x="${p.labelX}" y="${p.labelY + 1}" text-anchor="middle" fill="#1e3a5f" font-size="10.5" font-weight="700" font-family="Noto Sans SC, sans-serif">${esc(shortSvgLabel(s.id))}</text>
          </g>
        `;
      })
      .join('');

    const shuttleNodesSvg = ENSENADA_DATA.planShuttle.stops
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
            opacity="${showShuttle ? '1' : '0.25'}"
          >
            <circle cx="${p.x}" cy="${p.y}" r="${selected ? 21 : 17}" fill="#d97706" stroke="${selected ? '#ffd166' : '#ffffff'}" stroke-width="${selected ? 4 : 3}" />
            <text x="${p.x}" y="${p.y + 5}" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800" font-family="Fredoka, sans-serif">${esc(s.code)}</text>
            <rect x="${p.labelX - halfW}" y="${p.labelY - 14}" width="${p.width}" height="22" rx="11" fill="#fffbeb" fill-opacity="0.96" stroke="#fcd34d" stroke-width="1.3" />
            <text x="${p.labelX}" y="${p.labelY + 1}" text-anchor="middle" fill="#78350f" font-size="10.5" font-weight="700" font-family="Noto Sans SC, sans-serif">${esc(shortSvgLabel(s.id))}</text>
          </g>
        `;
      })
      .join('');

    const fenixBadge = state.langMode === 'en'
      ? '🌮 Tacos Fenix (10m walk / $4 taxi)'
      : state.langMode === 'zh'
        ? '🌮 Tacos Fenix（平走10m / $4打车）'
        : '🌮 Tacos Fenix (10m / $4)';

    const shipLine1 = state.langMode === 'en'
      ? '🚢 Ovation of the Seas'
      : '🚢 海洋赞礼号';
    const shipLine2 = state.langMode === 'en'
      ? 'Direct Dock (No Tender)'
      : state.langMode === 'zh'
        ? '直接靠岸 · 免摆渡'
        : 'Ovation · Direct Dock';

    container.innerHTML = `
      <svg class="cm-svg-map" viewBox="0 0 960 560" role="img" aria-label="恩塞纳达港口与老街双路线绘本示意图 Illustrated Ensenada Cruise Pier, Malecón, First Street and Riviera Gardens Route Map">
        <defs>
          <linearGradient id="ensOcean" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#bae6fd" />
            <stop offset="60%" stop-color="#38bdf8" />
            <stop offset="100%" stop-color="#0ea5e9" />
          </linearGradient>
          <linearGradient id="ensTown" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fff8e7" />
            <stop offset="100%" stop-color="#fef3c7" />
          </linearGradient>
        </defs>

        <!-- Ocean Harbor Background -->
        <rect x="0" y="0" width="960" height="560" fill="url(#ensOcean)" />

        <!-- Ensenada Downtown Landmass -->
        <path d="M235,0 L960,0 L960,560 L215,560 Q220,475 218,395 Q230,305 245,235 Q255,145 235,0 Z" fill="url(#ensTown)" stroke="#f59e0b" stroke-width="5" />

        <!-- Subtle Street Grid (Blvd Costero & Calle Primera) -->
        <line x1="255" y1="128" x2="900" y2="128" stroke="#f3d799" stroke-width="10" stroke-linecap="round" opacity="0.65" />
        <line x1="240" y1="305" x2="900" y2="305" stroke="#f3d799" stroke-width="10" stroke-linecap="round" opacity="0.55" />
        <line x1="575" y1="60" x2="575" y2="410" stroke="#f3d799" stroke-width="7" stroke-linecap="round" opacity="0.5" />

        <!-- Riviera Gardens lush green park block -->
        <rect x="735" y="268" width="128" height="62" rx="18" fill="#bbf7d0" stroke="#34d399" stroke-width="2" opacity="0.7" />
        <text x="799" y="286" text-anchor="middle" fill="#14532d" font-size="10" font-weight="800" font-family="Noto Sans SC, sans-serif">🏛️ 1930 Gardens</text>

        <!-- Giant Mexican Flag icon beside Malecón -->
        <g transform="translate(278, 174)">
          <line x1="0" y1="0" x2="0" y2="62" stroke="#475569" stroke-width="3.5" stroke-linecap="round" />
          <rect x="2" y="2" width="14" height="24" fill="#16a34a" />
          <rect x="16" y="2" width="14" height="24" fill="#ffffff" />
          <rect x="30" y="2" width="14" height="24" fill="#dc2626" />
          <circle cx="23" cy="14" r="3" fill="#92400e" />
        </g>

        <!-- Docked Cruise Ship (Ovation of the Seas directly at pier!) -->
        <g transform="translate(14, 388)">
          <rect x="16" y="14" width="124" height="24" rx="8" fill="#ffffff" stroke="#1e3a5f" stroke-width="2.2" />
          <rect x="32" y="2" width="84" height="14" rx="5" fill="#e0f2fe" stroke="#1e3a5f" stroke-width="2" />
          <path d="M6,38 L152,38 L138,54 L18,54 Z" fill="#0369a1" />
          <circle cx="46" cy="25" r="3" fill="#0ea5e9" />
          <circle cx="66" cy="25" r="3" fill="#0ea5e9" />
          <circle cx="86" cy="25" r="3" fill="#0ea5e9" />
          <circle cx="106" cy="25" r="3" fill="#0ea5e9" />
          <text x="79" y="71" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="800" font-family="Noto Sans SC, sans-serif">${esc(shipLine1)}</text>
          <text x="79" y="85" text-anchor="middle" fill="#e0f2fe" font-size="9.5" font-weight="700" font-family="Noto Sans SC, sans-serif">${esc(shipLine2)}</text>
        </g>

        <!-- Harbor Water Label -->
        <text x="115" y="128" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800" opacity="0.92" font-family="Fredoka, Noto Sans SC, sans-serif">Ensenada Bay</text>
        <text x="115" y="148" text-anchor="middle" fill="#e0f2fe" font-size="12" font-weight="700" font-family="Noto Sans SC, sans-serif">恩塞纳达港湾</text>

        <!-- Tacos Fenix top-right directional badge -->
        <rect x="708" y="42" width="224" height="26" rx="13" fill="#fff7ed" stroke="#fdba74" stroke-width="1.6" />
        <text x="820" y="59" text-anchor="middle" fill="#9a3412" font-size="10.5" font-weight="800" font-family="Noto Sans SC, sans-serif">${esc(fenixBadge)}</text>

        <!-- Plan A: Solid Teal Full Flat Walking Route (E1 -> E2 -> E3 -> E5 -> E4 -> E6) -->
        <path
          d="M245,445 Q250,350 265,260 Q315,155 415,122 Q515,148 575,225 Q690,260 790,315 Q630,415 430,445 L245,445"
          fill="none"
          stroke="#0f766e"
          stroke-width="5.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          opacity="${showWalk ? '0.94' : '0.2'}"
        />

        <!-- Plan B: Dashed Amber Port Shuttle Route (S1 -> S2 -> S3 -> S4) -->
        <path
          d="M342,392 Q385,235 500,145 Q610,195 685,292 Q682,375 655,445 Q510,415 342,392"
          fill="none"
          stroke="#d97706"
          stroke-width="4.5"
          stroke-dasharray="9 6"
          stroke-linecap="round"
          opacity="${showShuttle ? '0.94' : '0.2'}"
        />

        <!-- Clickable Stop Nodes -->
        ${walkNodesSvg}
        ${shuttleNodesSvg}
      </svg>
    `;

    renderSvgInspector(state.selectedSvgId);
  }

  function renderSvgInspector(nodeId) {
    const el = document.getElementById('svg-inspector');
    if (!el) return;
    const allNodes = getAllNodesById();
    const entry = allNodes.get(nodeId) || allNodes.get('ens-1-terminal');
    if (!entry) return;
    const item = entry.data;
    const titleZh = item.code ? `${item.code} · ${item.nameZh}` : `${item.emoji} ${item.nameZh}`;
    const titleEn = item.code ? `${item.code} · ${item.nameEn}` : item.nameEn;
    const descZh = item.summaryZh || item.mondayHoursZh || '';
    const descEn = item.summaryEn || item.mondayHoursEn || '';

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
      const c = ENSENADA_DATA.meta.mapCenter;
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

      // Layer 1: Full Walk Loop (Teal Solid)
      const walkGroup = L.layerGroup();
      L.polyline(ENSENADA_DATA.planWalk.polyline, {
        color: '#0f766e',
        weight: 5,
        opacity: 0.92,
      }).addTo(walkGroup);

      ENSENADA_DATA.planWalk.stops.forEach((s) => {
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

      // Layer 2: Senior-Easy Shuttle Loop (Amber Dashed)
      const shuttleGroup = L.layerGroup();
      L.polyline(ENSENADA_DATA.planShuttle.polyline, {
        color: '#d97706',
        weight: 4.5,
        opacity: 0.92,
        dashArray: '10 7',
      }).addTo(shuttleGroup);

      ENSENADA_DATA.planShuttle.stops.forEach((s) => {
        const icon = L.divIcon({
          className: 'cm-pin-icon',
          html: `<div class="cm-pin-badge cm-pin-badge--beach">${esc(s.code)}</div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16],
          popupAnchor: [0, -16],
        });
        const marker = L.marker([s.lat, s.lng], { icon })
          .bindPopup(buildPopupHtml(`${s.code} · ${s.nameZh}`, `${s.code} · ${s.nameEn}`, s.address, s.legFromPrevZh, s.legFromPrevEn, s.googleMapsUrl));
        marker.addTo(shuttleGroup);
        markerById.set(s.id, { marker, layer: 'shuttle', lat: s.lat, lng: s.lng });
      });

      // Layer 3: Verified Monday-Open Local Eats (Rose Emoji Pins)
      const eatsGroup = L.layerGroup();
      ENSENADA_DATA.localEats.forEach((e) => {
        const icon = L.divIcon({
          className: 'cm-pin-icon',
          html: `<div class="cm-pin-badge cm-pin-badge--eat">${esc(e.emoji)}</div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16],
          popupAnchor: [0, -16],
        });
        const marker = L.marker([e.lat, e.lng], { icon })
          .bindPopup(buildPopupHtml(`${e.emoji} ${e.nameZh}`, e.nameEn, e.address, e.mondayHoursZh, e.mondayHoursEn, e.googleMapsUrl));
        marker.addTo(eatsGroup);
        markerById.set(e.id, { marker, layer: 'eats', lat: e.lat, lng: e.lng });
      });

      layerGroups.walk = walkGroup;
      layerGroups.shuttle = shuttleGroup;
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
      ['walk', 'shuttle', 'eats'].forEach((k) => {
        const grp = layerGroups[k];
        if (!grp) return;
        const visible = layerKey === 'all' || layerKey === k;
        if (visible && !leafletMap.hasLayer(grp)) grp.addTo(leafletMap);
        if (!visible && leafletMap.hasLayer(grp)) leafletMap.removeLayer(grp);
      });

      if (shouldFit) {
        if (layerKey === 'walk') {
          leafletMap.fitBounds(ENSENADA_DATA.planWalk.polyline, { padding: [36, 36] });
        } else if (layerKey === 'shuttle') {
          leafletMap.fitBounds(ENSENADA_DATA.planShuttle.polyline, { padding: [36, 36] });
        } else if (layerKey === 'eats') {
          const eatCoords = ENSENADA_DATA.localEats.map((e) => [e.lat, e.lng]);
          leafletMap.fitBounds(eatCoords, { padding: [44, 44], maxZoom: 17 });
        } else {
          leafletMap.fitBounds(ENSENADA_DATA.meta.overviewBounds, { padding: [26, 26] });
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
