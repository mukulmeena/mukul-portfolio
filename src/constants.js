import Quantinent from "./assets/Quantinent.png";

export const profile = {
  name: "Mukul Meena",
  role: "Technical Lead",
  company: "Quantinent Analytics",
  location: "Gurugram, India",
  email: "meenamukul12@gmail.com",
  linkedin: "https://www.linkedin.com/in/mukul-meena-750568239/",
  github: "https://github.com/mukulmeena",
  resume: "https://drive.google.com/file/d/1y1hO7FpSdnNEvlrnwxVOLG4xT55B5Gzd/view",
  headline:
    "I lead engineering for two production SaaS platforms, from architecture and code review to client delivery, and I still write a large share of the code.",
};

export const now = [
  { label: "Role", value: "Technical Lead, Quantinent Analytics (since July 2026)" },
  { label: "Products", value: "CatVera (insurance) and QSolar (solar energy)" },
  { label: "Stack", value: "React, Node.js, Python, Google Cloud, OpenAI" },
  { label: "Side hustle", value: "Gold trading systems in Python and Node.js" },
];

export const stats = [
  { value: "4 years", label: "building production SaaS" },
  { value: "2 teams", label: "of 5-6 engineers I lead" },
  { value: "500+", label: "merge requests reviewed and merged" },
  { value: "70%+", label: "of CatVera's 2,900+ commits authored" },
];

export const about = {
  summary:
    "I own two products end to end at Quantinent Analytics: CatVera, a catastrophe-risk underwriting platform in production with a global insurance brokerage, and QSolar, a multi-tenant operations platform for solar installers. I set the architecture and roadmap, review the code, run requirement sessions with client underwriting teams, and stay hands-on in React, Node.js, Python, LLM-assisted data pipelines, and Google Cloud.",
  pillars: [
    {
      title: "Lead",
      text: "Own architecture, roadmap, code review, and releases for 2 products, and turn client requirements into delivery plans and trade-offs a business reader can follow.",
    },
    {
      title: "Build",
      text: "Hands-on from browser to cloud: a spreadsheet editor that stays fast at 55,000 rows, a 35-endpoint API, and catastrophe-model batch jobs that run for up to 24 hours.",
    },
    {
      title: "Apply AI with guardrails",
      text: "LLM pipelines that try cheaper exact and fuzzy matching first, with an offline accuracy check before any prompt or model change and token usage logged on every run.",
    },
  ],
};

export const experience = [
  {
    company: "Quantinent Analytics",
    location: "Remote",
    url: "https://quantdev.in/",
    logo: Quantinent,
    roles: [
      {
        title: "Technical Lead",
        period: "July 2026 - Present",
        points: [
          "Lead engineering for both company products, CatVera and QSolar, with 2 teams of 5-6 engineers each, owning architecture, roadmap, and release decisions.",
          "Run requirement and roadmap sessions with underwriting teams at 3 insurance clients and serve all 3 from one codebase through separate production and pilot environments.",
          "Final code reviewer for QSolar: 500+ merge requests merged from 15 contributors since 2025.",
          "Wrote the performance contract that keeps a 55,000-row spreadsheet editor under 16 ms per cursor move, and made LLM header mapping measurable with an offline regression check.",
        ],
      },
      {
        title: "Software Engineer",
        period: "October 2023 - June 2026",
        points: [
          "Designed the LLM-assisted cleansing pipeline that maps broker spreadsheets to standard columns and occupancy and construction codes, improving data-scrubbing efficiency by 50%.",
          "Built most of the CatVera web app, authoring 72% of its 1,586 commits.",
          "Merged 4 single-purpose Flask services into one 35-endpoint API and moved CI/CD to keyless service accounts.",
          "Built GitLab CI/CD and Docker pipelines for 8 services and jobs, reducing release rollout time by 40%.",
        ],
      },
    ],
  },
  {
    company: "Accenture",
    location: "Gurugram, India",
    url: "https://www.accenture.com/",
    logo: "https://1000logos.net/wp-content/uploads/2021/04/Accenture-logo.png",
    roles: [
      {
        title: "Security Delivery Associate (Identity and Access Management)",
        period: "January 2023 - October 2023",
        points: [
          "Automated user provisioning, access certification, and user lifecycle management in SailPoint for enterprise clients.",
          "Implemented role- and attribute-based access models and separation-of-duties rules with security and DevOps teams.",
        ],
      },
    ],
  },
  {
    company: "Quantinent Analytics",
    location: "Remote",
    url: "https://quantdev.in/",
    logo: Quantinent,
    roles: [
      {
        title: "Front-end Developer Intern",
        period: "December 2022 - March 2023",
        points: [
          "Built the first React screens of the configurable SaaS platform that became CatVera, from concept to MVP.",
          "Built UI components driven by configuration in the data layer, so major UI changes needed no redeploy.",
        ],
      },
    ],
  },
];

