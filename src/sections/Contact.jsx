import { useState } from "react";
import { motion as Motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import MagneticButton from "../components/MagneticButton";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [submission, setSubmission] = useState(null);
  const sheetApi = import.meta.env.VITE_SHEET_API;

  const onSubmit = async (event) => {
    event.preventDefault();
    setSubmission(null);

    if (!sheetApi) {
      setSubmission({
        type: "error",
        message:
          "The message form is unavailable. Please use the contact links.",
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
      <div className="grid gap-6 md:grid-cols-12">
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="md:col-span-5"
        >
          <h2 className="text-2xl font-semibold text-fg md:text-3xl">
            Let's turn your ideas into reality.
          </h2>

          <p className="mt-4 leading-relaxed text-muted/90">
            Have a web development, mobile app development, or backend
            development project in mind? Let's turn it into something meaningful.
          </p>

          <div className="mt-6 rounded-2xl border border-line bg-card p-5 md:rounded-3xl md:p-6">
            <h3 className="text-xs uppercase tracking-[0.35em] text-muted/80">
              Quick Info
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href="mailto:jatinparjapati93@gmail.com"
                className="flex items-center gap-2 text-muted transition-colors hover:text-accent"
              >
                <span aria-hidden="true">📧</span>
                <span>jatinparjapati93@gmail.com</span>
              </a>

              <a
                href="https://wa.me/919319385182"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-muted transition-colors hover:text-accent"
              >
                <span aria-hidden="true">📱</span>
                <span>+91 9319385182</span>
              </a>

              <a
                href="https://linkedin.com/in/jatin-prajapati93"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-muted transition-colors hover:text-accent"
              >
                <span aria-hidden="true">💼</span>
                <span>Connect on LinkedIn</span>
              </a>
              <p className="flex items-center gap-2 text-muted">
                <span aria-hidden="true">🌍</span>
                <span>Location: Chandigarh, India</span>
              </p>
              <p className="flex items-center gap-2 text-muted">
                <span aria-hidden="true">💼</span>
                <span>Full-Stack Developer</span>
              </p>
            </div>
          </div>
        </Motion.div>

        <Motion.form
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          onSubmit={onSubmit}
          aria-label="Send a message"
          className="space-y-4 rounded-2xl border border-line bg-card p-5 md:col-span-7 md:rounded-3xl md:p-7"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-sm text-muted"
              >
                Your name
              </label>
              <input
                required
                autoComplete="name"
                enterKeyHint="next"
                id="contact-name"
                name="name"
                className="w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base text-fg focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 sm:text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-sm text-muted"
              >
                Your email
              </label>
              <input
                required
                autoComplete="email"
                enterKeyHint="next"
                id="contact-email"
                name="email"
                type="email"
                className="w-full rounded-2xl border border-line bg-bg px-4 py-3 text-base text-fg focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-2 block text-sm text-muted"
            >
              Tell me about your project
            </label>
            <textarea
              required
              enterKeyHint="send"
              id="contact-message"
              name="message"
              rows={5}
              className="w-full resize-y rounded-2xl border border-line bg-bg px-4 py-3 text-base text-fg focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 sm:text-sm"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p
              id="contact-form-status"
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className={`text-xs ${
                submission?.type === "error" ? "text-danger" : "text-muted"
              }`}
            >
              {submission?.message ||
                (sheetApi
                  ? "No spam. Straight to the point."
                  : "The message form is unavailable. Please use the contact links.")}
            </p>

            <MagneticButton
              type="submit"
              disabled={loading || !sheetApi}
              aria-describedby="contact-form-status"
              className="self-end sm:self-auto"
            >
              {loading ? "Sending..." : "Send Message"}
            </MagneticButton>
          </div>
        </Motion.form>
      </div>
    </SectionWrapper>
  );
}
