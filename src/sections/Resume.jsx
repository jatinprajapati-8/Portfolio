import { motion as Motion } from "framer-motion";
import { Download } from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import MagneticButton from "../components/MagneticButton";
import resumePdf from "../assets/resume.pdf";

export default function Resume() {
  return (
    <SectionWrapper id="resume" label="Resume">
      <div className="grid items-start gap-6 md:grid-cols-12">
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="md:col-span-7"
        >
          <h3 className="text-2xl font-semibold text-fg md:text-3xl">
            Resume — clean, verified &amp; project-focused.
          </h3>

          <p className="mt-4 leading-relaxed text-muted/90">
            Download the latest version of my resume covering software
            development, web application development, and mobile application
            development.
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row md:mt-7">
            <MagneticButton
              as="a"
              href={resumePdf}
              download="Jatin-Prajapati-Resume.pdf"
              className="w-full sm:w-auto"
            >
              <span className="flex items-center gap-2">
                <Download size={16} aria-hidden="true" />
                Download Resume
              </span>
            </MagneticButton>

            <a
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-line px-5 py-3 text-center text-sm text-muted transition-colors [@media(hover:hover)]:hover:border-accent/40 [@media(hover:hover)]:hover:bg-accent/5 [@media(hover:hover)]:hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto"
            >
              View in New Tab
            </a>
          </div>
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="md:col-span-5"
        >
          <div className="rounded-2xl border border-line bg-card p-5 md:rounded-3xl md:p-6">
            <h3 className="text-xs uppercase tracking-[0.35em] text-muted/80">
              Highlights
            </h3>

            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted/90">
              <li>Full-stack apps with clean UI + strong backend</li>
              <li>Auth, APIs, database models, real-time messaging</li>
              <li>Production-like folder structure and scalability</li>
            </ul>
          </div>
        </Motion.div>
      </div>
    </SectionWrapper>
  );
}
