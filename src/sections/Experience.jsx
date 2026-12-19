import { motion as Motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import {
  experience,
  linkedinProfileUrl,
} from "../data/experience";

function ExperienceCard({ entry, index }) {
  const [startLabel, endLabel] = entry.period.split(" - ");
  const headingId = `experience-${index}-heading`;

  return (
    <Motion.article
      aria-labelledby={headingId}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay: index * 0.06 }}
      className="rounded-2xl border border-line bg-card p-5 md:rounded-3xl md:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 id={headingId} className="text-lg font-semibold text-fg md:text-xl">
            {entry.role}
          </h4>
          <p className="mt-1 text-sm text-muted/90">{entry.company}</p>
        </div>
        {entry.current && (
          <span className="shrink-0 rounded-full border border-accent/35 bg-accent/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-accent">
            Current
          </span>
        )}
      </div>

      <p className="mt-4 text-sm text-muted/80">
        {entry.employmentType}
        {entry.workMode ? ` · ${entry.workMode}` : ""}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-fg">
        <time dateTime={entry.startDate}>{startLabel}</time>
        <span aria-hidden="true" className="text-muted/60">
          ·
        </span>
        {entry.endDate ? (
          <time dateTime={entry.endDate}>{endLabel}</time>
        ) : (
          <span>{endLabel}</span>
        )}
        <span aria-hidden="true" className="text-muted/60">
          ·
        </span>
        <span className="text-muted/80">{entry.duration}</span>
      </div>

      {entry.location && (
        <p className="mt-2 text-sm text-muted/80">{entry.location}</p>
      )}

      <div className="mt-4 flex flex-wrap gap-2 md:mt-5">
        {entry.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-line bg-card2 px-3 py-1 text-xs text-muted/90"
          >
            {skill}
          </span>
        ))}
      </div>
    </Motion.article>
  );
}

export default function Experience() {
  return (
    <SectionWrapper id="experience" label="Experience">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="text-2xl font-semibold text-fg md:text-3xl">
            Professional Experience
          </h3>
        </div>

        <a
          href={linkedinProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 w-fit items-center gap-2 text-sm text-muted transition-colors [@media(hover:hover)]:hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          View LinkedIn profile
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {experience.map((entry, index) => (
          <ExperienceCard
            key={`${entry.company}-${entry.role}`}
            entry={entry}
            index={index}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
