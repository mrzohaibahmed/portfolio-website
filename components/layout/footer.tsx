import Link from "next/link";
import { navLinks, site } from "@/content/site";
import { projects, projectHref } from "@/content/projects";
import { services, serviceHref } from "@/content/services";
import { Container } from "@/components/ui/container";
import { mailtoLink, whatsappLink } from "@/lib/utils";

const linkClass = "inline-block py-1 transition-colors hover:text-fg hover:underline underline-offset-4";

const connectLinks = [
  { label: "Email", href: mailtoLink(), external: false },
  { label: "WhatsApp", href: whatsappLink(), external: true },
  { label: "LinkedIn", href: site.socials.linkedin, external: true },
  { label: "GitHub", href: site.socials.github, external: true },
];

function Column({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <nav aria-labelledby={id}>
      <h2 id={id} className="font-semibold text-fg">
        {title}
      </h2>
      <ul className="mt-3 space-y-1">{children}</ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="tone-alt text-xs text-muted">
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="text-sm font-semibold text-fg">
              {site.person.name}
            </Link>
            <p className="mt-1">{site.person.role}</p>
            <p className="mt-4 max-w-xs leading-relaxed">{site.footer.tagline}</p>
          </div>

          <Column id="footer-services" title="Services">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={serviceHref(service.slug)} className={linkClass}>
                  {service.title}
                </Link>
              </li>
            ))}
          </Column>

          <Column id="footer-work" title="Case studies">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link href={projectHref(project.slug)} className={linkClass}>
                  {project.title}
                </Link>
              </li>
            ))}
          </Column>

          <Column id="footer-site" title="Explore">
            {navLinks()
              .filter((link) => !["/services", "/work"].includes(link.href))
              .map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
          </Column>

          <Column id="footer-connect" title="Connect">
            {connectLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={linkClass}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {link.label}
                  {link.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                </a>
              </li>
            ))}
          </Column>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Copyright © {new Date().getFullYear()} {site.person.name}. All rights reserved.
          </p>
          <a href="#main" className={linkClass}>
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
