/**
 * PROJECTS — one entry per case study (/work/<slug>).
 * The first few fields also power the project cards on the home page.
 * Keep `seo.title` 50–60 characters and `seo.description` 140–160 characters.
 *
 * PLACEHOLDER: review every case study for accuracy, add real metrics to
 * `result` where you have them (e.g. "cut check-in time from 3 min to 20 s"),
 * point `github` at each repository and add `live` / `cover` if available.
 */
import type { SeoFields } from "@/content/site";

export interface StackItem {
  name: string;
  /** What it was used for in this project. */
  use: string;
}

export interface Project {
  /** URL segment: /work/<slug>. */
  slug: string;
  title: string;
  category: string;
  /** One line for cards. */
  outcome: string;
  tags: readonly string[];
  /** Repository URL. Remove for private/client work. */
  github?: string;
  /** Live site URL, if public. */
  live?: string;
  /** Optional screenshot: put it in /public/images/work and set its real size. */
  cover?: { src: string; alt: string; width: number; height: number };
  seo: SeoFields;
  summary: string;
  facts: readonly { label: string; value: string }[];
  problem: readonly string[];
  solution: readonly string[];
  features: readonly string[];
  result: readonly string[];
  stack: readonly StackItem[];
  /** Slugs from content/services.ts — linked as "Services used". */
  services: readonly string[];
}

