# Zohaib Ahmed — Portfolio & Services

A fast, minimal, search-optimised website built to win client projects and show recruiters real work. It uses Next.js (App Router), TypeScript and Tailwind CSS 4. Every page is statically generated.

## Features

- **Pages**
  - `/` is a conversion-focused home page: hero, tech ticker, problem → solution, services, work, process, why me, about, FAQ, contact form and a final call to action.
  - `/services` plus one page per service, each with long-form copy, deliverables, process, FAQ and related case studies.
  - `/work` plus one case study per project, each laid out as problem → solution → result → tech stack.
  - `/about` has your story, how you work, your skills and selected work.
  - `/blog` uses MDX and is **switched off by default**; turning it on is a one-line change.
  - A custom 404 page.
- **Design:** an original, Apple-inspired minimal style. It uses white and `#F5F5F7` surfaces, one `#0071E3` accent, huge Inter headlines, a frosted 48px nav, pill buttons and 28px cards, with no shadows or gradients. Light mode is the default and the dark-mode toggle remembers the visitor's choice.
- **SEO**
  - Every page has its own title and description, a canonical URL, Open Graph and Twitter tags, and a generated 1200×630 social image (with custom images for each service, case study and post).
  - `sitemap.xml` and `robots.txt`.
  - JSON-LD structured data: Person, ProfessionalService and WebSite on every page; FAQPage on pages with an FAQ; BreadcrumbList on subpages; Service on service pages; BlogPosting on posts.
  - Favicon set, web manifest, and optional Google Search Console verification.
- **Performance**
  - Static HTML everywhere, server components by default, and self-hosted Inter via `next/font`.
  - Images go through `next/image`, which serves AVIF/WebP at explicit sizes and lazy-loads them.
  - The scroll fade-up animates only transform and opacity, never hides content from search engines, and switches off when a visitor prefers reduced motion.
- **Accessibility:** a skip link, semantic landmarks, exactly one H1 per page, logical heading order, keyboard-friendly menu and accordions, visible focus rings, labelled form fields, and descriptive link text.
- **Contact form:** React Hook Form + Zod, validated in the browser and on the server. It has a honeypot field, per-IP rate limiting and a same-origin check. Nodemailer sends you the enquiry and the client an auto-reply. "Get a quote" buttons on any page pre-select the matching project type.

## Tech stack

Next.js 16 · React 19 · TypeScript (strict) · Tailwind CSS 4 · Framer Motion · lucide-react · Zod · React Hook Form · Nodemailer · next-mdx-remote · Vercel Analytics (optional). No database.

## Local setup

Requirements: Node.js 20.9 or newer, and npm.

