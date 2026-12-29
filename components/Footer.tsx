import { NAME, YEAR } from "@/lib/data";

/* Static year — Date() is blocked during prerender. */
export default function Footer() {
  return (
    <footer className="site-footer">
      <span>
        © {YEAR} {NAME} · Bucaramanga, Colombia
      </span>
      <span>next.js · gsap · three.js · matter-js</span>
    </footer>
  );
}