export const projects = [
  {
    slug: "netpulse",
    title: "NetPulse",
    category: "Monitoring platform",
    outcome:
      "Spots outages the moment they happen, alerts the right people and triggers automated recovery — less downtime, fewer fire drills.",
    tags: ["Python", "Flask", "React", "MongoDB"],
    github: "https://github.com/mrzohaibahmed", // PLACEHOLDER — repository URL
    seo: {
      title: "NetPulse Case Study: Real-Time Monitoring | Zohaib Ahmed",
      description:
        "How NetPulse gives teams real-time visibility of their infrastructure, with automated alerts and recovery that reduce downtime. Built with Python and React.",
    },
    summary:
      "NetPulse is a real-time infrastructure monitoring platform. It watches critical systems around the clock, alerts the right people the moment something goes wrong and can trigger automated recovery — turning outages from long fire drills into short, well-handled events.",
    facts: [
      { label: "Type", value: "Operations platform" },
      { label: "Role", value: "Full-stack development" },
      { label: "Stack", value: "Python, Flask, React, MongoDB" },
    ],
    problem: [
      "When critical systems go down, every minute counts. Without central monitoring, problems are often discovered by users first, alerts reach the wrong people — or nobody at all — and recovery depends on someone remembering the right manual steps.",
      "The team needed one place to see the health of their infrastructure in real time, be notified instantly and resolve common failures without waiting for a person to step in.",
    ],
    solution: [
      "I built NetPulse as a web platform with a Python (Flask) backend that continuously runs health checks, a React dashboard that shows the live status of every monitored system, and MongoDB to store status history and events.",
      "When a check fails, NetPulse alerts the right people and, for known failure types, runs automated recovery actions — then records exactly what happened for later review.",
    ],
    features: [
      "Live status dashboard for every monitored system",
      "Instant alerts routed to the right people",
      "Automated recovery for common failures",
      "Incident history and uptime reporting",
      "Configurable checks and thresholds",
    ],
    result: [
      "The team moved from reacting to user complaints to knowing about problems first. Common failures recover automatically, alerts reach the right person immediately and the incident history makes recurring issues easy to spot and fix for good.",
    ],
    stack: [
      { name: "Python", use: "Health checks, alerting and recovery logic" },
      { name: "Flask", use: "REST API behind the dashboard" },
      { name: "React", use: "Real-time monitoring dashboard" },
      { name: "MongoDB", use: "Status history and event storage" },
    ],
    services: ["custom-web-apps", "backend-apis"],
  },
  {
    slug: "gatesense",
    title: "GateSense",
    category: "AI attendance system",
    outcome:
      "Replaces manual timesheets with accurate, automatic attendance — with a live dashboard, shift management and payroll-ready reports.",
    tags: ["Python", "FastAPI", "React", "SQL Server"],
    github: "https://github.com/mrzohaibahmed", // PLACEHOLDER — repository URL
    seo: {
      title: "GateSense Case Study: AI Attendance System | Zohaib Ahmed",
      description:
        "GateSense replaces manual timesheets with AI-powered, automatic attendance tracking, plus a live dashboard, shift management and payroll-ready reports.",
    },
    summary:
      "GateSense is an AI-powered attendance system. It records attendance automatically and gives managers a live view of who's on site, shift schedules and payroll-ready reports — replacing manual timesheets and the errors that come with them.",
    facts: [
      { label: "Type", value: "Workforce management system" },
      { label: "Role", value: "Full-stack development" },
      { label: "Stack", value: "Python, FastAPI, React, SQL Server" },
    ],
    problem: [
      "Manual attendance — paper registers, spreadsheets or punch cards — is slow, easy to get wrong and painful to reconcile at the end of the month. Managers had no live view of who was on site, and HR spent hours turning raw records into payroll-ready reports.",
      "The organisation wanted attendance captured automatically and accurately, with shift rules applied consistently and reports available on demand.",
    ],
    solution: [
      "I built GateSense with a Python (FastAPI) backend that uses AI to record attendance automatically, a React dashboard for managers and HR, and SQL Server for reliable, structured records.",
      "Shift schedules, late arrivals and overtime rules are applied automatically, and managers can view live attendance and export reports in a couple of clicks.",
    ],
    features: [
      "Automatic, AI-powered attendance capture",
      "Live dashboard showing who's on site",
      "Shift scheduling with late-arrival and overtime rules",
      "Payroll-ready reports and exports",
      "Role-based access for managers and HR",
    ],
    result: [
      "Manual timesheets were replaced by accurate, automatic records. Managers get a real-time view of attendance, shift rules are applied consistently, and month-end reporting is a quick export instead of a manual reconciliation exercise.",
    ],
    stack: [
      { name: "Python", use: "AI attendance processing" },
      { name: "FastAPI", use: "High-performance REST API" },
      { name: "React", use: "Manager and HR dashboard" },
      { name: "SQL Server", use: "Attendance, shift and employee records" },
    ],
    services: ["ai-solutions", "custom-web-apps", "backend-apis"],
  },
  {
    slug: "century-gate-vms",
    title: "Century Gate VMS",
    category: "Enterprise visitor management",
    outcome:
      "Secure QR visitor passes and a complete audit trail — faster front-desk check-ins and full visibility of who's on site.",
    tags: ["FastAPI", "Next.js", "SQL Server"],
    github: "https://github.com/mrzohaibahmed", // PLACEHOLDER — repository URL
    seo: {
      title: "Century Gate VMS: Enterprise Visitor System | Zohaib Ahmed",
      description:
        "Century Gate VMS is an enterprise visitor management system with secure QR passes, fast front-desk check-in and complete audit logging for security teams.",
    },
    summary:
      "Century Gate VMS is an enterprise visitor management system. Visitors receive secure QR passes, reception checks them in within moments, and security teams get a complete, searchable audit trail of everyone who comes and goes.",
    facts: [
      { label: "Type", value: "Enterprise security system" },
      { label: "Role", value: "Full-stack development" },
      { label: "Stack", value: "FastAPI, Next.js, SQL Server" },
    ],
    problem: [
      "Paper visitor logs and manual sign-ins slow down busy front desks and leave security teams with incomplete records. It's hard to know who is on site at any moment — and harder still to answer questions after an incident.",
      "The organisation needed visitor registration that was quick for guests, simple for reception and rigorous enough for security and compliance.",
    ],
    solution: [
      "I built Century Gate VMS with a FastAPI backend, a Next.js web app for hosts, reception and security staff, and SQL Server for dependable records.",
      "Hosts pre-register their visitors, who receive a secure QR pass. On arrival, reception scans the pass to check them in, and every action — registration, check-in, check-out and changes — is written to an audit log.",
    ],
    features: [
      "Visitor pre-registration by hosts",
      "Secure QR visitor passes",
      "Fast QR check-in and check-out at reception",
      "Live view of visitors currently on site",
      "Complete, searchable audit logging",
      "Role-based access for hosts, reception and security",
    ],
    result: [
      "Check-ins are faster and consistent, security teams always know who is on site, and a complete audit trail makes compliance checks and incident reviews straightforward.",
    ],
    stack: [
      { name: "FastAPI", use: "Secure REST API and business rules" },
      { name: "Next.js", use: "Web app for hosts, reception and security" },
      { name: "SQL Server", use: "Visitor records and audit logs" },
    ],
    services: ["custom-web-apps", "backend-apis"],
  },
  {
    slug: "expense-tracker",
    title: "Expense Tracker",
    category: "Finance app",
    outcome:
      "A secure multi-user app with categorised spending and clear reports, so people always know where their money goes.",
    tags: ["Next.js", "TypeScript", "Supabase"],
    github: "https://github.com/mrzohaibahmed", // PLACEHOLDER — repository URL
    seo: {
      title: "Expense Tracker Case Study: Finance Web App | Zohaib Ahmed",
      description:
        "A secure, multi-user expense tracker built with Next.js, TypeScript and Supabase: private accounts, categorised spending and clear reports on where money goes.",
    },
    summary:
      "Expense Tracker is a secure, multi-user personal finance app. Each user gets a private account to log spending, organise it into categories and see clear reports that show exactly where their money goes.",
    facts: [
      { label: "Type", value: "Personal finance web app" },
      { label: "Role", value: "Full-stack development" },
      { label: "Stack", value: "Next.js, TypeScript, Supabase" },
    ],
    problem: [
      "Tracking spending in notes or spreadsheets is tedious, easy to abandon and hard to analyse. People want a quick way to record expenses and a clear picture of their habits — with confidence that their financial data stays private.",
    ],
    solution: [
      "I built a full-stack web app with Next.js and TypeScript, with Supabase handling authentication and the Postgres database. Access rules ensure each user can only ever see their own data.",
      "Adding an expense takes seconds, categories keep everything organised, and reports summarise spending by category and period.",
    ],
    features: [
      "Secure sign-up and login",
      "Private, per-user data",
      "Fast expense entry with categories",
      "Spending reports by category and period",
      "Responsive design for phone and desktop",
    ],
    result: [
      "Users get a simple, private way to stay on top of their spending, with reports that turn raw transactions into clear insights.",
    ],
    stack: [
      { name: "Next.js", use: "Full-stack React framework" },
      { name: "TypeScript", use: "Type-safe code end to end" },
      { name: "Supabase", use: "Authentication and Postgres database" },
    ],
    services: ["custom-web-apps"],
  },
  {
    slug: "symbio",
    title: "Symbio",
    category: "Marketing website",
    outcome:
      "A fast, polished production website for a consulting firm that presents its services with credibility and turns visitors into enquiries.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    github: "https://github.com/mrzohaibahmed", // PLACEHOLDER — repository URL (or add `live`)
    seo: {
      title: "Symbio Case Study: Consulting Firm Website | Zohaib Ahmed",
      description:
        "Symbio is a fast, polished production website for a consulting firm, built with Next.js, React and Tailwind CSS to build credibility and win new enquiries.",
    },
    summary:
      "Symbio is the production marketing website for a consulting firm. It presents the firm's services with clarity and credibility, loads quickly on every device and guides visitors toward getting in touch.",
    facts: [
      { label: "Type", value: "Company website" },
      { label: "Role", value: "Web development" },
      { label: "Stack", value: "Next.js, React, Tailwind CSS" },
    ],
    problem: [
      "A consulting firm's website has to earn trust in seconds. The firm needed a modern site that explained its services clearly, reflected the quality of its work and made it easy for prospective clients to get in touch.",
    ],
    solution: [
      "I built the site with Next.js, React and Tailwind CSS: statically generated pages for speed, a clean, responsive layout and clear calls to action throughout.",
      "Content is structured around the questions prospective clients ask, and solid technical SEO helps the right people find the firm in search.",
    ],
    features: [
      "Responsive, modern design",
      "Fast, statically generated pages",
      "Clear service pages and calls to action",
      "SEO-friendly structure and metadata",
      "Live in production",
    ],
    result: [
      "The firm has a fast, credible online presence that represents its brand well and turns visitors into enquiries.",
    ],
    stack: [
      { name: "Next.js", use: "Static generation and routing" },
      { name: "React", use: "Component-based UI" },
      { name: "Tailwind CSS", use: "Consistent, responsive styling" },
    ],
    services: ["business-websites"],
  },
] as const satisfies readonly Project[];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function projectHref(slug: string): `/work/${string}` {
  return `/work/${slug}`;
}
