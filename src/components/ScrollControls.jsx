import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";

const BACK_TO_TOP_THRESHOLD = 400;

export default function ScrollControls() {
  const progressRef = useRef(null);
  const [showTop, setShowTop] = useState(false);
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

      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          style={{ bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
          className="fixed right-4 z-40 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-card/90 text-fg shadow-lg backdrop-blur-sm transition-transform hover:border-accent/40 hover:text-accent active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:right-6"
        >
          <ArrowUp size={18} aria-hidden="true" />
        </button>
      )}
    </>
  );
}
