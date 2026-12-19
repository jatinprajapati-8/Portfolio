import { motion as Motion } from "framer-motion";
import { Check, Code2, Database, Server, Smartphone } from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import { services } from "../data/services";

const icons = [Code2, Smartphone, Server, Database];

export default function Services() {
  return (
    <SectionWrapper id="services" label="Services">
      <div className="max-w-2xl">
        <h3 className="text-2xl font-semibold text-fg md:text-3xl">
          What I build across web, mobile, and backend.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted/90 sm:text-base">
          Full-stack software development covering React.js frontends, React
          Native mobile apps, Node.js REST APIs, and MongoDB databases.
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 md:gap-6">
        {services.map((service, index) => {
          const Icon = icons[index] || Code2;
          return (
            <Motion.article
              key={service.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-2xl border border-line bg-card p-5 transition-colors [@media(hover:hover)]:hover:border-accent/35 [@media(hover:hover)]:hover:bg-card2 md:rounded-3xl md:p-6"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h4 className="text-lg font-semibold text-fg md:text-xl">
                  {service.title}
                </h4>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted/90 sm:text-base">
                {service.description}
              </p>

              <ul className="mt-4 space-y-2 text-xs text-muted/90 sm:text-sm">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      size={15}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Motion.article>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
