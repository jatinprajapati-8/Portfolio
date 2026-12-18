export default function Footer() {
  return (
    <footer className="mt-10 border-t border-line md:mt-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-8 text-center text-sm text-muted/80 md:flex-row md:justify-between md:px-6 md:py-10 md:text-left">
        <p>© {new Date().getFullYear()} Jatin Prajapati</p>
        <p className="text-muted/80">Turning Ideas Into Reality</p>
      </div>
    </footer>
  );
}
