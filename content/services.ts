/**
 * SERVICES — one entry per service page (/services/<slug>).
 * The first few fields also power the service tiles on the home page.
 * Keep `seo.title` 50–60 characters and `seo.description` 140–160 characters.
 */
import type { FaqItem, IconName, ProcessStep, ProjectType, SeoFields } from "@/content/site";

export interface ServiceSection {
  heading: string;
  paragraphs: readonly string[];
}

export interface Deliverable {
  title: string;
  description: string;
}

export interface Service {
  /** URL segment: /services/<slug>. Changing it changes the page URL. */
  slug: string;
  icon: IconName;
  /** Short name used on tiles, cards and breadcrumbs. */
  title: string;
  /** One line for the home tile. */
  tagline: string;
  /** Three bullets for the home tile. */
  highlights: readonly [string, string, string];
  /** Pre-selected in the contact form when "Get a quote" is clicked. */
  projectType: ProjectType;
  seo: SeoFields;
  h1: string;
  intro: string;
  /** Main copy (aim for 300–600 words including the intro). */
  sections: readonly ServiceSection[];
  deliverables: readonly Deliverable[];
  process: readonly ProcessStep[];
  faqs: readonly FaqItem[];
  /** Slugs from content/projects.ts shown as related case studies. */
  relatedProjects: readonly string[];
  cta: { title: string; description: string };
}

