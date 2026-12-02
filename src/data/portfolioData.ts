import {
  UserProfile,
  ExperienceItem,
  SkillCategory,
  Project,
  SideProject,
  CertificateItem,
  SocialLink,
  GalleryItem,
} from "@/types";

// All content below mirrors "Omprakash_Dwivedi_AI_Developer_Resume.pdf".

export const USER_PROFILE: UserProfile = {
  name: "Omprakash Dwivedi",
  firstName: "Omprakash",
  title: "AI Developer",
  roles: [
    "AI Developer",
    "Generative AI & LLM Applications",
    "Python · FastAPI · AWS",
    "Accounting Automation",
    "Sales Forecasting",
  ],
  headline: "I build AI-powered products that automate accounting, taxation & sales planning.",
  tagline:
    "AI Developer | Generative AI & LLM Applications | Python · FastAPI · AWS | Accounting Automation & Sales Forecasting",
  summary: [
    "AI Developer at Finbook Advisors LLP, a Chartered Accountancy firm in Indore, building AI-powered products that automate accounting, taxation, data synchronisation and sales-planning workflows.",
    "Hands-on across the full product lifecycle: developing a multi-tenant AI accounting SaaS on FastAPI, Next.js and MongoDB; shipping a Windows desktop connector for TallyPrime; and deploying, securing and operating production services on AWS EC2.",
    "Experienced in LLM integration, prompt engineering and structured JSON outputs — with a strong bias for translating ambiguous business requirements into reliable, scalable and measurable software.",
  ],
  currentRole: {
    title: "AI Developer",
    company: "Finbook Advisors LLP",
    since: "Nov 2026",
  },
  education: {
    degree: "Bachelor of Technology",
    field: "Computer Science Engineering (AI & ML)",
    institution: "Baderia Global Institute of Engineering and Management, Jabalpur",
    period: "2022 – 2026",
    score: "CGPA 7.5",
  },
  location: "Indore, India",
  email: "dwivediomprakash450@gmail.com",
  phone: "+91 9993330294",
  github: "https://github.com/omdwivedi45",
  linkedin: "https://www.linkedin.com/in/omprakashdwivedi45/",
  portfolio: "https://portfolio-omprakash-dwivedi.vercel.app/",
  avatarUrl: "/assets/suit-photo.jpg",
  resumeUrl: "/assets/Omprakash_Dwivedi_AI_Developer_Resume.pdf",
  resumeFileName: "Omprakash_Dwivedi_AI_Developer_Resume.pdf",
  metrics: [
    {
      value: 96,
      prefix: "~",
      suffix: "%",
      label: "Forecast accuracy",
      detail: "Company-level, on five unseen months",
    },
    {
      value: 140,
      suffix: "+",
      label: "Automated tests",
      detail: "pytest cases guarding the accounting engine",
    },
    {
      value: 13000,
      suffix: "+",
      label: "Forecast lines",
      detail: "Customer × item × month granularity",
    },
    {
      value: 700,
      suffix: "+",
      label: "Distributors",
      detail: "Served by the ₹160+ Cr FMCG forecasting app",
    },
  ],
  focusAreas: [
    {
      title: "LLM Applications",
      description: "LangChain & LangGraph workflows, Gemini API, structured JSON outputs, document parsing.",
      icon: "BrainCircuit",
    },
    {
      title: "Production Backends",
      description: "FastAPI, async Python, Redis/ARQ workers, JWT auth and multi-tenant MongoDB.",
      icon: "Server",
    },
    {
      title: "Cloud & DevOps",
      description: "AWS EC2 (Graviton), Nginx, SSL, systemd and zero-downtime Cloudflare cutovers.",
      icon: "Cloud",
    },
    {
      title: "Accounting Domain",
      description: "Double-entry bookkeeping, GST & TDS, TallyPrime integration and demand forecasting.",
      icon: "Calculator",
    },
  ],
};

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "GitHub", url: USER_PROFILE.github, icon: "Github" },
  { name: "LinkedIn", url: USER_PROFILE.linkedin, icon: "Linkedin" },
  { name: "Email", url: `mailto:${USER_PROFILE.email}`, icon: "Mail" },
  { name: "Phone", url: "tel:+919993330294", icon: "Phone" },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-finbook",
    role: "AI Developer",
    company: "Finbook Advisors LLP",
    location: "Indore",
    period: "November 2026 – Present",
    isCurrent: true,
    summary:
      "Building the Arthvik.ai product suite for a Chartered Accountancy firm — AI accounting, sales forecasting and TallyPrime data synchronisation.",
    achievements: [
      "Design, develop and integrate AI-powered features and automation tools into the firm's Arthvik.ai product suite, spanning AI accounting, sales forecasting and TallyPrime data synchronisation, all unified under a shared IAM and a database-per-tenant MongoDB design.",
      "Spearheaded the production migration of two live services (data-ingest API and forecasting API) to a new AWS EC2 environment with a zero-downtime Cloudflare DNS cutover, configuring Nginx, SSL, systemd services, MongoDB 8 with authentication and SSH-tunnelled database administration.",
      "Own end-to-end delivery, from requirement analysis with CA partners to tested, version-controlled and deployed code, leveraging AI-assisted software development (Claude Code) to accelerate iteration.",
    ],
    skills: ["FastAPI", "LangChain", "LangGraph", "MongoDB", "AWS EC2", "Nginx", "Cloudflare", "Claude Code"],
  },
  {
    id: "exp-mittsure",
    role: "Relationship Manager",
    company: "Mittsure Technologies",
    location: "Jaipur",
    period: "October 2025 – January 2026",
    summary:
      "Managed high-value stakeholder relationships and turned client needs into actionable roadmaps.",
    achievements: [
      "Orchestrated high-value stakeholder relationships and engineered performance-tracking metrics that drove data-backed strategic business decisions.",
      "Synthesised complex client requirements into actionable development roadmaps, sharpening cross-functional communication and accelerating problem resolution.",
    ],
    skills: ["Stakeholder Management", "Performance Metrics", "Requirement Analysis", "Roadmapping"],
    image: "/assets/mittsure-photo.png",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "genai",
    title: "Generative AI & LLMs",
    icon: "BrainCircuit",
    skills: [
      "LangChain",
      "LLM Application Development",
      "Google Gemini API",
      "LangGraph (Stateful AI Workflows)",
      "Embeddings & Semantic Similarity",
      "Sentence-Transformers",
      "Structured JSON Outputs (Pydantic, JSON Schema)",
      "Advanced Prompt Engineering",
      "Text Chunking",
      "LLM-Assisted Document Parsing",
      "AI-Assisted Development (Claude Code)",
    ],
  },
  {
    id: "backend",
    title: "Programming & Backend",
    icon: "Server",
    skills: [
      "Python (Pandas, NumPy, AsyncIO)",
      "FastAPI",
      "Pydantic",
      "RESTful API Design",
      "Server-Sent Events (SSE)",
      "JWT Authentication",
      "Redis",
      "ARQ Background Workers",
      "pytest",
      "OOP",
      "TypeScript",
    ],
  },
  {
    id: "data",
    title: "Databases & Data Engineering",
    icon: "Database",
    skills: [
      "Multi-Tenant MongoDB",
      "Aggregation Pipelines",
      "Motor",
      "Advanced SQL (CTEs, Window Functions)",
      "SQLite",
      "ETL Pipelines",
      "Power BI",
      "Advanced Excel",
    ],
  },
  {
    id: "cloud",
    title: "Cloud, DevOps & Security",
    icon: "Cloud",
    skills: [
      "AWS EC2 (ARM / Graviton)",
      "Linux (Amazon Linux 2023)",
      "Nginx Reverse Proxy",
      "Let's Encrypt SSL",
      "systemd",
      "Cloudflare DNS",
      "Vercel",
      "Git / GitHub",
      "SSH Tunneling",
      "Zero-Downtime Deployments",
    ],
  },
  {
    id: "frontend",
    title: "Frontend & Desktop",
    icon: "MonitorSmartphone",
    skills: [
      "Next.js 15",
      "React (Vite)",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "TanStack Query",
      "Recharts",
      "PySide6 (Qt)",
      "PyInstaller",
      "Inno Setup",
    ],
  },
  {
    id: "accounting",
    title: "Accounting Domain",
    icon: "Calculator",
    skills: [
      "Double-Entry Bookkeeping",
      "TallyPrime Integration (XML/HTTP)",
      "GST & TDS",
      "Invoicing & Billing",
      "Inventory",
      "Receivables & Collections",
      "Demand Forecasting",
    ],
  },
];

