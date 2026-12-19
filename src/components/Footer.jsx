import { createElement } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { CONTACT } from "../config/seo";
import ShareButton from "./ShareButton";

const socialLinks = [
  {
    href: `mailto:${CONTACT.email}`,
    label: `Email ${CONTACT.email}`,
    icon: Mail,
    external: false,
  },
  {
    href: CONTACT.linkedinUrl,
    label: "Jatin Prajapati on LinkedIn",
    icon: Linkedin,
    external: true,
  },
  {
    href: CONTACT.githubUrl,
    label: "Jatin Prajapati on GitHub",
    icon: Github,
    external: true,
  },
];

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-line md:mt-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 text-center text-sm text-muted/85 md:flex-row md:justify-between md:px-6 md:py-10 md:text-left">
        <div>
          <p className="text-fg">
            © {new Date().getFullYear()} Jatin Prajapati
          </p>
          <p className="mt-0.5 text-xs text-muted">
            Full-Stack Software Developer · {CONTACT.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 md:justify-end">
          <nav
            aria-label="Footer social links"
            className="flex items-center gap-2"
          >
            {socialLinks.map(({ href, label, icon, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-muted transition-colors active:scale-95 [@media(hover:hover)]:hover:border-accent/40 [@media(hover:hover)]:hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {createElement(icon, { size: 16, "aria-hidden": true })}
              </a>
            ))}
          </nav>

          <ShareButton align="right" />
        </div>
      </div>
    </footer>
  );
}
