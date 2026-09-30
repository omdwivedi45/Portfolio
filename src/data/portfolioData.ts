import { UserProfile, ExperienceItem, SkillCategory, Project, CertificateItem, SocialLink, MilestoneItem, GalleryItem } from "@/types";

export const USER_PROFILE: UserProfile = {
  name: "Omprakash Dwivedi",
  title: "Generative AI Engineer",
  heading: "Architect of AI-Assisted Systems & Data Analytics Specialist",
  subtitle: "Computer Science Engineering (AI & ML) graduate equipped with hands-on expertise in architecting intelligent applications, LLM frameworks, Python/Pandas data engineering, and Power BI dashboards.",
  tagline: "Generative AI Engineer | Architect of AI-Assisted Systems | Data Analytics Specialist",
  statusBadge: "GEN_AI_ENGINEER // Intelligence Node",
  bio: [
    "Forward-thinking and highly analytical Computer Science Engineering (AI & ML) graduate equipped with hands-on expertise in architecting intelligent applications and deploying cutting-edge Generative AI frameworks.",
    "Proven capability in pioneering prompt-based automation solutions, integrating advanced LLM architectures (Anthropic API), and designing complex agentic-AI strategies for enterprise-grade use cases.",
    "Expertly navigates the entire development lifecycle—seamlessly bridging the gap between structured data engineering using Python/Pandas, time-series forecasting methodologies, and high-impact Power BI business intelligence dashboards. A resilient, value-driven technical innovator seeking an entry-level Generative AI Engineer role to execute core initiatives and scale intelligent applications."
  ],
  education: {
    degree: "Bachelor of Technology",
    field: "Computer Science Engineering (AI & ML)",
    institution: "Baderia Global Institute of Engineering and Management, Jabalpur",
    period: "2022 – 2026"
  },
  careerObjective: "Seeking an entry-level Generative AI Engineer role to execute core initiatives and scale intelligent applications.",
  location: "Indore, India",
  email: "dwivediomprakash450@gmail.com",
  phone: "+91 9993330294",
  github: "https://github.com/omdwivedi45",
  linkedin: "https://linkedin.com/in/omprakashdwivedi45",
  avatarUrl: "/assets/suit-photo.jpg",
  resumeUrl: "/assets/resume-omprakash.pdf",
  stats: [
    { label: "Specialization", value: "B.Tech AI & ML", subtext: "Class of 2022–2026 (CGPA 7.5)" },
    { label: "Core Focus", value: "GenAI & LLMs", subtext: "Anthropic API & AI-Assisted Dev" },
    { label: "Build Stack", value: "Python & APIs", subtext: "FastAPI, Pandas, SQL & Power BI" },
    { label: "Certifications", value: "6+", subtext: "be10x, MS, Skill Nation, Cisco & Titans" }
  ]
};

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/omdwivedi45", icon: "Github" },
  { name: "LinkedIn", url: "https://linkedin.com/in/omprakashdwivedi45", icon: "Linkedin" },
  { name: "Email", url: "mailto:dwivediomprakash450@gmail.com", icon: "Mail" },
  { name: "Phone", url: "tel:+919993330294", icon: "Phone" }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-mittsure",
    role: "Relationship Manager",
    company: "Mittsure Technologies",
    location: "Indore / On-site",
    period: "Oct 2025 – Jan 2026",
    description: "Orchestrated high-value stakeholder relationships and engineered performance tracking metrics to drive data-backed strategic business insights.",
    achievements: [
      "Orchestrated high-value stakeholder relationships and engineered performance tracking metrics to drive data-backed strategic business insights.",
      "Synthesized intricate client requirements into actionable developmental roadmaps, significantly accelerating corporate communication clarity and cross-functional problem-solving velocity."
    ],
    skills: ["Stakeholder Relationship Management", "Performance Tracking Metrics", "Data-Backed Business Insights", "Actionable Developmental Roadmaps", "Cross-Functional Problem-Solving"],
    image: "/assets/mittsure-photo.png"
  },
  {
    id: "exp-tata",
    role: "Data Analytics Using GenAI (Job Simulation)",
    company: "Tata Group (Forage)",
    location: "Virtual / Forage",
    period: "2026",
    description: "Performed GenAI-assisted exploratory data analysis, designed a no-code predictive framework to assess customer delinquency risk, and outlined an agentic-AI strategy.",
    achievements: [
      "Performed GenAI-assisted exploratory data analysis and risk profiling to assess customer delinquency risk.",
      "Designed a no-code predictive framework to evaluate financial risk indicators.",
      "Outlined an agentic-AI-driven collections strategy for a financial-services use case."
    ],
    skills: ["Generative AI", "Agentic AI Strategy", "Exploratory Data Analysis", "Predictive Analytics", "Delinquency Risk Assessment"]
  },
  {
    id: "exp-deloitte",
    role: "Data Analytics Job Simulation",
    company: "Deloitte Australia (Forage)",
    location: "Virtual / Forage",
    period: "2026",
    description: "Applied data analysis and forensic-technology workflows to support investigative, evidence-based business scenarios.",
    achievements: [
      "Applied data analysis and forensic-technology workflows to support investigative, evidence-based business scenarios.",
      "Performed data cleaning and data manipulation on complex operational datasets.",
      "Delivered business analysis summaries and executive reporting models."
    ],
    skills: ["Data Analysis", "Forensic Technology Workflows", "Data Cleaning", "Investigative Analysis", "Business Reporting"]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "genai-llm",
    title: "Generative AI & LLMs",
    icon: "Cpu",
    description: "Advanced Prompt Engineering, Large Language Model Fundamentals, NLP, AI-Assisted Software Development, and Anthropic API Integration.",
    skills: [
      { name: "Advanced Prompt Engineering", level: "Advanced", featured: true },
      { name: "Large Language Model Fundamentals", level: "Advanced", featured: true },
      { name: "Natural Language Processing (NLP)", level: "Intermediate", featured: true },
      { name: "AI-Assisted Software Development", level: "Advanced", featured: true },
      { name: "Anthropic API Integration", level: "Advanced", featured: true }
    ]
  },
  {
    id: "programming-core",
    title: "Programming & Core Languages",
    icon: "BarChart3",
    description: "Python Ecosystem including Pandas, NumPy, and script automation.",
    skills: [
      { name: "Python Ecosystem", level: "Advanced", featured: true },
      { name: "Pandas", level: "Advanced", featured: true },
      { name: "NumPy", level: "Advanced", featured: true },
      { name: "Scripting & Automation", level: "Advanced", featured: true }
    ]
  },
  {
    id: "ml-forecasting",
    title: "Machine Learning & Forecasting",
    icon: "TrendingUp",
    description: "Time-Series Forecasting Architecture including Simple Exponential Smoothing, Holt's Linear, Moving Average, and Ensemble Methodologies.",
    skills: [
      { name: "Time-Series Forecasting Architecture", level: "Intermediate", featured: true },
      { name: "Simple Exponential Smoothing (SES)", level: "Intermediate", featured: true },
      { name: "Holt's Linear Trend", level: "Intermediate" },
      { name: "Moving Average", level: "Intermediate" },
      { name: "Ensemble Methodologies", level: "Intermediate", featured: true }
    ]
  },
  {
    id: "data-engineering-bi",
    title: "Data Engineering & BI",
    icon: "PieChart",
    description: "Advanced SQL Architecture (Complex Joins, Window Functions), Power BI (Data Modeling, Interactive Executive Dashboards), and Advanced Analytical Excel.",
    skills: [
      { name: "Advanced SQL (Complex Joins, Window Functions)", level: "Advanced", featured: true },
      { name: "Power BI (Data Modeling & Dashboards)", level: "Advanced", featured: true },
      { name: "Advanced Analytical Excel", level: "Advanced", featured: true }
    ]
  },
  {
    id: "apis-appdev",
    title: "APIs & Application Dev",
    icon: "Wrench",
    description: "FastAPI Systems, RESTful API Design, and External Service Integration (TMDB API, Anthropic API).",
    skills: [
      { name: "FastAPI Systems", level: "Intermediate", featured: true },
      { name: "RESTful API Design", level: "Advanced", featured: true },
      { name: "External Service Integration (TMDB API)", level: "Intermediate" },
      { name: "Anthropic API Integration", level: "Advanced", featured: true }
    ]
  },
  {
    id: "tools-infrastructure",
    title: "Developer Tools & Infrastructure",
    icon: "Database",
    description: "MongoDB Architecture, Version Control (Git/GitHub), and Agile Deployment Workflow.",
    skills: [
      { name: "MongoDB Architecture", level: "Intermediate", featured: true },
      { name: "Version Control (Git/GitHub)", level: "Advanced", featured: true },
      { name: "Agile Deployment Workflow", level: "Intermediate", featured: true }
    ]
  }
];

