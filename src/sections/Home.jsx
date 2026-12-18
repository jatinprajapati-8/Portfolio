import { motion as Motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Atom } from "lucide-react";
import MagneticButton from "../components/MagneticButton";
import me from "../assets/me.jpeg";

const headlineWords = [
  "I",
  "turn",
  "ideas",
  "into",
  "impactful",
  "digital",
  "experiences.",
];

const headlineVariants = {
  hidden: {},
  visible: {
    transition: { delayChildren: 0.08, staggerChildren: 0.065 },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Home() {
  const reduceMotion = useReducedMotion();
  const initial = reduceMotion ? false : "hidden";

  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      tabIndex={-1}
      className="scroll-mt-24 pb-6 pt-6 md:pb-8 md:pt-16"
    >
      <div className="relative overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-card to-card2 md:rounded-[32px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-card2 opacity-70 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-card opacity-70 blur-3xl" />
        </div>

        <div className="relative px-5 py-7 md:px-12 md:py-12">
          <div className="grid items-center gap-6 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-8">
              <Motion.div
                initial={initial}
                animate="visible"
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45, delay: 0.04 },
                  },
                }}
                className="flex flex-wrap items-center gap-x-4 gap-y-2"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/5 px-2.5 py-1 text-xs text-accent">
                  <Atom size={13} />
                  Full-Stack Developer
                </span>
              </Motion.div>

              <Motion.h1
                id="home-heading"
                aria-label="I turn ideas into impactful digital experiences."
                initial={initial}
                animate="visible"
                variants={headlineVariants}
                className="mt-4 max-w-4xl text-[1.75rem] font-semibold leading-[1.12] tracking-tight text-fg sm:text-4xl md:mt-5 md:text-6xl md:leading-[1.05]"
              >
                {headlineWords.map((word, index) => (
                  <Motion.span
                    key={word}
                    aria-hidden="true"
                    variants={wordVariants}
                    className={`mr-[0.22em] inline-block ${
                      index >= 6 ? "hero-highlight" : ""
                    }`}
                  >
                    {word}
                  </Motion.span>
                ))}
              </Motion.h1>

              <Motion.div
                initial={initial}
                animate="visible"
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.55,
                      delay: reduceMotion ? 0 : 0.42,
                    },
                  },
                }}
                className="mt-4 max-w-2xl text-sm leading-relaxed text-muted/90 sm:text-base md:mt-6"
              >
                <p>
                  Software Developer &amp; Full-Stack Engineer. React.js · React
                  Native · Node.js · Express · MongoDB · REST APIs.
                </p>
                <p className="mt-1">
                  Clean architecture, thoughtful design, and seamless digital
                  experiences.
                </p>
              </Motion.div>

              <Motion.div
                initial={initial}
                animate="visible"
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.5,
                      delay: reduceMotion ? 0 : 0.55,
                    },
                  },
                }}
                className="mt-6 flex flex-col gap-3 sm:flex-row md:mt-8"
              >
                <MagneticButton
                  onClick={() =>
                    document.getElementById("projects")?.scrollIntoView({
                      behavior: reduceMotion ? "auto" : "smooth",
                    })
                  }
                  className="w-full sm:w-auto"
                >
                  View Projects
                </MagneticButton>

                <button
                  type="button"
                  onClick={() =>
                    document.getElementById("contact")?.scrollIntoView({
                      behavior: reduceMotion ? "auto" : "smooth",
                    })
                  }
                  className="w-full rounded-full border border-line px-5 py-3 text-sm text-muted/90 transition-colors hover:border-accent/40 hover:bg-accent/5 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto"
                >
                  Contact
                </button>
              </Motion.div>
            </div>

            <Motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.7,
                delay: reduceMotion ? 0 : 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex justify-center md:col-span-4 md:justify-end"
            >
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute inset-2 rounded-[30px] bg-card2 blur-2xl"
                />
                <div className="relative rounded-[28px] border border-line bg-bg p-2">
                  <img
                    src={me}
                    alt="Jatin Prajapati"
                    width="280"
                    height="280"
                    fetchPriority="high"
                    decoding="async"
                    className="h-[240px] w-[240px] rounded-[22px] object-cover sm:h-[260px] sm:w-[260px] md:h-[280px] md:w-[280px]"
                  />
                </div>
                <p className="mt-3 text-center text-xs text-muted/80">
                  Jatin Prajapati • Full Stack Developer
                </p>
              </div>
            </Motion.div>
          </div>

          <a
            href="#about"
            aria-label="Scroll to About section"
            className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-full px-3 py-2 text-[10px] uppercase tracking-[0.25em] text-muted/80 transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>Scroll to explore</span>
            <Motion.span
              aria-hidden="true"
              animate={reduceMotion ? undefined : { y: [0, 4, 0] }}
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <ArrowDown size={14} />
            </Motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
