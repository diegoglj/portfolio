import { NAME, ROLE, CONTACT } from "@/lib/data";

/* Fixed hairline header — name/role left, status + links right.
   pointer-events: none except the links, so it never blocks the hero. */
export default function Header() {
  return (
    <header className="site-header">
      <span>
        {NAME} — {ROLE}
      </span>
      <span>
        <span className="header-dot" aria-hidden="true" />
        Bucaramanga, CO&nbsp;&nbsp;·&nbsp;&nbsp;
        <a href={CONTACT.github}>GitHub</a>
        &nbsp;&nbsp;·&nbsp;&nbsp;
        <a href={CONTACT.linkedin}>LinkedIn</a>
        &nbsp;&nbsp;·&nbsp;&nbsp;
        <a href={`mailto:${CONTACT.email}`}>Email</a>
      </span>
    </header>
  );
}
