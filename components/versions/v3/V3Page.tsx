import {
  ABOUT_PARAS,
  BASE,
  CONTACT,
  CREDENTIALS,
  EYEBROW,
  HABLEMOS,
  HERO_CTA,
  NAME,
  NAV,
  PROCESS,
  ROLE,
  SERVICES,
  SKILLS,
  STATEMENT_HEADLINE,
  TERMINAL,
  YEAR,
} from "@/lib/data";

/* V3 Studio — from-scratch skin in the taste-list family: precise
   dark product-docs language (Obsidian / Novu / Knock / Resend axis).
   Sticky left rail, spec tables instead of cards, one accent, minimal
   motion. Different axes from V1 (display + ticker) and V2 (field). */

export default function V3Page() {
  return (
    <div className="v3-root">
      <div className="v3-shell">
        <aside className="v3-rail">
          <a className="v3-mark" href="#about">
            {NAME}
          </a>
          <nav aria-label="Secciones">
            {NAV.map((n, i) => (
              <a key={n.href} href={n.href}>
                <span className="rn">{String(i + 1).padStart(2, "0")}</span>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="v3-rail-foot">
            <span className="v3-status">
              <i aria-hidden="true" />
              {EYEBROW}
            </span>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href="/" className="v3-foot-link">
              versión principal ↗
            </a>
          </div>
        </aside>

        <main className="v3-main">
          <section className="v3-hero" id="about">
            <span className="v3-eyebrow">
              <i aria-hidden="true" />
              {ROLE} · {BASE}
            </span>
            <h1>
              {STATEMENT_HEADLINE.map((seg, i) =>
                seg.italic ? <em key={i}>{seg.text}</em> : <span key={i}>{seg.text}</span>,
              )}
            </h1>
            <p className="v3-sub">{ABOUT_PARAS[0]}</p>
            <div className="v3-cta-row">
              <a className="v3-btn v3-btn-solid" href="#contact">
                {HERO_CTA.primary}
              </a>
              <a className="v3-btn v3-btn-ghost" href="#skills">
                {HERO_CTA.ghost}
              </a>
            </div>

            <div className="v3-window">
              <div className="v3-window-bar">
                <span>
                  {TERMINAL.prompt}:{TERMINAL.dir}
                </span>
                <span className="cmd">{TERMINAL.command}</span>
              </div>
              <pre className="v3-window-out">
                {"{"}
                {"\n"}
                {TERMINAL.lines.map((line, i) => (
                  <span key={line.key}>
                    {"  "}
                    <span className="k">&quot;{line.key}&quot;</span>
                    {": "}
                    {Array.isArray(line.value) ? (
                      <span>
                        [
                        {"\n"}
                        {line.value.map((v, vi) => (
                          <span key={vi}>
                            {"    "}
                            <span className="s">&quot;{v}&quot;</span>
                            {vi < line.value.length - 1 ? "," : ""}
                            {"\n"}
                          </span>
                        ))}
                        ]
                      </span>
                    ) : (
                      <span className="s">&quot;{line.value}&quot;</span>
                    )}
                    {i < TERMINAL.lines.length - 1 ? "," : ""}
                    {"\n"}
                  </span>
                ))}
                {"}"}
              </pre>
            </div>
          </section>

          <section className="v3-section" id="services">
            <div className="v3-head">
              <span className="num">01</span>
              <span>Servicios</span>
              <span className="rule" aria-hidden="true" />
            </div>
            <div className="v3-spec">
              {SERVICES.map((s) => (
                <div className="v3-spec-row" key={s.num}>
                  <span className="num">{s.num}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <span className="tag">{s.tag}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="v3-section" id="process">
            <div className="v3-head">
              <span className="num">02</span>
              <span>Proceso</span>
              <span className="rule" aria-hidden="true" />
            </div>
            <div className="v3-spec">
              {PROCESS.map((p) => (
                <div className="v3-spec-row" key={p.num}>
                  <span className="num">{p.num}</span>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                  <span className="tag" />
                </div>
              ))}
            </div>
          </section>

          <section className="v3-section" id="skills">
            <div className="v3-head">
              <span className="num">03</span>
              <span>Stack</span>
              <span className="rule" aria-hidden="true" />
            </div>
            <div className="v3-chips">
              {SKILLS.map((s) => (
                <span className="v3-chip" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </section>

          <section className="v3-section" id="credentials">
            <div className="v3-head">
              <span className="num">04</span>
              <span>Credenciales</span>
              <span className="rule" aria-hidden="true" />
            </div>
            <div className="v3-cred-table">
              {CREDENTIALS.map((c) => (
                <div className="v3-cred-row" key={c.title}>
                  <span className="title">{c.title}</span>
                  <span className="meta">
                    {c.issuer} · {c.date}
                    {"id" in c && c.id ? ` · ID ${c.id.toUpperCase()}` : ""}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="v3-cta-panel" id="contact">
            <span className="question">{HABLEMOS.question}</span>
            <h2>{HABLEMOS.word}</h2>
            <p className="note">{HABLEMOS.note}</p>
            <div className="v3-cta-row center">
              <a className="v3-btn v3-btn-solid" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
              <span className="v3-quiet">
                <a href={CONTACT.github} rel="noopener">
                  GitHub ↗
                </a>
                <a href={CONTACT.linkedin} rel="noopener">
                  LinkedIn ↗
                </a>
              </span>
            </div>
          </section>

          <footer className="v3-footer">
            <span>
              © {YEAR} {NAME} · Bucaramanga, CO
            </span>
            <span>V3 Studio</span>
          </footer>
        </main>
      </div>
    </div>
  );
}