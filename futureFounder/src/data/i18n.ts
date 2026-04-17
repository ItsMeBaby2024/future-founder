export type Locale = "en" | "zh";

export const UI_TEXT = {
  landing: {
    title: {
      en: "FUTURE FOUNDER",
      zh: "未來創辦人",
    },
    subtitle: {
      en: "IDENTITY PROTOCOL",
      zh: "身份識別協議",
    },
    description: {
      en: "Initiating neural scan to determine your founder archetype. Answer honestly — the algorithm already knows.",
      zh: "啟動神經掃描以判定你的創辦人原型。請誠實作答——演算法已經知道了。",
    },
    cta: {
      en: "INITIATE SCAN",
      zh: "啟動掃描",
    },
  },
  quiz: {
    progress: {
      en: "SCAN PROGRESS",
      zh: "掃描進度",
    },
    questionLabel: {
      en: "DIAGNOSTIC",
      zh: "診斷項目",
    },
  },
  result: {
    yourType: {
      en: "YOUR FOUNDER CLASS",
      zh: "你的創辦人職業",
    },
    codename: {
      en: "CODENAME",
      zh: "代號",
    },
    signatureDrink: {
      en: "SIGNATURE DRINK",
      zh: "專屬調飲",
    },
    ingredients: {
      en: "COMPONENTS",
      zh: "成分",
    },
    flavorNote: {
      en: "TASTING NOTE",
      zh: "風味筆記",
    },
    traitProfile: {
      en: "TRAIT SCAN",
      zh: "特質掃描",
    },
    retake: {
      en: "RE-SCAN",
      zh: "重新掃描",
    },
    allTypes: {
      en: "VIEW ALL ARCHETYPES",
      zh: "查看所有原型",
    },
    backToResult: {
      en: "BACK TO RESULT",
      zh: "返回結果",
    },
  },
  traits: {
    audacity: { en: "AUDACITY", zh: "膽識" },
    systems: { en: "SYSTEMS", zh: "系統" },
    mysticism: { en: "MYSTICISM", zh: "神秘" },
    chaos: { en: "CHAOS", zh: "混沌" },
    charisma: { en: "CHARISMA", zh: "魅力" },
    focus: { en: "FOCUS", zh: "專注" },
  },
} as const;
