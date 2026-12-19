import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion as Motion,
  useReducedMotion,
} from "framer-motion";
import {
  Briefcase,
  CheckCircle2,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import SectionWrapper from "../components/SectionWrapper";
import MagneticButton from "../components/MagneticButton";
import { CONTACT } from "../config/seo";

const linkClass =
  "flex min-h-11 items-center gap-3 rounded-lg px-1 text-muted transition-colors [@media(hover:hover)]:hover:text-accent";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [submission, setSubmission] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const doneButtonRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const sheetApi = import.meta.env.VITE_SHEET_API;

  useEffect(() => {
    if (!showSuccess) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    doneButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setShowSuccess(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [showSuccess]);

  const onSubmit = async (event) => {
    event.preventDefault();
    setSubmission(null);

    if (!sheetApi) {
      setSubmission({
        type: "error",
        message:
          "The message form is unavailable. Please email or message me on WhatsApp directly.",
      });
      return;
    }

    const form = event.currentTarget;

    try {
      setLoading(true);
      const response = await fetch(sheetApi, {
        method: "POST",
        body: new FormData(form),
      });
      const responseText = await response.text();

      if (!response.ok || !responseText.includes("OK")) {
        setSubmission({
          type: "error",
          message: "Unable to send your message. Please try again later.",
        });
        return;
      }

      setSubmission({ type: "success", message: "Message sent successfully." });
      setShowSuccess(true);
      form.reset();
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setSubmission({
        type: "error",
        message: "Unable to send your message. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SectionWrapper id="contact" label="Contact">
      {/* items-stretch: both columns share the same height */}
      <div className="grid gap-6 md:grid-cols-12 md:items-stretch">
        {/* Left column */}
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="md:col-span-5"
        >
          <h3 className="text-2xl font-semibold text-fg md:text-3xl">
            Let&apos;s build your next web or mobile project.
          </h3>

          <p className="mt-4 text-base leading-relaxed text-muted/90">
            Want to talk about web development, React Native mobile apps, or
            Node.js API development? Reach out directly and I&apos;ll be glad to
            connect.
          </p>

          <div className="mt-6 rounded-2xl border border-line bg-card p-5 md:rounded-3xl md:p-6">
            <h4 className="text-xs uppercase tracking-[0.3em] text-muted/85">
              Direct Contact
            </h4>

            <address className="mt-4 space-y-1 text-sm not-italic">
              <a
                href={`mailto:${CONTACT.email}`}
                aria-label={`Email ${CONTACT.email}`}
                className={linkClass}
              >
                <Mail size={16} aria-hidden="true" className="shrink-0 text-accent" />
                <span className="break-all">{CONTACT.email}</span>
              </a>

              <a
                href={CONTACT.phoneHref}
                aria-label={`Call ${CONTACT.phoneDisplay}`}
                className={linkClass}
              >
                <Phone size={16} aria-hidden="true" className="shrink-0 text-accent" />
                <span>{CONTACT.phoneDisplay}</span>
              </a>

              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Jatin Prajapati on WhatsApp"
                className={linkClass}
              >
                <MessageCircle size={16} aria-hidden="true" className="shrink-0 text-accent" />
                <span>Message on WhatsApp</span>
              </a>

              <a
                href={CONTACT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with Jatin Prajapati on LinkedIn"
                className={linkClass}
              >
                <Linkedin size={16} aria-hidden="true" className="shrink-0 text-accent" />
                <span>Connect on LinkedIn</span>
              </a>

              <p className="flex min-h-10 items-center gap-3 px-1 text-muted">
                <MapPin size={16} aria-hidden="true" className="shrink-0 text-muted/80" />
                <span>{CONTACT.location} (Remote worldwide)</span>
              </p>

              <p className="flex min-h-10 items-center gap-3 px-1 text-muted">
                <Briefcase size={16} aria-hidden="true" className="shrink-0 text-muted/80" />
                <span>Full-Stack Software Developer</span>
              </p>
            </address>
          </div>
        </Motion.div>

        {/* Right column: flex-col so the textarea grows and fills any extra height */}
        <Motion.form
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          onSubmit={onSubmit}
          aria-label="Send a project inquiry"
          className="flex flex-col gap-4 rounded-2xl border border-line bg-card p-5 md:col-span-7 md:rounded-3xl md:p-7"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-2 block text-sm text-muted">
                Your name
              </label>
              <input
                required
                autoComplete="name"
                enterKeyHint="next"
                inputMode="text"
                id="contact-name"
                name="name"
                className="min-h-11 w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base text-fg focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block text-sm text-muted">
                Your email
              </label>
              <input
                required
                autoComplete="email"
                enterKeyHint="next"
                inputMode="email"
                id="contact-email"
                name="email"
                type="email"
                className="min-h-11 w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base text-fg focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 sm:text-sm"
              />
            </div>
          </div>

          {/* flex-1 makes this block take all remaining height, so no blank gap */}
          <div className="flex flex-1 flex-col">
            <label htmlFor="contact-message" className="mb-2 block text-sm text-muted">
              Tell me about your project
            </label>
            <textarea
              required
              enterKeyHint="send"
              id="contact-message"
              name="message"
              rows={5}
              placeholder="Briefly describe your idea, goals, and timeline..."
              className="min-h-[140px] w-full flex-1 resize-none rounded-2xl border border-line bg-bg px-4 py-3 text-base text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 sm:text-sm"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p
              id="contact-form-status"
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className={`text-xs sm:text-sm ${
                submission?.type === "error" ? "text-danger" : "text-muted"
              }`}
            >
              {submission?.message ||
                (sheetApi ? (
                  "No spam. I usually respond within 24 hours."
                ) : (
                  <>
                    Form unavailable here —{" "}
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="text-accent underline underline-offset-2"
                    >
                      send an email directly
                    </a>
                    .
                  </>
                ))}
            </p>

            <MagneticButton
              type="submit"
              disabled={loading || !sheetApi}
              aria-describedby="contact-form-status"
              className="min-h-11 w-full font-medium sm:w-auto"
            >
              {loading ? "Sending..." : "Send Project Inquiry"}
            </MagneticButton>
          </div>
        </Motion.form>
      </div>

      <AnimatePresence>
        {showSuccess && (
          <Motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setShowSuccess(false)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <Motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-success-title"
              aria-describedby="contact-success-desc"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }
              }
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-sm rounded-3xl border border-line bg-bg p-6 text-center shadow-2xl md:p-7"
            >
              <button
                type="button"
                onClick={() => setShowSuccess(false)}
                aria-label="Close confirmation dialog"
                className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-muted transition-colors active:scale-95 [@media(hover:hover)]:hover:border-accent/40 [@media(hover:hover)]:hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <X size={16} aria-hidden="true" />
              </button>

              <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full border border-accent/35 bg-accent/10 text-accent">
                <CheckCircle2 size={28} aria-hidden="true" />
              </div>

              <h3
                id="contact-success-title"
                className="mt-4 text-xl font-semibold text-fg"
              >
                Message Sent!
              </h3>

              <p
                id="contact-success-desc"
                className="mt-2 text-sm leading-relaxed text-muted"
              >
                Thanks for reaching out. I&apos;ve received your message and
                usually respond within 24 hours.
              </p>

              <button
                ref={doneButtonRef}
                type="button"
                onClick={() => setShowSuccess(false)}
                className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-bg transition-colors active:scale-[0.98] [@media(hover:hover)]:hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Done
              </button>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}