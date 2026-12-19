import { 
  Project, 
  ExperienceItem, 
  TechSkillCategory, 
  Article, 
  DeveloperProfile, 
  SkillItem 
} from '../types.ts';

export const defaultProfile: DeveloperProfile = {
  name: "Ted Khalwale",
  title: "Creative Designer, Video Editor & Developer",
  headlineRole: "CREATIVE DESIGNER · VIDEO EDITOR · DEVELOPER",
  specialty: "Brand & Social Content · Poster Design · Video Editing · Marketing · Websites & Software",
  bio: "A creative who's passionate about the concept of bringing artistic ideas & solutions to life through design & development.",
  aboutDescription: "I create content. That means designing posts, posters and menus, editing videos, planning social media for businesses and, when a project needs more, building the website or system behind it. I run Straten Agency for design and marketing and VersalyLabs for software, so I can take an idea from the first sketch to something people can use.",
  location: "Nairobi, Kenya & Remote",
  timezone: "EAT (UTC+3) / Global Remote",
  email: "khalwaleted@gmail.com",
  phone: "0704611033",
  photoUrl: "/brand/portrait.webp",
  github: "https://github.com/TedKhalwale",
  linkedin: "https://www.linkedin.com/in/ted-khalwale-2249a2312/",
  twitter: "",
  instagram: "https://www.instagram.com/ted.khalwale/",
  yearsExperience: 2,
  focusAreas: [
    {
      id: "design",
      title: "Design & Brand Content",
      subtitle: "Posts, Posters & Brand Kits",
      description: "Social media posts, posters, menus and brand kits with a consistent look, designed for restaurants, real estate and small businesses.",
      icon: "palette",
      technologies: ["Photoshop", "Posters", "Social Posts", "Brand Kits"]
    },
    {
      id: "video",
      title: "Video & Motion",
      subtitle: "Reels, Property Videos & Promos",
      description: "Short videos, property walkthroughs and promo clips edited for social media, with motion graphics where they help.",
      icon: "video",
      technologies: ["After Effects", "Short-form Video", "Property Video", "Reels"]
    },
    {
      id: "marketing",
      title: "Marketing & Social Media",
      subtitle: "Content Plans & Managed Social",
      description: "Monthly content calendars, captions in English and Kiswahili, and managed social media for businesses through Straten Agency.",
      icon: "megaphone",
      technologies: ["Content Calendars", "Copywriting", "Instagram", "Facebook"]
    },
    {
      id: "software",
      title: "Websites & Software",
      subtitle: "When a Project Needs More",
      description: "Websites, dashboards and business systems built through VersalyLabs with React and Next.js.",
      icon: "globe",
      technologies: ["React", "Next.js", "TypeScript", "PostgreSQL"]
    }
  ]
};

export const masterSkills: SkillItem[] = [
  { name: "Graphic Design (Photoshop)", percentage: 90, icon: "design", category: "creative" },
  { name: "Video Editing & Motion", percentage: 90, icon: "video", category: "creative" },
  { name: "Social Media & Content Marketing", percentage: 90, icon: "marketing", category: "creative" },
  { name: "HTML & CSS", percentage: 90, icon: "html", category: "frontend" },
  { name: "JavaScript", percentage: 90, icon: "javascript", category: "language" },
  { name: "TypeScript", percentage: 90, icon: "typescript", category: "language" },
  { name: "React.js", percentage: 90, icon: "react", category: "frontend" },
  { name: "Next.js", percentage: 75, icon: "nextjs", category: "framework" },
  { name: "Tailwind CSS", percentage: 90, icon: "tailwind", category: "styling" },
  { name: "Node.js & Express", percentage: 75, icon: "nodejs", category: "backend" },
  { name: "PostgreSQL & SQL", percentage: 75, icon: "database", category: "database" },
  { name: "REST APIs & Integrations", percentage: 75, icon: "api", category: "backend" },
  { name: "Git & Version Control", percentage: 90, icon: "git", category: "tool" }
];

