import { Check, Download, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { ProfilePhoto } from "@/components/ui/profile-photo";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";

export const socialLinkClass =
  "inline-flex items-center gap-2 text-[17px] text-link underline-offset-4 hover:underline";

/** Download CV + GitHub + LinkedIn row, shared by the home section and /about. */
export function AboutLinks() {
  const { about, socials } = site;
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
      <Button href={about.cvPath} download size="lg">
        <Download aria-hidden="true" className="size-4" strokeWidth={2.25} />
        {about.cvLabel}
      </Button>
      <a href={socials.github} target="_blank" rel="noopener noreferrer" className={socialLinkClass}>
        <GitHubIcon className="size-5" />
        GitHub<span className="sr-only"> profile (opens in a new tab)</span>
      </a>
      <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className={socialLinkClass}>
        <LinkedInIcon className="size-5" />
        LinkedIn<span className="sr-only"> profile (opens in a new tab)</span>
      </a>
    </div>
  );
}

/** Home-page "About" section (the full story lives on /about). */
export function About() {
  const { about, person } = site;

  return (
    <Section id="about" aria-labelledby="about-title">
      <SectionHeading id="about-title" eyebrow={about.eyebrow} title={about.title} description={about.description} />

      <div className="mt-14 grid items-center gap-12 md:mt-20 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <ProfilePhoto />
        </Reveal>

        <Reveal delay={0.08}>
          <p className="inline-flex items-center gap-2 text-sm font-medium text-muted">
            <MapPin aria-hidden="true" className="size-4" strokeWidth={2} />
            Based in {person.location} · Working worldwide
          </p>
          <div className="mt-5 space-y-5 text-[19px] leading-relaxed">
            {about.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="mt-8 space-y-3">
            {about.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-[17px]">
                <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-link" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
          <TextLink href="/about" className="mt-8">
            {about.moreLabel}
          </TextLink>
          <div className="mt-8">
            <AboutLinks />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
