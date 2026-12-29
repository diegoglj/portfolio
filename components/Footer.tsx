// Static year (Next.js blocks non-deterministic values like new Date() during prerender).
const YEAR = 2026;

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-8 font-mono text-xs text-muted">
        <span>
          © {YEAR} diegoglj<span className="text-accent">.dev</span>
        </span>
        <a
          href="mailto:hola@diegoglj.dev"
          className="transition-colors hover:text-foreground"
        >
          hola@diegoglj.dev
        </a>
      </div>
    </footer>
  );
}