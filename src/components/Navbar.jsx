import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion as Motion,
  useReducedMotion,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import ShareButton from "./ShareButton";

const links = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "certifications", label: "Certifications" },
];
const ACTIVE_SECTION_OFFSET = 128;

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const drawerRef = useRef(null);
  const restoreMenuFocusRef = useRef(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let frameId;

    const updateActiveSection = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => {
        const atPageBottom =
          window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2;
        const nextActive =
          (atPageBottom ? "contact" : undefined) ||
          [...links].reverse().find(({ id }) => {
            const section = document.getElementById(id);
            return (
              section &&
              section.getBoundingClientRect().top <= ACTIVE_SECTION_OFFSET
            );
          })?.id;

        if (nextActive) {
          setActive((currentActive) =>
            currentActive === nextActive ? currentActive : nextActive,
          );
        }
      });
    };

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) return;
      const focusableElements = drawerRef.current.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (restoreMenuFocusRef.current) menuButton?.focus();
      restoreMenuFocusRef.current = true;
    };
  }, [open]);

  // SEO: links are real <a href="#id"> (crawlable); JS adds smooth scroll.
  const jump = (event, id) => {
    event?.preventDefault();
    const section = document.getElementById(id);
    section?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", `#${id}`);

    if (open) {
      restoreMenuFocusRef.current = false;
      section?.focus({ preventScroll: true });
    }

    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Visible only when focused by keyboard (no visual change otherwise) */}
      <a
        href="#home"
        onClick={(event) => jump(event, "home")}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
      >
        Skip to main content
      </a>

      <div className="mx-auto max-w-6xl px-4 pt-4 md:px-6">
        <Motion.nav
          aria-label="Main navigation"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between rounded-2xl border border-line bg-bg px-4 py-3 shadow-sm"
        >
          <a
            href="#home"
            onClick={(event) => jump(event, "home")}
            aria-label="Jatin Prajapati, Full Stack Developer. Go to home"
            className="inline-block text-left tracking-wide text-fg transition-colors hover:text-accent"
          >
            <span className="block text-xs font-bold">Jatin Prajapati</span>
            <span className="my-1 block border-t border-line" />
            <span className="block text-sm font-light text-muted">
              Software Developer
            </span>
          </a>

          <ul className="relative hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(event) => jump(event, link.id)}
                  aria-current={active === link.id ? "location" : undefined}
                  className={`relative block rounded-full px-2 py-2 text-xs transition-colors lg:px-3 ${
                    active === link.id
                      ? "text-accent"
                      : "text-muted hover:text-fg"
                  }`}
                >
                  {active === link.id && (
                    <Motion.span
                      layoutId="active-pill"
                      className="absolute inset-0 rounded-full bg-accent/10"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        active === link.id ? "bg-accent" : "bg-muted/40"
                      }`}
                    />
                    {link.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              onClick={(event) => jump(event, "contact")}
              className="hidden rounded-full bg-accent px-4 py-2 text-xs font-medium text-bg transition-colors hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:inline-flex"
            >
              Contact
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-card text-fg hover:bg-card2 md:hidden"
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu size={18} aria-hidden="true" />
            </button>
          </div>
        </Motion.nav>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <Motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/40"
              onClick={() => setOpen(false)}
            />
            <Motion.div
              ref={drawerRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-menu-title"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              className="fixed right-0 top-0 z-50 h-full w-[85%] max-w-sm overflow-y-auto border-l border-line bg-bg text-fg shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-line p-4">
                <h2 id="mobile-menu-title" className="text-sm font-medium">
                  Menu
                </h2>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-card hover:bg-card2"
                  aria-label="Close navigation menu"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="p-4">
                <ul className="rounded-2xl border border-line bg-card p-3">
                  {links.map((link) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={(event) => jump(event, link.id)}
                        aria-current={
                          active === link.id ? "location" : undefined
                        }
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left transition-colors ${
                          active === link.id
                            ? "bg-accent text-bg"
                            : "text-muted hover:bg-card2 hover:text-fg"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className={`h-2 w-2 rounded-full ${
                              active === link.id ? "bg-bg" : "bg-muted/40"
                            }`}
                          />
                          <span className="text-sm">{link.label}</span>
                        </span>
                        <span aria-hidden="true" className="text-xs opacity-60">
                          ↵
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href="#contact"
                    onClick={(event) => jump(event, "contact")}
                    className="rounded-2xl bg-accent px-4 py-3 text-center text-sm font-medium text-bg transition-colors hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    Let’s Talk
                  </a>
                  <a
                    href="#projects"
                    onClick={(event) => jump(event, "projects")}
                    className="rounded-2xl border border-line bg-card px-4 py-3 text-center text-sm text-fg hover:bg-card2"
                  >
                    View Work
                  </a>
                  <div className="pt-1">
                    <ShareButton label="Share portfolio" align="left" />
                  </div>
                </div>

                <p className="mt-6 text-xs leading-relaxed text-muted">
                  Clean UI, premium motion, strong backend.
                </p>
              </nav>
            </Motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
