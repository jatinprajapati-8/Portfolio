export default function SectionWrapper({ id, label, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      tabIndex={-1}
      className="relative scroll-mt-24 py-10 md:py-16"
    >
      <div className="mb-5 flex items-center gap-3 md:mb-6">
        <div className="h-px w-10 bg-accent/60" />
        <h2
          id={`${id}-heading`}
          className="text-xs uppercase tracking-[0.35em] text-accent"
        >
          {label}
        </h2>
      </div>

      {children}
    </section>
  );
}

