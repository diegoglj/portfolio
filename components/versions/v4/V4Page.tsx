import Link from "next/link";
import {
  BASE,
  CONTACT,
  CREDENTIALS,
  EYEBROW,
  HABLEMOS,
  HERO_CTA,
  NAME,
  NAV,
  PROCESS,
  PROJECTS,
  ROLE,
  SERVICES,
  SKILLS,
  TAGLINE_HL,
  TAGLINE_HEAD,
  V4_WORDMARK,
  V6_HEADINGS,
  YEAR,
} from "@/lib/data";
import Ribbon from "./Ribbon";
import Reveal from "./Reveal";

/* Mono micro-label with the trailing hairline rule (the reference's
   smallTitle discipline, rendered in the mono voice). */
function Label({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span className={`v4-label${light ? " v4-label-light" : ""}`}>
      {children}
      <i aria-hidden="true" />
    </span>
  );
}

/* Hairline circular icon link (the reference's header icons). */
function IconLink({
  href,
  label,
  children,
  external = false,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      className="v4-ico"
      href={href}
      aria-label={label}
      {...(external ? { rel: "noopener" } : {})}
    >
      {children}
    </a>
  );
}

export default function V4Page() {
  return (
    <div className="v4-root" id="top">
      <a className="v4-skip" href="#contenido">
        Saltar al contenido
      </a>

      {/* ---------- floating right header: contact pill + hairline icons ---------- */}
      <header className="v4-header">
        <a className="v4-contact-pill" href="#contact">
          Contacto
          <span className="v4-contact-arrow" aria-hidden="true">
            →
          </span>
        </a>
        <IconLink href={CONTACT.github} label="GitHub de Juan Diego" external>
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M8 1a7 7 0 0 0-2.2 13.64c.35.06.48-.15.48-.33v-1.16c-1.95.42-2.36-.94-2.36-.94-.32-.81-.78-1.03-.78-1.03-.63-.43.05-.42.05-.42.7.05 1.07.72 1.07.72.62 1.07 1.63.76 2.03.58.06-.45.24-.76.44-.94-1.56-.18-3.2-.78-3.2-3.47 0-.77.27-1.4.72-1.89-.07-.18-.31-.9.07-1.87 0 0 .59-.19 1.93.72a6.7 6.7 0 0 1 3.5 0c1.34-.91 1.93-.72 1.93-.72.38.97.14 1.69.07 1.87.45.49.72 1.12.72 1.89 0 2.7-1.64 3.29-3.21 3.46.25.22.48.64.48 1.3v1.93c0 .18.13.4.48.33A7 7 0 0 0 8 1Z"
              fill="currentColor"
            />
          </svg>
        </IconLink>
        <IconLink href={CONTACT.linkedin} label="LinkedIn de Juan Diego" external>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <rect x="0.5" y="4.8" width="3" height="8.7" fill="currentColor" />
            <circle cx="2" cy="1.9" r="1.6" fill="currentColor" />
            <path
              d="M5.6 4.8h2.9v1.2c.4-.7 1.3-1.4 2.7-1.4 2 0 3.3 1.3 3.3 4v5h-3v-4.6c0-1.2-.5-1.9-1.5-1.9s-1.6.7-1.6 1.9v4.6h-2.9V4.8Z"
              fill="currentColor"
            />
          </svg>
        </IconLink>
        <IconLink href={`mailto:${CONTACT.email}`} label={`Escribir a ${CONTACT.email}`}>
          <svg width="15" height="12" viewBox="0 0 15 12" fill="none" aria-hidden="true">
            <rect x="0.5" y="0.5" width="14" height="11" rx="1.5" stroke="currentColor" />
            <path d="M1 1.5 L7.5 6.5 L14 1.5" stroke="currentColor" />
          </svg>
        </IconLink>
      </header>

      <main id="contenido">
        {/* ---------- hero ~100lvh: giant wordmark + living ribbon + tagline ---------- */}
        <section className="v4-hero" id="about">
          <h1 className="v4-wordmark">{V4_WORDMARK}</h1>

          <Ribbon />

          <div className="v4-hero-foot">
            <span className="v4-status">
              <i aria-hidden="true" />
              {EYEBROW}
            </span>
            <p className="v4-tagline">
              {TAGLINE_HEAD} <em>{TAGLINE_HL}</em>.
            </p>
            <a className="v4-hero-link" href="#contact">
              {HERO_CTA.primary}
              <span aria-hidden="true"> →</span>
            </a>
          </div>
        </section>

        {/* ---------- work: hairline rows with hover pills ---------- */}
        <section className="v4-section" id="work">
          <Reveal>
            <div className="v4-head">
              <Label>entregas enterprise</Label>
              <h2 className="v4-h2">Enterprise AI no es un prompt grande</h2>
            </div>
            <div className="v4-work">
              {PROJECTS.map((p, i) => (
                <div className="v4-work-row" key={p.title}>
                  <span className="v4-work-num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="v4-work-main">
                    <h3>{p.title}</h3>
                    <span className="v4-work-meta">{p.meta}</span>
                  </div>
                  <span className="v4-work-tag">{p.tag}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ---------- services: numbered editorial cells ---------- */}
        <section className="v4-section" id="services">
          <Reveal>
            <div className="v4-head">
              <Label>Servicios</Label>
              <h2 className="v4-h2">{V6_HEADINGS.services}</h2>
            </div>
            <div className="v4-grid2">
              {SERVICES.map((s) => (
                <article className="v4-cell" key={s.num}>
                  <span className="v4-cell-num">{s.num}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <span className="v4-cell-tag">{s.tag}</span>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ---------- process: numbered rows (a real sequence) ---------- */}
        <section className="v4-section" id="process">
          <Reveal>
            <div className="v4-head">
              <Label>Proceso</Label>
              <h2 className="v4-h2">{V6_HEADINGS.process}</h2>
            </div>
            <div className="v4-rows">
              {PROCESS.map((p) => (
                <div className="v4-row" key={p.num}>
                  <span className="v4-row-num">{p.num}</span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ---------- stack: 34 outline chips ---------- */}
        <section className="v4-section" id="skills">
          <Reveal>
            <div className="v4-head">
              <Label>Stack</Label>
              <h2 className="v4-h2">{V6_HEADINGS.skills}</h2>
            </div>
            <div className="v4-chips">
              {SKILLS.map((s) => (
                <span className="v4-chip" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ---------- credentials: quiet cert grid ---------- */}
        <section className="v4-section" id="credentials">
          <Reveal>
            <div className="v4-head">
              <Label>Credenciales</Label>
              <h2 className="v4-h2">{V6_HEADINGS.credentials}</h2>
            </div>
            <div className="v4-creds">
              {CREDENTIALS.map((c) => (
                <div className="v4-cred" key={c.title}>
                  <span className="v4-cred-title">{c.title}</span>
                  <span className="v4-meta">
                    {c.issuer} · {c.date}
                    {"id" in c && c.id ? ` · ID ${c.id.toUpperCase()}` : ""}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </section>
      </main>

      {/* ---------- fixed floating pill nav (desktop) ---------- */}
      <nav className="v4-pillnav" aria-label="Secciones">
        {NAV.map((n) => (
          <a key={n.href} href={n.href}>
            {n.label}
          </a>
        ))}
      </nav>

      {/* ---------- footer: ink, big CTA, giant wordmark ---------- */}
      <footer className="v4-footer" id="contact">
        <div className="v4-wrap">
          <Label light>{HABLEMOS.question}</Label>
          <h2 className="v4-word">
            {HABLEMOS.word}
            <span className="v4-dot" aria-hidden="true">
              .
            </span>
          </h2>
          <p className="v4-note">{HABLEMOS.note}</p>
          <div className="v4-contact-row">
            <a className="v4-pill-solid" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
              <span className="v4-contact-arrow" aria-hidden="true">
                →
              </span>
            </a>
            <span className="v4-quiet">
              <a href={CONTACT.github} rel="noopener">
                GitHub ↗
              </a>
              <a href={CONTACT.linkedin} rel="noopener">
                LinkedIn ↗
              </a>
            </span>
          </div>

          <div className="v4-foot-cols">
            <span className="v4-meta">{ROLE}</span>
            <span className="v4-meta">{BASE}</span>
            <span className="v4-meta v4-foot-version">V4 Wordmark</span>
          </div>

          <div className="v4-foot-mark" aria-hidden="true">
            {V4_WORDMARK}
          </div>

          <div className="v4-foot-base">
            <span>
              © {YEAR} {NAME} · {BASE}
            </span>
            <Link className="v4-foot-link" href="/">
              versión principal ↗
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}