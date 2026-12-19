import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[70svh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center"
    >
      <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">
        404
      </p>
      <h1 className="mt-3 text-3xl font-semibold text-fg sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
        Head back to Jatin Prajapati&apos;s portfolio to explore projects and
        services.
      </p>
      <a
        href="/"
        className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to Home
      </a>
    </main>
  );
}