export const caseStudies = [
  {
    label: "Insurance · In production",
    title: "CatVera: catastrophe-risk underwriting platform",
    meta: "Technical Lead, previously primary engineer · December 2022 - Present",
    problem:
      "Commercial property underwriters receive property schedules as messy spreadsheets covering thousands of locations. CatVera turns them into clean, geocoded, model-ready data, runs catastrophe models, and shows exposure on maps and dashboards.",
    metrics: [
      { value: "72%", label: "of 1,586 front-end commits" },
      { value: "4 → 1", label: "services merged into one API" },
      { value: "3", label: "insurance clients, one codebase" },
    ],
    highlights: [
      "Built most of the React front end: an Excel-style exposure editor, map dashboards with clustering and heatmaps, PDF reports, and aerial roof-imagery annotation.",
      "Merged 4 single-purpose Flask services into one 35-endpoint API, replacing 4 deploy pipelines with 1.",
      "Automated Verisk Touchstone loss modeling as Cloud Run batch jobs instead of web services, because analyses outlast a web request.",
    ],
    technologies: ["React", "Python (Flask)", "Node.js", "MongoDB", "Google Cloud Run"],
  },
  {
    label: "Solar energy · Multi-tenant SaaS",
    title: "QSolar: operations platform for solar installers",
    meta: "Technical Lead and final code reviewer · May 2025 - Present",
    problem:
      "Solar installation companies juggle leads, quotes, installation jobs, government subsidy paperwork, and inventory. QSolar puts all of it in one multi-tenant platform, where each company gets its own users, roles, and subscription plan.",
    metrics: [
      { value: "500+", label: "merge requests merged" },
      { value: "15", label: "contributors reviewed" },
      { value: "130+", label: "API endpoints" },
    ],
    highlights: [
      "Lead the 5-6 engineer QSolar team on architecture, priorities, and release scope.",
      "Final reviewer for a 64,000-line React frontend and a Node.js and MongoDB API, coaching the team through review feedback.",
      "Set up the release pipeline: Docker and GitLab CI/CD to App Engine (frontend) and Cloud Run (API), with dev, test, and stage environments.",
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "Auth0"],
  },
  {
    label: "AI · Data pipeline",
    title: "LLM-assisted data cleansing pipeline",
    meta: "Designer and lead · July 2025 - Present",
    problem:
      "Every broker labels spreadsheet columns differently, and occupancy and construction must be coded to Verisk AIR standards before a catastrophe model can run. This pipeline does that mapping automatically for emailed submissions.",
    metrics: [
      { value: "50%", label: "more efficient data scrubbing" },
      { value: "LLM last", label: "exact and fuzzy matching first" },
      { value: "0", label: "manual steps, inbox to result" },
    ],
    highlights: [
      "An offline regression check scores exact-match accuracy before any prompt or model change ships.",
      "Headers confirmed 3+ times without conflict are promoted into the curated dictionary, so they skip the LLM next time.",
      "Hands-off intake: Cloud Scheduler and Pub/Sub poll the inbox, a Cloud Run job cleans and geocodes the file, and the result is emailed back.",
    ],
    technologies: ["Python", "OpenAI API", "RapidFuzz", "pandas", "Cloud Run Jobs"],
  },
  {
    label: "Performance · Case study",
    title: "A 55,000-row spreadsheet that stays fast in the browser",
    meta: "Technical Lead · 2026",
    problem:
      "Underwriters review cleansed schedules of 55,000 rows by 54 columns. Moving the cursor or typing a value was slow because each action did work proportional to the whole sheet.",
    beforeAfter: [
      {
        action: "Cursor move",
        before: "Re-rendered about 2,000 cells",
        after: "Repaints a few overlay elements, under 16 ms",
      },
      {
        action: "Typing a value",
        before: "Full-sheet validation scan, about 200 ms",
        after: "Validation runs after typing stops, under 60 ms per edit",
      },
    ],
    highlights: [
      "Virtualized rows and columns and indexed the hot paths, so cursor moves and edits never scan every row.",
      "Trade-off: followed Excel, where editing a filtered or sorted row does not re-filter or re-sort until the user reapplies it.",
      "Rejected a bigger server: the lag was JavaScript on the browser's main thread, so more App Engine memory would not have helped.",
      "Wrote the budgets into a performance contract that every change is re-measured against before merge.",
    ],
    technologies: ["React 19", "TanStack Virtual", "Vite"],
  },
];

