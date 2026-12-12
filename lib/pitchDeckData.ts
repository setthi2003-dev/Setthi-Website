export interface SlideMetric {
  value: string;
  label: string;
}

export interface SlideData {
  id: number;
  image: string;
  category: string;
  title: string;
  subtitle: string;
  highlight?: string;
  bullets: string[];
  metrics?: SlideMetric[];
  badge?: string;
  keyTakeaway?: string;
  sourceCitation?: string;
  columns?: { title: string; desc: string; tag?: string }[];
}

export interface DeckConfig {
  id: "plan" | "full-plan";
  title: string;
  subtitle: string;
  badge: string;
  slideCount: number;
  pdfUrl: string;
  keynoteUrl: string;
  pptxUrl: string;
  alternateUrl: string;
  alternateLabel: string;
  slides: SlideData[];
}

// =====================================================================
// 1. NINE (9) SLIDES DECK — Mapped to /plan
// Source: Setthi_Problem_Updated_Matched_Slides.key / pptx / pdf
// =====================================================================
export const EXACT_9_SLIDES: SlideData[] = [
  {
    id: 1,
    image: "/decks/slides-plan/slide-1.png",
    category: "SETTHI / PITCH DECK",
    title: "Your money. Finally, answers.",
    subtitle: "The personal finance assistant that speaks plain English.",
    badge: "01 / 09",
    highlight: "WEB VALIDATED   ·   MOBILE NEXT",
    bullets: [
      "User asks: “How much did I spend on groceries?”",
      "Setthi AI: “You spent ₹2,646 on groceries across 36 transactions.”",
      "A smart conversational companion that replaces stressful spreadsheets."
    ],
    metrics: [
      { value: "Plain English", label: "No banking jargon or spreadsheet stress" },
      { value: "Conversational", label: "Instant answers to direct money questions" },
      { value: "Mobile Next", label: "Validated on web, scaling to everyday mobile" }
    ],
    keyTakeaway: "Illustrative product view based on setthi.in"
  },
  {
    id: 2,
    image: "/decks/slides-plan/slide-2.png",
    category: "THE PROBLEM",
    title: "Too many apps. Too many statements. No clear picture.",
    subtitle: "Bank accounts, credit cards and UPI apps each show a piece of the story. Understanding your money means switching platforms and reading lengthy statements.",
    badge: "02 / 09",
    bullets: [
      "01 • Accounts across multiple apps",
      "02 • Long, boring bank statements",
      "03 • No quick answer to where money went"
    ],
    columns: [
      { title: "01. Fragmented Accounts", desc: "Siloed across 3+ banking and UPI apps" },
      { title: "02. Long Bank Statements", desc: "Cryptic codes with zero context" },
      { title: "03. The Black Hole", desc: "No quick answer to where money went" }
    ],
    keyTakeaway: "Finances feel fragmented, stressful, and impossible to track with existing tools."
  },
  {
    id: 3,
    image: "/decks/slides-plan/slide-3.png",
    category: "OUR SOLUTION",
    title: "Ask your money. Get a clear answer.",
    subtitle: "Setthi makes financial information useful through a simple conversation.",
    badge: "03 / 09",
    highlight: "A CONVERSATION, NOT A DASHBOARD",
    bullets: [
      "“How much on groceries?”",
      "SETTHI: ₹2,646 spent on groceries across 36 transactions.",
      "The 3 Core Steps: Ask → Understand → Decide"
    ],
    metrics: [
      { value: "Ask", label: "Natural language questions" },
      { value: "Understand", label: "Immediate categorical breakdown" },
      { value: "Decide", label: "Confidently choose what comes next" }
    ],
    keyTakeaway: "Replacing complex dashboards with an honest, conversational guide."
  },
  {
    id: 4,
    image: "/decks/slides-plan/slide-4.png",
    category: "THE PRODUCT & FEATURES",
    title: "Clear answers today. Better choices tomorrow.",
    subtitle: "From day-to-day spending clarity to knowing what fits the budget and lifestyle planning.",
    badge: "04 / 09",
    bullets: [
      "01 • Understand spending: “Where did my money go?”",
      "02 • Stay ahead of bills: “What payments are coming up?”",
      "03 • Know what fits the budget: “Can I afford this?”",
      "NEXT & BEYOND: Plan around your budget — Explore financial choices, trips, entertainment and experiences. Setthi explains the options. The final decision is always yours."
    ],
    columns: [
      { title: "01. Understand Spending", desc: "Instant answers for food, shopping, utilities" },
      { title: "02. Stay Ahead of Bills", desc: "Track upcoming subscriptions & recurring dues" },
      { title: "03. Safe-to-Spend", desc: "Confidence check before making discretionary purchases" }
    ],
    keyTakeaway: "Clear answers today. Better choices tomorrow."
  },
  {
    id: 5,
    image: "/decks/slides-plan/slide-5.png",
    category: "EARLY TRACTION",
    title: "Users didn’t just try Setthi. They kept coming back.",
    subtitle: "Early web version validated strong retention and high daily query depth.",
    badge: "05 / 09",
    bullets: [
      "972 total web users in early pilot",
      "≈496 daily active users (51% DAU)",
      "~3 questions asked per active user / day"
    ],
    metrics: [
      { value: "972", label: "Total Web Pilot Users" },
      { value: "≈496", label: "Daily Active Users (51% DAU)" },
      { value: "~3", label: "Questions / Active User / Day" }
    ],
    sourceCitation: "51% of 972 web users are daily active (≈496). Calculated as 972 × 51%, rounded."
  },
  {
    id: 6,
    image: "/decks/slides-plan/slide-6.png",
    category: "WHAT IS NEXT",
    title: "Validated on web. Built for everyday use.",
    subtitle: "From web validation to a faster mobile experience and budget-aware planning.",
    badge: "06 / 09",
    bullets: [
      "01 • WEB: Proved the need. 972 people explored Setthi on web.",
      "02 • MOBILE: Make it a habit. A faster mobile experience, then budget-aware planning."
    ],
    columns: [
      { title: "01. Web Validation", desc: "972 people explored Setthi on web" },
      { title: "02. Mobile Native", desc: "Faster mobile experience and budget-aware planning" }
    ],
    keyTakeaway: "From web validation to a faster mobile experience and budget-aware planning."
  },
  {
    id: 7,
    image: "/decks/slides-plan/slide-7.png",
    category: "COMPETITION & OUR ADVANTAGE",
    title: "Fold starts with a dashboard. Setthi starts with a question.",
    subtitle: "Contrasting dashboard-heavy tracking against conversational clarity.",
    badge: "07 / 09",
    bullets: [
      "FOLD (Dashboard-first): Track balances, activity and financial health. (1L+ Google Play downloads)",
      "SETTHI (Assistant-first): Understand spending, explore choices and plan within a budget.",
      "UNDERSTAND → EXPLORE → PLAN",
      "OUR EDGE: Personal guidance across decisions — with the user always in control."
    ],
    columns: [
      { title: "Fold: Dashboard-First", desc: "1L+ downloads · Screen full of balances & charts" },
      { title: "Setthi: Assistant-First", desc: "Starts with what is on your mind · Instant plain answers" },
      { title: "Our Edge", desc: "Personal guidance across decisions — user always in control" }
    ],
    sourceCitation: "Fold also offers AI chat. 1L+ refers to Google Play downloads, not verified users. Source: Google Play, Nov 2026.",
    keyTakeaway: "Fold starts with a dashboard. Setthi starts with a question."
  },
  {
    id: 8,
    image: "/decks/slides-plan/slide-8.png",
    category: "BUSINESS MODEL · PLANNED",
    title: "We turn users’ spending patterns into a private distribution engine for businesses.",
    subtitle: "A privacy-first flywheel aligning consumer savings with high-intent commerce.",
    badge: "08 / 09",
    highlight: "PRIVACY FIRST: Businesses never see individual transactions or identities.",
    bullets: [
      "WHAT WE LEARN: With permission: the categories people spend in and their purchasing habits.",
      "HOW IT WORKS: Setthi helps businesses reach people already interested in what they sell.",
      "HOW WE EARN: Businesses pay Setthi to reach interested buyers.",
      "ONE ENGINE. MANY CATEGORIES: Shopping (product launches), Entertainment (tickets & experiences), Travel (stays & bookings)."
    ],
    metrics: [
      { value: "Shopping", label: "Product launches" },
      { value: "Entertainment", label: "Tickets & experiences" },
      { value: "Travel", label: "Stays & bookings" }
    ],
    keyTakeaway: "Businesses pay Setthi for relevant reach without compromising user privacy."
  },
  {
    id: 9,
    image: "/decks/slides-plan/slide-9.png",
    category: "VISION & SUMMARY",
    title: "Spending patterns are the advantage. Distribution is the power.",
    subtitle: "Setthi begins by helping people understand money. Next, it helps them weigh choices and plan within their budget. For businesses, that becomes a privacy-first way to reach interested buyers across categories.",
    badge: "09 / 09",
    highlight: "setthi.in   ·   WEB VALIDATED   ·   MOBILE NEXT",
    bullets: [
      "Understand: Transform cryptic statements into plain English conversational answers.",
      "Plan: Weigh financial choices, trips, entertainment, and lifestyle within actual budgets.",
      "Distribution: A privacy-preserving bridge connecting consumers with relevant businesses."
    ],
    metrics: [
      { value: "setthi.in", label: "Web Companion" },
      { value: "Mobile Next", label: "iOS & Android" },
      { value: "Privacy-First", label: "Zero Compromise on User Data" }
    ],
    keyTakeaway: "Spending patterns are the advantage. Distribution is the power."
  }
];

