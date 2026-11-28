import type { Metadata } from "next";
import { site } from "@/content/site";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { ProblemSolution } from "@/components/sections/problem-solution";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { TechTicker } from "@/components/sections/tech-ticker";
import { WhyMe } from "@/components/sections/why-me";
import { Work } from "@/components/sections/work";
import { JsonLd } from "@/components/seo/json-ld";
import { faqJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ seo: site.seo.home, path: "/" });

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(site.faq.items)} />
      <Hero />
      <TechTicker title={site.techStack.title} items={site.techStack.items} />
      <ProblemSolution />
      <Services />
      <Work />
      <Process />
      <WhyMe />
      <About />
      <Faq />
      <Contact />
      <FinalCta />
    </>
  );
}
