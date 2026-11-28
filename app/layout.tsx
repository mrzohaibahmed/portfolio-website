import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { navLinks, site } from "@/content/site";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SkipLink } from "@/components/layout/skip-link";
import { RevealController } from "@/components/motion/reveal-controller";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { JsonLd } from "@/components/seo/json-ld";
import { siteJsonLd } from "@/lib/json-ld";
import { siteUrl } from "@/lib/site-url";
import { themeColors, themeInitScript } from "@/lib/theme";
import "./globals.css";

// Self-hosted by next/font at build time — no requests to Google from the browser.
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION;
const analyticsEnabled = process.env.ENABLE_VERCEL_ANALYTICS === "true";

/** Site-wide defaults. Every page sets its own title, description and canonical URL. */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.seo.home.title, template: `%s | ${site.person.name}` },
  description: site.seo.home.description,
  authors: [{ name: site.person.name, url: siteUrl }],
  creator: site.person.name,
  applicationName: site.person.name,
  category: "technology",
  openGraph: { type: "website", locale: "en_US", siteName: site.person.name },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: themeColors.light,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" data-scroll-behavior="smooth" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <SkipLink />
        <JsonLd data={siteJsonLd()} />
        <Header name={site.person.name} role={site.person.role} ctaLabel={site.ctaLabel} links={navLinks()} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <RevealController />
        {analyticsEnabled ? <Analytics /> : null}
      </body>
    </html>
  );
}
