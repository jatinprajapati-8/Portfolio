import { createElement, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion as Motion,
  useReducedMotion,
} from "framer-motion";
import {
  Check,
  Facebook,
  Link2,
  MessageCircle,
  Share2,
  Twitter,
} from "lucide-react";
import { SITE_URL } from "../config/seo";

const SHARE_TITLE = "Jatin Prajapati | Software Developer";
const SHARE_TEXT =
  "Portfolio of Jatin Prajapati, a full-stack software developer (React, React Native, Node.js, MongoDB).";

const itemClass =
  "flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm text-muted transition-colors [@media(hover:hover)]:hover:bg-card2 [@media(hover:hover)]:hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent";

/**
 * Props:
 *  - url:   link to share (defaults to the portfolio home)
 *  - title: share title
 *  - text:  share description
 *  - label: button text (default "Share")
 *  - align: "left" | "right" (menu alignment)
 */
export default function ShareButton({
  url = `${SITE_URL}/`,
  title = SHARE_TITLE,
  text = SHARE_TEXT,
  label = "Share",
  align = "left",
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const wrapperRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(`${title} - ${text}`);

  const targets = [
    {
      label: "WhatsApp",
      icon: MessageCircle,
      href: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
    },
    {
      label: "Facebook",
      icon: Facebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      label: "X (Twitter)",
      icon: Twitter,
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodeURIComponent(title)}`,
    },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  const handleClick = async () => {
    // Phones/tablets: open the native share sheet
    const isTouch = window.matchMedia?.("(pointer: coarse)").matches;
    if (isTouch && navigator.share) {
      try {
        await navigator.share({ title, text, url });
      } catch {
        // user closed the sheet
      }
      return;
    }
    setOpen((value) => !value);
  };

  // Close on outside click / Escape
  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event) => {
      if (!wrapperRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative inline-block">
      <button
        type="button"
        onClick={handleClick}
        aria-haspopup="menu"
        aria-expanded={open}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-card px-4 py-2.5 text-sm font-medium text-fg transition-colors active:scale-[0.98] [@media(hover:hover)]:hover:border-accent/50 [@media(hover:hover)]:hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <Share2 size={16} aria-hidden="true" />
        <span>{label}</span>
      </button>

      <AnimatePresence>
        {open && (
          <Motion.div
            role="menu"
            aria-label="Share this portfolio"
            initial={reduceMotion ? false : { opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }
            }
            transition={{ duration: 0.16, ease: "easeOut" }}
            className={`absolute bottom-full z-40 mb-2 w-56 rounded-2xl border border-line bg-bg p-1.5 shadow-xl ${
              align === "right" ? "right-0" : "left-0"
            }`}
          >
            <button
              type="button"
              role="menuitem"
              onClick={copyLink}
              className={itemClass}
            >
              {copied ? (
                <Check size={16} aria-hidden="true" className="text-accent" />
              ) : (
                <Link2 size={16} aria-hidden="true" />
              )}
              <span>{copied ? "Link copied" : "Copy link"}</span>
            </button>

            {targets.map(({ label: itemLabel, icon, href }) => (
              <a
                key={itemLabel}
                role="menuitem"
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className={itemClass}
              >
                {createElement(icon, { size: 16, "aria-hidden": true })}
                <span>{itemLabel}</span>
              </a>
            ))}
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
