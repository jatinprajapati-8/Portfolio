import { motion as Motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import MagneticButton from "../components/MagneticButton";
import meWebp from "../assets/jatin-prajapati-software-developer.webp";

export default function Home() {
  const reduceMotion = useReducedMotion();

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.55,
      delay: reduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      tabIndex={-1}
      className="scroll-mt-24 pb-8 pt-4 md:pb-12 md:pt-1"
    >
      <div className="grid gap-8 py-4 md:grid-cols-12 md:items-end md:gap-10 md:py-6 lg:gap-14 lg:py-8">
        {/* Left column */}
        <div className="md:col-span-7 lg:col-span-8">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-muted">
            <span
              className="h-2 w-2 rounded-full bg-accent"
              aria-hidden="true"
            />
            Open to new projects
          </p>

          {/* Single H1 on the page carrying primary keywords */}
          <Motion.h1
            id="home-heading"
            {...reveal(0.05)}
            className="text-[clamp(2rem,6vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-fg"
          >
            Full-Stack Developer Building Scalable Web &amp; Mobile{" "}
            <span className="hero-highlight">Applications</span>
          </Motion.h1>

          <Motion.div
            {...reveal(0.12)}
            className="mt-6 border-t border-line pt-5 md:mt-8 md:pt-7"
          >
            <p className="max-w-xl text-base leading-relaxed text-muted/90">
              I&apos;m{" "}
              <strong className="font-medium text-fg">Jatin Prajapati</strong>,
              a software developer who builds custom web applications, React
              Native mobile apps, and Node.js REST APIs backed by MongoDB and
              TypeScript.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <MagneticButton
                onClick={() => scrollToSection("contact")}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 font-medium sm:w-auto"
              >
                <span>Get in touch</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </MagneticButton>

              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-line px-5 py-3 text-sm font-medium text-fg transition-colors active:scale-[0.98] [@media(hover:hover)]:hover:border-accent/50 [@media(hover:hover)]:hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto"
              >
                View my projects
              </button>
            </div>

            <p className="mt-5 text-xs text-muted sm:text-sm">
              Core stack: React.js · React Native · TypeScript · Node.js ·
              Express.js · REST APIs · MongoDB
            </p>
          </Motion.div>
        </div>

        {/* Right column: optimized WebP portrait */}
        <Motion.figure
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: reduceMotion ? 0 : 0.14,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="md:col-span-5 lg:col-span-4"
        >
          <div className="mx-auto max-w-[320px] md:mx-0 md:max-w-none">
            <div className="aspect-[3/4] w-full overflow-hidden rounded-sm bg-card">
              <img
                src={meWebp}
                alt="Jatin Prajapati, full-stack software developer specializing in React.js, React Native, Node.js, and MongoDB"
                width="800"
                height="1067"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-[50%_20%] grayscale contrast-[1.08] brightness-[0.92] transition-[filter,transform] duration-500 ease-out [@media(hover:hover)]:hover:grayscale-0"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between border-t border-line pt-2.5 text-xs text-muted">
              <span>Jatin Prajapati</span>
              <span>Full-Stack Developer</span>
            </figcaption>
          </div>
        </Motion.figure>
      </div>

      {/* Scroll cue to services & portfolio */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <a
          href="#services"
          className="inline-flex min-h-11 items-center gap-2 text-xs text-muted transition-colors [@media(hover:hover)]:hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span>What I build</span>
          <ArrowDown size={13} aria-hidden="true" />
        </a>
        <a
          href="#about"
          className="inline-flex min-h-11 items-center gap-2 text-xs text-muted transition-colors [@media(hover:hover)]:hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span>About Jatin Prajapati</span>
        </a>
      </div>
    </section>
  );
}
