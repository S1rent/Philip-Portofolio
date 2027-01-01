// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file only —
//  index.html / script.js render everything from it.
//  Source: CV - Philip 2026 + projects from the previous site.
// ─────────────────────────────────────────────────────────────

const profile = {
  name: "Philip Indra Prayitno",
  short: "Philip",
  role: "Full Stack & Product Engineer",
  location: "Jakarta, Indonesia",
  email: "philip.prayitno@gmail.com",
  avatar: "assets/avatar.webp",
  // Put your CV PDF in assets/ and set the path here to show the "CV" button, e.g. "assets/CV-Philip-Indra-Prayitno.pdf"
  cv: "assets/CV-Philip-Indra-Prayitno.pdf",
  available: true, // shows the "Open to new opportunities" badge in the hero
  rotating: ["AI agents", "web platforms", "mobile apps", "enterprise backends"],
  // first-person intro used by Design 3
  intro:
    "Six years shipping web, mobile and AI products for enterprise and government clients in Indonesia and Singapore. Right now I'm one of the key developers at Qlar.AI. I also take on freelance builds through my studio, Dziloconsult, and I own a crypto community, Crypto Retail Indonesia.",
  summary:
    "Full Stack & Product Engineer with 6+ years delivering enterprise web, mobile and AI applications for Indonesian and Singaporean government and enterprise clients. One of the key developers at Qlar.AI, where I build the Meta Agent, an assistant that builds and repairs AI agents through chat.",
  socials: [
    { label: "GitHub", url: "https://github.com/S1rent", icon: "github" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/philip-indra-prayitno-bb7646202", icon: "linkedin" },
    { label: "Instagram", url: "https://instagram.com/philipip_", icon: "instagram" },
  ],
  contactForm: "https://formsubmit.co/18c7f23505c4b9040ef90ae97bc8e960",
};

const stats = [
  { value: "6+", label: "years delivering web, mobile & AI products" },
  { value: "~90%", label: "lower AI cost per conversation, ~97% test pass rate" },
  { value: "3.91", label: "GPA, Computer Science (BINUS)" },
  { value: "IEEE", label: "published author & best presenter" },
];

const orgs = [
  { name: "eComindo", logo: "" },
  { name: "Qlar.AI", logo: "" },
  { name: "Traktor Nusantara", logo: "" },
  { name: "IFG DPLK", logo: "" },
  { name: "Inphosoft", logo: "assets/ic-inphosoft.jpg" },
  { name: "People's Association SG", logo: "assets/ic-grlpa.png" },
  { name: "BINUS IT Division", logo: "assets/ic-itdiv.jpg" },
];

const experience = [
  {
    company: "eComindo",
    logo: "",
    location: "Jakarta",
    period: "Nov 2024 – Present",
    roles: [
      {
        title: "Full Stack & Product Engineer — Qlar.AI",
        logo: "assets/logos/qlar.webp",
        period: "Sep 2025 – Present · Remote",
        points: [
          "Build the Meta Agent, a chat-based assistant that builds AI agents end to end (knowledge, channels, APIs, MCP servers, databases) and diagnoses faulty agents, testing fixes before applying them.",
          "Cut Meta Agent AI cost per conversation by about 90% while keeping a pass rate near 97% on a 105-case test suite.",
          "Strengthened AI security: server-verified confirmations for sensitive actions, encrypted single-use secret cards, pasted-credential filtering, and protection against malicious URLs and untrusted tool output.",
          "Built the email channel end to end, including an open-source Python gateway; led the WhatsApp connector (group chats, voice notes, media, self-hosting); hardened Instagram webhooks and delivery.",
          "Built Conversational Forms, Dynamic Tables (AI-generated tables, semantic search, backup & restore) and Public Documents (knowledge marketplace with AI reranking).",
          "Built an AI onboarding walkthrough covering 80 use cases, plus Playwright, xUnit and Vitest suites and production runbooks with rollback steps.",
        ],
      },
      {
        title: "Back End Developer — Traktor Nusantara",
        logo: "assets/logos/traknus.webp",
        period: "Feb 2025 – Aug 2025 · Remote",
        points: [
          "Engineered backend modules for internal enterprise applications with C#, .NET, CQRS and Hexagonal Architecture.",
          "Built a Document Evidence system for job approval workflows and executed an SAP-to-internal-system data migration.",
          "Integrated Firebase push notifications and expanded job forms and report generation.",
        ],
      },
      {
        title: "Front End Developer — IFG DPLK",
        logo: "assets/logos/ifg.webp",
        period: "Nov 2024 – Jan 2025",
        points: [
          "Pioneered frontend modules for IFG internal applications in TypeScript and Next.js.",
          "Implemented roles, privileges and user management, plus Audit Trail and Process Monitoring modules.",
        ],
      },
    ],
    stack: ["C# / .NET 8", "Next.js", "TypeScript", "Python", "Azure OpenAI", "MCP", "Cosmos DB", "PostgreSQL", "Redis", "SignalR", "Docker"],
  },
  {
    company: "Dziloconsult Indonesia",
    logo: "",
    location: "Jakarta · Freelance",
    period: "Apr 2026 – Present",
    roles: [
      {
        title: "Owner & Lead Developer",
        period: "Apr 2026 – Present",
        points: [
          "Deliver client projects end to end as a solo developer: requirements, architecture, UI/UX, development, demos and support.",
          "Built Crypto Retail Indonesia (cryptoretail.id), MKD Families, the Tellme operations platform, and corporate websites for PT Bina Mitra Sukses Abadi and FinishYourTask ID.",
        ],
      },
    ],
    stack: ["Next.js", "React", "React Native", "TypeScript", "Firebase", "SEO"],
  },
  {
    company: "Crypto Retail Indonesia",
    logo: "assets/logos/cri.webp",
    location: "Jakarta",
    period: "Jun 2025 – Present",
    roles: [
      {
        title: "Owner",
        period: "Jun 2025 – Present",
        points: [
          "Own and run a private, paid crypto community with courses, research reports, trade ideas and live sessions for members.",
          "Built and operate its platform, cryptoretail.id, end to end: Next.js member area, NestJS API on PostgreSQL, and the market tools members use.",
        ],
      },
    ],
    stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "Redis"],
  },
  {
    company: "Inphosoft",
    logo: "assets/logos/inphosoft.webp",
    location: "Singapore · Hybrid",
    period: "Sep 2023 – Nov 2024",
    roles: [
      {
        title: "Fullstack Programmer Analyst — GRL@PA",
        period: "Sep 2023 – Nov 2024",
        points: [
          "Delivered modules for a Singapore government grassroots leadership platform spanning web and hybrid iOS/Android apps.",
          "Developed the Ministry of Education P1 Registration System and the Grassroots Registration System.",
          "Built Resource Library, Training Award, Training Courses, Integrated Controls Management and Notification Center modules.",
          "Implemented force update and jailbreak detection, fixed memory leaks, and drove security hardening that let the system pass penetration testing.",
          "Authored unit and end-to-end test suites with Jest, Cypress and MSW.",
        ],
      },
    ],
    stack: ["React", "React Native", "TypeScript", "Redux", "Jest", "Cypress", "MSW"],
  },
  {
    company: "Bina Nusantara IT Division",
    logo: "assets/logos/itdiv.webp",
    location: "Jakarta · Hybrid",
    period: "Mar 2020 – Aug 2023",
    roles: [
      {
        title: "Programmer",
        period: "Promoted from Associate Member (2020) and Junior Programmer (2021)",
        points: [
          "Developed frontend and backend modules for BINUSMAYA Web/Mobile and BINUS Mobile for Student, Lecturer and Parent, serving a university-wide user base.",
          "Built the API Gateway for OTP vendor integration plus the OTP module and back-office tool; delivered APIs for BINUS x blu by BCA, Live Chat, Exam Pass, Group Set and Assessment.",
          "Developed an Offline Mode for BINUSMAYA Mobile validated with smoke and load testing; tuned API performance and pub/sub services.",
          "Implemented Microsoft Azure AD authentication and delivered On-site Learning, On-site Entrypass and BINUSIAN Tracker (contact tracing) during the pandemic.",
        ],
      },
    ],
    stack: ["React", "React Native", "Swift", "C#", "ASP.NET", "Azure Functions", "Cosmos DB"],
  },
];

