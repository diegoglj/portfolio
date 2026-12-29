import {
  BASE,
  CONTACT,
  CREDENTIALS,
  EYEBROW,
  HABLEMOS,
  HERO_CTA,
  NAME,
  PROCESS,
  PROJECTS,
  ROLE,
  SERVICES,
  SKILLS,
  STATEMENT_HEADLINE,
  YEAR,
} from "@/lib/data";
import Link from "next/link";
import TickerToggle from "./TickerToggle";

/* V1 Gallery — rebuilt so the Framer capture's structure leads:
   header row (tight display headline + pills) → ticker strips →
   dense rows. The capture orders its sections header-first, then
   two opposing marquee strips of wide/narrow cards; this page
   re-orders Juan Diego's content around that skeleton instead of
   the fused base's hero→about→services→… sequence.
   Facts come only from lib/data.ts; connective microcopy is the
   capture's product-marketing voice, ES-first. */

function ProjectCards({ parity }: { parity: "even" | "odd" }) {
  return (
    <>
      {PROJECTS.map((p, i) => {
        const wide = parity === "even" ? i % 2 === 0 : i % 2 === 1;
        return (
          <div
            className={`v1-card ${wide ? "wide" : "narrow"} hue-${p.hue}`}
            key={i}
          >
            <span className="v1-card-ghost" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="v1-card-title">{p.title}</span>
            <span className="v1-card-meta">
              {p.meta} — {p.tag}
            </span>
          </div>
        );
      })}
    </>
  );
}

/* One capture strip: two identical sets, opposing travel directions
   between strips, wide/narrow parity flipped per strip. */
function ShowcaseStrip({ parity }: { parity: "even" | "odd" }) {
  return (
    <div className="v1-strip">
      <div
        className={`v1-ticker ${parity === "odd" ? "v1-ticker-reverse" : ""}`}
      >
        {[0, 1].map((copy) => (
          <div className="v1-card-set" key={copy} aria-hidden={copy === 1}>
            <ProjectCards parity={parity} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* Skills ribbon — the capture's marquee language applied to SKILLS:
   a thin opposing strip between hero and showcase. */
function SkillsRibbon() {
  return (
    <section className="v1-ribbon" aria-label="Stack">
      <div className="v1-ticker v1-ticker-reverse v1-ticker-slow">
        {[0, 1].map((copy) => (
          <div className="v1-ribbon-set" key={copy} aria-hidden={copy === 1}>
            {SKILLS.map((s, i) => (
              <span className="v1-ribbon-item" key={i}>
                {s}
                <i aria-hidden="true">◇</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default function V1Page() {
  return (
    <div className="v1-root">
      <header className="v1-topbar">
        <span className="v1-mark">
          {NAME} <b>/ {ROLE}</b>
        </span>
        <span className="v1-topbar-right">
          <span className="v1-status">
            <i aria-hidden="true" />
            {EYEBROW}
          </span>
          <TickerToggle />
        </span>
      </header>

      <main>
        {/* Capture header row at page scale: tight display headline
            left, pill CTAs right, aligned to the baseline. */}
        <section className="v1-hero">
          <h1>{NAME}</h1>
          <p className="v1-hero-statement">
            {STATEMENT_HEADLINE.map((seg, i) =>
              seg.italic ? <em key={i}>{seg.text}</em> : <span key={i}>{seg.text}</span>,
            )}
          </p>
          <div className="v1-hero-row">
            <p className="v1-hero-meta">
              {ROLE} · {BASE}
            </p>
            <div className="v1-hero-cta">
              <a className="v1-pill v1-pill-solid" href="#contact">
                {HERO_CTA.primary}
              </a>
              <a className="v1-pill v1-pill-ghost" href="#work">
                {HERO_CTA.ghost}
              </a>
            </div>
          </div>
        </section>

        <SkillsRibbon />

        {/* The capture's shipped-section, verbatim: header + two
            opposing ticker strips of wide/narrow cards. */}
        <section className="v1-showcase" id="work" aria-labelledby="v1-work-title">
          <div className="v1-showcase-header">
            <h2 id="v1-work-title">En producción</h2>
            <a className="v1-pill v1-pill-ghost" href={CONTACT.linkedin} rel="noopener">
              Ver LinkedIn
            </a>
          </div>
          <div className="v1-gallery">
            <ShowcaseStrip parity="even" />
            <ShowcaseStrip parity="odd" />
          </div>
        </section>

        <section className="v1-rows" id="services">
          <div className="v1-rows-head">
            <h2>Servicios</h2>
            <span className="v1-rows-count">
              {String(SERVICES.length).padStart(2, "0")} formas de entrar
            </span>
          </div>
          <div className="v1-rows-list">
            {SERVICES.map((s) => (
              <article className="v1-row" key={s.num}>
                <span className="v1-row-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <span className="v1-row-tag">{s.tag}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="v1-rows" id="process">
          <div className="v1-rows-head">
            <h2>Proceso</h2>
            <span className="v1-rows-count">
              {String(PROCESS.length).padStart(2, "0")} pasos
            </span>
          </div>
          <div className="v1-rows-list">
            {PROCESS.map((p) => (
              <article className="v1-row" key={p.num}>
                <span className="v1-row-num">{p.num}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <span className="v1-row-tag" aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section className="v1-creds" id="credentials">
          <div className="v1-rows-head">
            <h2>Credenciales</h2>
            <span className="v1-rows-count">
              {String(CREDENTIALS.length).padStart(2, "0")} verificados
            </span>
          </div>
          <div className="v1-cred-grid">
            {CREDENTIALS.map((c) => (
              <div className="v1-cred" key={c.title}>
                <span className="v1-cred-title">{c.title}</span>
                <span className="v1-cred-meta">
                  {c.issuer} · {c.date}
                  {"id" in c && c.id ? ` · ID ${c.id.toUpperCase()}` : ""}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="v1-cta" id="contact">
          <span className="v1-cta-question">{HABLEMOS.question}</span>
          <h2>{HABLEMOS.word}</h2>
          <p className="v1-cta-note">{HABLEMOS.note}</p>
          <div className="v1-cta-row">
            <a className="v1-pill v1-pill-solid" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
            <a className="v1-pill v1-pill-ghost" href={CONTACT.github} rel="noopener">
              GitHub
            </a>
            <a className="v1-pill v1-pill-ghost" href={CONTACT.linkedin} rel="noopener">
              LinkedIn
            </a>
          </div>
        </section>
      </main>

      <footer className="v1-footer">
        <span>
          © {YEAR} {NAME} · {BASE}
        </span>
        <span>
          V1 Gallery ·{" "}
          <Link href="/" className="v1-foot-link">
            versión principal
          </Link>
        </span>
      </footer>
    </div>
  );
}