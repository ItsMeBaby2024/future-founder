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

// ── SET A ──────────────────────────────────────────────
const SET_A: Question[] = [
  {
    id: "a1",
    prompt: {
      en: "Your startup just ran out of money. What do you do first?",
      zh: "你的創業資金剛燒完了。你第一步做什麼？",
    },
    subtitle: {
      en: "No wrong answers. Just revealing ones.",
      zh: "沒有錯的答案。只有暴露本性的。",
    },
    choices: [
      {
        id: "a1a",
        label: { en: "Already pivoted to a new model before the bank noticed", zh: "銀行還沒發現之前就已經轉型了" },
        traitModifiers: { audacity: 3, chaos: 2 },
      },
      {
        id: "a1b",
        label: { en: "Open the spreadsheet, re-forecast everything, then breathe", zh: "打開試算表，重新預測一切，然後深呼吸" },
        traitModifiers: { systems: 3, focus: 2 },
      },
      {
        id: "a1c",
        label: { en: "Call every investor I know and pitch them over tears", zh: "打給所有認識的投資人，邊哭邊提案" },
        traitModifiers: { charisma: 3, mysticism: 1 },
      },
      {
        id: "a1d",
        label: { en: "Stay up till 2 AM and ship an MVP — funding is optional", zh: "熬到凌晨兩點上線 MVP——資金是選配" },
        traitModifiers: { focus: 3, audacity: 1 },
      },
    ],
  },
  {
    id: "a2",
    prompt: {
      en: "Your cofounder disagrees with your entire strategy. What's your move?",
      zh: "你的合夥人完全不同意你的策略。你怎麼做？",
    },
    subtitle: {
      en: "This says more about you than them.",
      zh: "這題說的是你，不是他們。",
    },
    choices: [
      {
        id: "a2a",
        label: { en: "Build a 40-slide deck proving I'm right, present it dramatically", zh: "做一份 40 頁簡報證明我是對的，戲劇性地展示" },
        traitModifiers: { charisma: 2, mysticism: 2, systems: 1 },
      },
      {
        id: "a2b",
        label: { en: "Pull up the data dashboard — numbers don't have feelings", zh: "打開數據儀表板——數字沒有感情" },
        traitModifiers: { systems: 3, focus: 1 },
      },
      {
        id: "a2c",
        label: { en: "Build both versions and let users decide who's right", zh: "兩個版本都做，讓用戶決定誰對" },
        traitModifiers: { chaos: 2, audacity: 2, focus: 1 },
      },
      {
        id: "a2d",
        label: { en: "Suggest we meditate on it together. I'm serious.", zh: "建議我們一起冥想。我是認真的。" },
        traitModifiers: { mysticism: 2, charisma: 2 },
      },
    ],
  },
  {
    id: "a3",
    prompt: {
      en: "It's 11 PM and you just had a 'brilliant' idea. What happens next?",
      zh: "晚上十一點，你剛冒出一個「天才」想法。接下來呢？",
    },
    subtitle: {
      en: "Your git commit history already knows the answer.",
      zh: "你的 git 提交紀錄早就知道答案了。",
    },
    choices: [
      {
        id: "a3a",
        label: { en: "Write it down, schedule it for Q3 review, and go to sleep", zh: "記下來，排到第三季再看，然後去睡覺" },
        traitModifiers: { systems: 2, focus: 3 },
      },
      {
        id: "a3b",
        label: { en: "Buy the domain, set up the repo — it's 11:07 PM now", zh: "買好域名、建好 repo——現在是 11:07" },
        traitModifiers: { chaos: 3, audacity: 2 },
      },
      {
        id: "a3c",
        label: { en: "Text 12 friends immediately and start a group chat about it", zh: "馬上傳給 12 個朋友，開一個群組討論" },
        traitModifiers: { charisma: 3, chaos: 1 },
      },
      {
        id: "a3d",
        label: { en: "Start building it silently. Tell absolutely no one.", zh: "安靜地開始做。完全不告訴任何人。" },
        traitModifiers: { focus: 3, systems: 1 },
      },
    ],
  },
  {
    id: "a4",
    prompt: {
      en: "Someone asks you about your work-life balance. How do you respond?",
      zh: "有人問你工作生活平衡的事。你怎麼回？",
    },
    subtitle: {
      en: "This question is passive-aggressive and we know it.",
      zh: "這題很陰陽怪氣，我們知道。",
    },
    choices: [
      {
        id: "a4a",
        label: { en: "Balance is a luxury for people without a mission", zh: "平衡是沒有使命的人才有的奢侈品" },
        traitModifiers: { audacity: 3, chaos: 1, focus: 1 },
      },
      {
        id: "a4b",
        label: { en: "I have a colour-coded calendar — my therapist is proud of me", zh: "我有色彩分類的日曆——我的心理師很驕傲" },
        traitModifiers: { systems: 3, charisma: 1 },
      },
      {
        id: "a4c",
        label: { en: "My work IS my life and I'm not apologising for it", zh: "工作就是我的人生，我不打算道歉" },
        traitModifiers: { focus: 2, audacity: 2, chaos: 1 },
      },
      {
        id: "a4d",
        label: { en: "I ask the universe for guidance before making any plans", zh: "做任何計劃之前我先問宇宙" },
        traitModifiers: { mysticism: 3, charisma: 1 },
      },
    ],
  },
  {
    id: "a5",
    prompt: {
      en: "Your product just went viral overnight. What's your first move?",
      zh: "你的產品一夜爆紅了。你的第一步是什麼？",
    },
    subtitle: {
      en: "Your server bill is watching you right now.",
      zh: "你的伺服器帳單正在看著你。",
    },
    choices: [
      {
        id: "a5a",
        label: { en: "Scale the infrastructure — I planned for this exact moment", zh: "擴展基礎設施——我就是為這一刻做準備的" },
        traitModifiers: { systems: 3, focus: 2 },
      },
      {
        id: "a5b",
        label: { en: "Post something cryptic on X and let people speculate", zh: "在 X 上發一句神秘的話，讓大家猜" },
        traitModifiers: { mysticism: 2, charisma: 2, audacity: 1 },
      },
      {
        id: "a5c",
        label: { en: "Already planning the next three products in my head", zh: "腦中已經在規劃接下來三個產品了" },
        traitModifiers: { chaos: 3, audacity: 2 },
      },
      {
        id: "a5d",
        label: { en: "Quietly fix 47 bugs before anyone notices they exist", zh: "趁沒人發現之前悄悄修掉 47 個 bug" },
        traitModifiers: { focus: 3, systems: 1 },
      },
    ],
  },
];

