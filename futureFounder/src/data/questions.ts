import { TraitVector } from "./archetypes";

export interface QuestionChoice {
  id: string;
  label: { en: string; zh: string };
  traitModifiers: Partial<TraitVector>;
}

export interface Question {
  id: string;
  prompt: { en: string; zh: string };
  subtitle: { en: string; zh: string };
  choices: QuestionChoice[];
}

export const QUESTIONS: Question[] = [
  {
    id: "q1",
    prompt: {
      en: "Money's gone. Now what?",
      zh: "錢燒完了。怎辦？",
    },
    subtitle: {
      en: "We won't judge. Much.",
      zh: "我們不太會評判你。",
    },
    choices: [
      {
        id: "q1a",
        label: { en: "Already pivoted. Keep up.", zh: "早就轉型了。跟上。" },
        traitModifiers: { audacity: 3, chaos: 2 },
      },
      {
        id: "q1b",
        label: { en: "Spreadsheet. Re-forecast. Breathe.", zh: "試算表。重新預測。深呼吸。" },
        traitModifiers: { systems: 3, focus: 2 },
      },
      {
        id: "q1c",
        label: { en: "Call investors. Cry beautifully.", zh: "打給投資人。優雅地哭。" },
        traitModifiers: { charisma: 3, mysticism: 1 },
      },
      {
        id: "q1d",
        label: { en: "Ship MVP at 2 AM. Funding optional.", zh: "凌晨兩點上線。資金可選。" },
        traitModifiers: { focus: 3, audacity: 1 },
      },
    ],
  },
  {
    id: "q2",
    prompt: {
      en: "Cofounder disagrees. Your move?",
      zh: "合夥人不同意。你怎麼辦？",
    },
    subtitle: {
      en: "No right answer. Only yours.",
      zh: "沒有正確答案。只有你的。",
    },
    choices: [
      {
        id: "q2a",
        label: { en: "40-slide deck. I'm right.", zh: "40 頁簡報。我是對的。" },
        traitModifiers: { charisma: 2, mysticism: 2, systems: 1 },
      },
      {
        id: "q2b",
        label: { en: "Data decides. Feelings are bugs.", zh: "數據說了算。感情是 bug。" },
        traitModifiers: { systems: 3, focus: 1 },
      },
      {
        id: "q2c",
        label: { en: "Built both. Let users pick.", zh: "兩個都做了。讓用戶選。" },
        traitModifiers: { chaos: 2, audacity: 2, focus: 1 },
      },
      {
        id: "q2d",
        label: { en: "Meditate together. Seriously.", zh: "一起冥想。認真的。" },
        traitModifiers: { mysticism: 2, charisma: 2 },
      },
    ],
  },
  {
    id: "q3",
    prompt: {
      en: "11 PM. 'Brilliant' idea. Then?",
      zh: "晚上十一點。「天才」想法。然後？",
    },
    subtitle: {
      en: "Your git history knows.",
      zh: "你的 git 紀錄知道。",
    },
    choices: [
      {
        id: "q3a",
        label: { en: "Note it. Schedule Q3. Sleep.", zh: "記下來。排第三季。睡覺。" },
        traitModifiers: { systems: 2, focus: 3 },
      },
      {
        id: "q3b",
        label: { en: "Domain live. It's 11:07 PM.", zh: "域名上線。現在 11:07。" },
        traitModifiers: { chaos: 3, audacity: 2 },
      },
      {
        id: "q3c",
        label: { en: "Text 12 people. Group chat.", zh: "傳給 12 個人。開群組。" },
        traitModifiers: { charisma: 3, chaos: 1 },
      },
      {
        id: "q3d",
        label: { en: "Build silently. Tell no one.", zh: "悄悄做。不告訴任何人。" },
        traitModifiers: { focus: 3, systems: 1 },
      },
    ],
  },
  {
    id: "q4",
    prompt: {
      en: "Work-life balance?",
      zh: "工作生活平衡？",
    },
    subtitle: {
      en: "This one's passive-aggressive.",
      zh: "這題有點陰陽怪氣。",
    },
    choices: [
      {
        id: "q4a",
        label: { en: "Balance is for the uncalled.", zh: "平衡是給沒使命的人。" },
        traitModifiers: { audacity: 3, chaos: 1, focus: 1 },
      },
      {
        id: "q4b",
        label: { en: "Colour-coded calendar. Therapist proud.", zh: "色彩日曆。治療師驕傲。" },
        traitModifiers: { systems: 3, charisma: 1 },
      },
      {
        id: "q4c",
        label: { en: "Work IS life. Don't @ me.", zh: "工作就是生活。別 @ 我。" },
        traitModifiers: { focus: 2, audacity: 2, chaos: 1 },
      },
      {
        id: "q4d",
        label: { en: "Consult the universe first.", zh: "先諮詢宇宙。" },
        traitModifiers: { mysticism: 3, charisma: 1 },
      },
    ],
  },
  {
    id: "q5",
    prompt: {
      en: "Product went viral. First move?",
      zh: "產品爆紅了。第一步？",
    },
    subtitle: {
      en: "Server bill is watching.",
      zh: "伺服器帳單在看。",
    },
    choices: [
      {
        id: "q5a",
        label: { en: "Scale. Always the plan.", zh: "擴展。一直都在計劃中。" },
        traitModifiers: { systems: 3, focus: 2 },
      },
      {
        id: "q5b",
        label: { en: "Cryptic post on X. Let them guess.", zh: "X 上發神秘話。讓他們猜。" },
        traitModifiers: { mysticism: 2, charisma: 2, audacity: 1 },
      },
      {
        id: "q5c",
        label: { en: "Planning the next three already.", zh: "已在規劃下三個產品。" },
        traitModifiers: { chaos: 3, audacity: 2 },
      },
      {
        id: "q5d",
        label: { en: "Fix 47 bugs nobody found yet.", zh: "悄悄修 47 個隱藏 bug。" },
        traitModifiers: { focus: 3, systems: 1 },
      },
    ],
  },
];