export const TECH_MARQUEE: string[] = [
  "Python",
  "FastAPI",
  "LangChain",
  "LangGraph",
  "Gemini API",
  "Pydantic",
  "MongoDB",
  "Redis",
  "AWS EC2",
  "Nginx",
  "Cloudflare",
  "Next.js 15",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "PySide6",
  "TallyPrime",
  "pytest",
  "SQL",
  "Power BI",
];

export const PROJECTS: Project[] = [
  {
    id: "arthvik-ai",
    index: "01",
    title: "Arthvik AI",
    subtitle: "Accounting & Tax Automation Platform",
    category: "Multi-Tenant AI SaaS",
    icon: "Calculator",
    accent: "violet",
    problem:
      "CA firms manage books for dozens of client companies across Tally and spreadsheets, making GST, TDS, inventory and compliance work slow, error-prone and hard to scale.",
    execution:
      "Building a multi-tenant cloud accounting SaaS with a double-entry voucher engine, invoicing, bill-wise settlement, Day Book with Excel-style column filters, per-company feature toggles (GST, TDS, inventory) and a partner portal for client assignments, KYC review, compliance tracking and reporting. Enforces tenant isolation (one database per company), role-based access control and a tamper-evident, SHA-256-sealed audit trail, backed by 140+ automated pytest cases.",
    impact:
      "Core accounting, reporting and partner modules are complete and being deployed on AWS EC2; currently building LLM-driven automation with LangChain and LangGraph, including an AI bank-statement-to-voucher workflow (PDF/XLSX/CSV extraction → intelligent ledger matching → auto-drafted vouchers for review).",
    metrics: [
      { value: "140+", label: "pytest cases" },
      { value: "1 DB", label: "per tenant" },
      { value: "SHA-256", label: "sealed audit trail" },
    ],
    tags: ["Python 3.12", "FastAPI", "LangChain", "LangGraph", "Next.js 15", "MongoDB", "pytest"],
    role: "AI Developer",
    year: "2026",
    status: "Deploying on AWS EC2",
  },
  {
    id: "sales-forecasting",
    index: "02",
    title: "Sales Forecasting Web App",
    subtitle: "Deployed on AWS EC2",
    category: "Forecasting & Analytics",
    icon: "TrendingUp",
    accent: "cyan",
    problem:
      "A ₹160+ Cr FMCG manufacturer with 700+ distributors planned sales and inventory manually from Tally exports, leading to stock-outs, over-production and weak demand visibility.",
    execution:
      "Web application for inventory, invoicing, billing, sales and profit reporting, with a forecasting engine that projects demand at customer × item × month granularity across 13,000+ lines. Incorporates festive-season (Navratri–Diwali) clustering, growth bounds, month caps and new-customer stock-fill detection, validated through holdout backtesting. Ingests synced Tally data via the Windows connector and runs behind an Nginx reverse proxy with SSL, systemd process management and logging.",
    impact:
      "Platform delivers ~96% company-level forecast accuracy (4.2% error) on five unseen months versus 6.4% for a repeat-last-year baseline, and cut customer-level error from 40.8% to 27.8%.",
    metrics: [
      { value: "~96%", label: "forecast accuracy" },
      { value: "40.8→27.8%", label: "customer-level error" },
      { value: "13,000+", label: "forecast lines" },
    ],
    tags: ["Python", "FastAPI", "NumPy", "MongoDB", "Redis/ARQ", "React", "Nginx"],
    role: "AI Developer",
    year: "2026",
    status: "Live in production",
  },
  {
    id: "tally-sync-connector",
    index: "03",
    title: "Tally Sync Connector",
    subtitle: "Windows EXE & Secure Ingest API",
    category: "Desktop + Cloud Integration",
    icon: "RefreshCw",
    accent: "emerald",
    problem:
      "Company data stored in TallyPrime on office machines must reach the cloud applications reliably and securely, without manual re-entry.",
    execution:
      "Windows desktop application that connects to TallyPrime over its XML port and synchronises ledgers, vouchers, invoices, sales orders, GST data and stock using incremental sync (only changed records). Packaged as a one-click Windows installer so client staff install it on the machine where Tally runs. Data flows through an HTTPS FastAPI ingest middleware on AWS EC2 with per-user token authentication and server-side tenant resolution.",
    impact:
      "Eliminated manual data entry for client firms and hardened security by removing database credentials from the EXE and closing direct MongoDB exposure, leaving HTTPS (443) as the only public entry point.",
    metrics: [
      { value: "0", label: "manual re-entry" },
      { value: "443", label: "only public port" },
      { value: "1-click", label: "Windows installer" },
    ],
    tags: ["Python", "PySide6", "TallyPrime XML/HTTP", "FastAPI", "PyInstaller", "Inno Setup"],
    role: "AI Developer",
    year: "2026",
    status: "Shipped to client firms",
  },
];