export const services = [
  {
    slug: "custom-web-apps",
    icon: "dashboard",
    title: "Custom Web Applications",
    tagline: "Dashboards, SaaS and internal tools built around your business.",
    highlights: ["Admin dashboards & internal tools", "SaaS products and MVPs", "User roles, permissions & reporting"],
    projectType: "Custom Web Application",
    seo: {
      title: "Custom Web App Development & SaaS Builds | Zohaib Ahmed",
      description:
        "Custom web app development for growing businesses: dashboards, internal tools and SaaS products built with Next.js, React and Python, from idea to launch.",
      keywords: ["custom web app development", "web application developer", "SaaS development", "dashboard development"],
    },
    h1: "Custom web app development, built around how you work",
    intro:
      "When spreadsheets, email threads and off-the-shelf tools stop keeping up, a custom web application gives your team one fast, reliable place to get work done. I design and build dashboards, internal tools and SaaS products end to end — so you get software that fits your process instead of forcing you to change it.",
    sections: [
      {
        heading: "Who custom web apps are for",
        paragraphs: [
          "Custom software makes the most sense when your business has a process that is unique, repetitive or growing quickly. Typical clients are operations teams juggling spreadsheets, founders validating a SaaS idea, and companies whose off-the-shelf software covers 80% of what they need — but not the 20% that matters most.",
          "Not sure whether you need a custom build? That's fine. In a short call we'll look at what you use today, and I'll tell you honestly whether custom software is worth it or whether a simpler tool will do the job.",
        ],
      },
      {
        heading: "What I build",
        paragraphs: [
          "Most projects combine a modern React or Next.js front end with a Python (FastAPI) or Node.js back end and a solid database such as PostgreSQL, SQL Server or MongoDB. Every app gets secure sign-in, role-based permissions and the reports your team actually reads.",
          "I focus on the details that decide whether people enjoy using software: fast pages, clear navigation, helpful empty states and forms that validate as you type. The result feels like a polished product, not an internal afterthought.",
        ],
      },
      {
        heading: "Built to last",
        paragraphs: [
          "Your app is written in clean, typed, documented code, deployed to reliable cloud hosting and handed over with everything you need to run it. If you want ongoing improvements, I can stay on after launch — and if you bring in your own developers later, they'll find a codebase that is easy to pick up.",
        ],
      },
    ],
    deliverables: [
      { title: "Dashboards & reporting", description: "Live metrics, filters and exports so decisions are based on current data." },
      { title: "Internal tools", description: "Replace spreadsheets and manual steps with fast, purpose-built workflows." },
      { title: "SaaS products & MVPs", description: "Accounts, onboarding and the core features you need to launch." },
      { title: "Roles & permissions", description: "Secure sign-in, user roles and audit trails from day one." },
      { title: "Integrations", description: "Connect payments, email, CRMs and the tools you already use." },
      { title: "Documentation & handover", description: "Clear docs, a tidy repository and a walkthrough for your team." },
    ],
    process: [
      { title: "Discover", description: "We map your workflow, users and must-have features in a free call." },
      { title: "Scope", description: "You receive a written scope, milestones and a fixed quote." },
      { title: "Design & build", description: "Regular demos let you try real screens as they're built." },
      { title: "Launch", description: "I deploy, migrate data if needed and walk your team through it." },
      { title: "Improve", description: "Fixes and new features as your needs evolve." },
    ],
    faqs: [
      {
        question: "How much does a custom web app cost?",
        answer:
          "It depends on scope, so every project gets a fixed quote after a short discovery call. Larger builds are split into milestones and you only pay as each one is delivered. Starting with a focused first version (an MVP) is often the fastest way to get value.",
      },
      {
        question: "How long does it take to build a web app?",
        answer:
          "A focused MVP or internal tool typically takes 4–8 weeks. Larger platforms take longer and are delivered in stages, so you see working software in regular demos rather than waiting until the end.",
      },
      {
        question: "Will I own the code?",
        answer:
          "Yes. Once the project is paid for, the code, designs and accounts are yours, and everything lives in a repository you control.",
      },
      {
        question: "Can you improve an existing app instead of starting over?",
        answer:
          "Often, yes. I'll review the current codebase and recommend whether to extend, refactor or rebuild — with clear reasons and costs for each option.",
      },
    ],
    relatedProjects: ["gatesense", "century-gate-vms", "expense-tracker"],
    cta: {
      title: "Let's scope your web app.",
      description: "Tell me what you need. You'll get a clear plan and a fixed quote.",
    },
  },
  {
    slug: "ai-solutions",
    icon: "ai",
    title: "AI Solutions & Automation",
    tagline: "Chatbots, AI integrations and automations that save hours every week.",
    highlights: ["AI chatbots trained on your content", "AI features inside your product", "Workflow automation across your tools"],
    projectType: "AI Solution / Automation",
    seo: {
      title: "AI Solutions Developer: Chatbots & Automation | Zohaib Ahmed",
      description:
        "Hire an AI solutions developer to build chatbots, LLM integrations and workflow automation that cut repetitive work and save your team hours every week.",
      keywords: ["AI solutions developer", "AI chatbot development", "LLM integration", "workflow automation"],
    },
    h1: "AI solutions and automation that save your team real time",
    intro:
      "AI is only useful when it solves a specific problem. I build practical AI solutions — chatbots that answer from your own content, AI features inside your existing product, and automations that take repetitive work off your team's plate — with clear boundaries, sensible running costs and results you can measure.",
    sections: [
      {
        heading: "Where AI actually helps",
        paragraphs: [
          "The best AI projects start small and target work that is repetitive, text-heavy or rule-based: answering common customer questions, summarising documents, drafting replies, sorting incoming requests or moving data between systems. These are tasks where a well-designed assistant can save hours every week without putting quality at risk.",
          "Before building anything, I'll look at your workflow and tell you where AI will pay off — and where a simple automation or a normal software feature would do the job better and cheaper.",
        ],
      },
      {
        heading: "How I build AI solutions",
        paragraphs: [
          "I integrate leading large language model (LLM) APIs into a secure Python (FastAPI) or Node.js backend, connect them to your documents, database or tools, and add guardrails so answers stay accurate and on-topic. Where a person should stay in the loop, the system drafts and your team approves.",
          "You also get visibility: logs of what the assistant did, usage and cost tracking, and simple ways to improve its answers over time.",
        ],
      },
      {
        heading: "Safe, private and maintainable",
        paragraphs: [
          "Your data is handled carefully. Sensitive information is kept out of prompts where possible, access is restricted by role, and keys and credentials never reach the browser. Everything is documented, so the solution keeps working as AI models — and your business — evolve.",
        ],
      },
    ],
    deliverables: [
      { title: "AI chatbots & assistants", description: "Answer customer or staff questions from your own knowledge base." },
      { title: "AI features in your product", description: "Summaries, smart search, drafting and classification inside your app." },
      { title: "Workflow automation", description: "Connect forms, email, spreadsheets, CRMs and databases so work flows on its own." },
      { title: "Document processing", description: "Pull out and organise information from documents and messages." },
      { title: "Human-in-the-loop review", description: "Approval steps wherever accuracy really matters." },
      { title: "Monitoring & cost control", description: "Usage dashboards, logs and limits — no surprise bills." },
    ],
    process: [
      { title: "Identify", description: "We pick one high-value, repetitive task to automate first." },
      { title: "Prototype", description: "A quick proof of concept, tested on your real examples." },
      { title: "Build", description: "Production integration with guardrails, logging and access control." },
      { title: "Launch", description: "Roll-out to your team, with training and clear fallbacks." },
      { title: "Expand", description: "Review the results and move on to the next workflow." },
    ],
    faqs: [
      {
        question: "Do I need my own AI model?",
        answer:
          "Almost never. Modern LLM APIs are capable enough for most business tasks. I connect them to your data and workflows, which is faster and far cheaper than training a model from scratch.",
      },
      {
        question: "Is my business data safe?",
        answer:
          "Data handling is designed in from the start: role-based access, minimal data in prompts, secrets kept on the server and AI providers chosen for their privacy terms. We agree exactly what data the system may use before building.",
      },
      {
        question: "What does an AI solution cost to run?",
        answer:
          "Running costs depend on usage and are usually modest for business workloads. I estimate them up front and build in usage tracking and limits, so costs stay predictable.",
      },
      {
        question: "Can AI connect to the tools we already use?",
        answer:
          "Usually, yes. If a tool has an API or an export, I can connect it — CRMs, help desks, spreadsheets, email, databases and more.",
      },
    ],
    relatedProjects: ["gatesense", "netpulse"],
    cta: {
      title: "Find out where AI can help.",
      description: "Share one task that eats your team's time. I'll show you how to automate it.",
    },
  },
  {
    slug: "business-websites",
    icon: "website",
    title: "Business Websites",
    tagline: "Fast, modern company and landing pages, ready to rank.",
    highlights: ["Responsive, high-performance pages", "Technical SEO & analytics setup", "Content that's easy to update"],
    projectType: "Business Website",
    seo: {
      title: "Next.js Developer for Hire: Business Websites | Zohaib Ahmed",
      description:
        "Next.js developer for hire building fast, SEO-ready business websites and landing pages that look premium, load instantly and turn visitors into enquiries.",
      keywords: ["Next.js developer for hire", "business website development", "landing page developer", "SEO-friendly website"],
    },
    h1: "Fast, SEO-ready business websites built with Next.js",
    intro:
      "Your website is often the first impression a client gets. As a Next.js developer, I build modern company websites and landing pages that load instantly, look premium on every screen and are structured to rank on Google — so more of the right visitors find you and get in touch.",
    sections: [
      {
        heading: "Built for speed and search",
        paragraphs: [
          "Speed matters to visitors and to Google. Every site I build is statically generated where possible, uses optimised images and fonts, and targets 95+ Lighthouse scores on mobile. Technical SEO is built in from the start: clean URLs, unique titles and descriptions, structured data, a sitemap and fast Core Web Vitals.",
          "That foundation means your content can compete in search results instead of being held back by a slow or poorly structured site.",
        ],
      },
      {
        heading: "Designed to convert",
        paragraphs: [
          "A good business website does more than look nice. Clear messaging, obvious calls to action, proof of your work and simple contact options guide visitors toward an enquiry. I'll help you structure each page around what your customers need to know before they reach out.",
          "Contact forms are validated, protected from spam and delivered straight to your inbox, with an automatic confirmation sent to the visitor.",
        ],
      },
      {
        heading: "Easy to own and update",
        paragraphs: [
          "You get a site that's simple to update: text, services and projects can be edited in one place without touching code, or connected to a CMS if your team publishes often. It's deployed on fast global hosting with HTTPS and connected to your own domain.",
        ],
      },
    ],
    deliverables: [
      { title: "Responsive design", description: "Polished on phones, tablets and large screens." },
      { title: "Performance", description: "Optimised images, fonts and code for near-instant loading." },
      { title: "Technical SEO", description: "Metadata, structured data, sitemap and clean URLs." },
      { title: "Analytics & Search Console", description: "Know where visitors come from and how they find you." },
      { title: "Lead capture", description: "Spam-protected forms plus WhatsApp and email shortcuts." },
      { title: "Easy content editing", description: "Update text and projects without calling a developer." },
    ],
    process: [
      { title: "Discover", description: "We agree goals, audience, pages and the action visitors should take." },
      { title: "Structure", description: "A sitemap and page outline built for clarity and search." },
      { title: "Design & build", description: "Responsive pages with real content, reviewed in a live preview." },
      { title: "Launch", description: "Domain, analytics and Search Console connected — and you're live." },
      { title: "Grow", description: "Optional updates, new pages and content support." },
    ],
    faqs: [
      {
        question: "How long does a business website take?",
        answer:
          "Most business websites and landing pages take 1–2 weeks once the content is ready. Larger sites with many pages take a little longer.",
      },
      {
        question: "Will my website rank on Google?",
        answer:
          "Every site is built with strong technical SEO and fast performance, which gives your content the best chance to rank. Rankings also depend on your content, competition and links over time — I'll explain what you can do to keep improving.",
      },
      {
        question: "Can I update the website myself?",
        answer:
          "Yes. Text, services and projects can be edited in one simple file, or I can connect a CMS if you'd prefer a visual editor.",
      },
      {
        question: "Do you help with domains and hosting?",
        answer:
          "Yes. I deploy your site to fast, reliable hosting, connect your domain with HTTPS and set up analytics and Google Search Console.",
      },
    ],
    relatedProjects: ["symbio"],
    cta: {
      title: "Ready for a website that works?",
      description: "Tell me about your business. I'll suggest the right pages and a clear quote.",
    },
  },
  {
    slug: "backend-apis",
    icon: "api",
    title: "Backend & APIs",
    tagline: "Secure, scalable backends that keep your systems in sync.",
    highlights: ["REST APIs & third-party integrations", "Database design — SQL & NoSQL", "Admin systems, auth & audit logs"],
    projectType: "Backend / API",
    seo: {
      title: "Backend & API Development (FastAPI, Node.js) | Zohaib Ahmed",
      description:
        "Backend and API development with Python FastAPI and Node.js: secure REST APIs, database design, integrations and admin systems that keep your data reliable.",
      keywords: ["backend development", "API development", "FastAPI developer", "Node.js developer"],
    },
    h1: "Backend and API development you can rely on",
    intro:
      "Behind every great app is a backend that is secure, fast and easy to extend. I design and build REST APIs, databases, integrations and admin systems with Python (FastAPI) and Node.js — the dependable foundation your web apps, mobile apps and partners connect to.",
    sections: [
      {
        heading: "APIs that are a pleasure to use",
        paragraphs: [
          "A well-designed API is predictable, documented and versioned. I build REST APIs with clear resource naming, consistent errors, input validation and automatically generated documentation, so front-end developers and partners can integrate quickly and confidently.",
          "Performance and reliability are planned from the start, with sensible caching, pagination, background jobs for slow work and monitoring that alerts you before users notice a problem.",
        ],
      },
      {
        heading: "Data you can trust",
        paragraphs: [
          "I design database schemas for PostgreSQL, SQL Server or MongoDB around how your data is actually used, with indexes, constraints and migrations that keep it fast and consistent as you grow. Where data lives in several systems, I build integrations that keep everything in sync.",
          "Admin panels give your team a safe way to view and manage records, with role-based access and audit logs that record who changed what, and when.",
        ],
      },
      {
        heading: "Security by default",
        paragraphs: [
          "Authentication, authorisation, rate limiting, input validation and careful secret management are standard, not extras. Your backend is tested, documented and deployed with a clear handover, so it is easy to maintain and extend.",
        ],
      },
    ],
    deliverables: [
      { title: "REST APIs", description: "Documented, versioned endpoints with validation and clear errors." },
      { title: "Database design", description: "Schemas, indexes and migrations for SQL and NoSQL databases." },
      { title: "Third-party integrations", description: "Payments, email, CRMs, ERPs and other services, connected reliably." },
      { title: "Authentication & roles", description: "Secure sign-in, permissions and API keys." },
      { title: "Admin systems & audit logs", description: "Manage data safely, with a full history of changes." },
      { title: "Background jobs & monitoring", description: "Scheduled tasks, queues and alerts for reliable operations." },
    ],
    process: [
      { title: "Review", description: "We map your data, systems and integration needs." },
      { title: "Design", description: "API contracts and database schema agreed before coding." },
      { title: "Build & test", description: "Endpoints built with validation, tests and documentation." },
      { title: "Deploy", description: "Secure deployment with monitoring and backups." },
      { title: "Support", description: "Maintenance, scaling and new endpoints as you grow." },
    ],
    faqs: [
      {
        question: "Which backend technologies do you use?",
        answer:
          "Mainly Python with FastAPI or Flask, and Node.js, with PostgreSQL, SQL Server or MongoDB for data. If you already have a stack, I can work within it.",
      },
      {
        question: "Can you integrate with our existing systems?",
        answer:
          "Yes. I connect apps to third-party APIs, existing databases and internal systems, and build sync jobs where systems can't talk to each other directly.",
      },
      {
        question: "Do you write API documentation?",
        answer:
          "Always. APIs come with interactive, automatically generated documentation (OpenAPI/Swagger) and a short guide for your developers.",
      },
      {
        question: "How do you keep the backend secure?",
        answer:
          "Validated inputs, authentication and role-based access, rate limiting, encrypted connections, secrets kept out of code and audit logs for sensitive actions.",
      },
    ],
    relatedProjects: ["century-gate-vms", "netpulse", "gatesense"],
    cta: {
      title: "Need a solid backend?",
      description: "Tell me what you're connecting. I'll design an API and data model that scales.",
    },
  },
] as const satisfies readonly Service[];

export type ServiceSlug = (typeof services)[number]["slug"];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function serviceHref(slug: string): `/services/${string}` {
  return `/services/${slug}`;
}