```bash
npm install
cp .env.example .env.local   # then fill in your SMTP details
npm run dev                  # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server |
| `npm run build` / `npm start` | Builds for production / serves the build |
| `npm run lint` | Runs ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | Generates Next.js route types, then runs `tsc --noEmit` |
| `npm run check` | Runs lint, typecheck and build in order |
| `npm run seo:audit` | Audits the running site; see [SEO checklist](#seo-checklist) |

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `SITE_URL` | Recommended | Your public URL, e.g. `https://zohaibahmed.dev`. Used for `metadataBase`, canonical links, the sitemap and social cards. On Vercel it falls back to the production domain |
| `WHATSAPP_NUMBER` | No | Your WhatsApp number with country code, e.g. `923001234567`. Overrides `content/site.ts` |
| `WHATSAPP_DISPLAY` | No | How the number is shown, e.g. `+92 300 1234567`. Defaults to `+<number>` |
| `SMTP_HOST` | Yes | SMTP server, e.g. `smtp.gmail.com` |
| `SMTP_PORT` | Yes | `465` uses TLS; `587` uses STARTTLS |
| `SMTP_USER` | Yes | SMTP username, usually your email address |
| `SMTP_PASS` | Yes | SMTP password. For Gmail, use an [App Password](https://myaccount.google.com/apppasswords) |
| `CONTACT_TO` | Yes | Inbox that receives enquiries |
| `SMTP_FROM` | No | `From` header. Defaults to `"Zohaib Ahmed" <SMTP_USER>` |
| `GOOGLE_SITE_VERIFICATION` | No | Adds the Google Search Console verification meta tag |
| `ENABLE_VERCEL_ANALYTICS` | No | Set to `true` after turning on Analytics in the Vercel dashboard |

Env vars are read at **build time** (the pages are static), so redeploy after changing them; Vercel does this when you click **Redeploy**.

If the SMTP variables are missing, the site still builds and runs. The form shows a friendly error with a direct email link, and the reason is logged on the server.

> `.env*` files are git-ignored. Only `.env.example` is committed.

## Editing content

All text lives in the `content/` folder, so you never need to touch components:

| File | What's in it |
| --- | --- |
| [`content/site.ts`](content/site.ts) | Personal details, links, home-page copy, about page, FAQ, form dropdowns, **SEO for the home/index pages**, feature switches |
| [`content/services.ts`](content/services.ts) | Each service page: tile copy, SEO, H1, long-form copy, deliverables, process, FAQ, related projects, CTA |
| [`content/projects.ts`](content/projects.ts) | Each case study: card copy, SEO, problem, solution, features, result, stack, links, optional screenshot |
| `content/blog/*.mdx` | Blog posts |

**Placeholders to replace** (search for `PLACEHOLDER`):

1. **WhatsApp:** `contactDetails.whatsappNumber` and `whatsappDisplay` (digits only, with country code, e.g. `923001234567`), or set the `WHATSAPP_NUMBER` / `WHATSAPP_DISPLAY` env vars instead.
2. **Domain:** `url`, or just set `SITE_URL`.
3. **Stats:** `hero.stats`, with your real numbers.
4. **Case studies:** review each one in `content/projects.ts` for accuracy. Add real metrics to `result`, point `github` at the repository (or remove it for private work), and add `live` / `cover` (a screenshot) if you have them.
5. **Photo:** done (`public/images/zohaib-ahmed.jpg`). To change it, add a square photo to `public/images/` and update `about.photo` (`src`, `width`, `height`).
6. **CV:** done. To update it, replace `public/cv/Zohaib-Ahmed-CV.pdf` (keep the file name).

**SEO copy rules:** keep each `seo.title` to **50–60 characters** and each `seo.description` to **140–160**. The build prints a `[seo]` warning if one is off, and `npm run seo:audit` checks the rendered pages.

**Adding a service or project:** add an entry to the array. Its page, sitemap entry, footer link, structured data and social image are created automatically. A service's `projectType` must be one of the `projectTypes` in `site.ts`.

## Blog (optional)

1. Set `features.blog` to `true` in `content/site.ts`. This adds `/blog` to the nav, footer and sitemap.
2. Write posts as MDX in `content/blog/your-slug.mdx`:

   ```mdx
   ---
   title: "A 50–60 character title"
   description: "A 140–160 character summary shown in search results."
   date: "2026-12-01"
   tags: ["Next.js", "SEO"]
   # updated: "2026-12-10"
   # draft: true       # hidden in production
   ---

   Your article in Markdown, with **MDX** support.
   ```

Reading time, `BlogPosting` structured data, breadcrumbs, a social image and the sitemap entry are all generated for you. An example draft post, `website-or-web-app.mdx`, is included. Remove `draft: true` to publish it, or delete it.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository. The framework preset is **Next.js**, so keep the default build settings.
3. Under **Settings → Environment Variables**, add `SITE_URL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` and `CONTACT_TO` (plus any optional ones) for **Production**, and for Preview if you want the form to work there too.
4. Deploy. Every push to `main` redeploys automatically.
5. Test the contact form on the live site. You should receive the enquiry, and the email address you entered should receive the auto-reply.

### Connect a custom domain

1. In Vercel, open the project, go to **Settings → Domains**, and add your domain (e.g. `zohaibahmed.dev`). Add `www.zohaibahmed.dev` too, and choose which one redirects to the other.
2. At your domain registrar, add the DNS records Vercel shows:
   - Apex domain: an **A** record pointing to the IP address Vercel shows.
   - `www`: a **CNAME** record pointing to the target Vercel shows (e.g. `cname.vercel-dns.com`).
   - Or switch your nameservers to Vercel and let Vercel manage DNS.
3. Wait for DNS to propagate (minutes to a few hours). HTTPS is issued automatically.
4. Set `SITE_URL=https://yourdomain.com` (and `url` in `content/site.ts`), then redeploy.

### After launch: get indexed

1. **Google Search Console:** add your domain property. If you use the HTML-tag method, put the token in `GOOGLE_SITE_VERIFICATION` and redeploy.
2. Submit `https://yourdomain.com/sitemap.xml` under **Sitemaps**.
3. **Vercel Analytics (optional):** enable it in the Vercel project, set `ENABLE_VERCEL_ANALYTICS=true` and redeploy.
4. Turn on the blog and publish regularly. Useful articles are the strongest way to grow search traffic over time.

## SEO checklist

`npm run seo:audit` (run it against `npm start`) crawls every URL in the sitemap and checks:

- Title and description lengths, canonical URL, `lang="en"`
- Exactly one `<h1>`, Open Graph and Twitter tags, BreadcrumbList on subpages
- `alt` text on every image, and that every internal link resolves

## Project structure

```
app/
  layout.tsx                  Fonts, site-wide metadata + JSON-LD, header/footer, analytics
  page.tsx                    Home page
  services/, work/, about/, blog/   Sub-pages (dynamic [slug] routes are statically generated)
  api/contact/route.ts        Contact endpoint (origin check → rate limit → validate → send)
  opengraph-image.tsx         Default social card (+ per-page cards in [slug] folders)
  sitemap.ts, robots.ts, manifest.ts, icon.svg, apple-icon.tsx, favicon.ico, not-found.tsx
components/
  ui/          Container, Section, SectionHeading, PageHeader, Button, TextLink, Card, Tag,
               Accordion, Field, Steps, ServiceTiles, ProjectCard, ProfilePhoto, Prose, icons
  layout/      Header, Footer, ThemeToggle, SkipLink, WhatsAppButton
  sections/    Home-page sections (+ ContactForm, QuoteLink, FinalCta)
  seo/         JsonLd, Breadcrumbs
  blog/        MDX component overrides
  motion/      Reveal (scroll fade-up)
content/       site.ts, services.ts, projects.ts, blog/*.mdx
lib/           seo, json-ld, og, blog, contact schema, mailer, rate limiter, theme, utils
scripts/       seo-audit.mjs
public/        Profile photo (images/zohaib-ahmed.jpg), CV (cv/Zohaib-Ahmed-CV.pdf)
```

## Notes

- **Rate limiting** is in memory: 5 messages per IP per 10 minutes. On serverless hosting each instance keeps its own count, so this is a speed bump for spam, not a global limit. For a strict limit, swap `lib/rate-limit.ts` for [Upstash Ratelimit](https://github.com/upstash/ratelimit-js).
- **Fonts** are self-hosted by `next/font`, so visitors' browsers never request Google Fonts.