export const techBadges = [
  { name: "HTML5", icon: "html", color: "bg-[#e34f26]", text: "5" },
  { name: "CSS3", icon: "css", color: "bg-[#1572b6]", text: "3" },
  { name: "JavaScript", icon: "js", color: "bg-[#f7df1e] text-black", text: "JS" },
  { name: "TypeScript", icon: "ts", color: "bg-[#3178c6]", text: "TS" },
  { name: "React", icon: "react", color: "bg-[#087ea4]", text: "⚛" },
  { name: "Next.js", icon: "next", color: "bg-black border border-slate-700", text: "N" },
  { name: "Tailwind CSS", icon: "tailwind", color: "bg-[#06b6d4]", text: "≈" },
  { name: "Node.js", icon: "node", color: "bg-[#22c55e]", text: "Node" },
  { name: "Git", icon: "git", color: "bg-[#f05032]", text: "⎇" }
];

export const featuredProjects: Project[] = [
  {
    id: "versandry",
    orderNumber: "01",
    title: "Versandry — Laundry Management System",
    category: "business",
    role: "Founder & Full-Stack Developer, VersalyLabs",
    status: "In Development",
    tagline: "A phone-first app that replaces the laundry shop's paper order book",
    period: "2026 · Piloting with a Nairobi laundry",
    summary: "A phone app for laundries that records what came in, who handled it and who has paid, texts the customer at every stage, and lets the owner check the shop from home. It is being piloted with its first Nairobi laundry before it is offered to other shops.",
    problem: "Laundries run on a paper order book: clothes get swapped or lost, customers' phone numbers go missing, sales are hard to total, and the owner cannot see what happens while she is away.",
    solution: "Built an offline-capable phone app with photo and seal checks on valuable items, SMS receipts with collection codes, cash and M-Pesa payment records, an end-of-day cash count, and an owner dashboard with an evening summary.",
    keyFeatures: [
      "Order intake with photos taken in-app (never from the gallery), numbered seals and piece counts checked on arrival, when ready and on collection",
      "Random shelf checks that pick five items to compare against their photos",
      "SMS receipt, ready and collected messages with a collection code the worker cannot see (a stand-in SMS provider runs until the live account is connected)",
      "Cash and M-Pesa payments, rejecting an M-Pesa code that was already used",
      "Blind end-of-day cash count: the worker enters the drawer total before seeing what the app expects",
      "Worker, manager and owner roles with per-person PINs; nothing is ever deleted, only cancelled or corrected with the original kept"
    ],
    imageUrl: "/projects/versandry.webp",
    screenshots: ["/projects/versandry.webp", "/projects/versandry-board.webp", "/projects/versandry-order.webp", "/projects/versandry-photos.webp", "/projects/versandry-checks.webp", "/projects/versandry-dark.webp"],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Express", "PostgreSQL", "Neon", "Drizzle", "Zod", "IndexedDB", "Service Worker"],
    measurableResults: [
      { label: "Order Entry Target", value: "Under 90 Seconds" },
      { label: "Works Offline", value: "Orders, Photos & Payments" },
      { label: "Roles", value: "Worker · Manager · Owner" }
    ],
    caseStudy: {
      challenge: "Shop phones have weak connectivity and are shared between workers, yet every order, photo and payment must be attributable to a person and must never be lost.",
      architectureSolution: "A service worker keeps the app available offline and IndexedDB queues orders, photos and payments to upload later, including the SMS messages waiting to send. Each worker unlocks the shared phone with their own PIN, so every action carries a name.",
      tradeoffs: "Chose an append-only record (cancel and correct, never delete) and a flat 'needs checking' wording over accusations, trading some simplicity for trust between owner and staff. Anything that helps none of the four core problems waits until a shop asks for it.",
      results: [
        "Most of the Version 1 requirements are built and in pilot with its first shop",
        "Automated server tests cover the rules workers must not be able to break, such as deleting orders or reading collection codes"
      ]
    }
  },
  {
    id: "melio-rms",
    orderNumber: "02",
    title: "Melio — Restaurant Management System",
    category: "business",
    role: "Founder & Full-Stack Developer, VersalyLabs",
    status: "In Development",
    tagline: "POS, kitchen, inventory and online ordering for multi-branch restaurants",
    period: "2026 · Demo live",
    summary: "A full restaurant platform: an internal operations system for managers, cashiers, waiters and kitchen staff, plus a customer-facing restaurant website with online ordering and table booking. The demo restaurant runs three branches.",
    problem: "Restaurant owners struggle to see what staff are doing across branches, reconcile cash and M-Pesa, and keep stock, orders and the kitchen in sync.",
    solution: "Built a multi-tenant system with role-based permissions, a POS with an offline queue, kitchen and inventory modules, reservations, promotions, reports and audit logs, with Kenyan payment flows built in.",
    keyFeatures: [
      "Multi-tenant, multi-branch structure with 8 roles and 30 granular permission keys, plus manager-PIN approvals for sensitive actions",
      "POS with an offline queue that syncs orders when the connection returns",
      "Kitchen display, table sections and combinations, reservations, promotions, shifts and expenses",
      "M-Pesa STK push, till and statement checks; SMS through Africa's Talking; KRA eTIMS integration with a simulator (not certified)",
      "Customer website with online ordering, a customer portal and reward points",
      "Reports, analytics and a full audit log"
    ],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Express", "Prisma", "PostgreSQL", "Neon", "JWT", "PWA", "M-Pesa Daraja"],
    imageUrl: "/projects/melio.webp",
    screenshots: ["/projects/melio.webp"],
    githubUrl: "https://github.com/TedKhalwale/melio-rms",
    liveUrl: "https://melio-rms.vercel.app",
    measurableResults: [
      { label: "Database Models", value: "69" },
      { label: "Roles / Permission Keys", value: "8 / 30" },
      { label: "Demo Branches", value: "3" }
    ],
    caseStudy: {
      challenge: "Keep a large operations product reliable and secure while serving two audiences, restaurant staff and the public, from one codebase and a small hosting budget.",
      architectureSolution: "An npm-workspaces monorepo with a React client and an Express API deployed as serverless functions, backed by Postgres on Neon through Prisma migrations. Staff and customer logins use separate JWTs, and every M-Pesa callback is verified by asking Daraja for the real result before anything is marked paid.",
      tradeoffs: "Real-time updates fall back to polling on serverless hosting, and card payments and eTIMS certification stay in simulation until live accounts exist. Both limits are documented rather than hidden.",
      results: [
        "Documented across 20+ build phases with an audit checklist, runbook and go-live checklist",
        "Security, access and integration tests live in the repo alongside a CI workflow"
      ]
    }
  },
  {
    id: "dukaset",
    orderNumber: "03",
    title: "Dukaset — Business Tools with a Local Marketplace",
    category: "saas",
    role: "Founder & Full-Stack Developer, VersalyLabs",
    status: "Active",
    tagline: "Run your business, get discovered: shop software for Kenyan SMEs with a free storefront built in",
    period: "2026 · Live",
    summary: "A business-management platform for Kenyan small businesses whose same data powers a public marketplace. Shops get a free online page; they pay only for the business tools such as the till, stock and reports. Customers search products and services and reach shops on WhatsApp, by phone or by message, with no account needed.",
    problem: "Management software only helps a shop run its inside, and directories rarely know current products and prices. Small shops end up with neither good records nor a way for nearby customers to find them.",
    solution: "Built one platform with two connected sides: Dukaset Business for sales, stock, quotations, invoices and customers, and a public marketplace and storefront fed by the same catalogue.",
    keyFeatures: [
      "Free public shop pages with product listings, local search and WhatsApp or phone contact",
      "Till, stock, quotations, invoices, suppliers, customers and reports for the paid plans",
      "Job tracking that shows what is late, what is ready and what each customer owes",
      "Installable app experience",
      "Tiered plans with a 14-day trial, manual M-Pesa confirmation and an admin Numbers page for monthly metrics",
      "Private photo storage in a Neon bucket"
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Neon", "Neon Auth", "Drizzle", "PWA"],
    imageUrl: "/projects/dukaset.webp",
    screenshots: ["/projects/dukaset.webp"],
    liveUrl: "https://dukaset.versalylabs.co.ke",
    measurableResults: [
      { label: "Businesses Live (Dec 2026)", value: "4 shop pages" },
      { label: "Model", value: "Free storefront, paid tools" },
      { label: "Release Plan", value: "Free storefront stages F0–F7 shipped" }
    ],
    caseStudy: {
      challenge: "A marketplace is only useful if its stock and prices are current, but small shops will not maintain a second system just to be listed.",
      architectureSolution: "The merchant's catalogue, prices and availability live in the same tables that run their till, and the public storefront publishes selected rows from them. Logins come from Neon Auth, while shops and roles are Dukaset's own tables.",
      tradeoffs: "Launched with manual M-Pesa payment confirmation and a free storefront first, to learn what shops actually pay for before building automated billing.",
      results: [
        "Free storefront plan built and released end to end, live with its first Nairobi shops"
      ]
    }
  },
  {
    id: "chessdock",
    orderNumber: "04",
    title: "ChessDock — Chess.com in Your System Tray",
    category: "personal",
    role: "Designer & Developer",
    status: "In Development",
    tagline: "Press a hotkey, play a move, press it again and it's gone, with training from your own mistakes",
    period: "2026 · Windows app & web app",
    summary: "A Windows tray app that drops Chess.com down in a small always-on-top window on a global hotkey. The dock is built, and a web version with Home, Chess.com, Train and Learn tabs is live.",
    problem: "Players with only a few minutes at a time lose chess to window-switching, and generic puzzles do not target the mistakes they actually make.",
    solution: "Built a WebView2 desktop shell that keeps the real Chess.com page loaded, plus a local Stockfish pipeline that turns your own blunders into spaced-repetition puzzles.",
    keyFeatures: [
      "Global hotkey and tray icon show and hide a resizable always-on-top window that remembers its position",
      "Hiding keeps the page loaded, so the game clock and board state continue",
      "Train: Stockfish on your laptop finds where you lost winning chances and turns each into a puzzle that returns on a spaced schedule",
      "Openings: ranks your openings by results against rating expectation and checks your first 12 moves in the costly ones",
      "Learn: 59 opening chapters with arrows, recall practice and a ghost match to play on",
      "Never injects scripts into Chess.com or plays moves for you; it is only a window"
    ],
    technologies: [".NET", "C#", "WebView2", "JavaScript", "Chessground", "Stockfish", "Chess.com public API", "PWA", "Cloudflare Workers"],
    imageUrl: "/projects/chessdock.webp",
    screenshots: ["/projects/chessdock.webp"],
    liveUrl: "https://chessdock.tedkhalwale386.workers.dev/",
    measurableResults: [
      { label: "Opening Chapters", value: "59" },
      { label: "Review Schedule", value: "1, 3, 7, 21, 60 days" },
      { label: "Engine", value: "Local Stockfish" }
    ],
    caseStudy: {
      challenge: "Give a chess website a hotkey-sized footprint without modifying the site or breaking its rules about outside assistance.",
      architectureSolution: "A thin native window hosts the unmodified Chess.com page and stays out of its way, while all analysis runs in ChessDock's own screens using the public game archive and a local engine that pauses on battery.",
      tradeoffs: "Chose the real website inside a window over rebuilding play, and put live-game notifications on hold because the public API documents no feed for them.",
      results: [
        "Hotkey dock built and tested, with an installable web version live; Chess.com compatibility checks in the desktop shell are still open"
      ]
    }
  },
  {
    id: "faida-os",
    orderNumber: "05",
    title: "Faida OS — Personal Operating System",
    category: "personal",
    role: "Designer & Developer",
    status: "Active",
    tagline: "One app for the day plan, university, two businesses, money and home, pushed to the phone at the right time",
    period: "2026 · Daily use",
    summary: "A single-owner operating system that joins my planner, tasks, calendar, university work, business tracking, KES finances, home and notes into one installable app, and sends the right reminder at the right time.",
    problem: "Plans, deadlines, client work and money lived in separate tools, so nothing connected and everything demanded attention.",
    solution: "Built one agenda that every screen and notification reads from, with M-Pesa auto-import, offline-capable phone installation and an assistant that asks for confirmation before it moves money or finishes anything.",
    keyFeatures: [
      "Command Center, Today view, quick capture, planner, calendar and tasks driven by one shared agenda",
      "University tracking with units, CATs, assignments and Moodle LMS sync",
      "Business and finance views for two ventures, with M-Pesa import, budgets and bills",
      "Installable PWA with offline use, queued offline changes and Web Push reminders every 15 minutes",
      "AI assistant that shows a confirm card before logging money or changing client work",
      "Weekly encrypted database backups and an automated safe-migration workflow"
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Neon", "PWA", "Web Push", "GitHub Actions"],
    imageUrl: "/projects/faida-os.webp",
    screenshots: ["/projects/faida-os.webp"],
    githubUrl: "https://github.com/TedKhalwale/Faida-OS",
    measurableResults: [
      { label: "Reminder Cycle", value: "Every 15 Minutes" },
      { label: "Secrets Encryption", value: "AES-256-GCM" },
      { label: "Backups", value: "Weekly, Encrypted" }
    ],
    caseStudy: {
      challenge: "Keep calendar, notifications, the daily briefing and the planner from ever disagreeing about what is due, across time zones and offline use.",
      architectureSolution: "Events, reminders, deadlines, classes, bills and client work all feed a single agenda module, and all dates are computed in Africa/Nairobi even though servers run in UTC.",
      tradeoffs: "Numbers are always calculated from real records and a new account starts empty, and sign-up closes after the first account, trading flexibility for a small attack surface.",
      results: [
        "Schema changes ship through a backup, migrate and verify workflow",
        "Vitest unit tests cover the core scheduling and ledger logic"
      ]
    }
  },
  {
    id: "mylkio",
    orderNumber: "06",
    title: "Mylkio — Dairy Farm Management",
    category: "business",
    role: "Founder & Full-Stack Developer, VersalyLabs",
    status: "In Development",
    tagline: "Know your cows, your milk and your money, built for a phone and weak connectivity",
    period: "2026 · MVP",
    summary: "A mobile-first dairy management app for Kenyan farmers who sell milk to cooperatives, traders and households. It replaces notebooks and memory with daily milk records, cow care reminders and simple sales ledgers.",
    problem: "Farmers lose track of daily yields, vaccination and calving dates, cooperative deductions and what households still owe, and most software is too complex or desktop-bound for daily farm use.",
    solution: "Designed around six non-negotiable jobs: add cows quickly, log total farm milk in seconds, see cow-care dates, record cooperative deliveries and settlements, record household bills, and work offline.",
    keyFeatures: [
      "Farm-level milk logging by default, with optional per-cow records on the same screen",
      "Cow registry with independent status attributes, so a cow can be lactating and pregnant at once",
      "Consolidated reminders for vaccination, deworming, treatment, pregnancy checks, calving and dry-off",
      "Two lightweight ledgers: cooperative deliveries with adjustments and expected settlements, and household monthly bills",
      "Offline capture with visible sync status, and English and Kiswahili for core flows",
      "Web push reminders and strict separation between farms"
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Neon", "Neon Auth", "Zod", "Web Push", "PWA"],
    githubUrl: "https://github.com/TedKhalwale/mylkio-dairy-ms",
    imageUrl: "/projects/mylkio.webp",
    screenshots: ["/projects/mylkio.webp"],
    liveUrl: "https://mylkio-dairy-ms-mu.vercel.app",
    measurableResults: [
      { label: "MVP Jobs", value: "6" },
      { label: "Planned Languages", value: "English & Kiswahili" },
      { label: "Connectivity", value: "Offline-First" }
    ],
    caseStudy: {
      challenge: "A milk record must never depend on setting up the whole herd first, and numbers farmers rely on must be trustworthy even when entered offline.",
      architectureSolution: "Milk records stand on their own without requiring a cow profile, and recorded amounts are kept distinct from estimates, with edit history on important transactions.",
      tradeoffs: "The first version deliberately leaves out automatic payments, full accounting and cooperative back-office features until farmer demand is validated.",
      results: [
        "MVP scope and boundaries documented as a product specification"
      ]
    }
  },
  {
    id: "versaly-crm",
    orderNumber: "07",
    title: "Versaly CRM — Sales & Customer Retention Platform",
    category: "saas",
    role: "Founder & Full-Stack Developer, VersalyLabs",
    status: "In Development",
    tagline: "A multi-tenant CRM with deals, outreach, automation and billing for small service businesses",
    period: "2026 · Multi-tenant SaaS",
    summary: "A multi-tenant SaaS CRM for small and mid-sized service businesses and sales teams. Each customer gets an isolated workspace with its own users, leads, pipeline, tasks, proposals and plan, combining lead capture, a communications hub, automation and reporting.",
    problem: "Small sales teams juggle leads across spreadsheets, social inboxes and email, and lose follow-ups and deals between them.",
    solution: "Built a self-serve CRM with workspace signup and a 14-day trial, a drag-and-drop pipeline, automatic lead capture, per-workspace roles and Stripe billing.",
    keyFeatures: [
      "Self-service signup creating an isolated workspace with a 14-day trial and onboarding checklist",
      "Drag-and-drop Kanban pipeline with configurable stages and lead detail timelines",
      "Automatic lead capture from a website form, a public API and Meta lead ads, with round-robin assignment",
      "Workspace roles (admin, manager, agent), signed expiring invitations and seat limits",
      "Stripe Checkout, billing portal and webhooks with plan-based quotas",
      "Platform admin console, audit logs, global search and a command palette"
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "NextAuth", "Stripe", "Framer Motion"],
    githubUrl: "https://github.com/TedKhalwale/Versaly-CRM",
    imageUrl: "/projects/versaly-crm.webp",
    screenshots: ["/projects/versaly-crm.webp"],
    liveUrl: "https://versalylabs-crm.vercel.app",
    measurableResults: [
      { label: "Pipeline Stages (Default)", value: "8" },
      { label: "Workspace Roles", value: "3" },
      { label: "Free Trial", value: "14 Days, No Card" }
    ],
    caseStudy: {
      challenge: "Every customer workspace must be completely isolated while sharing one deployment, one database and one billing integration.",
      architectureSolution: "An organization sits at the root of users, leads, tasks, proposals, calendar items, API keys and webhooks, and every query is scoped to it. Platform staff are a separate class with their own audited console.",
      tradeoffs: "Early builds synced the schema at deploy time; the documented roadmap moves this to proper Prisma migrations and a security audit before wider sale.",
      results: [
        "Quality tooling includes structural checks, a live smoke test and a clean TypeScript build",
        "Product audit and market-readiness roadmap documented"
      ]
    }
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: "straten-agency",
    role: "Founder & Creative Lead",
    company: "Straten Agency Limited",
    location: "Nairobi, Kenya",
    period: "Aug 2024 — Present",
    description: "A Nairobi studio that makes social media content for restaurants, cafés, food businesses and other small businesses, from fixed-price content kits to fully managed social.",
    achievements: [
      "Started trading in August 2024 and incorporated as Straten Agency Limited in February 2026",
      "Packaged the service into fixed-price monthly content kits, each delivered in 7 working days",
      "Designs posts, captions in English and Kiswahili, posting calendars and short video edits for local food and small businesses",
      "Offers managed social media and brand design, including menus, flyers, logos and brand kits"
    ],
    stack: ["Social Media Design", "Content Calendars", "Copywriting", "Short-form Video", "Brand Design"]
  },
  {
    id: "versalylabs",
    role: "Founder & Full-Stack Developer",
    company: "VersalyLabs",
    location: "Nairobi, Kenya",
    period: "2026 — Present",
    badge: "Current",
    description: "Building adaptable, industry-specific business software on one shared foundation of design and engineering: restaurants, laundries, local commerce, dairy farming and sales teams.",
    achievements: [
      "Designed and built 20+ business management systems across industries, from restaurant and laundry operations to a CRM and a local commerce marketplace",
      "Running Versandry, a laundry app, in pilot with its first Nairobi shop, and Dukaset, which is live with its first shops",
      "Built payment and messaging flows for the Kenyan market, including M-Pesa and SMS through Africa's Talking",
      "Wrote the product specs, runbooks and go-live checklists for each system alongside the code"
    ],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Neon", "Prisma", "Drizzle"]
  }
];

export const skillCategories: TechSkillCategory[] = [
  {
    name: "Web & Frontend Development",
    description: "Modern, responsive, and accessible user interfaces",
    skills: [
      { name: "React.js & Next.js", level: "Expert", productionHighlight: "Modular component architecture, server rendering, state management, hooks" },
      { name: "TypeScript & JavaScript", level: "Expert", productionHighlight: "Type-safe robust web code, modern ES6+ paradigms, async workflows" },
      { name: "HTML5 & Semantic Structure", level: "Expert", productionHighlight: "Accessible document outline, ARIA compliance, SEO best practices" },
      { name: "Tailwind CSS & Modern CSS", level: "Expert", productionHighlight: "Responsive design, design token systems, dark mode, micro-interactions" }
    ]
  },
  {
    name: "Backend, APIs & Databases",
    description: "Server logic, database architecture, and external integrations",
    skills: [
      { name: "Node.js & Express", level: "Advanced", productionHighlight: "RESTful API services, authentication, routing, middleware" },
      { name: "PostgreSQL & Database Design", level: "Advanced", productionHighlight: "Relational schema design, queries, Prisma ORM, data integrity" },
      { name: "REST APIs & Webhooks", level: "Advanced", productionHighlight: "Third-party service integrations, payment gateways, automated workflows" },
      { name: "Git, Version Control & CI/CD", level: "Expert", productionHighlight: "Branching strategies, GitHub, automated build checks, Vercel/Cloud deployment" }
    ]
  }
];

export const technicalArticles: Article[] = [
  {
    id: "month-of-posts-one-brand",
    title: "How to Make a Month of Posts Look Like One Brand",
    date: "Dec 2026",
    readTime: "2 min read",
    category: "Design & Content",
    summary: "Twenty posts can look like twenty different businesses. A few decisions made before you open Photoshop stop that happening.",
    content: `Scroll through a small business's page and you can often tell which posts were made on a busy day. The font changes, the colours drift, and the logo moves around. Each post might be fine alone, but together they don't look like anyone in particular.

### Decide the rules first
Before designing anything, settle the small things: two fonts, a short list of colours, where the logo sits and how photos are treated. It feels slow on day one. By the fifth post it's the reason you're moving quickly.

### Plan in themes, not single posts
A blank calendar is hard to fill. Four themes are much easier. For a restaurant that could be the food, the offers, the people and a question for the audience. Rotate them and the page stays varied without losing its look.

### Let one thing shout
Every post needs one clear thing to notice first: the dish, the price or the date. If everything is big, nothing is. When a design feels crowded, I'd take something out before making anything smaller.

### Look at it as a grid
People meet a page as a wall of small squares. Put the whole month side by side and shrink it down. The post that doesn't belong shows itself straight away.`
  },
  {
    id: "design-an-app-like-a-poster",
    title: "Why I Design an App the Way I Design a Poster",
    date: "Dec 2026",
    readTime: "2 min read",
    category: "Design & Software",
    summary: "A poster has a few seconds to make its point. So does a screen in a busy shop.",
    content: `A poster and a business app look like very different jobs. But both are read by someone who is busy, standing up and thinking about something else.

### One screen, one job
A good poster says one thing. A good screen asks for one thing. In Versandry, the laundry app I'm building, the target is to take an order in under 90 seconds, so anything that doesn't help with the order in front of you has to go somewhere else.

### Size is an instruction
On a poster, the biggest thing gets read first. On a screen, the biggest button gets pressed first. If the important action is the same size as everything around it, the design is making people stop and search.

### Pictures beat descriptions
"Blue shirt, small stain" can describe a lot of shirts. A photo can't be confused so easily. That's why Versandry takes pictures of items as they come in, for the same reason a menu post leads with the food.

### Test it where it will live
A poster that works on my monitor can disappear on a wall. An app that works at my desk can fail on a shop phone with a weak connection. Look at the work in its real place before calling it finished.`
  }
];
