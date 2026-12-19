import { motion as Motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import { certifications } from "../data/certifications";

export default function Certifications() {
  return (
    <SectionWrapper id="certifications" label="Certifications">
      <div className="grid md:grid-cols-2 gap-4 md:gap-6">
        {certifications.map((c, i) => (
          <Motion.article
            key={c.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-line bg-card p-5 transition-colors [@media(hover:hover)]:hover:border-accent/35 [@media(hover:hover)]:hover:bg-card2 md:rounded-3xl md:p-6"
          >
            <h3 className="text-lg font-semibold text-fg">{c.name}</h3>
            <p className="mt-2 text-sm text-muted/85">{c.org}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted/80">
              {c.year}
            </p>
          </Motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}