// category: ai | web | mobile | backend
// screens: web pages shown in the 3D wall. `shot` is a local screenshot made by
// tools/take-screenshots.ps1; if it's missing, a live preview is used instead.
const projects = [
  {
    id: "qlar",
    title: "Qlar AI — AI Agent Platform",
    org: "eComindo · Oct 2025 – Present",
    category: ["ai", "web", "backend"],
    featured: true,
    status: "Live",
    icon: "",
    summary:
      "A platform where users create and customise their own AI agents. I'm one of its key developers: I build the Meta Agent, which builds and repairs agents through chat, and several core plugins.",
    highlights: [
      "Meta Agent: builds agents end to end (knowledge, channels, APIs, MCP servers, databases) and diagnoses broken ones",
      "~90% lower AI cost per conversation at a ~97% pass rate on a 105-case test suite",
      "AI security: server-verified confirmations, encrypted single-use secrets, credential filtering, untrusted-output guards",
      "Email, WhatsApp and Instagram channels; Conversational Forms, Dynamic Tables and Public Documents plugins",
    ],
    stack: [".NET 8", "Next.js", "TypeScript", "Python", "Azure OpenAI", "MCP", "Cosmos DB", "Redis"],
    links: [{ label: "Visit qlar.ai", url: "https://qlar.ai" }, { label: "See the plug-ins", url: "https://qlar.ai/en/plugins/" }],
    screens: [
      { label: "qlar.ai", url: "https://qlar.ai", shot: "assets/shots/qlar.jpg" },
      { label: "Built-in plug-ins (Chat Form, Dynamic Table, Public Documents)", url: "https://qlar.ai/en/plugins/", shot: "assets/shots/qlar-plugins.jpg", manual: true },
      { label: "Platform", url: "https://qlar.ai/en/platform/", shot: "assets/shots/qlar-platform.jpg", manual: true },
      { label: "Features", url: "https://qlar.ai/en/features/", shot: "assets/shots/qlar-features.jpg", manual: true },
    ],
  },
  {
    id: "cri",
    title: "Crypto Retail Indonesia",
    org: "My own community · Jun 2025 – Present",
    category: ["web"],
    featured: true,
    status: "Live",
    icon: "",
    summary:
      "Members-only crypto learning platform: structured courses, research reports, trade ideas and a set of market tools, behind paid memberships. I built it end to end, from the NestJS API to the Next.js member area.",
    highlights: [
      "Turborepo monorepo: Next.js 15 web app and NestJS API on Prisma and PostgreSQL, with Redis rate limiting",
      "Member area with courses, research reports, trade ideas, live sessions and a trading journal",
      "Market tools: DCA, position-sizing, leverage and risk-reward calculators, liquidation heatmap, ETF and whale trackers",
      "Security first: refresh-token sessions, per-request CSP nonces and encrypted member data",
    ],
    stack: ["Next.js 15", "NestJS", "TypeScript", "Prisma", "PostgreSQL", "Redis", "Turborepo"],
    links: [{ label: "Visit site", url: "https://cryptoretail.id" }],
    // Screenshots taken from a local run of the source (the live site sits behind Cloudflare).
    screens: [
      { label: "Landing page", url: "https://cryptoretail.id", shot: "assets/shots/cri.jpg", manual: true },
      { label: "Why CRI: product previews", url: "https://cryptoretail.id/#why", shot: "assets/shots/cri-why.jpg", manual: true },
      { label: "Learning roadmap", url: "https://cryptoretail.id/#materi", shot: "assets/shots/cri-roadmap.jpg", manual: true },
      { label: "Membership plans", url: "https://cryptoretail.id/#pricing", shot: "assets/shots/cri-pricing.jpg", manual: true },
      { label: "Track record chart", url: "https://cryptoretail.id/#track-record", shot: "assets/shots/cri-track.jpg", manual: true },
      { label: "Member sign-in", url: "https://cryptoretail.id/login", shot: "assets/shots/cri-login.jpg", manual: true },
    ],
  },
  {
    id: "binamitra",
    title: "PT Bina Mitra Sukses Abadi",
    org: "Dziloconsult Indonesia · Mar 2026 – Present",
    category: ["web"],
    featured: true,
    status: "Live",
    icon: "",
    summary: "Company profile site for a heavy-equipment rental firm, showcasing services, fleet and capabilities with a focus on performance and SEO.",
    highlights: [
      "Responsive, SEO-optimised Next.js site with GSAP scroll animations",
      "Services, work process, client list and a project portfolio with photo and video case studies",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "GSAP", "Sass", "SEO"],
    links: [{ label: "Visit site", url: "https://binamitra.co" }],
    screens: [
      { label: "Home", url: "https://binamitra.co", shot: "assets/shots/binamitra.jpg", manual: true },
      { label: "About the company", url: "https://binamitra.co", shot: "assets/shots/binamitra-about.jpg", manual: true },
      { label: "Rental services", url: "https://binamitra.co/services", shot: "assets/shots/binamitra-services.jpg", manual: true },
      { label: "How we work", url: "https://binamitra.co", shot: "assets/shots/binamitra-flow.jpg", manual: true },
      { label: "Completed projects", url: "https://binamitra.co", shot: "assets/shots/binamitra-portfolio.jpg", manual: true },
      { label: "Projects page", url: "https://binamitra.co/portfolio", shot: "assets/shots/binamitra-projects.jpg", manual: true },
    ],
  },
  {
    id: "fyt",
    title: "FinishYourTask ID",
    org: "Dziloconsult Indonesia · Apr 2026 – Present",
    category: ["web"],
    featured: true,
    status: "Live",
    icon: "",
    summary: "Company profile website for a national academic consulting service, turning its offerings into a structured digital presence that builds client trust.",
    highlights: [
      "UI design and React implementation, from home page to blog, careers, FAQ and testimonials",
      "SEO-optimised structure with WhatsApp-first consultation calls to action",
    ],
    stack: ["React 18", "Vite", "React Router", "UI Design", "SEO"],
    links: [{ label: "Visit site", url: "https://finishyourtaskid.com" }],
    screens: [
      { label: "Home", url: "https://finishyourtaskid.com", shot: "assets/shots/fyt.jpg", manual: true },
      { label: "Services", url: "https://finishyourtaskid.com", shot: "assets/shots/fyt-services.jpg", manual: true },
      { label: "Why choose us", url: "https://finishyourtaskid.com", shot: "assets/shots/fyt-why.jpg", manual: true },
      { label: "Blog", url: "https://finishyourtaskid.com", shot: "assets/shots/fyt-blog.jpg", manual: true },
    ],
  },
  {
    id: "binus-suite",
    title: "BINUSMAYA & BINUS Mobile Suite",
    org: "Bina Nusantara IT Division · Mar 2020 – Aug 2023",
    category: ["mobile", "backend"],
    featured: true,
    status: "Live",
    icon: "assets/ic-bimay.png",
    summary:
      "Learning management apps for BINUS University students, lecturers and parents, published on the App Store and Google Play.",
    highlights: [
      "Modules across all four products: schedule, attendance, assessment, thesis and offline mode",
      "API Gateway for OTP vendor integration and APIs for BINUS x blu by BCA, Live Chat and Exam Pass",
      "Azure AD authentication and pandemic-era On-site Learning, Entrypass and contact-tracing modules",
    ],
    stack: ["Swift", "React Native", "C#", "ASP.NET", "Azure Functions", "Cosmos DB"],
    links: [
      { label: "BINUSMAYA", url: "https://apps.apple.com/id/app/binusmaya/id1499309793?l=id" },
      { label: "BINUS Mobile Lecturer", url: "https://apps.apple.com/id/app/binus-mobile-for-lecturer/id1442060377?l=id" },
      { label: "BINUS Mobile Parent", url: "https://apps.apple.com/id/app/binus-mobile-for-parent/id1524738118" },
    ],
    screens: [
      { label: "BINUSMAYA — App Store", url: "https://apps.apple.com/id/app/binusmaya/id1499309793", shot: "assets/shots/binusmaya.jpg" },
      { label: "BINUS Mobile for Lecturer", url: "https://apps.apple.com/id/app/binus-mobile-for-lecturer/id1442060377", shot: "assets/shots/binus-lecturer.jpg" },
      { label: "BINUS Mobile for Parent", url: "https://apps.apple.com/id/app/binus-mobile-for-parent/id1524738118", shot: "assets/shots/binus-parent.jpg" },
    ],
  },
  {
    id: "traknus",
    title: "Traktor Nusantara Internal Application",
    org: "eComindo · Dec 2024 – Present",
    category: ["backend", "web"],
    featured: true,
    status: "Enterprise",
    icon: "",
    summary:
      "Enterprise operations platform for heavy-equipment field services: job workflows, document-evidence approval, SAP data migration and report generation.",
    highlights: [
      "Backend modules with C#, .NET, CQRS and Hexagonal Architecture",
      "Document Evidence system for job approvals and SAP-to-internal data migration",
      "Firebase push notifications for real-time communication",
    ],
    stack: ["C#", ".NET", "CQRS", "PostgreSQL", "Firebase", "Azure"],
    links: [{ label: "trs.traknus.co.id", url: "https://trs.traknus.co.id" }],
    screens: [{ label: "trs.traknus.co.id", url: "https://trs.traknus.co.id", shot: "assets/shots/traknus.jpg" }],
  },
  {
    id: "grlpa",
    title: "GRL@PA — Singapore People's Association",
    org: "Inphosoft · Sep 2023 – Nov 2024",
    category: ["web", "mobile"],
    status: "Government",
    icon: "assets/ic-grlpa.png",
    summary:
      "Singapore government grassroots leadership system spanning an admin portal, a user portal and a cross-platform iOS/Android app.",
    highlights: [
      "MOE P1 Registration System and Grassroots Registration System",
      "Training, Resource Library, Integrated Controls Management and Notification Center modules",
      "Force update, jailbreak detection and security hardening that passed penetration testing",
      "Unit and E2E coverage with Jest, Cypress and MSW",
    ],
    stack: ["React", "React Native", "TypeScript", "Redux", "SASS", "Jest", "Cypress"],
    links: [],
    screens: [],
  },
  {
    id: "ifg",
    title: "IFG DPLK Pension Platform",
    org: "eComindo · Nov 2024 – Present",
    category: ["web"],
    status: "Enterprise",
    icon: "",
    summary: "Internal pension-fund administration platform with role-based access control, audit trail and process monitoring.",
    highlights: ["Roles, privileges and user management", "Audit Trail and Process Monitoring modules"],
    stack: ["Next.js", "React", "TypeScript"],
    links: [],
    screens: [],
  },
  {
    id: "tellme",
    title: "Tellme — Internal Operations Platform",
    org: "Dziloconsult Indonesia · 2026",
    category: ["web", "backend"],
    status: "Client",
    icon: "",
    summary: "Internal app for stock management, employee alerting, finance tracking and notification workflows, including marketplace API integrations.",
    highlights: ["Marketplace API integrations", "Alerting and notification workflows"],
    stack: ["Web", "API integration"],
    links: [],
    screens: [],
  },
  {
    id: "mkd",
    title: "MKD Families",
    org: "Dziloconsult Indonesia · 2026",
    category: ["mobile"],
    status: "Client",
    icon: "assets/ic-mkd.png",
    summary: "Cross-platform church management app with QR-code member attendance and reports exported to Excel.",
    highlights: ["Firebase SDK-based data integration", "QR-code attendance and Excel reports"],
    stack: ["React Native", "TypeScript", "Firebase"],
    links: [],
    screens: [],
  },
  {
    id: "robodoc",
    title: "Robodoc — Health Chatbot (IEEE paper)",
    org: "Research · ICCSAI 2021",
    category: ["ai", "mobile"],
    status: "Published",
    icon: "assets/ic-robodoc.jpg",
    summary: "A chatbot that predicts likely diseases from symptoms and suggests treatment. Published by IEEE and awarded Best Presenter.",
    highlights: ["Natural-language symptom intake and disease prediction", "Built as an iOS app in Swift"],
    stack: ["NLP", "Swift", "Research"],
    links: [{ label: "Read paper", url: "https://ieeexplore.ieee.org/document/9609784" }],
    screens: [],
  },
  {
    id: "beesama",
    title: "Beesama",
    org: "Freelance · BINUSMAYA sub-app ideation",
    category: ["backend"],
    status: "Freelance",
    icon: "assets/ic-beesama.jpg",
    summary: "A BINUSMAYA sub-application concept for connecting BINUS students. Built the backend.",
    highlights: ["Backend services and data model"],
    stack: ["C#", ".NET", "Cosmos DB"],
    links: [],
    screens: [],
  },
  {
    id: "excel-erp",
    title: "Excel Simple ERP",
    org: "Client project",
    category: ["backend"],
    status: "Client",
    icon: "assets/ic-general-project.png",
    summary: "Interim ERP tool in Excel VBA that ran a client's operations until a full system was in place.",
    highlights: ["Automated workflows and reports in VBA"],
    stack: ["Excel VBA"],
    links: [],
    screens: [],
  },
  {
    id: "neo-bookshelf",
    title: "Neo Bookshelf",
    org: "Dicoding front-end certification",
    category: ["web"],
    status: "Live",
    practice: true,
    icon: "assets/ic-neo.png",
    summary: "Bookshelf app to add, search and move books between shelves, persisted in the browser's local storage.",
    highlights: ["CRUD with Web Storage", "Search and shelf management"],
    stack: ["HTML", "CSS", "JavaScript"],
    links: [{ label: "Visit site", url: "https://neobookshelfbyphilip.netlify.app/" }],
    screens: [{ label: "neobookshelfbyphilip.netlify.app", url: "https://neobookshelfbyphilip.netlify.app/", shot: "assets/shots/neo-bookshelf.jpg" }],
  },
  {
    id: "frawlsalla",
    title: "Frawlsalla",
    org: "Human-Computer Interaction course",
    category: ["web"],
    status: "Live",
    practice: true,
    icon: "assets/ic-frawlsalla.png",
    summary: "Fan website for the game Brawlhalla, built as my final project for Human-Computer Interaction.",
    highlights: ["Hand-built responsive layout and interactions"],
    stack: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "Visit site", url: "https://frawlsallabypfr.netlify.app/index.html" },
      { label: "Code", url: "https://github.com/S1rent/Frawlsalla" },
    ],
    screens: [{ label: "frawlsallabypfr.netlify.app", url: "https://frawlsallabypfr.netlify.app/index.html", shot: "assets/shots/frawlsalla.jpg" }],
  },
  {
    id: "noir",
    title: "NO!R",
    org: "Dicoding web certification",
    category: ["web"],
    status: "Live",
    practice: true,
    icon: "assets/ic-noir.png",
    summary: "Static fashion catalogue website, built for my Dicoding web-fundamentals certification.",
    highlights: ["Responsive catalogue layout"],
    stack: ["HTML", "CSS", "JavaScript"],
    links: [{ label: "Visit site", url: "https://noirbyphilip.netlify.app/" }],
    screens: [{ label: "noirbyphilip.netlify.app", url: "https://noirbyphilip.netlify.app/", shot: "assets/shots/noir.jpg" }],
  },
  {
    id: "gg-gaming",
    title: "GG Gaming",
    org: "Dicoding iOS Expert certification",
    category: ["mobile"],
    status: "Open source",
    practice: true,
    icon: "assets/ic-gg.jpg",
    summary: "iOS game catalogue app with remote API data and offline favourites.",
    highlights: ["Reactive architecture with RxSwift", "Persistence with Core Data"],
    stack: ["Swift", "RxSwift", "Moya", "Core Data"],
    links: [{ label: "Code", url: "https://github.com/S1rent/GGGaming" }],
    screens: [{ label: "github.com/S1rent/GGGaming", url: "https://github.com/S1rent/GGGaming", shot: "assets/shots/gg-gaming.jpg" }],
  },
  {
    id: "laperrr",
    title: "Laperrr",
    org: "Dicoding iOS certification",
    category: ["mobile"],
    status: "Open source",
    practice: true,
    icon: "assets/ic-laper.jpg",
    summary: "iOS restaurant discovery app consuming a REST API.",
    highlights: ["Reactive networking with RxSwift and Moya"],
    stack: ["Swift", "RxSwift", "Moya"],
    links: [{ label: "Code", url: "https://github.com/S1rent/Laperrr/tree/develop/Laperrr" }],
    screens: [{ label: "github.com/S1rent/Laperrr", url: "https://github.com/S1rent/Laperrr", shot: "assets/shots/laperrr.jpg" }],
  },
  {
    id: "moviedb",
    title: "MovieDB",
    org: "Self-improvement",
    category: ["mobile"],
    status: "Practice",
    practice: true,
    icon: "assets/ic-movie-db.jpg",
    summary: "iOS movie browser built to practise reactive networking.",
    highlights: [],
    stack: ["Swift", "RxSwift", "Moya"],
    links: [],
    screens: [],
  },
  {
    id: "tokopedia-clone",
    title: "Tokopedia Cheap Copy",
    org: "Self-improvement",
    category: ["mobile"],
    status: "Practice",
    practice: true,
    icon: "assets/ic-tokopedia.jpg",
    summary: "iOS e-commerce app recreating Tokopedia's core screens.",
    highlights: [],
    stack: ["Swift", "RxSwift", "Moya"],
    links: [],
    screens: [],
  },
];