export const SIDE_PROJECTS: SideProject[] = [
  {
    id: "ai-resume-jd-matcher",
    title: "AI Resume / JD Matching Assistant",
    stack: ["Python", "Gemini API", "Sentence-Transformers", "scikit-learn", "Streamlit", "PyPDF"],
    description:
      "AI talent-screening tool that validates and parses PDF resumes, chunks and embeds text with a MiniLM embedding model to compute a cosine-similarity fit score, then uses Gemini to return schema-validated JSON covering matched skills, gaps and recommendations — with model fallback, retry logic and anti-hallucination prompting.",
    icon: "Bot",
    githubUrl: "https://github.com/omdwivedi45",
  },
  {
    id: "netflix-analytics",
    title: "Netflix Content Intelligence Dashboard",
    stack: ["Next.js", "TypeScript", "SQLite", "Advanced SQL", "Excel"],
    description:
      "Interactive analytics dashboard over 8,800+ titles, backed by a normalised SQLite schema and advanced SQL (CTEs, LAG window functions, multi-table joins) for growth, genre and regional trends, plus a content-based recommendation and fuzzy-search engine and an executive Excel analytics report.",
    icon: "BarChart3",
    liveUrl: "https://netflix-data-analysis-dashboard-lyn.vercel.app/",
    githubUrl: "https://github.com/omdwivedi45",
  },
  {
    id: "personal-portfolio",
    title: "Personal Developer Portfolio",
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Vercel"],
    description:
      "Responsive, SEO-optimised portfolio showcasing AI projects, case studies and technical skills, with a component-driven architecture, fast static rendering and continuous deployment on Vercel.",
    icon: "Globe",
    liveUrl: "https://portfolio-omprakash-dwivedi.vercel.app/",
    githubUrl: "https://github.com/omdwivedi45",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-be10x",
    title: "Practical GenAI and Productivity Frameworks",
    issuer: "be10x",
    date: "2026",
    image: "/assets/cert-be10x.png",
    skills: ["Prompt Optimisation", "AI Automation Workflows"],
    description: "Hands-on prompt optimisation and AI-driven automation workflows.",
  },
  {
    id: "cert-powerbi-ms",
    title: "Enterprise Business Intelligence Models",
    issuer: "Microsoft Learn",
    date: "2025",
    image: "/assets/cert-ms-powerbi.png",
    skills: ["Power BI", "Data Modeling", "Deployment"],
    description: "Data modeling and deployment workflows in Power BI.",
  },
  {
    id: "cert-skill-nation",
    title: "Advanced Business Intelligence & Analytics",
    issuer: "Skill Nation",
    date: "2025",
    image: "/assets/cert-skillnation-powerbi.png",
    skills: ["Executive Dashboards", "Analytical Models"],
    description: "Executive dashboards and analytical models.",
  },
  {
    id: "cert-cisco-python",
    title: "Python Essentials (PCAP)",
    issuer: "Cisco Networking Academy",
    date: "2024",
    image: "/assets/cert-cisco-python.png",
    skills: ["Python", "OOP", "Scripting"],
    description: "Foundational scripting and object-oriented programming.",
  },
  {
    id: "cert-cisco-networking",
    title: "Networking Essentials",
    issuer: "Cisco Networking Academy",
    date: "2024",
    image: "/assets/cert-cisco-python.png",
    skills: ["Networking", "Infrastructure"],
    description: "Network fundamentals.",
  },
  {
    id: "cert-titans",
    title: "Strategic Soft Skills & Corporate Readiness",
    issuer: "Titans Learning, Nagpur",
    date: "2025",
    image: "/assets/cert-titans.png",
    skills: ["Leadership", "Communication", "Workplace Readiness"],
    description: "Leadership, cross-functional communication and workplace readiness.",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-suit-photo",
    title: "Omprakash Dwivedi",
    caption: "Professional portrait — AI Developer",
    image: "/assets/suit-photo.jpg",
    category: "Professional",
  },
  {
    id: "gal-mittsure",
    title: "Mittsure Technologies",
    caption: "Relationship Manager, Jaipur",
    image: "/assets/mittsure-photo.png",
    category: "Workplace",
  },
  {
    id: "gal-deloitte-cert",
    title: "Deloitte Job Simulation",
    caption: "Data Analytics simulation completion",
    image: "/assets/cert-deloitte.png",
    category: "Certificate",
  },
  {
    id: "gal-tata-cert",
    title: "Tata Group GenAI Simulation",
    caption: "GenAI-powered data analytics completion",
    image: "/assets/cert-tata.png",
    category: "Certificate",
  },
];
