import { NAME, YEAR, CONTACT } from "@/lib/data";

/* Static year — Date() is blocked during prerender.
   Social links live here (header keeps them out to stay hairline). */
export default function Footer() {
  return (
    <footer className="site-footer">
      <span>
        © {YEAR} {NAME} · Bucaramanga, Colombia
      </span>
      <span className="footer-links">
        <a href={CONTACT.github} rel="noopener">
          GitHub
        </a>
        ·
        <a href={CONTACT.linkedin} rel="noopener">
          LinkedIn
        </a>
        ·
        <a href={`mailto:${CONTACT.email}`}>Email</a>
      </span>
      <span>next.js · gsap · three.js · matter-js</span>
    </footer>
  );
}