export const MILESTONES: MilestoneItem[] = [
  { id: "m1", title: "B.Tech in CSE (AI & ML) — CGPA 7.5", icon: "🎓", category: "Education" },
  { id: "m2", title: "Practical GenAI & Productivity Frameworks – be10x", icon: "⚡", category: "Certification" },
  { id: "m3", title: "Enterprise BI Models – Microsoft Learn", icon: "💡", category: "Certification" },
  { id: "m4", title: "Advanced BI & Analytics – Skill Nation", icon: "📊", category: "Certification" },
  { id: "m5", title: "Python Essentials (PCAP) – Cisco Academy", icon: "🐍", category: "Certification" },
  { id: "m6", title: "Networking Essentials – Cisco Academy", icon: "🌐", category: "Certification" },
  { id: "m7", title: "Soft Skills & Corporate Readiness – Titans Learning", icon: "💼", category: "Training" }
];

export const PROJECTS: Project[] = [
  {
    id: "personal-portfolio-showcase",
    title: "Personal Portfolio & Developer Showcases (AI-Assisted Interface)",
    category: "AI-Assisted Web Interface",
    description: "Addressed the critical need for a high-impact digital presence to effectively demonstrate technical capabilities, live product deployments, and professional milestones to recruiters.",
    longDescription: "Conceptualized and built a highly responsive, single-page web application featuring dynamic layout transitions, optimized asset delivery pipelines, and direct integrations with version control repositories. Collaborated with AI design assistants to swiftly prototype interactive UI components, troubleshoot styling overrides, and execute cross-browser performance optimizations, resulting in a flawless professional showcase.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
    tags: ["React.js", "Tailwind CSS", "Framer Motion", "Vercel"],
    liveUrl: "https://portfolio-omprakash-dwivedi.vercel.app/",
    githubUrl: "https://github.com/omdwivedi45",
    role: "Lead Developer & AI Architect",
    year: "2026",
    featured: true,
    architectureHighlights: [
      "Business Problem & Strategy: Addressed the critical need for a high-impact digital presence to demonstrate technical capabilities and live deployments.",
      "Architecture & Execution: Conceptualized and built a responsive single-page web application with dynamic layout transitions and optimized asset pipelines.",
      "AI Assistance & Impact: Collaborated with AI design assistants to prototype interactive UI components and execute performance optimizations."
    ]
  },
  {
    id: "ai-resume-jd-matcher",
    title: "AI Resume / JD Matching Assistant (AI-Assisted Workflow)",
    category: "AI / LLM Application",
    description: "Engineered an intelligent matching engine to eliminate manual screening latencies by automatically evaluating candidate resumes against dense job descriptions (JDs).",
    longDescription: "Developed a dual-input pipeline using PyPDF to extract text, computed overall fit using cosine similarity embeddings via sentence-transformers, and routed data to an LLM explanation layer to enforce structured JSON outputs mapping matched skills, core gaps, and strategic optimization steps. Directed AI coding frameworks to rapidly bootstrap the interactive Streamlit user interface, delivering a high-utility, production-ready tool optimized for data-driven profile matching.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200",
    tags: ["Python", "Anthropic/OpenAI", "Streamlit", "PyPDF", "Sentence-Transformers"],
    githubUrl: "https://github.com/omdwivedi45",
    role: "Generative AI Developer",
    year: "2026",
    featured: true,
    architectureHighlights: [
      "Business Problem & Strategy: Engineered an intelligent matching engine to eliminate manual screening latencies by evaluating candidate resumes against JDs.",
      "Architecture & Execution: Dual-input PyPDF pipeline, sentence-transformers cosine similarity embeddings, and LLM explanation layer enforcing structured JSON outputs.",
      "AI Assistance & Impact: Directed AI coding frameworks to rapidly bootstrap the interactive Streamlit user interface for production-ready profile matching."
    ]
  },
  {
    id: "netflix-analytics",
    title: "Netflix — Content Discovery & Analytics Platform (AI-Assisted Dashboard)",
    category: "Data Ingestion & Business Intelligence",
    description: "Addressed cross-platform data fragmentation by designing a centralized metadata aggregation engine capable of consolidating streaming catalog variations from Netflix, Prime Video, and Hotstar.",
    longDescription: "Built a robust data ingestion layer using FastAPI to interface with the TMDB API, executed complex ETL pipelines in Pandas to transform raw, unstructured inputs, and engineered an interactive Power BI dashboard showcasing dynamic genre distributions and user rating velocities. Utilized prompt-based automation and AI analytics tools to accelerate code generation, successfully validating the absolute boundary between conventional scripting and autonomous AI data manipulation.",
    image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&q=80&w=1200",
    tags: ["Python", "FastAPI", "Pandas", "TMDB API", "Power BI"],
    liveUrl: "https://netflix-data-analysis-dashboard-lyn.vercel.app/",
    githubUrl: "https://github.com/omdwivedi45",
    role: "Lead Data Analyst & BI Developer",
    year: "2026",
    featured: true,
    architectureHighlights: [
      "Business Problem & Strategy: Addressed cross-platform data fragmentation by designing a centralized metadata aggregation engine for streaming catalogs.",
      "Architecture & Execution: FastAPI data ingestion layer with TMDB API, complex ETL pipelines in Pandas, and interactive Power BI executive dashboard.",
      "AI Assistance & Impact: Utilized prompt-based automation and AI analytics tools to accelerate code generation and validate autonomous AI data manipulation."
    ]
  },
  {
    id: "splitfare",
    title: "SplitFare System — Carpooling Platform (AI-Assisted Full-Stack)",
    category: "Full-Stack Web Application",
    description: "Conceptualized a secure, location-aware peer-to-peer transit ecosystem designed to optimize ride sharing, track seat availability matrices, and minimize daily commuting friction.",
    longDescription: "Assumed absolute technical ownership of a full-stack architecture, deploying a flexible MongoDB database schema, creating dynamic maps using the Leaflet API, and ensuring seamless financial closing by implementing native UPI payment gateways. Orchestrated advanced AI coding assistants (Claude, ChatGPT, Cursor) to manage core system topography and component debugging, showcasing the ability to direct generative AI models to deploy highly scalable web applications.",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=1200",
    tags: ["React.js", "Node.js", "MongoDB", "Leaflet", "UPI"],
    liveUrl: "https://splitfare-app-1ms4.vercel.app/",
    githubUrl: "https://github.com/omdwivedi45",
    role: "Full-Stack & Analytics Developer",
    year: "2025",
    featured: true,
    architectureHighlights: [
      "Business Problem & Strategy: Conceptualized a secure, location-aware peer-to-peer transit ecosystem optimizing ride sharing and seat tracking.",
      "Architecture & Execution: Full-stack architecture with MongoDB schema, dynamic Leaflet API mapping, and native UPI payment gateway integration.",
      "AI Assistance & Impact: Orchestrated AI coding assistants (Claude, ChatGPT, Cursor) to manage core system topography and component debugging."
    ]
  }
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-be10x",
    title: "Practical GenAI and Productivity Frameworks",
    issuer: "be10x",
    date: "2026",
    credentialId: "BE10X-GENAI-2026",
    credentialUrl: "#",
    image: "/assets/cert-be10x.png",
    skills: ["Prompt Optimization", "AI Automation Workflows", "GenAI Tools", "Productivity"],
    description: "Acquired hands-on mastery over complex prompt optimization and AI-driven automation workflows."
  },
  {
    id: "cert-powerbi-ms",
    title: "Enterprise Business Intelligence Models",
    issuer: "Microsoft Learn",
    date: "2025",
    credentialId: "MS-PBI-ENTERPRISE-2025",
    credentialUrl: "#",
    image: "/assets/cert-ms-powerbi.png",
    skills: ["Power BI", "Data Modeling", "Business Intelligence", "Initial Deployment Workflows"],
    description: "Formulated structural proficiency in data modeling and initial deployment workflows within Power BI."
  },
  {
    id: "cert-skill-nation",
    title: "Advanced Business Intelligence & Analytics",
    issuer: "Skill Nation",
    date: "2025",
    credentialId: "SKILLNATION-ADV-BI-2025",
    credentialUrl: "#",
    image: "/assets/cert-skillnation-powerbi.png",
    skills: ["Executive Data Visualization", "Analytical Matrices", "Power BI Dashboards", "DAX Formulas"],
    description: "Developed comprehensive dashboards leveraging deep analytical matrices for executive data visualization."
  },
  {
    id: "cert-cisco-python",
    title: "Python Essentials (PCAP)",
    issuer: "Cisco Networking Academy",
    date: "2024",
    credentialId: "CISCO-PCAP-2024",
    credentialUrl: "#",
    image: "/assets/cert-cisco-python.png",
    skills: ["Foundational Software Architecture", "Structural Scripting", "Object-Oriented Programming Standards"],
    description: "Verified foundational software architecture, structural scripting, and object-oriented programming standards."
  },
  {
    id: "cert-cisco-networking",
    title: "Networking Essentials",
    issuer: "Cisco Networking Academy",
    date: "2024",
    credentialId: "CISCO-NET-2024",
    credentialUrl: "#",
    image: "/assets/cert-cisco-python.png",
    skills: ["Systemic Connectivity", "Traffic Routing", "Computational Infrastructure Safety"],
    description: "Established core competencies in systemic connectivity, traffic routing, and computational infrastructure safety."
  },
  {
    id: "cert-titans",
    title: "Strategic Soft Skills & Corporate Readiness Training",
    issuer: "Titans Learning, Nagpur",
    date: "September 2025",
    credentialId: "TITANS/CRT/TRNGY25/BGIEM/JBP/118",
    credentialUrl: "#",
    image: "/assets/cert-titans.png",
    skills: ["Leadership Dynamics", "Cross-Functional Communication Velocity", "Pre-Placement Behavioral Acumen"],
    description: "Cultivated leadership dynamics, cross-functional communication velocity, and pre-placement behavioral acumen."
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-suit-photo",
    title: "Omprakash Dwivedi",
    caption: "Professional Portrait — Generative AI Engineer",
    image: "/assets/suit-photo.jpg",
    category: "Professional"
  },
  {
    id: "gal-mittsure",
    title: "Mittsure Technologies Experience",
    caption: "Relationship Manager at Mittsure Technologies Office",
    image: "/assets/mittsure-photo.png",
    category: "Workplace"
  },
  {
    id: "gal-deloitte-cert",
    title: "Deloitte Job Simulation Certificate",
    caption: "Data Analytics Simulation Completion",
    image: "/assets/cert-deloitte.png",
    category: "Certificates"
  },
  {
    id: "gal-tata-cert",
    title: "Tata Group GenAI Simulation Certificate",
    caption: "GenAI Powered Data Analytics Completion",
    image: "/assets/cert-tata.png",
    category: "Certificates"
  }
];