// ── SET B ──────────────────────────────────────────────
const SET_B: Question[] = [
  {
    id: "b1",
    prompt: {
      en: "You're pitching to a room full of VCs. What's your secret weapon?",
      zh: "你正在向一屋子的風投提案。你的秘密武器是什麼？",
    },
    subtitle: {
      en: "They've seen 200 decks this week. Make it count.",
      zh: "他們這週已經看了 200 份簡報。好好把握。",
    },
    choices: [
      {
        id: "b1a",
        label: { en: "A story so compelling they forget to check the numbers", zh: "一個動人到讓他們忘了看數字的故事" },
        traitModifiers: { charisma: 3, mysticism: 2 },
      },
      {
        id: "b1b",
        label: { en: "A live demo that works flawlessly because I tested it 50 times", zh: "一個完美運作的 demo，因為我測了 50 次" },
        traitModifiers: { focus: 3, systems: 2 },
      },
      {
        id: "b1c",
        label: { en: "I walk in with three competing prototypes and let them pick", zh: "帶三個互相競爭的原型進去讓他們選" },
        traitModifiers: { chaos: 3, audacity: 2 },
      },
      {
        id: "b1d",
        label: { en: "A spreadsheet so detailed it has its own table of contents", zh: "一份詳細到有目錄的試算表" },
        traitModifiers: { systems: 3, focus: 1 },
      },
    ],
  },
  {
    id: "b2",
    prompt: {
      en: "Your best engineer just quit. How do you handle it?",
      zh: "你最好的工程師剛離職了。你怎麼處理？",
    },
    subtitle: {
      en: "This is not a drill. Or maybe it is.",
      zh: "這不是演習。或者也許是。",
    },
    choices: [
      {
        id: "b2a",
        label: { en: "Already have three backup candidates lined up — I'm always prepared", zh: "早就準備了三個備選人選——我隨時都有準備" },
        traitModifiers: { systems: 3, focus: 2 },
      },
      {
        id: "b2b",
        label: { en: "Learn their entire codebase myself over the weekend", zh: "週末自己學完他們整個程式碼庫" },
        traitModifiers: { focus: 3, audacity: 1 },
      },
      {
        id: "b2c",
        label: { en: "Turn the crisis into a Twitter thread that goes viral", zh: "把這場危機變成一條爆紅的推文" },
        traitModifiers: { charisma: 3, chaos: 1 },
      },
      {
        id: "b2d",
        label: { en: "Take it as a cosmic sign to pivot the entire company", zh: "把它當作宇宙要你整個公司轉型的信號" },
        traitModifiers: { mysticism: 3, audacity: 1 },
      },
    ],
  },
  {
    id: "b3",
    prompt: {
      en: "A competitor just copied your product feature-for-feature. Your reaction?",
      zh: "競爭對手剛逐功能複製了你的產品。你的反應？",
    },
    subtitle: {
      en: "Imitation is flattery. Right?",
      zh: "模仿是最好的恭維。對吧？",
    },
    choices: [
      {
        id: "b3a",
        label: { en: "Already shipped the next version — they're copying yesterday's news", zh: "新版本已經上線了——他們在抄昨天的東西" },
        traitModifiers: { audacity: 3, chaos: 2 },
      },
      {
        id: "b3b",
        label: { en: "Write a calm blog post analysing why our approach is fundamentally better", zh: "冷靜地寫一篇文章分析為什麼我們的方法根本上更好" },
        traitModifiers: { systems: 2, charisma: 2, focus: 1 },
      },
      {
        id: "b3c",
        label: { en: "Send them a thank-you note and a list of bugs they also copied", zh: "寄一封感謝信和一份他們也抄過去的 bug 清單" },
        traitModifiers: { chaos: 2, charisma: 2, mysticism: 1 },
      },
      {
        id: "b3d",
        label: { en: "Head down, ship harder. The product speaks for itself.", zh: "低頭猛做。產品會自己說話。" },
        traitModifiers: { focus: 3, systems: 1 },
      },
    ],
  },
  {
    id: "b4",
    prompt: {
      en: "Your team is burning out. How do you address it?",
      zh: "你的團隊快要倦怠了。你怎麼處理？",
    },
    subtitle: {
      en: "Trick question — are YOU burning out too?",
      zh: "陷阱題——你自己是不是也快燒完了？",
    },
    choices: [
      {
        id: "b4a",
        label: { en: "Organise a team retreat — I'll plan every activity on a spreadsheet", zh: "組織一場團隊旅行——我會用試算表規劃每個活動" },
        traitModifiers: { systems: 3, charisma: 1 },
      },
      {
        id: "b4b",
        label: { en: "Burnout is just a speed bump — double down and push through", zh: "倦怠只是個減速帶——加倍努力衝過去" },
        traitModifiers: { audacity: 3, focus: 1 },
      },
      {
        id: "b4c",
        label: { en: "Hold a circle where everyone shares how they're feeling. Candles optional.", zh: "辦一場分享會讓大家說說感受。蠟燭選配。" },
        traitModifiers: { mysticism: 2, charisma: 2 },
      },
      {
        id: "b4d",
        label: { en: "Personally take over the hardest tasks so they can rest", zh: "親自接手最難的任務讓他們休息" },
        traitModifiers: { focus: 2, audacity: 1, chaos: 1 },
      },
    ],
  },
  {
    id: "b5",
    prompt: {
      en: "You have one week to launch. What's your leadership style right now?",
      zh: "離發布只剩一週。你現在的領導風格是什麼？",
    },
    subtitle: {
      en: "The clock is ticking. Literally.",
      zh: "時間在倒數。真的在倒數。",
    },
    choices: [
      {
        id: "b5a",
        label: { en: "I disappear into focus mode — no meetings, no Slack, just shipping", zh: "我進入專注模式——不開會、不看 Slack、只管出貨" },
        traitModifiers: { focus: 3, systems: 1 },
      },
      {
        id: "b5b",
        label: { en: "Rally the troops with a dramatic speech and energy drinks", zh: "用一場激昂演講和能量飲料激勵士氣" },
        traitModifiers: { charisma: 3, audacity: 1 },
      },
      {
        id: "b5c",
        label: { en: "Rewrite the entire scope at the last minute — I have a better idea", zh: "在最後一刻改掉整個範圍——我有更好的想法" },
        traitModifiers: { chaos: 3, audacity: 2 },
      },
      {
        id: "b5d",
        label: { en: "Follow the launch checklist I wrote three months ago, step by step", zh: "按照我三個月前寫的發布清單，一步一步來" },
        traitModifiers: { systems: 3, focus: 2 },
      },
    ],
  },
];

