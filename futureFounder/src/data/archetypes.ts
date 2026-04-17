export interface TraitVector {
  audacity: number;
  systems: number;
  mysticism: number;
  chaos: number;
  charisma: number;
  focus: number;
}

export interface SignatureDrink {
  name: { en: string; zh: string };
  ingredients: string[];
  flavorNote: { en: string; zh: string };
}

export interface Archetype {
  id: string;
  name: { en: string; zh: string };
  codename: { en: string; zh: string };
  tagline: { en: string; zh: string };
  synopsis: { en: string; zh: string };
  traitVector: TraitVector;
  signatureDrink: SignatureDrink;
  color: string;
  glowColor: string;
}

export const ARCHETYPES: Archetype[] = [
  {
    id: "chrono-strategist",
    name: { en: "Chrono Strategist", zh: "時序戰略師" },
    codename: { en: "Entropy CFO", zh: "熵值財務長" },
    tagline: {
      en: "Schedules revolutions between board meetings.",
      zh: "在董事會議之間排程革命。",
    },
    synopsis: {
      en: "A time-bending operator who turns deadlines into weapons. While others panic, you've already optimised the timeline three iterations ago. Your spreadsheets have spreadsheets.",
      zh: "一位扭曲時間的操盤手，把截止日期變成武器。當別人慌張時，你三個版本前就已經優化好時間線了。你的試算表裡還有試算表。",
    },
    traitVector: { audacity: 2, systems: 5, mysticism: 1, chaos: 1, charisma: 3, focus: 5 },
    signatureDrink: {
      name: { en: "Amaretto Sour", zh: "杏仁酸酒" },
      ingredients: ["Whisky", "Amaretto", "Lime Juice", "Sugar Syrup"],
      flavorNote: {
        en: "ABV 21.05% — Bittersweet and precise, like a quarterly forecast that actually came true.",
        zh: "ABV 21.05% — 苦甜精準，像一份真的實現了的季度預測。",
      },
    },
    color: "#00F0FF",
    glowColor: "rgba(0, 240, 255, 0.4)",
  },
  {
    id: "neon-cipher",
    name: { en: "Neon Cipher", zh: "霓虹密碼師" },
    codename: { en: "Ghost in the Gantt", zh: "甘特圖中的幽靈" },
    tagline: {
      en: "A/B tests personalities for fun.",
      zh: "為了好玩而 A/B 測試人格。",
    },
    synopsis: {
      en: "A data-divining hacker who sees the Matrix in every market report. You don't break systems — you quietly rewrite them while everyone's at lunch. Your commit history is classified.",
      zh: "一位從每份市場報告中窺見矩陣的資料占卜駭客。你不破壞系統——你在大家午休時悄悄重寫它們。你的提交紀錄是機密等級。",
    },
    traitVector: { audacity: 3, systems: 4, mysticism: 2, chaos: 3, charisma: 1, focus: 4 },
    signatureDrink: {
      name: { en: "Lemong", zh: "檸萌" },
      ingredients: ["Lime Juice", "Tea", "Vodka", "Sugar Syrup"],
      flavorNote: {
        en: "ABV 11.76% — Crisp and analytical, like opening a terminal you forgot you left running.",
        zh: "ABV 11.76% — 清爽解析，像打開一個你忘了還在跑的終端機。",
      },
    },
    color: "#FF00E5",
    glowColor: "rgba(255, 0, 229, 0.4)",
  },
  {
    id: "glyph-whisperer",
    name: { en: "Glyph Whisperer", zh: "符文低語者" },
    codename: { en: "LoreOps", zh: "傳說營運官" },
    tagline: {
      en: "Charms investors with narrative holograms.",
      zh: "用敘事全息投影迷倒投資者。",
    },
    synopsis: {
      en: "A mystic UX bard who turns pitch decks into epic sagas. You don't sell products — you weave destinies. Your keynotes have made grown VCs cry. Twice.",
      zh: "一位神秘的 UX 吟遊詩人，把簡報變成史詩。你不賣產品——你編織命運。你的演講讓成熟的風投哭了兩次。",
    },
    traitVector: { audacity: 3, systems: 1, mysticism: 5, chaos: 2, charisma: 5, focus: 2 },
    signatureDrink: {
      name: { en: "Roserry M", zh: "玫瑰莓語" },
      ingredients: ["Cranberry Juice", "Sugar Syrup", "Gin", "Lime Juice", "Elder Flower"],
      flavorNote: {
        en: "ABV 11.76% — Enchanting and floral, like the moment before a standing ovation.",
        zh: "ABV 11.76% — 迷人花香，像全場起立鼓掌前的那一刻。",
      },
    },
    color: "#FFD700",
    glowColor: "rgba(255, 215, 0, 0.4)",
  },
  {
    id: "flux-vanguard",
    name: { en: "Flux Vanguard", zh: "混沌先鋒" },
    codename: { en: "Chaos COO", zh: "混沌營運長" },
    tagline: {
      en: "Builds five companies at once; burns burnouts for fuel.",
      zh: "同時建五間公司；把倦怠當燃料燒。",
    },
    synopsis: {
      en: "You launch before you plan and somehow it works. Your energy is weaponised ADHD and your Slack has 47 unread channels — all of them yours. Sleep is a feature you haven't shipped yet.",
      zh: "你在計劃之前就上線了，而且不知怎的成功了。你的能量是武器化的 ADHD，你的 Slack 有 47 個未讀頻道——全是你自己的。睡眠是你還沒上線的功能。",
    },
    traitVector: { audacity: 5, systems: 1, mysticism: 2, chaos: 5, charisma: 3, focus: 1 },
    signatureDrink: {
      name: { en: "Blue Kamikaze M", zh: "藍色神風" },
      ingredients: ["Blue Curacao", "Vodka", "Lime Juice", "Sugar Syrup"],
      flavorNote: {
        en: "ABV 20.33% — Strong, electric, and definitely not what you ordered — but you'll have another.",
        zh: "ABV 20.33% — 濃烈電擊，絕對不是你點的——但你會再來一杯。",
      },
    },
    color: "#FF4040",
    glowColor: "rgba(255, 64, 64, 0.4)",
  },
  {
    id: "solstice-mediator",
    name: { en: "Solstice Mediator", zh: "至日調停者" },
    codename: { en: "Balance Architect", zh: "平衡建築師" },
    tagline: {
      en: "Negotiates peace between AI cofounders and humans.",
      zh: "在 AI 共同創辦人與人類之間斡旋和平。",
    },
    synopsis: {
      en: "You're the only person both the engineers and the designers trust. Your superpower is making everyone think the compromise was their idea. You meditate before standups.",
      zh: "你是唯一一個工程師和設計師都信任的人。你的超能力是讓每個人都覺得妥協是他們自己的主意。你在站會前冥想。",
    },
    traitVector: { audacity: 2, systems: 3, mysticism: 3, chaos: 1, charisma: 4, focus: 4 },
    signatureDrink: {
      name: { en: "Pineapeel", zh: "鳳梨皮爾" },
      ingredients: ["Vodka", "Pineapple Juice", "Lime Juice", "Sugar Syrup"],
      flavorNote: {
        en: "ABV 10.81% — Perfectly balanced, sweet enough to disarm, sour enough to keep you honest.",
        zh: "ABV 10.81% — 完美平衡，甜到足以解除武裝，酸到足以讓你誠實。",
      },
    },
    color: "#40FF90",
    glowColor: "rgba(64, 255, 144, 0.4)",
  },
  {
    id: "phantom-artificer",
    name: { en: "Phantom Artificer", zh: "幻影工匠" },
    codename: { en: "Stealth Builder", zh: "隱匿建造者" },
    tagline: {
      en: "Product launches before you finish the briefing.",
      zh: "在你念完簡報之前產品就上線了。",
    },
    synopsis: {
      en: "The quiet maker who ships at 3 AM and lets the product do the talking. You don't attend meetings — you send pull requests. Your LinkedIn is blank but your GitHub is legendary.",
      zh: "安靜的造物者，凌晨三點上線，讓產品自己說話。你不參加會議——你發送 Pull Request。你的 LinkedIn 一片空白，但你的 GitHub 是傳奇。",
    },
    traitVector: { audacity: 1, systems: 4, mysticism: 2, chaos: 2, charisma: 1, focus: 5 },
    signatureDrink: {
      name: { en: "Purple Rain", zh: "紫雨" },
      ingredients: ["Vodka", "Lime Juice", "Blue Curacao", "Cranberry Juice", "Grenadine", "Club Soda"],
      flavorNote: {
        en: "ABV 12.18% — Understated yet complex, you won't notice its depth until it's already changed your evening.",
        zh: "ABV 12.18% — 低調卻複雜，你不會注意到它的深度，直到它已經改變了你的夜晚。",
      },
    },
    color: "#8B5CF6",
    glowColor: "rgba(139, 92, 246, 0.4)",
  },
];
