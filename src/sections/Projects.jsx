import { useState } from "react";
import { motion as Motion } from "framer-motion";
import { ArrowUpRight, Check, Github, Server, Share2 } from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import { projects } from "../data/projects";
import { SITE_URL } from "../config/seo";

function toSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function ProjectCard({ project, index }) {
  const [copied, setCopied] = useState(false);
  const slug = toSlug(project.title);
  const shareUrl = `${SITE_URL}/#project-${slug}`;

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${project.title} — Jatin Prajapati`,
          text: project.description,
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // User dismissed share sheet or clipboard denied
    }
  };

  return (
    <Motion.article
      id={`project-${slug}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.05 }}
      className="group flex scroll-mt-24 flex-col rounded-2xl border border-line bg-card p-5 transition-colors [@media(hover:hover)]:hover:border-accent/35 [@media(hover:hover)]:hover:bg-card2 md:rounded-3xl md:p-7"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-xl font-semibold text-fg transition-colors [@media(hover:hover)]:group-hover:text-accent md:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1 text-xs text-muted/85 sm:text-sm">
            {project.subtitle}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {project.github && project.github !== "#" && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg text-muted transition active:scale-95 [@media(hover:hover)]:hover:border-accent/40 [@media(hover:hover)]:hover:bg-card [@media(hover:hover)]:hover:text-accent"
            >
              <Github size={16} aria-hidden="true" />
            </a>
          )}

          {project.backend && project.backend !== "#" && (
            <a
              href={project.backend}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} backend repository on GitHub`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg text-muted transition active:scale-95 [@media(hover:hover)]:hover:border-accent/40 [@media(hover:hover)]:hover:bg-card [@media(hover:hover)]:hover:text-accent"
            >
              <Server size={16} aria-hidden="true" />
            </a>
          )}

          {project.link && project.link !== "#" && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live ${project.title} website`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg text-muted transition active:scale-95 [@media(hover:hover)]:hover:border-accent/40 [@media(hover:hover)]:hover:bg-card [@media(hover:hover)]:hover:text-accent"
            >
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={handleShare}
            aria-label={
              copied
                ? `Link copied for ${project.title}`
                : `Share or copy link to ${project.title}`
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg text-muted transition active:scale-95 [@media(hover:hover)]:hover:border-accent/40 [@media(hover:hover)]:hover:bg-card [@media(hover:hover)]:hover:text-accent"
          >
            {copied ? (
              <Check size={16} aria-hidden="true" className="text-accent" />
            ) : (
              <Share2 size={16} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted/90 sm:text-base">
        {project.description}
      </p>

      <dl className="mt-4 space-y-1.5 text-xs text-muted/90 sm:text-sm">
        {project.role && (
          <div className="flex flex-wrap gap-x-2">
            <dt className="font-medium text-fg">Role:</dt>
            <dd>{project.role}</dd>
          </div>
        )}
        {project.outcome && (
          <div className="flex flex-wrap gap-x-2">
            <dt className="font-medium text-fg">Outcome:</dt>
            <dd className="text-muted/80">{project.outcome}</dd>
          </div>
        )}
      </dl>

      <ul
        aria-label={`${project.title} tech stack`}
        className="mt-5 flex flex-wrap gap-2"
      >
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-line bg-card2 px-3 py-1 text-xs text-muted/90"
          >
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        <div className="h-[1px] w-full bg-line" />
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-xs uppercase tracking-[0.2em] text-accent">
            {project.status || "Project"}
          </p>
          <p className="text-xs text-muted/85">{project.year || ""}</p>
        </div>
      </div>
    </Motion.article>
  );
}

export default function Projects() {
  return (
    <SectionWrapper id="projects" label="Projects">
      <p className="mb-6 max-w-2xl text-sm leading-relaxed text-muted/90 sm:text-base">
        Selected web development and full-stack software projects demonstrating
        React.js frontends, REST API development, authentication, and MongoDB
        backends.
      </p>
      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
}
