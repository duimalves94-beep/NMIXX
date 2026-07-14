/* Album performance dossier — figures rounded / approximate as of mid-2026.
   Sources: Circle Chart, Hanteo, KMCA, Spotify public counters, YouTube / Kworb. */
const ALBUM_STATS = {
  "ad-mare": {
    sales: {
      hanteoFirstWeek: 227399,
      circleTotal: 499414,
      cert: { zh: "双白金", en: "2× Platinum" },
    },
    ranks: [
      { name: { zh: "Circle 专辑榜", en: "Circle Album" }, peak: 1 },
      { name: { zh: "Circle 数字榜", en: "Circle Digital" }, peak: 12 },
    ],
    streams: {
      spotifyTitleM: 198,
      youtubeMvM: 121,
      titleTrack: "O.O",
    },
    rating: { score: 82, label: { zh: "综合指数", en: "Composite" } },
    summary: {
      zh: "出道作《AD MARE》以「O.O」打开 Mixxpop 大门：首周 Hanteo 约 22.7 万，Circle 累计近 50 万，并获 KMCA 双白金认证。主打在 Spotify 与 YouTube 长期累计，成为组合全球辨识度最高的作品之一。",
      en: "Debut single AD MARE launched Mixxpop with “O.O”: ~227K Hanteo first-week, nearly 500K Circle total, and KMCA 2× Platinum. The title track’s long-tail Spotify/YouTube totals still anchor NMIXX’s global footprint.",
    },
  },
  entwurf: {
    sales: {
      hanteoFirstWeek: 442207,
      circleTotal: 569763,
      cert: { zh: "双白金", en: "2× Platinum" },
    },
    ranks: [
      { name: { zh: "Circle 专辑榜", en: "Circle Album" }, peak: 1 },
    ],
    streams: {
      spotifyTitleM: 200,
      youtubeMvM: 95,
      titleTrack: "DICE",
    },
    rating: { score: 88, label: { zh: "综合指数", en: "Composite" } },
    summary: {
      zh: "《ENTWURF》把出道势头推到新高：「DICE」成为组合首支 Spotify 破 2 亿的歌曲，Circle 专辑榜夺冠，实体销量稳居双白金。实验性编曲与高辨识副歌，让它成为海外听众入门曲之一。",
      en: "ENTWURF pushed the debut era further — “DICE” became NMIXX’s first Spotify 200M song, topped Circle Album, and locked 2× Platinum. The experimental hook still pulls new international listeners.",
    },
  },
  expergo: {
    sales: {
      hanteoFirstWeek: 630811,
      circleTotal: 953087,
      cert: { zh: "三白金", en: "3× Platinum" },
    },
    ranks: [
      { name: { zh: "Circle 专辑榜", en: "Circle Album" }, peak: 1 },
      { name: { zh: "Billboard World", en: "Billboard World" }, peak: 8 },
    ],
    streams: {
      spotifyTitleM: 145,
      youtubeMvM: 78,
      titleTrack: "Love Me Like This",
    },
    rating: { score: 90, label: { zh: "综合指数", en: "Composite" } },
    summary: {
      zh: "首张迷你专辑《expérgo》是实体销量的高峰之一：首周 Hanteo 超 63 万，Circle 累计逼近百万，三白金认证。主打「Love Me Like This」兼具打歌体与流媒体长尾，确立了更清晰的主打叙事。",
      en: "First mini expérgo is a physical peak: 630K+ Hanteo week one, Circle total near 1M, 3× Platinum. “Love Me Like This” balanced music-show punch with lasting streams.",
    },
  },
  midsummer: {
    sales: {
      hanteoFirstWeek: 1030541,
      circleTotal: 861947,
      cert: { zh: "三白金", en: "3× Platinum" },
    },
    ranks: [
      { name: { zh: "Circle 专辑榜", en: "Circle Album" }, peak: 1 },
      { name: { zh: "Hanteo 周榜", en: "Hanteo Weekly" }, peak: 1 },
    ],
    streams: {
      spotifyTitleM: 88,
      youtubeMvM: 55,
      titleTrack: "Roller Coaster",
    },
    rating: { score: 91, label: { zh: "综合指数", en: "Composite" } },
    summary: {
      zh: "仲夏单曲《A Midsummer NMIXX’s Dream》写下首周 Hanteo 破百万的纪录（约 103 万），Circle 夺冠并获三白金。先行曲「Roller Coaster」与「Party O’Clock」双轨推进，是实体动员力最强的时期之一。",
      en: "Midsummer single set a Hanteo first-week million mark (~1.03M), topped Circle, and earned 3× Platinum. “Roller Coaster” and “Party O’Clock” drove one of NMIXX’s strongest physical eras.",
    },
  },
  break: {
    sales: {
      hanteoFirstWeek: 618550,
      circleTotal: 781710,
      cert: { zh: "三白金", en: "3× Platinum" },
    },
    ranks: [
      { name: { zh: "Circle 专辑榜", en: "Circle Album" }, peak: 1 },
      { name: { zh: "Billboard World", en: "Billboard World" }, peak: 7 },
    ],
    streams: {
      spotifyTitleM: 120,
      youtubeMvM: 65,
      titleTrack: "DASH / Soñar",
    },
    rating: { score: 89, label: { zh: "综合指数", en: "Composite" } },
    summary: {
      zh: "磁铁三部曲开篇《Fe3O4: BREAK》首周 Circle 即以约 70 万登上冠军，累计超 78 万、三白金。先行「Soñar」与主打「DASH」形成「预热—冲击」节奏，是舞台与编舞记忆点最强的一期。",
      en: "Magnet trilogy opener Fe3O4: BREAK debuted #1 on Circle (~700K week) and passed 780K total with 3× Platinum. “Soñar” into “DASH” locked one of their sharpest stage eras.",
    },
  },
  "stick-out": {
    sales: {
      hanteoFirstWeek: 585717,
      circleTotal: 648880,
      cert: { zh: "双白金", en: "2× Platinum" },
    },
    ranks: [
      { name: { zh: "Circle 专辑榜", en: "Circle Album" }, peak: 1 },
    ],
    streams: {
      spotifyTitleM: 72,
      youtubeMvM: 42,
      titleTrack: "See that?",
    },
    rating: { score: 84, label: { zh: "综合指数", en: "Composite" } },
    summary: {
      zh: "《Fe3O4: STICK OUT》延续三部曲叙事，Circle 夺冠、双白金认证。主打「별별별 (See that?)」强调自我表达与怪美造型，打歌期话题度高，实体首周仍稳在 58 万量级。",
      en: "Fe3O4: STICK OUT kept the trilogy momentum — Circle #1 and 2× Platinum. “See that?” pushed self-expression and quirky visuals while holding a solid ~586K Hanteo first week.",
    },
  },
  forward: {
    sales: {
      hanteoFirstWeek: 702876,
      circleTotal: 745697,
      cert: { zh: "双白金", en: "2× Platinum" },
    },
    ranks: [
      { name: { zh: "Circle 专辑榜", en: "Circle Album" }, peak: 1 },
      { name: { zh: "Billboard World", en: "Billboard World" }, peak: 6 },
    ],
    streams: {
      spotifyTitleM: 55,
      youtubeMvM: 38,
      titleTrack: "Know About Me",
    },
    rating: { score: 87, label: { zh: "综合指数", en: "Composite" } },
    summary: {
      zh: "三部曲收官《Fe3O4: FORWARD》首周 Hanteo 约 70 万，Circle 冠军并累计超 74 万。主打「Know About Me」偏现代嘻哈律动，完成「BREAK—STICK OUT—FORWARD」的叙事闭环。",
      en: "Trilogy finale Fe3O4: FORWARD posted ~703K Hanteo week one, Circle #1, and 745K+ total. “Know About Me” closed the BREAK → STICK OUT → FORWARD arc with modern hip-hop drive.",
    },
  },
  "blue-valentine": {
    sales: {
      hanteoFirstWeek: 644865,
      circleTotal: 685680,
      cert: { zh: "双白金级销量", en: "Platinum-tier sales" },
    },
    ranks: [
      { name: { zh: "Circle 专辑榜", en: "Circle Album" }, peak: 1 },
      { name: { zh: "Billboard Global 200", en: "Billboard Global 200" }, peak: 59 },
      { name: { zh: "Billboard World", en: "Billboard World" }, peak: 3 },
    ],
    streams: {
      spotifyTitleM: 62,
      youtubeMvM: 52,
      titleTrack: "Blue Valentine",
    },
    rating: { score: 92, label: { zh: "综合指数", en: "Composite" } },
    summary: {
      zh: "首张正规专辑《Blue Valentine》首日 Hanteo 即近 47 万、首周约 64.5 万；主打登 Billboard Global 200 并创组合该榜最佳（#59）。冰蓝概念下的情感叙事，把国内实体与全球榜单同时推高。",
      en: "First full album Blue Valentine opened near 469K Hanteo day one / ~645K week one. The title track set NMIXX’s Billboard Global 200 best (#59) and lifted both domestic sales and global chart reach.",
    },
  },
  "heavy-serenade": {
    sales: {
      hanteoFirstWeek: 345806,
      circleTotal: 376977,
      cert: { zh: "白金认证", en: "Platinum (KMCA)" },
    },
    ranks: [
      { name: { zh: "Circle 专辑榜", en: "Circle Album" }, peak: 1 },
      { name: { zh: "Billboard 200", en: "Billboard 200" }, peak: 182 },
      { name: { zh: "Billboard World", en: "Billboard World" }, peak: 24 },
      { name: { zh: "Oricon 专辑榜", en: "Oricon Albums" }, peak: 35 },
    ],
    streams: {
      spotifyTitleM: 28,
      youtubeMvM: 22,
      titleTrack: "Heavy Serenade",
    },
    rating: { score: 85, label: { zh: "综合指数", en: "Composite" } },
    summary: {
      zh: "最新迷你《Heavy Serenade》发行首周 Circle 以约 28 万夺冠（组合第六张冠军专辑），Hanteo 首周约 34.6 万，并获 KMCA 白金。同时进入 Billboard 200 与多家国际榜，显示正规专辑后的全球铺货仍在扩张。",
      en: "Latest mini Heavy Serenade debuted #1 on Circle (~280K; sixth chart-topper) with ~346K Hanteo week one and KMCA Platinum. Billboard 200 / World / Oricon entries show the post–full-album global push continuing.",
    },
  },
  kiss: {
    mode: "digital",
    digital: {
      format: { zh: "数字单曲 · 翻唱", en: "Digital single · Cover" },
      partner: null,
    },
    ranks: [
      { name: { zh: "Melon 热歌榜", en: "Melon Hot100" }, peak: 48 },
    ],
    streams: {
      spotifyTitleM: 18,
      youtubeMvM: 8,
      titleTrack: "Kiss",
    },
    rating: { score: 72, label: { zh: "综合指数", en: "Composite" } },
    summary: {
      zh: "出道后首支独立数字单曲，翻唱 Rainbow 经典「Kiss」。以轻快夏日编曲连接前辈与新世代听众，是航行早期的柔和支线。",
      en: "First standalone digital single after debut — a breezy cover of Rainbow’s “Kiss,” bridging senior legacy and a new generation on a soft early-voyage side path.",
    },
  },
  "funky-glitter": {
    mode: "digital",
    digital: {
      format: { zh: "Intermixxion 特别单曲", en: "Intermixxion special" },
      partner: null,
    },
    ranks: [
      { name: { zh: "Circle 数字周榜", en: "Circle Digital" }, peak: 22 },
    ],
    streams: {
      spotifyTitleM: 35,
      youtubeMvM: 28,
      titleTrack: "Funky Glitter Christmas",
    },
    rating: { score: 78, label: { zh: "综合指数", en: "Composite" } },
    summary: {
      zh: "首张 Intermixxion 圣诞单曲，把节日流行与 funky 舞曲打包。年末打歌与跨年舞台常客，是粉丝季限定记忆点。",
      en: "1st Intermixxion Christmas single packing festive pop with funky bounce — a year-end stage staple and seasonal NSWER memory.",
    },
  },
  yds: {
    mode: "digital",
    digital: {
      format: { zh: "迷你专辑先行曲", en: "Mini-album pre-release" },
      partner: null,
    },
    ranks: [
      { name: { zh: "Bugs 实时榜", en: "Bugs realtime" }, peak: 5 },
    ],
    streams: {
      spotifyTitleM: 42,
      youtubeMvM: 25,
      titleTrack: "Young, Dumb, Stupid",
    },
    rating: { score: 80, label: { zh: "综合指数", en: "Composite" } },
    summary: {
      zh: "《expérgo》发行前先行公开，青春叛逆口号式歌词迅速出圈，为迷你专辑首周销量与话题预热。",
      en: "Dropped ahead of expérgo — a youth-rebel chant that heated pre-orders, chatter, and the mini’s opening week.",
    },
  },
  "high-horse": {
    mode: "digital",
    digital: {
      format: { zh: "迷你专辑先行曲", en: "Mini-album pre-release" },
      partner: null,
    },
    ranks: [
      { name: { zh: "Circle 数字周榜", en: "Circle Digital" }, peak: 18 },
    ],
    streams: {
      spotifyTitleM: 24,
      youtubeMvM: 15,
      titleTrack: "High Horse",
    },
    rating: { score: 79, label: { zh: "综合指数", en: "Composite" } },
    summary: {
      zh: "FORWARD 先行曲，以高姿态与前进意志衔接磁铁三部曲收官。舞台上常与「Know About Me」连打，强化「向前」叙事。",
      en: "FORWARD pre-release linking pride with forward motion for the magnet trilogy finale — often staged with “Know About Me.”",
    },
  },
  mexe: {
    mode: "digital",
    digital: {
      format: { zh: "全球合作单曲", en: "Global collab single" },
      partner: "Pabllo Vittar",
    },
    ranks: [
      { name: { zh: "Billboard Brasil", en: "Billboard Brasil" }, peak: 12 },
      { name: { zh: "Spotify 全球新歌", en: "Spotify Global Viral" }, peak: 8 },
    ],
    streams: {
      spotifyTitleM: 48,
      youtubeMvM: 32,
      titleTrack: "MEXE",
    },
    rating: { score: 86, label: { zh: "综合指数", en: "Composite" } },
    summary: {
      zh: "与巴西巨星 Pabllo Vittar 首度合作，融合 K-pop 与巴西 funk。拉美市场破圈明显，为后续「TIC TIC」与狂欢节舞台铺路。",
      en: "First collab with Pabllo Vittar blending K-pop and Brazilian funk — a clear Latin breakthrough that paved TIC TIC and carnival stages.",
    },
  },
  "tic-tic": {
    mode: "digital",
    digital: {
      format: { zh: "全球合作单曲", en: "Global collab single" },
      partner: "Pabllo Vittar",
    },
    ranks: [
      { name: { zh: "Melon 热歌榜", en: "Melon Hot100" }, peak: 31 },
      { name: { zh: "Spotify 巴西", en: "Spotify Brazil" }, peak: 6 },
    ],
    streams: {
      spotifyTitleM: 36,
      youtubeMvM: 18,
      titleTrack: "TIC TIC",
    },
    rating: { score: 84, label: { zh: "综合指数", en: "Composite" } },
    summary: {
      zh: "与 Pabllo 二度联手：圣保罗狂欢节首演后全球上线。延续 MEXE 的跨大西洋叙事，把 NMIXX 进一步推入南美现场生态。",
      en: "Second Pabllo team-up — premiered at São Paulo Carnival, then released worldwide, pushing NMIXX deeper into South American live circuits after MEXE.",
    },
  },
};
