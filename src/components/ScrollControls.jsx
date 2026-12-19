import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUp, MessageCircle } from "lucide-react";

const BACK_TO_TOP_THRESHOLD = 400;

export default function ScrollControls() {
  const progressRef = useRef(null);
  const [showTop, setShowTop] = useState(false);
  const [hideMobileCta, setHideMobileCta] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let frameId;

    const update = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const ratio =
          maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${ratio})`;
        }

        const shouldShow = scrollTop > BACK_TO_TOP_THRESHOLD;
        setShowTop((prev) => (prev === shouldShow ? prev : shouldShow));

        const contactEl = document.getElementById("contact");
        if (contactEl) {
          const rect = contactEl.getBoundingClientRect();
          const inContact = rect.top < window.innerHeight * 0.85;
          setHideMobileCta((prev) => (prev === inContact ? prev : inContact));
        }
      });
    };

    window.addEventListener("scroll", update, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", update);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-accent/80"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Mobile floating contact button (hidden once Contact section is visible) */}
      {showTop && !hideMobileCta && (
        <button
          type="button"
          onClick={scrollToContact}
          aria-label="Let's talk — jump to Contact section"
          style={{ bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
          className="fixed left-4 z-40 inline-flex min-h-11 items-center gap-2 rounded-full border border-accent bg-accent px-4 py-2.5 text-sm font-medium text-bg shadow-lg transition-transform active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
        >
          <MessageCircle size={16} aria-hidden="true" />
          <span>Let&apos;s talk</span>
        </button>
      )}

      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          style={{ bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
          className="fixed right-4 z-40 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-card/90 text-fg shadow-lg backdrop-blur-sm transition-transform active:scale-95 [@media(hover:hover)]:hover:border-accent/40 [@media(hover:hover)]:hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:right-6"
        >
          <ArrowUp size={18} aria-hidden="true" />
        </button>
      )}
    </>
  );
}