const skills = [
  { group: "AI-native delivery", items: ["AI-assisted SDLC, from spec to review", "Spec-Driven Development (GitHub Spec Kit)", "Software design docs & implementation plans", "Prompt engineering", "Context engineering (CLAUDE.md, memory banks, conventions)", "Agent harnesses & eval suites", "Claude Code", "GitHub Copilot (GH-300 certified)"] },
  { group: "Generative AI", items: ["AI agents", "Model Context Protocol (MCP)", "Azure OpenAI", "Tool calling & structured output", "LLM evaluation & cost optimisation", "AI security", "Semantic search"] },
  { group: "Backend & Architecture", items: [".NET 8 / ASP.NET", "Node.js", "Laravel", "REST APIs", "API Gateway", "CQRS", "Hexagonal Architecture", "Microservices"] },
  { group: "Frontend & Mobile", items: ["React", "Next.js", "React Native", "Vue.js", "Redux / RTK", "iOS (Swift, RxSwift)", "Android (Kotlin, Java)", "MVVM", "UI/UX"] },
  { group: "Cloud & Data", items: ["Azure (Functions, AD, OpenAI)", "Cosmos DB", "PostgreSQL", "SQL Server", "Redis", "Firebase", "SignalR", "Docker", "SAP migration"] },
  { group: "Testing & Practices", items: ["Jest", "Vitest", "xUnit", "Cypress", "Playwright", "MSW", "Load & smoke testing", "CI/CD", "Code review", "Agile"] },
  { group: "Languages", items: ["TypeScript", "JavaScript", "C#", "Python", "Swift", "Kotlin", "Java", "PHP", "SQL", "HTML", "CSS / SASS"] },
];

