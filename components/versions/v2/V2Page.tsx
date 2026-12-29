import {
  CONTACT,
  CREDENTIALS,
  EYEBROW,
  HABLEMOS,
  HERO_CTA,
  NAME,
  PROCESS,
  ROLE,
  SERVICES,
  SKILLS,
  STATEMENT_HEADLINE,
  TERMINAL,
  YEAR,
} from "@/lib/data";
import AsciiField from "./AsciiField";

/* V2 Field — from-scratch skin built around the AsciiField WebGL
   signature: the cursor paints a trail of characters that flows and
   fades (Lusion ScreenPaint), and a wandering invisible cursor keeps
   the field alive when the mouse rests. Brand skin kept (warm OLED +
   gold); terminal voice leads the composition. */

export default function V2Page() {
  return (
    <div className="v2-root">
      <section className="v2-hero">
        <AsciiField
          colors={["#514320", "#c9a852", "#f2e4bd"]}
          cell={10}
          className="v2-field"
        />
        <div className="v2-hero-inner">
          <span className="v2-eyebrow">
            <i aria-hidden="true" />
            {EYEBROW}
          </span>
          <h1>{NAME}</h1>
          <p className="v2-role">{ROLE} · Bucaramanga, CO</p>
          <p className="v2-statement">
            {STATEMENT_HEADLINE.map((seg, i) =>
              seg.italic ? <em key={i}>{seg.text}</em> : <span key={i}>{seg.text}</span>,
            )}
          </p>
          <div className="v2-cta">
            <a className="v2-btn v2-btn-solid" href="#contact">
              {HERO_CTA.primary}
            </a>
            <a className="v2-btn v2-btn-ghost" href="#skills">
              {HERO_CTA.ghost}
            </a>
          </div>
        </div>
      </section>

      <main>
        <section className="v2-section" id="skills">
          <div className="v2-head">
            <span className="num">01</span>
            <span>Stack</span>
            <span className="rule" aria-hidden="true" />
          </div>
          <div className="v2-chips">
            {SKILLS.map((s) => (
              <span className="v2-chip" key={s}>
                {s}
              </span>
            ))}
          </div>
        </section>

        <section className="v2-section" id="services">
          <div className="v2-head">
            <span className="num">02</span>
            <span>Servicios</span>
            <span className="rule" aria-hidden="true" />
          </div>
          <div className="v2-services">
            {SERVICES.map((s) => (
              <article className="v2-service" key={s.num}>
                <span className="num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <span className="tag">{s.tag}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="v2-section" id="process">
          <div className="v2-head">
            <span className="num">03</span>
            <span>Proceso</span>
            <span className="rule" aria-hidden="true" />
          </div>
          <div className="v2-process">
            {PROCESS.map((p) => (
              <div className="v2-step" key={p.num}>
                <span className="num">{p.num}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="v2-section" id="profile">
          <div className="v2-head">
            <span className="num">04</span>
            <span>Perfil</span>
            <span className="rule" aria-hidden="true" />
          </div>
          <div className="v2-term">
            <div className="v2-term-bar">
              <span>
                {TERMINAL.prompt}:{TERMINAL.dir}
              </span>
              <span className="cmd">{TERMINAL.command}</span>
            </div>
            <pre className="v2-term-out">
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

        <section className="v2-section" id="credentials">
          <div className="v2-head">
            <span className="num">05</span>
            <span>Credenciales</span>
            <span className="rule" aria-hidden="true" />
          </div>
          <div className="v2-creds">
            {CREDENTIALS.map((c) => (
              <div className="v2-cred" key={c.title}>
                <span className="title">{c.title}</span>
                <span className="meta">
                  {c.issuer} · {c.date}
                  {"id" in c && c.id ? ` · ID ${c.id.toUpperCase()}` : ""}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="v2-cta-section" id="contact">
          <span className="question">{HABLEMOS.question}</span>
          <h2>{HABLEMOS.word}</h2>
          <p className="note">{HABLEMOS.note}</p>
          <div className="v2-cta-row">
            <a className="v2-btn v2-btn-solid" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
            <span className="v2-quiet">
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

      <footer className="v2-footer">
        <span>
          © {YEAR} {NAME} · Bucaramanga, CO
        </span>
        <span>
          V2 Field ·{" "}
          <a href="/" className="v2-foot-link">
            versión principal ↗
          </a>
        </span>
      </footer>
    </div>
  );
}