#!/usr/bin/env node
/**
 * SEO audit for the running site.
 *
 *   npm run build && npm start        # in one terminal
 *   npm run seo:audit                 # in another (default: http://localhost:3000)
 *   node scripts/seo-audit.mjs http://localhost:3100
 *
 * For every URL in sitemap.xml it checks: title (50–60 chars), meta description
 * (140–160), canonical, exactly one <h1>, Open Graph + Twitter tags, JSON-LD,
 * <img> alt text, and that every internal link resolves (no broken links).
 */

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/+$/, "");
const TITLE = [50, 60];
const DESCRIPTION = [140, 160];

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
const metaContent = (html, key, value) => {
  const tag = html.match(new RegExp(`<meta[^>]*${key}="${value}"[^>]*>`))?.[0];
  return tag ? decode(attr(tag, "content") ?? "") : undefined;
};

async function get(url) {
  const res = await fetch(url, { redirect: "manual" });
  const type = res.headers.get("content-type") ?? "";
  return { status: res.status, text: /text|xml|json/.test(type) ? await res.text() : "" };
}

const problems = [];
const report = (page, msg) => problems.push(`${page}: ${msg}`);

// 1. Sitemap + robots
const sitemap = await get(`${base}/sitemap.xml`);
if (sitemap.status !== 200) {
  console.error(`Could not load ${base}/sitemap.xml (HTTP ${sitemap.status}). Is the site running?`);
  process.exit(1);
}
const locs = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const paths = locs.map((loc) => new URL(loc).pathname);

const robots = await get(`${base}/robots.txt`);
if (!/Sitemap:/i.test(robots.text)) report("/robots.txt", "no Sitemap line");

// 2. Pages
const internalLinks = new Set();
const rows = [];

for (const path of paths) {
  const { status, text: html } = await get(`${base}${path}`);
  if (status !== 200) {
    report(path, `HTTP ${status}`);
    continue;
  }

  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  const description = metaContent(html, "name", "description") ?? "";
  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*>/)?.[0];
  const h1Count = (html.match(/<h1[\s>]/g) ?? []).length;
  const jsonLdTypes = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => {
    try {
      const data = JSON.parse(m[1]);
      const items = Array.isArray(data) ? data : data["@graph"] ?? [data];
      return items.map((item) => item["@type"]);
    } catch {
      report(path, "invalid JSON-LD");
      return [];
    }
  });

  if (title.length < TITLE[0] || title.length > TITLE[1]) report(path, `title ${title.length} chars: "${title}"`);
  if (description.length < DESCRIPTION[0] || description.length > DESCRIPTION[1])
    report(path, `description ${description.length} chars`);
  if (!canonical) report(path, "missing canonical");
  if (h1Count !== 1) report(path, `${h1Count} <h1> elements (expected 1)`);
  if (!metaContent(html, "property", "og:title")) report(path, "missing og:title");
  if (!metaContent(html, "property", "og:image")) report(path, "missing og:image");
  if (!metaContent(html, "name", "twitter:card")) report(path, "missing twitter:card");
  if (!/<html[^>]*lang="en"/.test(html)) report(path, 'missing lang="en"');
  if (path !== "/" && !jsonLdTypes.includes("BreadcrumbList")) report(path, "missing BreadcrumbList JSON-LD");

  for (const img of html.match(/<img[^>]*>/g) ?? []) {
    if (!/\salt="[^"]+"/.test(img)) report(path, `<img> without alt: ${img.slice(0, 80)}…`);
  }
  for (const m of html.matchAll(/<a[^>]*href="([^"]+)"/g)) {
    const href = decode(m[1]);
    if (href.startsWith("/") && !href.startsWith("//")) internalLinks.add(href.split("#")[0] || "/");
  }

  rows.push({ path, title: title.length, desc: description.length, h1: h1Count, jsonLd: [...new Set(jsonLdTypes)].join(", ") });
}

// 3. Internal links
for (const link of internalLinks) {
  const { status } = await get(`${base}${link}`);
  if (status >= 400) report(link, `broken internal link (HTTP ${status})`);
}

console.table(rows);
console.log(`Checked ${paths.length} pages and ${internalLinks.size} unique internal links.`);
if (problems.length > 0) {
  console.log(`\n${problems.length} problem(s):`);
  for (const p of problems) console.log(`  ✗ ${p}`);
  process.exit(1);
}
console.log("✓ No SEO problems found.");