// =====================================================================
// 2. THIRTEEN (13) SLIDES DECK — Mapped to /full-plan
// Source: Setthi-Pitch-Deck.pdf
// =====================================================================
export const EXACT_13_SLIDES: SlideData[] = [
  {
    id: 1,
    image: "/decks/slides-full/slide-1.png",
    category: "SETTHI · PRE-SEED",
    title: "Personal Finance AI",
    subtitle: "Ask one question. Get a clear picture of your money.",
    badge: "01 / 13",
    bullets: [
      "SETTHI · PRE-SEED",
      "Personal Finance AI",
      "Ask one question. Get a clear picture of your money."
    ]
  },
  {
    id: 2,
    image: "/decks/slides-full/slide-2.png",
    category: "THE PROBLEM",
    title: "Every day: money scattered.",
    subtitle: "UPI. Cards. Bank statements. Emails. Bills.",
    badge: "02 / 13",
    bullets: [
      "UPI apps: PhonePe · Google Pay · Paytm",
      "Bank accounts: Bank apps · statements · PDFs",
      "Credit & debit cards: Card apps · bills · EMIs",
      "Email & SMS: Alerts · receipts · SMS"
    ]
  },
  {
    id: 3,
    image: "/decks/slides-full/slide-3.png",
    category: "FOUNDER STORY",
    title: "One day, I saw the missing piece.",
    subtitle: "Santosh Patil · Founder",
    badge: "03 / 13",
    bullets: [
      "Santosh Patil · Founder",
      "Built & sold Godseye, an AEO/GEO agent for businesses (Solo).",
      "Built Financial Intelligence tools for CFOs.",
      "While building finance tools for CFOs and accountants, I saw that everyday people still had to piece together records scattered across apps. I set out to bring those records into one clear answer."
    ]
  },
  {
    id: 4,
    image: "/decks/slides-full/slide-4.png",
    category: "OUR SOLUTION",
    title: "Setthi",
    subtitle: "Setthi is a personal finance assistant that brings your financial records together so you can understand and manage your money.",
    badge: "04 / 13",
    bullets: [
      "Connect accounts: UPI · Bank accounts · Cards · Statements · Email",
      "Ask a question: Ask about purchases, bills, spending and balances in everyday language.",
      "Get an answer: See totals and spending patterns across your connected financial records."
    ]
  },
  {
    id: 5,
    image: "/decks/slides-full/slide-5.png",
    category: "DEMO",
    title: "Demo",
    subtitle: "One question. One answer from the Setthi pilot.",
    badge: "05 / 13",
    bullets: [
      "Ask: “How much did I spend on food?”",
      "Answer: “4,328.27 across 37 transactions…”",
      "Sources: UPI · Cards · Email · Statements"
    ]
  },
  {
    id: 6,
    image: "/decks/slides-full/slide-6.png",
    category: "TRACTION",
    title: "972 pilot users. 1,272 patterns found.",
    subtitle: "Early web pilot validated strong daily usage and 4-week retention.",
    badge: "06 / 13",
    bullets: [
      "972 Pilot users · September 2026",
      "51% active daily",
      "~3 questions per active user / day",
      "49% returned after four weeks"
    ],
    metrics: [
      { value: "972", label: "Pilot users · September 2026" },
      { value: "51%", label: "active daily" },
      { value: "~3", label: "questions per active user / day" },
      { value: "49%", label: "returned after four weeks" }
    ]
  },
  {
    id: 7,
    image: "/decks/slides-full/slide-7.png",
    category: "WHY NOW?",
    title: "Why now?",
    subtitle: "Online payments and UPI made spending easy and frictionless. Managing money did not.",
    badge: "07 / 13",
    highlight: "Convenience is the new expectation.",
    bullets: [
      "People have less patience for friction. A convenient, effortless experience is easier to adopt, and can become part of a daily habit.",
      "UPI + cards: UPI. Cards. Multiple bank accounts.",
      "One more app: Every source keeps its own history.",
      "Same question: Still no single view of your spending."
    ]
  },
  {
    id: 8,
    image: "/decks/slides-full/slide-8.png",
    category: "COMPETITION",
    title: "From tracking money to managing it consciously.",
    subtitle: "Other apps show you your money. Setthi helps you understand and manage it.",
    badge: "08 / 13",
    bullets: [
      "View transaction history: Bank apps, Fold, Setthi",
      "View finances in a dashboard: Fold",
      "Ask questions about money: Fold, Setthi",
      "Track spending across accounts: Setthi",
      "Understand spending habits: Setthi",
      "Manage money more consciously: Setthi"
    ]
  },
  {
    id: 9,
    image: "/decks/slides-full/slide-9.png",
    category: "VISION",
    title: "Start with money. Grow into an assistant for everyday life.",
    subtitle: "A finance-first starting point.",
    badge: "09 / 13",
    bullets: [
      "Manage money: Understand spending, track patterns and make more informed financial decisions.",
      "Discover places: Find restaurants, events and experiences with recommendations shaped by your interests and spending patterns.",
      "Everyday assistance: Over time, extend beyond finance to help with more everyday questions and decisions.",
      "“Find a great café near Indiranagar for Saturday afternoon.”"
    ],
    keyTakeaway: "Setthi starts by understanding your financial life. That context can make everyday discovery more useful, and over time, help Setthi become an assistant for much more than finance."
  },
  {
    id: 10,
    image: "/decks/slides-full/slide-10.png",
    category: "BUSINESS MODEL",
    title: "Business model",
    subtitle: "Businesses pay to reach relevant audiences. They never see identities or individual purchases.",
    badge: "10 / 13",
    bullets: [
      "1. A business creates an offer.",
      "2. Setthi matches it to relevant user interests and spending patterns.",
      "3. The user discovers a relevant place or experience.",
      "Businesses already pay for customer discovery: ₹4–₹50 per click on Meta, ₹5–₹25 on Google and 18–30% on Zomato."
    ],
    metrics: [
      { value: "₹2.67", label: "Cost per question" },
      { value: "₹240", label: "Monthly cost per daily active user" },
      { value: "₹180–300", label: "Projected monthly revenue per user at ₹30–₹50 per click" }
    ]
  },
  {
    id: 11,
    image: "/decks/slides-full/slide-11.png",
    category: "CUSTOMER ACQUISITION",
    title: "Customer acquisition",
    subtitle: "Employers, waitlist demand, and discovery-led growth.",
    badge: "11 / 13",
    bullets: [
      "Employers: 7 in discussion · 4,500 employees — Start with employees who use UPI and cards.",
      "Waitlist: 1,223 people waiting — Turn interest into mobile sign-ups.",
      "Discovery-led: Relevant places · useful recommendations — Help people discover Setthi through useful, personalised recommendations."
    ]
  },
  {
    id: 12,
    image: "/decks/slides-full/slide-12.png",
    category: "OUR ASK",
    title: "Our ask: $100K.",
    subtitle: "SAFE · $3M valuation cap",
    badge: "12 / 13",
    bullets: [
      "1. Product adoption: Launch mobile and grow towards 10,000 sign-ups.",
      "2. Repeat use: Measure daily activity, retention and repeat engagement.",
      "3. Revenue validation: Test whether businesses pay for relevant offers."
    ],
    keyTakeaway: "Success means proving people return to manage their money, use discovery and that businesses will pay to reach relevant audiences."
  },
  {
    id: 13,
    image: "/decks/slides-full/slide-13.png",
    category: "CLOSING",
    title: "Let's build it together.",
    subtitle: "Raising $100K SAFE · $3M valuation cap",
    badge: "13 / 13",
    bullets: [
      "Raising $100K SAFE",
      "$3M valuation cap",
      "setthi.in · Bengaluru, India"
    ]
  }
];