// ── SET C ──────────────────────────────────────────────
const SET_C: Question[] = [
  {
    id: "c1",
    prompt: {
      en: "You're assembling your dream founding team. What role do you fill first?",
      zh: "你正在組建夢幻創始團隊。你第一個找什麼角色？",
    },
    subtitle: {
      en: "Choose carefully. This reveals who you think you AREN'T.",
      zh: "慎選。這會暴露你覺得自己不是什麼。",
    },
    choices: [
      {
        id: "c1a",
        label: { en: "A brilliant ops person — I need someone to keep up with me", zh: "一個厲害的營運人——我需要有人跟得上我" },
        traitModifiers: { chaos: 3, audacity: 2 },
      },
      {
        id: "c1b",
        label: { en: "A designer who can turn my vision into something people feel", zh: "一個能把我的願景變成人們能感受的東西的設計師" },
        traitModifiers: { mysticism: 2, charisma: 2, focus: 1 },
      },
      {
        id: "c1c",
        label: { en: "A data analyst — we make zero decisions without evidence", zh: "一個數據分析師——沒有證據我們不做任何決策" },
        traitModifiers: { systems: 3, focus: 2 },
      },
      {
        id: "c1d",
        label: { en: "Nobody. I'll build the first version entirely by myself.", zh: "不找人。第一版我全部自己來。" },
        traitModifiers: { focus: 3, audacity: 1 },
      },
    ],
  },
  {
    id: "c2",
    prompt: {
      en: "An investor says your idea will never work. What do you do?",
      zh: "一個投資人說你的想法永遠不會成功。你怎麼做？",
    },
    subtitle: {
      en: "Every unicorn heard this at least twice.",
      zh: "每個獨角獸都至少聽過兩次。",
    },
    choices: [
      {
        id: "c2a",
        label: { en: "Smile, nod, then go build it anyway out of pure spite", zh: "微笑點頭，然後純粹因為不服氣去把它做出來" },
        traitModifiers: { audacity: 3, focus: 2 },
      },
      {
        id: "c2b",
        label: { en: "Ask them exactly what data would change their mind, then go get it", zh: "問他們什麼數據能改變想法，然後去拿到它" },
        traitModifiers: { systems: 3, charisma: 1 },
      },
      {
        id: "c2c",
        label: { en: "Launch three different versions and see which one proves them wrong fastest", zh: "同時推出三個版本，看哪個最快證明他們錯了" },
        traitModifiers: { chaos: 3, audacity: 1 },
      },
      {
        id: "c2d",
        label: { en: "Trust my gut — the universe didn't give me this idea for nothing", zh: "相信直覺——宇宙不會無緣無故給我這個想法" },
        traitModifiers: { mysticism: 3, charisma: 1 },
      },
    ],
  },
  {
    id: "c3",
    prompt: {
      en: "You need to explain your product to your grandma. How do you do it?",
      zh: "你需要向你的阿嬤解釋你的產品。你怎麼說？",
    },
    subtitle: {
      en: "If she doesn't get it, neither will your users.",
      zh: "如果她聽不懂，你的用戶也不會懂。",
    },
    choices: [
      {
        id: "c3a",
        label: { en: "Draw a diagram on a napkin with clear steps and arrows", zh: "在餐巾紙上畫一張有清楚步驟和箭頭的圖" },
        traitModifiers: { systems: 2, focus: 2, charisma: 1 },
      },
      {
        id: "c3b",
        label: { en: "Tell her a story about how it helped someone she'd care about", zh: "跟她說一個關於它如何幫助她會關心的人的故事" },
        traitModifiers: { charisma: 3, mysticism: 2 },
      },
      {
        id: "c3c",
        label: { en: "Just hand her the phone and let her try it — the product explains itself", zh: "直接把手機給她用——產品會自己解釋自己" },
        traitModifiers: { focus: 3, systems: 1 },
      },
      {
        id: "c3d",
        label: { en: "Get so excited I accidentally pitch her three different products at once", zh: "太興奮不小心同時跟她推銷了三個不同的產品" },
        traitModifiers: { chaos: 2, audacity: 2, charisma: 1 },
      },
    ],
  },
  {
    id: "c4",
    prompt: {
      en: "You're stuck on a major decision for your company. What's your process?",
      zh: "你在公司的重大決策上卡住了。你的做法是什麼？",
    },
    subtitle: {
      en: "How you get unstuck says everything about you.",
      zh: "你怎麼脫困說明了你的一切。",
    },
    choices: [
      {
        id: "c4a",
        label: { en: "Flip a coin — my instincts are faster than any framework", zh: "丟銅板——我的直覺比任何框架都快" },
        traitModifiers: { audacity: 2, chaos: 2, mysticism: 1 },
      },
      {
        id: "c4b",
        label: { en: "Build a decision matrix with weighted criteria and score every option", zh: "建一個加權標準的決策矩陣，給每個選項打分" },
        traitModifiers: { systems: 3, focus: 2 },
      },
      {
        id: "c4c",
        label: { en: "Talk to 20 people in one day and let the pattern emerge", zh: "一天內跟 20 個人聊，讓模式浮現" },
        traitModifiers: { charisma: 3, chaos: 1 },
      },
      {
        id: "c4d",
        label: { en: "Go for a long walk alone until the answer appears from nowhere", zh: "獨自去散很長的步，直到答案不知從哪冒出來" },
        traitModifiers: { mysticism: 3, focus: 1 },
      },
    ],
  },
  {
    id: "c5",
    prompt: {
      en: "Your app crashes on launch day in front of 10,000 users. Your reaction?",
      zh: "你的 App 在上線日當著一萬個用戶的面掛了。你的反應？",
    },
    subtitle: {
      en: "Everyone's watching. No pressure.",
      zh: "所有人都在看。沒有壓力。",
    },
    choices: [
      {
        id: "c5a",
        label: { en: "I'm already in the terminal fixing it — gave the PR a dramatic commit message", zh: "我已經在終端機修了——commit message 寫得很戲劇化" },
        traitModifiers: { focus: 3, audacity: 1 },
      },
      {
        id: "c5b",
        label: { en: "Activate the incident playbook I wrote months ago for exactly this scenario", zh: "啟動我幾個月前為這種情況寫的應急手冊" },
        traitModifiers: { systems: 3, focus: 1 },
      },
      {
        id: "c5c",
        label: { en: "Post a brutally honest update on social media — vulnerability is power", zh: "在社群上發一篇極度真誠的更新——脆弱就是力量" },
        traitModifiers: { charisma: 3, mysticism: 1 },
      },
      {
        id: "c5d",
        label: { en: "Ship a completely different feature while the fix deploys to distract everyone", zh: "趁修復部署時推出一個完全不同的功能轉移注意力" },
        traitModifiers: { chaos: 3, audacity: 2 },
      },
    ],
  },
];

const ALL_SETS = [SET_A, SET_B, SET_C];

export function getRandomQuestionSet(): Question[] {
  const idx = Math.floor(Math.random() * ALL_SETS.length);
  return ALL_SETS[idx];
}

export const QUESTIONS = SET_A;
