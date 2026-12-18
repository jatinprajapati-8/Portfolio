import { motion as Motion } from "framer-motion";
import { createElement } from "react";
import SectionWrapper from "../components/SectionWrapper";
import { skillCategories } from "../data/skills";

export default function About() {
  return (
    <SectionWrapper id="about" label="About">
      <div className="grid gap-6 md:grid-cols-12 md:gap-8">
        <Motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="md:col-span-5"
        >
          <h3 className="text-2xl font-semibold text-fg md:text-3xl">
            Developer focused on building meaningful digital experiences.
          </h3>

          <p className="mt-4 leading-relaxed text-muted/80">
            I’m Jatin Prajapati, a Software Engineer and JavaScript Developer
            with experience in both frontend and backend development. I build
            modern web and mobile applications using React, React Native, and
            TypeScript, along with backend technologies such as Node.js,
            Express.js, MongoDB, and MySQL. I also work with REST APIs to build
            reliable and scalable application experiences.
          </p>

          <div className="mt-6 space-y-3">
            {[
              "Clean & maintainable code",
              "Scalable full-stack solutions",
              "Pixel-perfect UI & smooth interactions",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="text-muted">✦</span>
                <span className="text-sm text-muted/90 md:text-base">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="md:col-span-7"
        >
          <div className="rounded-2xl border border-line bg-card p-5 md:p-6">
            <h3 className="text-sm uppercase tracking-[0.25em] text-muted/80">
              Skills
            </h3>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {skillCategories.map((category) => (
                <section key={category.name} aria-label={category.name}>
                  <h4 className="text-xs font-medium uppercase tracking-wide text-muted">
                    {category.name}
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {category.skills.map(({ name, icon }) => (
                      <li
                        key={name}
                        className="group inline-flex items-center gap-2 rounded-full border border-line bg-card2 px-3 py-2 text-xs text-fg transition-colors hover:border-accent/40"
                      >
                        {createElement(icon, {
                          size: 14,
                          "aria-hidden": true,
                          className:
                            "text-muted/70 transition-colors group-hover:text-accent",
                        })}
                        {name}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </Motion.div>
      </div>
    </SectionWrapper>
  );
}
