/* Voyage map — sailing order with style, art & linked releases */
const VOYAGE_STOPS = [
  {
    id: "unknown-sea",
    key: "01 · AD MARE",
    name: { zh: "未知海域", en: "Unknown Sea" },
    style: { zh: "海洋 Mixxpop · 突变编曲", en: "Ocean Mixxpop · change-up" },
    image: "assets/voyage/unknown-sea.jpg",
    caption: {
      zh: "门在浪上打开——FIELD 的尽头，是 MIXX 的第一口盐风。",
      en: "A door opens on the waves — FIELD’s edge becomes MIXX’s first salt wind.",
    },
    blurb: {
      zh: "从 FIELD 推开通往 MIXX 的门。海浪与奇幻叠在一起，「O.O」用强烈 change-up 宣告出航；「TANK」把勇气灌进船体，「Kiss」则像启航前夜的一次心跳。未知不是终点，而是地图上第一个被点亮的坐标。",
      en: "Doors from FIELD into MIXX open. Ocean fantasy stacks on Mixxpop — “O.O” declares departure with a hard change-up; “TANK” fuels the hull, “Kiss” is a heartbeat before sail. The unknown isn’t an end — it’s the first lit pin on the map.",
    },
    songs: [
      { albumId: "ad-mare", title: "O.O" },
      { albumId: "ad-mare", title: "TANK" },
      { albumId: "kiss", title: "Kiss" },
    ],
  },
  {
    id: "dice-maze",
    key: "02 · ENTWURF",
    name: { zh: "骰子迷宫", en: "Dice Maze" },
    style: { zh: "实验流行 · 不规则钩子", en: "Experimental pop · jagged hooks" },
    image: "assets/voyage/dice-maze.jpg",
    caption: {
      zh: "走廊会转向，恐惧会长出猫耳——意外本身就是关卡。",
      en: "Corridors turn; fear grows cat ears — surprise is the level design.",
    },
    blurb: {
      zh: "航行进入迷宫。恐惧被放大成巨猫，「DICE」把意外掷成乐趣；「COOL」像彩虹桥，把迷雾里的路线涂成可跟的颜色。圣诞夜的「Funky Glitter Christmas」则是迷宫深处突然亮起的派对灯——继续向 MIXXTOPIA 推进。",
      en: "The voyage enters a maze. Fear becomes a giant cat — “DICE” rolls the unexpected into thrill; “COOL” paints a rainbow path through fog. “Funky Glitter Christmas” is a party lamp deep in the labyrinth — still onward to MIXXTOPIA.",
    },
    songs: [
      { albumId: "entwurf", title: "DICE" },
      { albumId: "entwurf", title: "COOL (Your rainbow)" },
      { albumId: "funky-glitter", title: "Funky Glitter Christmas" },
    ],
  },
  {
    id: "docking-station",
    key: "03 · DOCKING",
    name: { zh: "停靠站 · 糖果店", en: "Docking Station" },
    style: { zh: "苏醒流行 · 仲夏派对", en: "Awakening pop · midsummer party" },
    image: "assets/voyage/docking-station.jpg",
    caption: {
      zh: "PICK N MIXX 本该百味并存——却被刷成同一种甜。",
      en: "PICK N MIXX should taste of many flavors — until sweetness turns uniform.",
    },
    blurb: {
      zh: "抵达 PICK N MIXX，却发现被污染成 SWEET OASIS。感官觉醒与仲夏狂欢，把想象停靠成可触碰的季节：「Love Me Like This」苏醒，「Roller Coaster」「Party O’Clock」把夏天焊进音轨，「Young, Dumb, Stupid」则是停靠站里不肯长大的心跳。",
      en: "They reach PICK N MIXX — only to find SWEET OASIS. Senses wake; midsummer parties dock imagination into seasons you can touch: “Love Me Like This” stirs, “Roller Coaster” and “Party O’Clock” weld summer into the track, “Young, Dumb, Stupid” stays young at the dock.",
    },
    songs: [
      { albumId: "yds", title: "Young, Dumb, Stupid" },
      { albumId: "expergo", title: "Love Me Like This" },
      { albumId: "midsummer", title: "Roller Coaster" },
      { albumId: "midsummer", title: "Party O’Clock" },
    ],
  },
  {
    id: "break-field",
    key: "04 · BREAK",
    name: { zh: "FIELD 破壁", en: "FIELD Break" },
    style: { zh: "磁铁冲击 · 拉丁 / 疾走", en: "Magnet shock · Latin / dash" },
    image: "assets/voyage/break-field.jpg",
    caption: {
      zh: "船毁之后回到现实——墙，才是下一座要撞开的海。",
      en: "After the ship burns, FIELD remains — the next sea is a wall to break.",
    },
    blurb: {
      zh: "船被烧毁，她们回到 FIELD。要带更多人去乌托邦，必须先打破「你与我」之间的墙——「Soñar」是预热的梦语，「DASH」是冲刺的撞击，「Run For Roses」把冲破后的玫瑰铺在地上。磁铁三部曲由此起航。",
      en: "The ship burns; they return to FIELD. To bring more people to utopia, walls between you and me must break — “Soñar” warms the dream, “DASH” charges, “Run For Roses” lays roses after impact. The magnet trilogy begins here.",
    },
    songs: [
      { albumId: "break", title: "Soñar (Breaker)" },
      { albumId: "break", title: "DASH" },
      { albumId: "break", title: "Run For Roses" },
    ],
  },
  {
    id: "stick-out",
    key: "05 · STICK OUT",
    name: { zh: "怪星旷野", en: "Weird-Star Field" },
    style: { zh: "怪美流行 · 自我闪光", en: "Weird-pretty pop · self-shine" },
    image: "assets/voyage/stick-out.jpg",
    caption: {
      zh: "不合群的星光，反而把夜空画得更完整。",
      en: "Misfit starlight completes the sky instead of ruining it.",
    },
    blurb: {
      zh: "黑羊们在 FIELD 里故意「不合群」。「See that?」把偏见甩在身后，闪着自己的光；「BEAT BEAT」像旷野鼓点，召集同样不愿意被标准化的人。怪美不是瑕疵——是继续集结 NSWER 的信号灯。",
      en: "Black sheep refuse to fit in FIELD. “See that?” sheds stereotypes and keeps its own light; “BEAT BEAT” drums across the field, calling anyone who won’t be standardized. Weird-pretty isn’t a flaw — it’s the beacon that gathers NSWER.",
    },
    songs: [
      { albumId: "stick-out", title: "별별별 (See that?)" },
      { albumId: "stick-out", title: "BEAT BEAT" },
    ],
  },
  {
    id: "forward-path",
    key: "06 · FORWARD",
    name: { zh: "向前航道", en: "Forward Channel" },
    style: { zh: "现代嘻哈 · 前进意志", en: "Modern hip-hop · forward will" },
    image: "assets/voyage/forward-path.jpg",
    caption: {
      zh: "磁力被唤醒成轨道——认识彼此，就是前进本身。",
      en: "Magnetism becomes a rail — knowing each other is the forward motion.",
    },
    blurb: {
      zh: "磁铁三部曲收官。唤醒更强磁力，「High Horse」抬高姿态不回头，「Know About Me」把冒险写成认识彼此的航道。向前不是离开谁，而是把「我」与「我们」焊在同一条线上。",
      en: "Magnet trilogy finale. Stronger magnetism awakens — “High Horse” holds the posture, “Know About Me” charts adventure as knowing each other. Forward isn’t leaving someone behind; it’s welding I and we onto the same rail.",
    },
    songs: [
      { albumId: "high-horse", title: "High Horse" },
      { albumId: "forward", title: "Know About Me" },
    ],
  },
  {
    id: "atlantic-mixx",
    key: "07 · ATLANTIC",
    name: { zh: "跨洋航线", en: "Atlantic Route" },
    style: { zh: "巴西 Funk · 全球狂欢", en: "Brazilian funk · global carnival" },
    image: "assets/voyage/atlantic-mixx.jpg",
    caption: {
      zh: "大西洋的夜被点成狂欢——K-pop 学会了另一种体温。",
      en: "Atlantic nights turn carnival — K-pop learns another body heat.",
    },
    blurb: {
      zh: "航行越过大西洋。与 Pabllo Vittar 的「MEXE」「TIC TIC」把 K-pop 丢进南美舞池与狂欢节：语言可以不同，节奏必须共享。全球不是被同化，而是把更多颜色装进同一艘船。",
      en: "The voyage crosses the Atlantic. With Pabllo Vittar, “MEXE” and “TIC TIC” drop K-pop onto South American floors and carnival nights — languages may differ; the pulse must be shared. Global isn’t assimilation; it’s packing more colors onto one ship.",
    },
    songs: [
      { albumId: "mexe", title: "MEXE" },
      { albumId: "tic-tic", title: "TIC TIC" },
    ],
  },
  {
    id: "blue-harbor",
    key: "08 · BLUE",
    name: { zh: "冰蓝港湾", en: "Ice-Blue Harbor" },
    style: { zh: "冷热悖论 · 情感流行", en: "Hot–cold paradox · emotional pop" },
    image: "assets/voyage/blue-harbor.jpg",
    caption: {
      zh: "港湾结冰，窗里仍有余温——爱是不愿愈合的甜。",
      en: "The harbor freezes; windows still glow — love is sweetness that refuses to heal.",
    },
    blurb: {
      zh: "首张正规专辑停靠。冰蓝与余温并存，「Blue Valentine」写下不愿愈合的甜蜜伤痕，「SPINNIN’ ON IT」让情绪在港湾里反复打转。抵达不代表平静——有时最深的停靠，正是最烫的心。",
      en: "First full album docks here. Ice-blue and lingering heat — “Blue Valentine” writes sweetness that bruises, “SPINNIN’ ON IT” keeps the feeling circling the pier. Arrival isn’t calm; sometimes the deepest dock is the warmest wound.",
    },
    songs: [
      { albumId: "blue-valentine", title: "Blue Valentine" },
      { albumId: "blue-valentine", title: "SPINNIN’ ON IT" },
    ],
  },
  {
    id: "mixxtopia",
    key: "09 · MIXXTOPIA",
    name: { zh: "乌托邦尽头", en: "Edge of MIXXTOPIA" },
    style: { zh: "浪漫小夜曲 · 空城回响", en: "Romantic serenade · empty-city echo" },
    image: "assets/voyage/mixxtopia.jpg",
    caption: {
      zh: "传说之城空无一人——真正的乌托邦，要被歌声填满。",
      en: "The legendary city is empty — true utopia waits to be filled with song.",
    },
    blurb: {
      zh: "终于抵达传说中的 MIXXTOPIA，却发现它空无得像现实。「Crescendo」抬高期待，「Heavy Serenade」把空城唱成有人的地方，「LOUD」提醒：抵达之后，声音才刚刚开始。乌托邦不是坐标，是一起写完的回响。",
      en: "They reach legendary MIXXTOPIA — and find it empty as reality. “Crescendo” lifts hope, “Heavy Serenade” sings life back into the city, “LOUD” reminds you: after arrival, the voice has only begun. Utopia isn’t a pin — it’s an echo finished together.",
    },
    songs: [
      { albumId: "heavy-serenade", title: "Crescendo" },
      { albumId: "heavy-serenade", title: "Heavy Serenade" },
      { albumId: "heavy-serenade", title: "LOUD" },
    ],
  },
];
