/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit this file to change text on the website.
 *  Long-form pages live next to it:
 *    content/services.ts  → service pages (/services/…)
 *    content/projects.ts  → case studies (/work/…)
 *    content/blog/*.mdx   → blog posts (/blog/…)
 *  Components only read from these files, so you never touch them for copy.
 *  Search for "PLACEHOLDER" to find values waiting for your real details.
 *
 *  SEO tip: keep every `seo.title` 50–60 characters and every
 *  `seo.description` 140–160 characters. The build warns you if one is off.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/* ---------- Types (keep these as-is; they make sure nothing is missing) ---------- */

/** Icons available to content. Mapped to real icons in `components/ui/icon.tsx`. */
export type IconName =
  | "dashboard"
  | "ai"
  | "website"
  | "api"
  | "help"
  | "ownership"
  | "code"
  | "chat"
  | "shield"
  | "support"
  | "repeat"
  | "unplug"
  | "trending-down"
  | "puzzle"
  | "users";

export interface SeoFields {
  /** 50–60 characters, rendered exactly as written. */
  title: string;
  /** 140–160 characters. */
  description: string;
  keywords?: readonly string[];
}

export interface NavLink {
  label: string;
  /** A page ("/about") or a section of the home page ("/#faq"). */
  href: `/${string}`;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ProblemSolutionItem {
  icon: IconName;
  text: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface Feature {
  icon: IconName;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/* ------------------------- Contact form dropdown options ------------------------- */

/** "Project type" dropdown. Each service in content/services.ts points at one of these. */
export const projectTypes = [
  "Custom Web Application",
  "AI Solution / Automation",
  "Business Website",
  "Backend / API",
  "Something else / not sure",
] as const;
export type ProjectType = (typeof projectTypes)[number];

/** "Budget" dropdown. */
export const budgets = [
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $7,500",
  "$7,500+",
  "Not sure yet",
] as const;

/* ---------------------------------- Content ---------------------------------- */

export const site = {
  /** Fallback site URL. The SITE_URL environment variable overrides it. */
  url: "https://zohaibahmed.dev", // PLACEHOLDER — your real domain

  /** Optional features — switch on when you're ready. */
  features: {
    /** Shows /blog, adds it to the nav, footer and sitemap. Write posts in content/blog. */
    blog: false as boolean,
  },

  person: {
    name: "Zohaib Ahmed",
    firstName: "Zohaib",
    role: "Software Engineer",
    location: "Pakistan",
    /** City, used in structured data (JSON-LD). */
    city: "Lahore",
    countryCode: "PK",
    positioning:
      "I build modern, AI-powered solutions that solve business problems efficiently — from idea to production.",
  },

  contactDetails: {
    email: "zohaibahmad224@gmail.com",
    /** WhatsApp number: country code + number, digits only. */
    whatsappNumber: "923000000000", // PLACEHOLDER — e.g. 923001234567 (or set WHATSAPP_NUMBER)
    whatsappDisplay: "+92 300 000 0000", // PLACEHOLDER — how it is shown (or set WHATSAPP_DISPLAY)
    whatsappMessage: "Hi Zohaib, I found your website and I'd like to discuss a project.",
    responseTime: "I usually reply within 24 hours.",
  },

  socials: {
    linkedin: "https://www.linkedin.com/in/mrzohaibahmed",
    github: "https://github.com/mrzohaibahmed",
  },

  /** SEO for the home page and the index pages. Service and case-study SEO live in their own files. */
  seo: {
    home: {
      title: "Zohaib Ahmed | Software Engineer in Pakistan & AI Developer",
      description:
        "Zohaib Ahmed is a software engineer in Pakistan building AI solutions, custom web apps, Next.js websites and APIs for clients worldwide. Start your project.",
      keywords: [
        "Zohaib Ahmed",
        "software engineer Pakistan",
        "AI solutions developer",
        "Next.js developer for hire",
        "custom web app development",
        "freelance software engineer",
        "AI chatbot developer",
        "FastAPI developer",
      ],
    },
    services: {
      title: "Web, AI & Backend Development Services | Zohaib Ahmed",
      description:
        "Software development services by Zohaib Ahmed: custom web apps, AI solutions and automation, Next.js business websites, and backend and API development.",
    },
    work: {
      title: "Case Studies: Web, AI & Backend Projects | Zohaib Ahmed",
      description:
        "Case studies by Zohaib Ahmed: real-time monitoring, AI attendance, visitor management, a finance app and a consulting website — from problem to result.",
    },
    about: {
      title: "About Zohaib Ahmed | Full-Stack & AI Software Engineer",
      description:
        "Zohaib Ahmed is a full-stack software engineer in Pakistan building AI-powered web apps, websites and APIs for clients worldwide. Skills, approach and CV.",
    },
    blog: {
      title: "Blog: Web Development & AI Insights | Zohaib Ahmed",
      description:
        "Practical articles on web development, AI solutions and automation, Next.js and backend engineering — written for founders, teams and growing businesses.",
    },
  } satisfies Record<string, SeoFields>,

  nav: [
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Process", href: "/#process" },
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/#contact" },
  ] satisfies readonly NavLink[],

  ctaLabel: "Start a project",

  /* ------------------------------- Home page ------------------------------- */

  hero: {
    eyebrow: "Available for new projects",
    headline: "AI-powered software",
    headlineHighlight: "that solves real problems.",
    subtext: "Custom web apps, AI automation and backends — from idea to production.",
    primaryCta: "Start a project",
    secondaryCta: "WhatsApp me",
    // PLACEHOLDER numbers — update with your real figures.
    stats: [
      { value: "20+", label: "Projects delivered" },
      { value: "10+", label: "Core technologies" },
      { value: "3+", label: "Years building software" },
      { value: "24h", label: "Typical reply time" },
    ] satisfies readonly Stat[],
  },

  techStack: {
    title: "Technologies I work with",
    items: [
      "Python",
      "FastAPI",
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "SQL Server",
      "MongoDB",
      "AI / LLM integration",
    ],
  },

  problemSolution: {
    eyebrow: "The difference",
    title: "Less busywork. More results.",
    description: "The right software, built properly, changes how a business runs.",
    problemsTitle: "What slows businesses down",
    solutionsTitle: "What I build for you",
    problems: [
      { icon: "repeat", text: "Hours lost to manual, repetitive tasks" },
      { icon: "unplug", text: "Spreadsheets and disconnected tools no one trusts" },
      { icon: "trending-down", text: "Slow, dated websites that don't convert visitors" },
      { icon: "puzzle", text: "Off-the-shelf software that almost fits" },
      { icon: "users", text: "Projects stalled by unreliable developers" },
    ] satisfies readonly ProblemSolutionItem[],
    solutions: [
      { icon: "ai", text: "AI assistants and automations that handle the repetitive work" },
      { icon: "dashboard", text: "One custom dashboard with live, accurate data" },
      { icon: "website", text: "Fast, SEO-ready websites built to generate leads" },
      { icon: "code", text: "Software shaped around your workflow" },
      { icon: "ownership", text: "One accountable engineer, clear updates, on-time delivery" },
    ] satisfies readonly ProblemSolutionItem[],
  },

  /** Home "Services" section. The services themselves are in content/services.ts. */
  servicesSection: {
    eyebrow: "Services",
    title: "What I can build for you.",
    description: "Clear scope. Clean build. Delivered end to end.",
    learnMoreLabel: "Learn more",
    quoteLabel: "Get a quote",
    fallback: {
      icon: "help" as IconName,
      title: "Not sure what you need?",
      description: "Tell me the problem. I'll recommend the simplest solution that works.",
      cta: "Let's talk it through",
    },
  },

  /** Home "Selected work" section. The projects themselves are in content/projects.ts. */
  workSection: {
    eyebrow: "Selected work",
    title: "Built for the real world.",
    description: "Recent projects that remove friction and give teams clarity.",
    caseStudyLabel: "Read case study",
    githubLabel: "View on GitHub",
    more: {
      title: "See every project.",
      description: "Problems, solutions and results — in detail.",
      label: "Browse all case studies",
    },
  },

  process: {
    eyebrow: "Process",
    title: "How we'll work together.",
    description: "Simple, transparent, no surprises.",
    steps: [
      { title: "Discover", description: "A free call to understand your goals, users and constraints." },
      { title: "Plan", description: "Clear scope, timeline and a fixed quote, split into milestones." },
      { title: "Build", description: "Regular demos, so you see real progress and give feedback early." },
      { title: "Launch", description: "Testing, deployment and handover — live without the drama." },
      { title: "Support", description: "Fixes, improvements and monitoring as your business grows." },
    ] satisfies readonly ProcessStep[],
  },

  whyMe: {
    eyebrow: "Why work with me",
    title: "One engineer. Full ownership.",
    description: "You work directly with the person building your product.",
    features: [
      {
        icon: "ownership",
        title: "End-to-end ownership",
        description: "Design, front end, back end and deployment — one person accountable for it all.",
      },
      {
        icon: "ai",
        title: "AI-first approach",
        description: "I find where AI and automation save you real time and money — and use it only where it helps.",
      },
      {
        icon: "code",
        title: "Clean, tested code",
        description: "Readable, documented and tested, so your product is easy to maintain and extend.",
      },
      {
        icon: "chat",
        title: "Fast communication",
        description: "Quick replies, regular updates and plain-English explanations.",
      },
      {
        icon: "shield",
        title: "Security & reliability",
        description: "Secure auth, careful data handling and monitoring built in from day one.",
      },
      {
        icon: "support",
        title: "Ongoing support",
        description: "I stay available after launch for fixes, updates and new features.",
      },
    ] satisfies readonly Feature[],
  },

  /** Shared by the home "About" section and the /about page. */
  about: {
    eyebrow: "About",
    title: "Hi, I'm Zohaib.",
    description: "Software engineer in Pakistan, working with clients worldwide.",
    // To change the photo: put it in /public/images (square) and update src + size.
    photo: {
      src: "/images/zohaib-ahmed.jpg",
      width: 1000,
      height: 1000,
      alt: "Portrait of Zohaib Ahmed, software engineer",
    },
    bio: [
      "I build full-stack products for businesses around the world — from AI-powered tools and enterprise systems to fast, modern websites.",
      "I care about outcomes, not just code: software that saves time, cuts costs and keeps working long after launch. You'll work directly with me, from the first call to the final deploy.",
    ],
    highlights: [
      "Full-stack: Python, TypeScript, React & Next.js",
      "Enterprise systems used daily by real teams",
      "Flexible hours for US, UK, EU & Gulf clients",
    ],
    moreLabel: "More about me",
    cvPath: "/cv/Zohaib-Ahmed-CV.pdf", // To update the CV, replace the PDF in /public/cv (keep the file name)
    cvLabel: "Download CV",
  },

  /** The /about page. */
  aboutPage: {
    h1: "About Zohaib Ahmed",
    lead: "Full-stack software engineer in Pakistan, building AI-powered software for clients worldwide.",
    story: [
      "I'm Zohaib Ahmed, a full-stack software engineer based in Pakistan. I work remotely with businesses around the world to design, build and launch software that solves real problems — from AI-powered tools and enterprise systems to fast, modern websites.",
      "My work spans the whole stack. On the front end I build with Next.js, React and TypeScript. On the back end I use Python (FastAPI and Flask) and Node.js, with PostgreSQL, SQL Server and MongoDB for data. More and more, I help businesses put AI to work through LLM integrations, chatbots and workflow automation.",
      "I've built real-time monitoring platforms, an AI-powered attendance system, enterprise visitor management with full audit logging, a multi-user finance app and production marketing websites. Every one of them started with a business problem, not a technology.",
      "Clients work directly with me — no account managers and no hand-offs. I keep communication clear, deliver in small, visible steps and stay available after launch.",
    ],
    principlesTitle: "How I work",
    principles: [
      {
        icon: "ownership",
        title: "Outcomes over output",
        description: "Success is measured by the problem solved, not lines of code written.",
      },
      {
        icon: "chat",
        title: "Clear, honest communication",
        description: "Plain-English updates, realistic timelines and no surprises on cost.",
      },
      {
        icon: "code",
        title: "Quality by default",
        description: "Typed, tested, documented code that other developers can pick up easily.",
      },
      {
        icon: "support",
        title: "Long-term thinking",
        description: "Secure, maintainable systems designed to grow with your business.",
      },
    ] satisfies readonly Feature[],
    skillsTitle: "Skills & technologies",
    skills: [
      { group: "Front end", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
      { group: "Back end", items: ["Python", "FastAPI", "Flask", "Node.js", "REST APIs"] },
      { group: "Data", items: ["PostgreSQL", "SQL Server", "MongoDB", "Supabase"] },
      { group: "AI & automation", items: ["LLM integration", "AI chatbots", "Workflow automation"] },
    ],
  },

  faq: {
    eyebrow: "FAQ",
    title: "Questions? Answered.",
    description: "Everything you need to know before we start.",
    items: [
      {
        question: "How much does a project cost?",
        answer:
          "Every project gets a clear, fixed quote before any work starts, based on scope. Websites are usually a single fixed price; larger apps and AI solutions are split into milestones, so you only pay as work is delivered. Share your idea and I'll send a quote within 1–2 business days.",
      },
      {
        question: "How long will my project take?",
        answer:
          "A business website or landing page typically takes 1–2 weeks. Custom web apps and AI solutions usually take 4–10 weeks depending on scope. You'll get a timeline with milestones before we begin, and regular demos along the way.",
      },
      {
        question: "Do you work with international clients?",
        answer:
          "Yes — most of my clients are outside Pakistan. I work remotely with businesses in the US, UK, Europe and the Middle East, and adjust my hours to overlap with yours for calls.",
      },
      {
        question: "How do payments work?",
        answer:
          "Payments are milestone-based: typically a deposit to start, then the rest as milestones are delivered. I accept international bank transfer, Payoneer and Wise, and can discuss other options if needed.",
      },
      {
        question: "Do you provide support after launch?",
        answer:
          "Yes. Every project includes a free support period (typically 30 days) for fixes and small tweaks. After that you can choose a monthly maintenance plan or request changes whenever you need them.",
      },
      {
        question: "Which technologies do you use?",
        answer:
          "Whatever fits your project best — usually Next.js and React on the front end, Python (FastAPI) or Node.js on the back end, PostgreSQL, SQL Server or MongoDB for data, and leading LLM APIs for AI features. Already have a stack? I can work within it.",
      },
    ] satisfies readonly FaqItem[],
  },

  contact: {
    eyebrow: "Contact",
    title: "Let's build something.",
    description: "Tell me about your project. I'll reply within 24 hours.",
    successTitle: "Message sent. Thank you!",
    successMessage:
      "I've received your message and sent a confirmation to your inbox. I'll reply within 24 hours.",
  },

  finalCta: {
    title: "Have an idea? Let's make it real.",
    description: "One message is all it takes to get started.",
  },

  /* ----------------------------- Index pages ----------------------------- */

  servicesPage: {
    h1: "Software development services",
    lead: "From a fast business website to an AI-powered platform — pick a service to see what's included and how we'd work together.",
  },

  workPage: {
    h1: "Case studies",
    lead: "Real projects, explained: the problem, the solution, the result and the technology behind it.",
  },

  blogPage: {
    h1: "Blog",
    lead: "Practical notes on building software, websites and AI solutions that work.",
    empty: "New articles are on the way. Check back soon.",
  },

  footer: {
    tagline: "AI-powered software, websites and backends — built to solve real business problems.",
  },
} as const;

export type Site = typeof site;

/** Navigation, including optional pages that are switched on. */
export function navLinks(): readonly NavLink[] {
  return site.features.blog ? [...site.nav, { label: "Blog", href: "/blog" }] : site.nav;
}