export const trading = {
  intro:
    "Outside work I day-trade gold (XAUUSD) around the New York session and build my own tooling for it. The habits are the same as at work: written rules, backtests before anything goes live, and risk limits enforced in code.",
  principles: [
    {
      title: "Rules before trades",
      text: "A written playbook, a 15-minute news blackout either side of high-impact releases, and at most 1-2 setups per session.",
    },
    {
      title: "Backtest before live",
      text: "Walk-forward tests on MetaTrader 5 history. Variants that miss the bar are dropped, not tuned until they pass.",
    },
    {
      title: "Risk limits in code",
      text: "Prop-firm rules, circuit breakers, and weekend flattening are enforced by the bot, not left to discipline.",
    },
  ],
  projects: [
    {
      label: "Python · LangGraph · MetaTrader 5",
      title: "Prop-firm trading bot",
      meta: "Personal project · July 2026 - Present",
      problem:
        "Prop-firm accounts are lost on rule breaches, not only on bad trades. I extended the open-source TradingAgents multi-agent framework into a bot that runs rule-based strategies on MetaTrader 5 and enforces the firm's limits in code.",
      flow: ["Market data", "Strategy rules", "Risk gates", "MT5 execution", "Trade ledger", "Nightly review"],
      metrics: [
        { value: "36,000+", label: "lines added across 21 commits" },
        { value: "1,600+", label: "lines of strategy research tests" },
        { value: "7", label: "LLM agents in the daily guide" },
      ],
      highlights: [
        "Strategy decisions are deterministic code (trend pullback, range mean reversion, Bollinger Band mean reversion, liquidity sweep); LLMs handle research and the nightly review of the trade ledger.",
        "Prop-firm rules enforced in code: FundedNext gates, circuit breakers, a news gate, and flattening positions before the weekend.",
        "Walk-forward backtests on native MT5 history, and soak runs of the live runtime before trusting it with an account.",
        "Daily market guide: 7 LLM agents (market structure, macro, news, bull case, bear case, prop discipline, and a chief) feed an evidence guard that checks citations and data quality before the plan is written.",
      ],
      credit:
        "Built on TradingAgents by Tauric Research (open source). My work: the MT5 runtime, strategy rules, risk ledger, backtests, and the daily guide.",
      technologies: ["Python", "LangGraph", "MetaTrader 5", "yfinance", "FRED API"],
      link: {
        href: "https://github.com/mukulmeena/TradingAgents/tree/propfirm-mt5-ls-strategy",
        label: "View code",
      },
    },
    {
      label: "AI agents · Node.js · Python",
      title: "Gold trading desk",
      meta: "Personal project · September 2026 - Present",
      problem:
        "Trading gold around the New York open means watching charts for hours to act on a few minutes. I built a desk where agents and scripts do the watching, and I make the final call.",
      flow: ["Daily brief", "Zone watch", "Setup check", "Manual trade", "Journal", "Weekly review"],
      metrics: [
        { value: "8", label: "agent skills, brief to review" },
        { value: "23", label: "daily briefs journaled" },
        { value: "167", label: "sessions in the opening-range backtest" },
      ],
      highlights: [
        "Agent skills write the daily brief from live TradingView structure, prices, the news calendar, and web search, then confirm or reject each setup against a written checklist.",
        "Node.js watchers (about 3,200 lines) stream prices, wake the agent only when price reaches a marked zone, and retire zones once their invalidation level breaks.",
        "Python backtests (about 4,100 lines): the best opening-range variant made 30.78R over 167 sessions at a 38% win rate; all 24 session-level variants missed my bar of 20+ trades and +0.10R average, so none went live.",
        "The agents never place orders. Execution stays manual until the rules prove out, with MetaTrader 5 automation specified as the next phase.",
      ],
      technologies: ["Node.js", "Python", "TradingView", "MCP", "Pine Script"],
    },
  ],
  disclaimer:
    "Personal projects. Backtest results are historical, not a forecast, and nothing here is investment advice.",
};

export const skills = [
  { group: "Languages", items: ["JavaScript", "Python", "SQL"] },
  {
    group: "Frontend",
    items: ["React", "Redux Toolkit", "Vite", "TanStack Virtual", "SpreadJS", "Google Maps Platform"],
  },
  { group: "Backend", items: ["Node.js", "Express", "Flask", "REST APIs", "Puppeteer"] },
  {
    group: "AI and data",
    items: ["OpenAI API", "Embeddings", "Prompt versioning", "Offline evaluation", "RapidFuzz", "pandas"],
  },
  {
    group: "Cloud and DevOps",
    items: ["Cloud Run", "App Engine", "Pub/Sub", "Cloud Scheduler", "Docker", "GitLab CI/CD"],
  },
  { group: "Security", items: ["Auth0", "OAuth 2.0", "JWT", "Role-based access control"] },
];

export const EMAIL_JS_SERVICE_ID = "service_pacm4fl";
export const EMAIL_JS_TEMPLATE_ID = "template_zxffl44";
export const EMAIL_JS_PUBLIC_KEY = "mKZB7tIh2zgtfa-X9";