const education = [
  {
    school: "BINUS University",
    logo: "assets/ic-binus.jpg",
    period: "Sep 2019 – Jul 2023",
    degree: "Bachelor of Computer Science",
    detail: "Major in Computer Science, minor in Software Engineering.",
    badge: "GPA 3.91 / 4.00",
  },
];

const proCerts = [
  { title: "GitHub Copilot Professional (GH-300)", issuer: "Microsoft & GitHub", date: "May 2026", note: "Score 890 · valid to May 2028", url: "https://learn.microsoft.com/en-us/users/philipindraprayitno-2756/credentials/certification/github-copilot?tab=credentials-tab" },
  { title: "Meta Front-End Developer Professional Certificate", issuer: "Meta", date: "Sep 2025" },
  { title: "Microsoft Certified: Azure Fundamentals (AZ-900)", issuer: "Microsoft", date: "Jun 2025", note: "Score 810", url: "https://learn.microsoft.com/en-us/users/philipindraprayitno-2756/credentials/certification/azure-fundamentals?tab=credentials-tab" },
  { title: "React Intermediate Developer", issuer: "IDCamp · Indosat Ooredoo Hutchison", date: "Mar 2025" },
];

const highlights = [
  { icon: "📄", title: "IEEE publication", text: "Health Chatbot Using NLP for Disease Prediction and Treatment, presented at ICCSAI 2021.", url: "https://ieeexplore.ieee.org/document/9609784" },
  { icon: "🏆", title: "Best Presenter", text: "Room 12, ICCSAI 2021 international conference." },
  { icon: "🧮", title: "ICPC INC 2020", text: "Ranked 83rd of 700+ participants in the ICPC Indonesia National Contest." },
  { icon: "💯", title: "Perfect score", text: "Mathematics, national examination 2019." },
];

