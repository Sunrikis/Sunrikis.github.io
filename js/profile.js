// 这里只保存适合公开展示的昵称、研究、兴趣清单与学习主题。
// 修改后运行 `node scripts/build-cv.cjs` 即可自动重新生成全部多页面与可打印概览。
window.PROFILE = {
  name: "Sunrikis",
  siteName: "无意识庭院",
  role: "大语言模型 · 算法探索 · 过往视觉工作",
  description: "Sunrikis 的个人主页：目前主攻大模型研究与实践，保留过往计算机视觉与图像复原论文，也设有独立的游戏、音乐与动漫收藏分馆。",
  hero: {
    intro: "你好，我是 Sunrikis",
    titleLines: ["把复杂的问题", "想透一点"],
    descriptionLines: [
      "目前主攻大模型研究与实践，也保留过往视觉工作；",
      "研究之外，这里还分馆收藏了游戏、音乐与动漫。"
    ]
  },
  bio: [
    "我是 Sunrikis，现在主要专注大模型相关的研究与实践；在此之前，我也做过一段时间的计算机视觉与图像复原工作，并在研究页保留了当时发表的论文与退化对比示意。",
    "无意识庭院借用了古明地恋的意象。模型与代码之外，游戏、音乐、动漫和偶然遇到的灵感，也都可以在这里各自拥有独立的一页。"
  ],
  currentFocus: {
    label: "当前方向",
    title: "大语言模型与推理实践",
    description: "现阶段主要围绕大模型（LLM）开展研究与工程探索，关注模型能力边界、推理效率与实际落地；下方也保留了过往计算机视觉与图像复原阶段发表的论文和交互示意。"
  },
  publications: [
    {
      title: "All-in-One Adverse Weather Removal via a Unified Latent Conditional Diffusion Model",
      venue: "ICIG",
      year: "2026",
      status: "已发表",
      note: "过往视觉工作",
      publisher: "Springer LNCS",
      url: "https://doi.org/10.1007/978-981-92-7192-4_20"
    }
  ],
  interests: [
    {
      slug: "games",
      category: "游戏",
      en: "Games",
      title: "从弹幕音游到异想世界",
      lead: "偏爱东方 Project 与《尼尔：机械纪元》的全成就旅程，也常在长线刷图、卡牌对战、银河恶魔城与视觉小说里流连。",
      description: "东方厨属性拉满，最爱《尼尔：机械纪元》的全成就旅程。既能在长线刷图、卡牌与像素沙盒里沉迷几百小时，也偏爱动作冒险与细腻的视觉小说。",
      highlights: [
        { label: "偏爱与东方", items: "NieR:Automata · 东方弹幕神乐 · 东方月神夜 · 東方虹龍洞" },
        { label: "长线与动作", items: "Warframe · GTA V · Master Duel · Terraria · 空洞骑士 · 鬼泣 5" },
        { label: "视觉小说", items: "9-nine- 系列 · GINKA · Re:LieF · NEKOPARA" }
      ],
      tags: ["东方 Project", "动作 / 银河城", "视觉小说", "长线刷图"],
      art: "assets/koishi-pixel-walk.webp",
      artAlt: "像素风格的古明地恋披着鼠尾草绿短斗篷，提着暖灯轻快漫步",
      artWidth: 405,
      artHeight: 560,
      artClass: "interest-art is-pixel",
      interactive: true,
      groups: ["偏爱与东方", "长线与动作", "视觉小说"],
      entries: [
        {
          title: "NieR:Automata",
          group: "偏爱与东方",
          note: "个人展柜最爱，47/47 全成就达成。机械与人性的末日诗篇，演出、配乐与多周目叙事结构都令人久久难忘。",
          tags: ["个人最爱", "全成就", "动作 RPG"]
        },
        {
          title: "东方弹幕神乐 失落幻想",
          group: "偏爱与东方",
          note: "140+ 小时常驻曲库。把大量熟悉的东方同人名曲放进流畅爽快的下落式音游里，随时打开打几首都很解压。",
          tags: ["东方 Project", "音游", "140h+"]
        },
        {
          title: "东方月神夜",
          group: "偏爱与东方",
          note: "像素美术与手绘动画都极其精致的东方同人银河城，时停机制与 Boss 战设计手感极佳。",
          tags: ["东方同人", "像素", "银河城"]
        },
        {
          title: "東方虹龍洞",
          group: "偏爱与东方",
          note: "东方正作弹幕射击代表之一，卡牌构筑机制让每一局通关路线都有新鲜的搭配变化。",
          tags: ["东方正作", "弹幕 STG", "卡牌构筑"]
        },
        {
          title: "Warframe 星际战甲",
          group: "长线与动作",
          note: "超过 1,000 小时的宇宙刷图之旅。高速跑酷射击、风格各异的战甲与丰富的 Mod 构筑让人停不下来。",
          tags: ["1000h+", "刷宝射击", "科幻"]
        },
        {
          title: "Grand Theft Auto V",
          group: "长线与动作",
          note: "近 600 小时的洛圣都回忆。自由度拉满的开放世界与丰富玩法，也是长年常驻库里的经典之作。",
          tags: ["580h+", "开放世界", "动作冒险"]
        },
        {
          title: "Yu-Gi-Oh! Master Duel",
          group: "长线与动作",
          note: "360+ 小时牌佬日常。组卡、展开与心理博弈的快感，是写完代码后很适合来几把的脑力对决。",
          tags: ["360h+", "TCG 卡牌", "策略"]
        },
        {
          title: "Terraria",
          group: "长线与动作",
          note: "260+ 小时像素沙盒冒险。从搭木屋挖矿到挑战月球领主，内容密度和探索惊喜度始终是沙盒里的标杆。",
          tags: ["260h+", "像素沙盒", "Boss 战"]
        },
        {
          title: "Hollow Knight 空洞骑士",
          group: "长线与动作",
          note: "在圣巢幽静忧郁的手绘地底世界里迷路、听配乐、磨招式——顺便继续等待丝之歌。",
          tags: ["银河城", "手绘美术", "硬核动作"]
        },
        {
          title: "Devil May Cry 5",
          group: "长线与动作",
          note: "动作游戏的华丽连招天花板，极致的打击反馈和帅气演出让每一次切武器都畅快淋漓。",
          tags: ["ACT", "动作巅峰", "连招爽感"]
        },
        {
          title: "9-nine- 系列",
          group: "视觉小说",
          note: "展柜常驻四部曲（九重色 / 天籁音 / 春熙风 / 雪之痕）。超能力悬疑主线与甜度在线的日常交织，节奏紧凑。",
          tags: ["视觉小说", "异能悬疑", "四部曲"]
        },
        {
          title: "GINKA",
          group: "视觉小说",
          note: "沉下心来细细体验的一部夏日小岛良作，清透的美术氛围与温柔的后日谈余韵悠长。",
          tags: ["视觉小说", "夏日物语", "治愈"]
        },
        {
          title: "Re:LieF ～献给亲爱的你～",
          group: "视觉小说",
          note: "围绕重塑自我与微苦青春展开的故事，画面清丽柔和，情感推进细腻克制。",
          tags: ["视觉小说", "青春群像", "情感向"]
        },
        {
          title: "NEKOPARA Vol. 1–4",
          group: "视觉小说",
          note: "轻松无压的甜品日常系列，细腻灵动的立绘动画，很适合放空心情的时候随手翻看。",
          tags: ["视觉小说", "轻松日常", "全系列"]
        }
      ]
    },
    {
      slug: "music",
      category: "音乐",
      en: "Music",
      title: "四千首收藏里的声音风景",
      lead: "从东方同人编曲、神椿系虚拟歌手、Vocaloid 经典与新作，到游戏原声与音游电音，写代码与读论文时的常驻背景音轨。",
      description: "收藏夹里常年循环着东方同人编曲、神椿系虚拟歌手、Vocaloid 与音游电音，也攒了不少游戏原声。写代码或读论文时，旋律是让节奏稳下来的背景。",
      highlights: [
        { label: "东方与神椿", items: "幽闭星光 · Yonder Voice · 森羅万象 · 花谱 · 异世界情绪 · DUSTCELL" },
        { label: "Vocaloid / 唱见", items: "DECO*27 · 春卷饭 · wowaka · 香椎モイミ · 鎖那 · 宮下遊" },
        { label: "游戏与日摇", items: "明日方舟 EP · 绝区零 / 原神 · Mili · 女王蜂 · Yorushika · EmoCosine" }
      ],
      tags: ["东方同人曲", "神椿 / V家", "游戏 OST", "音游电音"],
      art: "assets/prop-third-eye-locket.webp",
      artAlt: "闭合第三只眼造型的复古珐琅挂坠与心形丝绳",
      artWidth: 460,
      artHeight: 454,
      artClass: "interest-art",
      groups: ["东方同人", "神椿与虚拟歌手", "Vocaloid 与唱见", "游戏原声与日摇"],
      entries: [
        {
          title: "幽闭星光（Yuuhei Satellite）",
          group: "东方同人",
          note: "歌单里出镜率最高的东方老牌社团之一，华丽疾走的旋律与极具感染力的女声编曲百听不腻。",
          tags: ["东方 Vocal", "疾走旋律", "常驻循环"]
        },
        {
          title: "Yonder Voice & 森羅万象",
          group: "东方同人",
          note: "从瑶山百霊宏大空灵的声线，到森羅万象灵动多变的编曲风格，撑起了东方同人歌单的半壁江山。",
          tags: ["东方同人", "多元编曲", "组曲"]
        },
        {
          title: "染色硝子ノ欠片 & 东方组曲",
          group: "东方同人",
          note: "各类 Boss 战改编、红魔乡与恋恋印象曲以及 XFD 试听串烧，把熟悉的原曲旋律延展出无数种听感。",
          tags: ["Boss 组曲", "恋恋印象曲", "同人编曲"]
        },
        {
          title: "花谱（KAF）",
          group: "神椿与虚拟歌手",
          note: "兼具少年感与脆弱张力的独特嗓音，在电子摇滚与流行编曲之间游刃有余。",
          tags: ["神椿", "虚拟歌手", "原创曲"]
        },
        {
          title: "异世界情绪（Isekaijoucho）",
          group: "神椿与虚拟歌手",
          note: "温柔清亮又带着戏剧张力的演唱风格，无论是个人原创还是经典翻唱都很有故事感。",
          tags: ["神椿", "翻唱 / 原创", "故事感"]
        },
        {
          title: "DUSTCELL / 理芽 / 明透",
          group: "神椿与虚拟歌手",
          note: "偏冷冽、都市感与暗色情绪的电子流行听感，非常适合深夜写代码或整理思路时单曲循环。",
          tags: ["神椿系", "电子流行", "深夜向"]
        },
        {
          title: "DECO*27 & wowaka",
          group: "Vocaloid 与唱见",
          note: "跨越十余年的 V 家经典与新作坐标，抓耳的吉他摇滚编排和直击情绪的节奏始终耐听。",
          tags: ["Vocaloid", "初音未来", "经典摇滚"]
        },
        {
          title: "春卷饭 / 香椎モイミ / r-906",
          group: "Vocaloid 与唱见",
          note: "兼具文学氛围、精致律动与高辨识度的现代 Vocaloid / SynthV 创作者群像。",
          tags: ["Vocaloid", "SynthV", "氛围感"]
        },
        {
          title: "鎖那 & 宮下遊",
          group: "Vocaloid 与唱见",
          note: "一边是轻盈通透的治愈系人声，一边是张力十足的独特翻唱与原创演绎，反差同样迷人。",
          tags: ["唱见", "治愈 / 张力", "独立人声"]
        },
        {
          title: "明日方舟 / 终末地 EP",
          group: "游戏原声与日摇",
          note: "歌单里的超高频常客，横跨摇滚、电子、流行与主界面纯音，风格跨度极大且品质稳定。",
          tags: ["游戏 OST", "主题 EP", "多曲风"]
        },
        {
          title: "绝区零 / 原神 / 鸣潮音乐",
          group: "游戏原声与日摇",
          note: "从复古街头电音到宏大管弦与东方意境曲目，记录着不同世界观里最鲜明的声音切片。",
          tags: ["游戏原声", "电子 / 管弦", "角色曲"]
        },
        {
          title: "女王蜂 / Yorushika / Mili / EmoCosine",
          group: "游戏原声与日摇",
          note: "兼收爆发力十足的日系摇滚、清澈叙事乐队、奇幻独立乐团以及节奏感拉满的音游电音。",
          tags: ["日系摇滚", "动画 OP/ED", "音游电音"]
        }
      ]
    },
    {
      slug: "anime",
      category: "动漫",
      en: "Anime",
      title: "千部起步的全题材杂食视野",
      lead: "日漫与国创来者不拒，千余部追番列表也只是冰山一角。只要故事、氛围或作画打动人，什么题材都会看。",
      description: "什么题材都会看，日漫与国创来者不拒，千余部追番列表也只是冰山一角。无论科幻悬疑、乐队音乐还是轻松日常，只要氛围或故事打动人就会一直追下去。",
      highlights: [
        { label: "科幻与悬疑", items: "来自新世界 · 攻壳机动队 · 时光代理人 · 灵笼 · 混沌之子" },
        { label: "音乐与游改", items: "MyGO!!!!! · 神椿市建设中。 · 明日方舟系列 · 女神异闻录 4 · 赛马娘" },
        { label: "国创与日常", items: "罗小黑战记 · 中国奇谭 · 薰香花朵凛然绽放 · 请吃红小豆吧" }
      ],
      tags: ["全题材杂食", "日漫 & 国创", "科幻 / 悬疑", "乐队 / 日常"],
      art: "assets/prop-koishi-hat.webp",
      artAlt: "缀着鹅黄蝴蝶结缎带与银杏叶的黑色宽檐帽",
      artWidth: 460,
      artHeight: 366,
      artClass: "interest-art",
      groups: ["科幻与悬疑", "音乐与游改", "国创与日常"],
      entries: [
        {
          title: "来自新世界",
          group: "科幻与悬疑",
          note: "极为震撼的反乌托邦科幻寓言，宏大克制的世界观铺陈与片尾曲《割れたリンゴ》至今难忘。",
          tags: ["科幻", "反乌托邦", "经典神作"]
        },
        {
          title: "攻壳机动队",
          group: "科幻与悬疑",
          note: "赛博朋克与人工智能哲学母题的永恒经典，每次重看对意识与技术的追问都有新的共鸣。",
          tags: ["赛博朋克", "科幻经典", "哲学思考"]
        },
        {
          title: "时光代理人",
          group: "科幻与悬疑",
          note: "紧凑反转的悬疑单元剧与极富感染力的情感刻画，是国创动画里追得非常投入的作品之一。",
          tags: ["国创", "时间悬疑", "剧情向"]
        },
        {
          title: "灵笼",
          group: "科幻与悬疑",
          note: "末日废土设定下的厚重叙事与高规格 3D 视听演出，压迫感与世界观细节都拉得很满。",
          tags: ["国创 3D", "末日科幻", "群像"]
        },
        {
          title: "混沌之子（CHAOS;CHILD）",
          group: "科幻与悬疑",
          note: "科学 ADV 系列的暗黑悬疑篇章，层层反转的心理谜团让人看得欲罢不能。",
          tags: ["悬疑推理", "心理惊悚", "科学 ADV"]
        },
        {
          title: "BanG Dream! It's MyGO!!!!!",
          group: "音乐与游改",
          note: "极具真实感与情绪张力的少女乐队群像，台词密度、演出细节与现场音乐都充满魔力。",
          tags: ["少女乐队", "群像剧", "情绪张力"]
        },
        {
          title: "神椿市建设中。",
          group: "音乐与游改",
          note: "与歌单里的神椿系音乐无缝联动，在奇幻都市与歌声交织的设定里延展独特的听觉体验。",
          tags: ["音乐企划", "神椿联动", "奇幻都市"]
        },
        {
          title: "明日方舟动画与衍生短片",
          group: "音乐与游改",
          note: "从正篇《冬隐归路》《焰烬曙明》到轻松可爱的《鲤氏侦探事务所》《小刻的画图写话》，拼出立体的泰拉世界。",
          tags: ["游戏改编", "正剧 / 日常", "衍生短片"]
        },
        {
          title: "女神异闻录 4 & 赛马娘",
          group: "音乐与游改",
          note: "一边是满载青春羁绊的稻羽市推理日常，一边是热血燃向的《芦毛灰姑娘》赛场物语。",
          tags: ["游改佳作", "青春 / 热血", "群像"]
        },
        {
          title: "罗小黑战记",
          group: "国创与日常",
          note: "灵动丝滑的二维作画与温暖清新的奇幻日常，细节里藏着数不清的小巧思与治愈感。",
          tags: ["国创 2D", "奇幻治愈", "高帧作画"]
        },
        {
          title: "中国奇谭",
          group: "国创与日常",
          note: "风格各异的中式志怪与现代寓言短片集，每一集都是一次新鲜的东方美学实验。",
          tags: ["国创短片", "东方美学", "多元画风"]
        },
        {
          title: "薰香花朵凛然绽放 & 请吃红小豆吧！",
          group: "国创与日常",
          note: "硬核烧脑番之外，也少不了细腻甜暖的校园恋爱与三分钟就能让人笑出来的轻松泡面番。",
          tags: ["校园恋爱", "治愈日常", "轻松泡面"]
        }
      ]
    }
  ],
  notes: [
    {
      category: "大模型与实践",
      title: "从原理到落地",
      description: "围绕大语言模型的训练、推理与评测，把复杂机制拆成可以验证的小实验，也记录工程落地时观察到的现象。",
      topics: ["推理加速", "评测与对齐", "工程复现"]
    },
    {
      category: "论文与方法",
      title: "读懂设计的取舍",
      description: "关注模型架构、对齐与推理范式的边界，也保留过往在计算机视觉与扩散模型阅读中积累的直觉。",
      topics: ["模型架构", "扩散与生成", "方法对比"]
    },
    {
      category: "日常积累",
      title: "慢慢攒一页",
      description: "记下语言学习中的新表达、读到的有趣问题，以及游戏、音乐与动漫里值得回看的细节。",
      topics: ["语言表达", "随想摘录", "作品回味"]
    }
  ],
  artworks: [
    {
      style: "日系时尚插画",
      title: "阳光银杏庭院",
      src: "assets/koishi-garden-v2.png",
      alt: "古明地恋戴着缀有黄缎带的黑帽，站在洒满阳光的银杏庭院里",
      width: 1536,
      height: 1024,
      mode: "cover"
    },
    {
      style: "光影厚涂油画",
      title: "雨晴玻璃花房",
      src: "assets/koishi-impasto-window.webp",
      alt: "厚涂油画风格的古明地恋倚在雨后放晴的玻璃花房窗边",
      width: 1536,
      height: 1024,
      mode: "cover"
    },
    {
      style: "日系 Q 版贴纸",
      title: "趴框探头小恋",
      src: "assets/koishi-chibi-peeker.webp",
      alt: "Q版古明地恋趴在卡片边缘眨眼微笑",
      width: 640,
      height: 545,
      mode: "contain"
    },
    {
      style: "博物志淡彩水彩",
      title: "森系茶会手绘",
      src: "assets/koishi-watercolor-sketch.webp",
      alt: "淡彩水彩手绘风格的古明地恋戴着银杏草帽，怀抱素描本微笑",
      width: 397,
      height: 840,
      mode: "contain"
    },
    {
      style: "32-bit 像素风",
      title: "提灯庭院漫步",
      src: "assets/koishi-pixel-walk.webp",
      alt: "像素风格的古明地恋披着鼠尾草绿短斗篷，提着暖灯轻快漫步",
      width: 405,
      height: 560,
      mode: "contain"
    },
    {
      style: "复古版画藏书票",
      title: "棱镜与银杏徽记",
      src: "assets/koishi-exlibris-stamp.webp",
      alt: "复古藏书票风格的古明地恋与光学棱镜印章",
      width: 560,
      height: 559,
      mode: "contain"
    }
  ]
};
