import { motion as Motion } from "framer-motion";
import { ArrowUpRight, Github, Server } from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import { projects } from "../data/projects";

function ProjectCard({ project, index }) {
  return (
    <Motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay: index * 0.06 }}
      className="group rounded-2xl border border-line bg-card p-5 transition-colors hover:border-accent/35 hover:bg-card2 md:rounded-3xl md:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-fg transition-colors group-hover:text-accent md:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-muted/80">{project.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          {project.github && project.github !== "#" && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title}: frontend repository`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg text-muted/80 transition hover:border-accent/40 hover:bg-card hover:text-accent active:scale-95"
            >
              <Github size={16} aria-hidden="true" />
            </a>
          )}

          {project.backend && project.backend !== "#" && (
            <a
              href={project.backend}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title}: backend repository`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg text-muted/80 transition hover:border-accent/40 hover:bg-card hover:text-accent active:scale-95"
            >
              <Server size={16} aria-hidden="true" />
            </a>
          )}

          {project.link && project.link !== "#" && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title}: live demo`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg text-muted/80 transition hover:border-accent/40 hover:bg-card hover:text-accent active:scale-95"
            >
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted/90 md:mt-5 md:text-base">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-2 md:mt-6">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-line bg-card2 px-3 py-1 text-xs text-muted/90"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-6 h-[1px] w-full bg-line" />
      <div className="mt-4 flex items-center justify-between">
        <p className="text-xs uppercase tracking-[0.25em] text-accent">
          {project.status || "Project"}
        </p>
        <p className="text-xs text-muted/80">{project.year || ""}</p>
      </div>
    </Motion.article>
  );
}

export default function Projects() {
  return (
    <SectionWrapper id="projects" label="Projects">
      <div className="grid md:grid-cols-2 gap-4 md:gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
}
