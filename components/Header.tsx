import { NAME, ROLE, NAV } from "@/lib/data";

/* Fixed hairline header — name/role left, editorial nav center,
   status right. pointer-events: none except the links, so it never
   blocks the hero. Nav collapses below 900px; location below 640px. */
export default function Header() {
  return (
    <header className="site-header">
      <span>
        {NAME} — {ROLE}
      </span>
      <nav className="nav" aria-label="Secciones">
        {NAV.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <span className="loc">
        <span className="header-dot" aria-hidden="true" />
        Bucaramanga, CO
      </span>
    </header>
  );
}