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
  aboutDescription: "I create content. That means designing posts, posters and menus, editing videos, planning social media for businesses and, when a project needs more, building the website or system behind it. I run Straten Agency for design and marketing and co-founded VersalyLabs for software, so I can take an idea from the first sketch to something people can use.",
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
    title: "Versandry — Laundry App",
    category: "business",
    role: "Co-founder, Designer & Developer, VersalyLabs",
    status: "In Development",
    tagline: "The laundry shop's paper order book, turned into a phone app",
    period: "2026 · Piloting with a Nairobi laundry",
    summary: "A phone app for laundries. It remembers what came in, who handled it and who has paid, texts the customer along the way, and lets the owner check on the shop from home. It's being tried out with its first Nairobi laundry before other shops get it.",
    problem: "Most laundries run on a paper book. Clothes get swapped or lost, phone numbers go missing, the day's sales are hard to add up, and the owner can't see what happens while they're away.",
    solution: "A phone app that takes photos of valuable items, gives customers a receipt and a collection code, records cash and M-Pesa, and sends the owner a summary every evening. It keeps working when the internet drops.",
    keyFeatures: [
      "Photos taken on the spot, with numbered seals and a piece count checked when clothes arrive, when they're ready and when they're collected",
      "Surprise shelf checks: the app picks five items to compare with their photos",
      "Texts for the receipt, \"it's ready\" and \"collected\" (test messages for now, until the live SMS account is connected)",
      "Cash and M-Pesa payments, and it spots an M-Pesa code that's already been used",
      "An honest cash count: the worker enters what's in the drawer before seeing what the app expects",
      "Everyone has their own PIN, and nothing is ever deleted, only corrected with the original kept"
    ],
    imageUrl: "/projects/versandry.webp",
    screenshots: ["/projects/versandry.webp", "/projects/versandry-board.webp", "/projects/versandry-order.webp", "/projects/versandry-photos.webp", "/projects/versandry-checks.webp", "/projects/versandry-dark.webp"],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Express", "PostgreSQL", "Neon", "Drizzle", "Zod", "IndexedDB", "Service Worker"],
    measurableResults: [
      { label: "Target time to take an order", value: "Under 90 seconds" },
      { label: "Works offline", value: "Orders, photos & payments" },
      { label: "Made for", value: "Workers, managers & owners" }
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
    title: "Melio — Restaurant System",
    category: "business",
    role: "Co-founder, Designer & Developer, VersalyLabs",
    status: "In Development",
    tagline: "The till, the kitchen, the stock and online orders, all in one place",
    period: "2026 · Demo live",
    summary: "Everything a restaurant needs to run the day, plus a website where customers can order and book a table. The demo restaurant has three branches.",
    problem: "Owners with more than one branch can't easily see what staff are doing, match the cash and M-Pesa to the sales, or keep the stock, the orders and the kitchen in step.",
    solution: "One system for managers, cashiers, waiters and the kitchen, with a customer website on the front. Everyone sees what their job needs, and it's built around the way Kenyan restaurants get paid.",
    keyFeatures: [
      "Runs several branches, with 8 staff roles and a manager's PIN for sensitive actions",
      "A till that keeps taking orders offline and catches up when the connection returns",
      "Kitchen screen, table plans, bookings, promotions, shifts and expenses",
      "M-Pesa payment prompts and till checks, SMS updates, and KRA eTIMS invoices in test mode (not certified yet)",
      "A customer website with online ordering, accounts and reward points",
      "Reports, and a full history of who did what"
    ],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Express", "Prisma", "PostgreSQL", "Neon", "JWT", "PWA", "M-Pesa Daraja"],
    imageUrl: "/projects/melio.webp",
    screenshots: ["/projects/melio.webp", "/projects/melio-menu.webp", "/projects/melio-order.webp", "/projects/melio-gallery.webp", "/projects/melio-book.webp"],
    githubUrl: "https://github.com/TedKhalwale/melio-rms",
    liveUrl: "https://melio-rms.vercel.app",
    measurableResults: [
      { label: "Staff roles", value: "8" },
      { label: "Demo branches", value: "3" },
      { label: "Website for customers", value: "Order & book a table" }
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
    title: "Dukaset — Shop Tools & Marketplace",
    category: "saas",
    role: "Co-founder, Designer & Developer, VersalyLabs",
    status: "Active",
    tagline: "Run your shop and get found nearby, with a free page for every business",
    period: "2026 · Live",
    summary: "Dukaset gives Kenyan small businesses a free page online and tools to run the shop behind it. Customers search for what they need and reach the shop on WhatsApp, by phone or by message, with no account needed.",
    problem: "Shop software only helps with the inside of a business, and online directories rarely know today's products and prices. Small shops end up without good records or an easy way for people nearby to find them.",
    solution: "One place that does both. A shop adds its products once, and the same list runs the till and fills its public page.",
    keyFeatures: [
      "Free shop pages with products, local search and WhatsApp or phone contact",
      "Till, stock, quotations, invoices, suppliers, customers and reports on the paid plans",
      "Job tracking that shows what's late, what's ready and what each customer owes",
      "Installs on a phone like an app",
      "A 14-day trial on the paid tools, with payment by M-Pesa",
      "Shop photos are stored privately"
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Neon", "Neon Auth", "Drizzle", "PWA"],
    imageUrl: "/projects/dukaset.webp",
    screenshots: ["/projects/dukaset.webp", "/projects/dukaset-browse.webp", "/projects/dukaset-shop.webp", "/projects/dukaset-item.webp"],
    liveUrl: "https://dukaset.versalylabs.co.ke",
    measurableResults: [
      { label: "Live as of Dec 2026", value: "4 pages" },
      { label: "Cost to be listed", value: "Free" },
      { label: "Trial of the paid tools", value: "14 days" }
    ],
    caseStudy: {
      challenge: "A marketplace is only useful if its stock and prices are current, but small shops will not maintain a second system just to be listed.",
      architectureSolution: "The merchant's catalogue, prices and availability live in the same tables that run their till, and the public storefront publishes selected rows from them. Logins come from Neon Auth, while shops and roles are Dukaset's own tables.",
      tradeoffs: "Launched with manual M-Pesa payment confirmation and a free storefront first, to learn what shops actually pay for before building automated billing.",
      results: [
        "Free storefront plan built and released end to end, live with its first pages"
      ]
    }
  },
  {
    id: "chessdock",
    orderNumber: "04",
    title: "ChessDock — Chess on a Hotkey",
    category: "personal",
    role: "Designer & Developer",
    status: "In Development",
    tagline: "Press a key, play a move, press it again and it's gone",
    period: "2026 · Windows app & web app",
    summary: "A small Windows app that drops Chess.com down over whatever you're doing, then hides it again. There's also a web version that helps you train on your own mistakes.",
    problem: "If you only have a few minutes between tasks, half of them go on finding the right window. And most puzzles have nothing to do with the mistakes you actually make.",
    solution: "A little window that appears on a hotkey and remembers where you left it, plus training that turns your own lost chances into puzzles.",
    keyFeatures: [
      "One hotkey shows or hides the board, always on top and right where you left it",
      "Hiding it doesn't pause anything: the clock and the board carry on",
      "Train: finds where you lost a winning chance and brings it back as a puzzle until it sticks",
      "Openings: shows which ones cost you games and checks your first 12 moves",
      "Learn: 59 opening chapters with arrows, recall practice and a ghost match to play on",
      "It never plays for you or changes Chess.com. It's only a window"
    ],
    technologies: [".NET", "C#", "WebView2", "JavaScript", "Chessground", "Stockfish", "Chess.com public API", "PWA", "Cloudflare Workers"],
    imageUrl: "/projects/chessdock.webp",
    screenshots: ["/projects/chessdock.webp", "/projects/chessdock-learn.webp", "/projects/chessdock-lesson.webp", "/projects/chessdock-endgames.webp", "/projects/chessdock-bots.webp"],
    liveUrl: "https://chessdock.tedkhalwale386.workers.dev/",
    measurableResults: [
      { label: "Opening chapters", value: "59" },
      { label: "Puzzles come back after", value: "1, 3, 7, 21 & 60 days" },
      { label: "Chess engine", value: "Runs on your laptop" }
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
    title: "Faida OS — My Daily Planner",
    category: "personal",
    role: "Designer & Developer",
    status: "Active",
    tagline: "My day, university, two businesses and money in one app I use every day",
    period: "2026 · Daily use",
    summary: "The app I made to run my own life. It holds my plans, tasks, classes, client work, money and notes, and nudges my phone at the right time.",
    problem: "My plans, deadlines, client work and money lived in different apps. Nothing was connected, and everything wanted my attention at once.",
    solution: "One agenda that everything feeds into, on my phone, even offline. It reads my M-Pesa records, and its assistant always asks before it logs money or finishes a task.",
    keyFeatures: [
      "One view of today, with quick capture, a planner, a calendar and tasks",
      "University: units, CATs, assignments and updates from Moodle",
      "Two businesses and my own money, with M-Pesa import, budgets and bills",
      "Works offline, and sends reminders to my phone",
      "An AI assistant that shows me a card to confirm before it logs money or changes client work",
      "Encrypted backups every week"
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Neon", "PWA", "Web Push", "GitHub Actions"],
    imageUrl: "/projects/faida-os.webp",
    screenshots: ["/projects/faida-os.webp"],
    githubUrl: "https://github.com/TedKhalwale/Faida-OS",
    measurableResults: [
      { label: "Checks for reminders", value: "Every 15 minutes" },
      { label: "Used", value: "Every day" },
      { label: "Backups", value: "Weekly & encrypted" }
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
    title: "Mylkio — Dairy Farm App",
    category: "business",
    role: "Co-founder, Designer & Developer, VersalyLabs",
    status: "In Development",
    tagline: "Know your cows, your milk and your money, from your phone",
    period: "2026 · First version",
    summary: "A phone app for Kenyan dairy farmers who sell to cooperatives, traders and households. It takes the place of the notebook: daily milk, cow care reminders and who owes what.",
    problem: "It's easy to lose track of daily milk, vaccination and calving dates, cooperative deductions and what each household still owes. Most farm software is too complicated, or needs a computer.",
    solution: "Six jobs done simply: add cows, log the day's milk in seconds, see what care is due, record cooperative deliveries, record household bills, and do it all offline.",
    keyFeatures: [
      "Log the whole farm's milk in one go, or cow by cow if you prefer",
      "A page for every cow, which can be in milk and pregnant at the same time",
      "Reminders for vaccination, deworming, treatment, pregnancy checks, calving and dry-off",
      "Two simple money books: cooperative deliveries and household monthly bills",
      "Works offline and shows what's still waiting to send, with English and Kiswahili for the main steps",
      "Each farm's records stay separate"
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Neon", "Neon Auth", "Zod", "Web Push", "PWA"],
    githubUrl: "https://github.com/TedKhalwale/mylkio-dairy-ms",
    imageUrl: "/projects/mylkio.webp",
    screenshots: ["/projects/mylkio.webp", "/projects/mylkio-dashboard.webp", "/projects/mylkio-milk.webp", "/projects/mylkio-sales.webp", "/projects/mylkio-finance.webp"],
    liveUrl: "https://mylkio-dairy-ms-mu.vercel.app",
    measurableResults: [
      { label: "Jobs it does", value: "6" },
      { label: "Planned languages", value: "English & Kiswahili" },
      { label: "Internet", value: "Works without it" }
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
    title: "Versaly CRM — Sales & Follow-ups",
    category: "saas",
    role: "Co-founder, Designer & Developer, VersalyLabs",
    status: "In Development",
    tagline: "Keeps every lead, chat and follow-up together, so no customer is forgotten",
    period: "2026 · Web app",
    summary: "A sales tool for small service businesses. Each business gets its own space for leads, deals, tasks and proposals, so the whole team can see where every customer stands.",
    problem: "Small sales teams keep leads in spreadsheets, social inboxes and email. Follow-ups slip between them, and so do the sales.",
    solution: "One board where you drag each deal along as it moves. New leads arrive on their own, and everyone can see who should follow up next.",
    keyFeatures: [
      "Sign up and get your own space, with a 14-day trial and a checklist to get started",
      "Drag-and-drop deals board with stages you can change",
      "New leads come in from your website form or Meta ads and are shared out across the team",
      "Admin, manager and agent roles, with invitations for the team",
      "Card payments and billing through Stripe",
      "Search across everything, and a history of who changed what"
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "NextAuth", "Stripe", "Framer Motion"],
    githubUrl: "https://github.com/TedKhalwale/Versaly-CRM",
    imageUrl: "/projects/versaly-crm.webp",
    screenshots: ["/projects/versaly-crm.webp", "/projects/versaly-crm-pipeline.webp", "/projects/versaly-crm-inbox.webp", "/projects/versaly-crm-why.webp"],
    liveUrl: "https://versalylabs-crm.vercel.app",
    measurableResults: [
      { label: "Deal stages to start with", value: "8" },
      { label: "Team roles", value: "3" },
      { label: "Free trial", value: "14 days, no card" }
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
    role: "Co-founder, Designer & Developer",
    company: "VersalyLabs",
    location: "Nairobi, Kenya",
    period: "2026 — Present",
    badge: "Current",
    description: "The software company I co-founded. It makes apps shaped around how one kind of business really runs: restaurants, laundries, local shops, dairy farms and sales teams.",
    achievements: [
      "Designed and built 20+ business systems, from a restaurant till and a laundry app to a sales tool and a local marketplace",
      "Piloting Versandry, a laundry app, with its first Nairobi shop, and running Dukaset, a marketplace that is live with its first pages",
      "Designed for how Kenyan businesses work: M-Pesa, SMS, small screens and weak internet",
      "Takes each product from the first sketch and brand to the finished app"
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