// =====================================================================
// DECK CONFIGURATIONS
// =====================================================================

// Mapped to /plan (The updated 9-slide deck)
export const PLAN_DECK_CONFIG: DeckConfig = {
  id: "plan",
  title: "Setthi — Pitch Deck (9 Slides)",
  subtitle: "Your money. Finally, answers. The personal finance assistant that speaks plain English.",
  badge: "9 Slides • Problem & Solution",
  slideCount: 9,
  pdfUrl: "/decks/Setthi_Problem_Updated_Matched_Slides.pdf",
  keynoteUrl: "/decks/Setthi_Problem_Updated_Matched_Slides.key",
  pptxUrl: "/decks/Setthi_Problem_Updated_Matched_Slides.pptx",
  alternateUrl: "/full-plan",
  alternateLabel: "13-Slide Full Plan →",
  slides: EXACT_9_SLIDES
};

// Mapped to /full-plan (The comprehensive 13-slide Pre-Seed deck)
export const FULL_DECK_CONFIG: DeckConfig = {
  id: "full-plan",
  title: "Setthi — Pre-Seed Pitch Deck (13 Slides)",
  subtitle: "Personal Finance AI — Ask one question. Get a clear picture of your money.",
  badge: "13 Slides • Pre-Seed",
  slideCount: 13,
  pdfUrl: "/decks/Setthi-Pitch-Deck.pdf",
  keynoteUrl: "/decks/Setthi-Pitch-Deck.pdf",
  pptxUrl: "/decks/Setthi-Pitch-Deck.pdf",
  alternateUrl: "/plan",
  alternateLabel: "← 9-Slide Plan View",
  slides: EXACT_13_SLIDES
};

// Backward-compatible alias
export const EXACT_DECK_CONFIG = PLAN_DECK_CONFIG;