const community = [
  { title: "Facilitator — GitHub Universe 2025 Recap Jakarta", org: "GitHub · Dec 2025", text: "Co-facilitated advanced GitHub Copilot workshops at Indonesia's first GitHub Universe Recap, with eComindo and Microsoft." },
  { title: "Youth Lead — KPI Pondok Daud", org: "Oct 2019 – Present", text: "Lead and mentor the youth community; build and maintain the Kehilat Pemulihan Indonesia iOS/Android app and an internal Bible app." },
  { title: "Mobile Programming Instructor", org: "BINUS IT Division · Jan 2022", text: "Delivered mobile development training to university staff and students." },
  { title: "HTML, CSS & JavaScript Trainer", org: "BINUS IT Division · Oct 2021", text: "Trained participants in core web development fundamentals." },
];

// kind: award | teaching | course
const certificates = [
  { title: "GitHub Copilot (GH-300)", issuer: "Microsoft · GitHub", date: "May 2026", img: "assets/certs/gh-300.webp", kind: "certification", url: "https://learn.microsoft.com/en-us/users/philipindraprayitno-2756/credentials/certification/github-copilot?tab=credentials-tab" },
  { title: "Advanced React", issuer: "Meta · Coursera", date: "Sep 2025", img: "assets/certs/meta-advanced-react.webp", kind: "course", url: "https://coursera.org/verify/M83WSOGU06N8" },
  { title: "Microsoft Certified: Azure Fundamentals (AZ-900)", issuer: "Microsoft", date: "Jun 2025", img: "assets/certs/az-900.webp", kind: "certification", url: "https://learn.microsoft.com/en-us/users/philipindraprayitno-2756/credentials/certification/azure-fundamentals?tab=credentials-tab" },
  { title: "Best Presenter — ICCSAI 2021", issuer: "ICCSAI · IEEE", date: "Oct 2021", img: "assets/certs/bp-12.webp", kind: "award" },
  { title: "Author — ICCSAI 2021", issuer: "ICCSAI · IEEE", date: "Oct 2021", img: "assets/certs/iccsai.webp", kind: "award" },
  { title: "Perfect Score: Mathematics UNBK", issuer: "SMA Santo Yakobus", date: "May 2019", img: "assets/certs/pf-score.webp", kind: "award" },
  { title: "Instructor — Mobile Programming", issuer: "BINUS BCL&D", date: "Jan 2022", img: "assets/certs/mobile-trainner.webp", kind: "teaching" },
  { title: "Trainer — HTML, CSS & JavaScript", issuer: "BINUS IT Division", date: "Oct 2021", img: "assets/certs/web-trainner.webp", kind: "teaching" },
  { title: "React Native Developer", issuer: "BINUS BCL&D", date: "Oct 2021", img: "assets/certs/rn-binus.webp", kind: "course" },
  { title: "Associate Member Program", issuer: "BINUS IT Division", date: "2020 – 2021", img: "assets/certs/itdiv-am.webp", kind: "course" },
  { title: "Menjadi iOS Developer Expert", issuer: "Dicoding", date: "Apr 2021", img: "assets/certs/ios-expert.webp", kind: "course" },
  { title: "Belajar Fundamental Aplikasi iOS", issuer: "Dicoding", date: "Mar 2021", img: "assets/certs/ios-bfaa.webp", kind: "course" },
  { title: "Belajar Membuat Aplikasi iOS untuk Pemula", issuer: "Dicoding", date: "Mar 2021", img: "assets/certs/ios-p.webp", kind: "course" },
  { title: "Belajar Fundamental Aplikasi Android", issuer: "Dicoding", date: "Sep 2021", img: "assets/certs/andro-bfaa.webp", kind: "course" },
  { title: "Belajar Membuat Aplikasi Android untuk Pemula", issuer: "Dicoding", date: "May 2021", img: "assets/certs/andro-p.webp", kind: "course" },
  { title: "Belajar Membuat Aplikasi Web dengan React", issuer: "Dicoding", date: "Aug 2022", img: "assets/certs/web-react-basic.webp", kind: "course" },
  { title: "Belajar Membuat Front-End Web untuk Pemula", issuer: "Dicoding", date: "Jul 2022", img: "assets/certs/web-fe.webp", kind: "course" },
  { title: "Belajar Dasar Pemrograman Web", issuer: "Dicoding", date: "Jun 2022", img: "assets/certs/web-p.webp", kind: "course" },
  { title: "Belajar Dasar Pemrograman JavaScript", issuer: "Dicoding", date: "Jun 2022", img: "assets/certs/js-lan.webp", kind: "course" },
  { title: "Memulai Pemrograman Dengan Swift", issuer: "Dicoding", date: "Mar 2021", img: "assets/certs/swift-lan.webp", kind: "course" },
  { title: "Memulai Pemrograman Dengan Kotlin", issuer: "Dicoding", date: "May 2021", img: "assets/certs/kotlin-lan.webp", kind: "course" },
];

// expose to script.js (plain <script> tags, so index.html also works when opened directly from disk)
window.PORTFOLIO = { profile, stats, orgs, experience, projects, skills, education, proCerts, highlights, community, certificates };
