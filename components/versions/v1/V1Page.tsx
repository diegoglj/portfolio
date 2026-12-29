import {
  ABOUT_PARAS,
  CONTACT,
  CREDENTIALS,
  EYEBROW,
  HABLEMOS,
  HERO_CTA,
  NAV,
  NAME,
  PROCESS,
  PROJECTS,
  ROLE,
  SERVICES,
  SKILLS,
  STATEMENT_HEADLINE,
  YEAR,
} from "@/lib/data";

/* V1 Gallery — from-scratch skin. Structure and geometry taken from
   Framer's "Shipped with Framer" community capture (ticker showcase,
   tight display type, pill links); skin and copy are Juan Diego's. */

function ShowcaseStrip({ parity }: { parity: "even" | "odd" }) {
  return (
    <div className="v1-strip">
      <div className={`v1-ticker ${parity === "odd" ? "v1-ticker-reverse" : ""}`}>
        {[0, 1, 2].map((copy) => (
          <div className="v1-card-set" key={copy} aria-hidden={copy !== 1}>
            {PROJECTS.map((p, i) => {
              const wide = parity === "even" ? i % 2 === 0 : i % 2 === 1;
              return (
                <div className={`v1-card ${wide ? "wide" : "narrow"} hue-${p.hue}`} key={i}>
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
          </div>
        ))}
      </div>
    </div>
  );
}

export default function V1Page() {
  return (
    <div className="v1-root">
      <header className="v1-topbar">
        <a className="v1-mark" href="#about">
          {NAME} <b>/ {ROLE}</b>
        </a>
        <nav className="v1-nav" aria-label="Secciones">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <span className="v1-status">
          <i aria-hidden="true" />
          {EYEBROW}
        </span>
      </header>

      <main>
        <section className="v1-hero" id="about">
          <h1>
            {STATEMENT_HEADLINE.map((seg, i) =>
              seg.italic ? <em key={i}>{seg.text}</em> : <span key={i}>{seg.text}</span>,
            )}
          </h1>
          <p className="v1-hero-sub">{ABOUT_PARAS[1]}</p>
          <div className="v1-hero-cta">
            <a className="v1-pill v1-pill-solid" href="#contact">
              {HERO_CTA.primary}
            </a>
            <a className="v1-pill v1-pill-ghost" href="#skills">
              {HERO_CTA.ghost}
            </a>
          </div>
        </section>

        <section className="v1-section" id="skills" aria-label="Stack">
          <div className="v1-section-head">
            <span className="num">01</span>
            <h2>Stack</h2>
            <span className="rule" aria-hidden="true" />
          </div>
          <p
            style={{
              margin: 0,
              fontFamily: "var(--v1-mono)",
              fontSize: "12px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              lineHeight: 2,
              color: "var(--v1-ink-1)",
            }}
          >
            {SKILLS.map((s, i) => (
              <span key={s}>
                {s}
                {i < SKILLS.length - 1 ? <span style={{ color: "var(--v1-gold)" }}> · </span> : null}
              </span>
            ))}
          </p>
        </section>

        <section className="v1-showcase" id="work" aria-labelledby="v1-work-title">
          <div className="v1-showcase-header">
            <h2 id="v1-work-title">En producción</h2>
            <a className="v1-gallery-link" href={CONTACT.linkedin} rel="noopener">
              Ver LinkedIn
            </a>
          </div>
          <div className="v1-gallery">
            <ShowcaseStrip parity="even" />
            <ShowcaseStrip parity="odd" />
          </div>
        </section>

        <section className="v1-section" id="services">
          <div className="v1-section-head">
            <span className="num">02</span>
            <h2>Servicios</h2>
            <span className="rule" aria-hidden="true" />
          </div>
          <div className="v1-services">
            {SERVICES.map((s) => (
              <article className="v1-service" key={s.num}>
                <span className="num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <span className="tag">{s.tag}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="v1-section" id="process">
          <div className="v1-section-head">
            <span className="num">03</span>
            <h2>Proceso</h2>
            <span className="rule" aria-hidden="true" />
          </div>
          <div className="v1-process">
            {PROCESS.map((p) => (
              <div className="v1-step" key={p.num}>
                <span className="num">{p.num}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="v1-section" id="credentials">
          <div className="v1-section-head">
            <span className="num">04</span>
            <h2>Credenciales</h2>
            <span className="rule" aria-hidden="true" />
          </div>
          <div className="v1-creds">
            {CREDENTIALS.map((c) => (
              <div className="v1-cred" key={c.title}>
                <span className="title">{c.title}</span>
                <span className="meta">
                  {c.issuer} · {c.date}
                  {"id" in c && c.id ? ` · ID ${c.id.toUpperCase()}` : ""}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="v1-cta" id="contact">
          <span className="question">{HABLEMOS.question}</span>
          <h2>{HABLEMOS.word}</h2>
          <p className="note">{HABLEMOS.note}</p>
          <div className="v1-cta-row">
            <a className="v1-pill v1-pill-solid" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
            <span className="v1-quiet-links">
              <a href={CONTACT.github} rel="noopener">
                GitHub ↗
              </a>
              <a href={CONTACT.linkedin} rel="noopener">
                LinkedIn ↗
              </a>
            </span>
          </div>
        </section>
      </main>

      <footer className="v1-footer">
        <span>
          © {YEAR} {NAME} · Bucaramanga, CO
        </span>
        <span>
          V1 Gallery ·{" "}
          <a href="/" style={{ color: "inherit", textDecoration: "none" }}>
            versión principal ↗
          </a>
        </span>
      </footer>
    </div>
  );
}