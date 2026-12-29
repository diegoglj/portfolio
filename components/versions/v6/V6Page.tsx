import {
  ABOUT_HEADLINE,
  ABOUT_PARAS,
  BASE,
  CONTACT,
  CREDENTIALS,
  EYEBROW,
  FOOTER_LINE,
  HABLEMOS,
  NAME,
  NAV,
  PROCESS,
  ROLE,
  SERVICES,
  SKILLS,
  STATEMENT_HEADLINE,
  TAGLINE_HL,
  V6_HEADINGS,
  YEAR,
} from "@/lib/data";
/* Shared signature: the user-provided AsciiField reference component,
   re-skinned here with the Integrated Bio lime/sage ramp. */
import { AsciiField } from "@/components/versions/v2/AsciiField";
import Marquee from "./Marquee";
import Reveal from "./Reveal";

/* Mono micro-label with the reference's 10px lime dot. */
function Label({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span className={`v6-label${light ? " v6-label-light" : ""}`}>
      <i aria-hidden="true" />
      {children}
    </span>
  );
}

export default function V6Page() {
  return (
    <div className="v6-root" id="top">
      {/* ---------- header: inline over the dark hero ---------- */}
      <header className="v6-header">
        <a className="v6-wordmark" href="#top">
          {NAME}
        </a>
        <nav aria-label="Secciones" className="v6-nav">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="v6-header-cta">
          <a className="v6-pill" href="#contact">
            Hablemos
          </a>
          <a className="v6-sq" href="#contact" aria-label="Ir a contacto">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2 12 L12 2 M12 2 H4.5 M12 2 V9.5" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </a>
        </div>
      </header>

      {/* ---------- hero-xl: 100lvh over the living field ---------- */}
      <section className="v6-hero">
        <div className="v6-hero-field" aria-hidden="true">
          <AsciiField
            colors={["#3c5e5f", "#a7e26e", "#cef79e"]}
            cell={9}
            wander
            sweep
          />
        </div>
        <div className="v6-hero-inner">
          <Label light>{EYEBROW}</Label>
          <h1 className="v6-mask">
            {STATEMENT_HEADLINE.map((seg, i) =>
              seg.italic ? <em key={i}>{seg.text}</em> : <span key={i}>{seg.text}</span>,
            )}
          </h1>
          <p className="v6-hero-sub v6-wipe" style={{ animationDelay: "0.45s" }}>
            IA enterprise que <em>{TAGLINE_HL}</em>.
          </p>
          <div className="v6-hero-cta v6-wipe" style={{ animationDelay: "0.6s" }}>
            <a className="v6-btn v6-btn-dark" href="#contact">
              <span>Construyamos algo</span>
              <span className="v6-btn-arrow" aria-hidden="true">
                →
              </span>
            </a>
            <a className="v6-btn v6-btn-ghost-dark" href="#skills">
              <span>Ver stack</span>
            </a>
          </div>
        </div>
        <div className="v6-hero-foot">
          <Label light>{ROLE}</Label>
          <Label light>{BASE}</Label>
          <span className="v6-scroll-cue" aria-hidden="true">
            Scroll
            <span className="v6-scroll-bar" />
          </span>
        </div>
      </section>

      {/* ---------- marquee-text: fluid giant loop with pause ---------- */}
      <Marquee text={`${TAGLINE_HL} —`} />

      <div className="v6-wrap">
        {/* ---------- about: hgroup split + media-wi photo ---------- */}
        <section className="v6-section" id="about">
          <Reveal>
            <div className="v6-split">
              <div className="v6-split-side">
                <Label>Perfil</Label>
                <figure className="v6-photo">
                  <img src="/juan-diego.jpeg" alt={`Retrato de ${NAME}`} />
                </figure>
              </div>
              <div className="v6-split-main">
                <h2 className="v6-h2">
                  {ABOUT_HEADLINE.map((seg, i) => (
                    <span key={i} className={seg.twoTone ? "two" : undefined}>
                      {seg.text}{" "}
                    </span>
                  ))}
                </h2>
                <div className="v6-cols">
                  {ABOUT_PARAS.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ---------- services: 4 numbered mono columns ---------- */}
        <section className="v6-section" id="services">
          <Reveal>
            <div className="v6-head">
              <Label>Servicios</Label>
              <h2 className="v6-h2">{V6_HEADINGS.services}</h2>
            </div>
            <div className="v6-grid4">
              {SERVICES.map((s) => (
                <article className="v6-cell" key={s.num}>
                  <span className="v6-cell-num">{s.num}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <span className="v6-cell-tag">{s.tag}</span>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ---------- process: numbered editorial rows ---------- */}
        <section className="v6-section" id="process">
          <Reveal>
            <div className="v6-head">
              <Label>Proceso</Label>
              <h2 className="v6-h2">{V6_HEADINGS.process}</h2>
            </div>
            <div className="v6-rows">
              {PROCESS.map((p) => (
                <div className="v6-row" key={p.num}>
                  <span className="v6-row-num">{p.num}</span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ---------- stack: mono chips ---------- */}
        <section className="v6-section" id="skills">
          <Reveal>
            <div className="v6-head">
              <Label>Stack</Label>
              <h2 className="v6-h2">{V6_HEADINGS.skills}</h2>
            </div>
            <div className="v6-chips">
              {SKILLS.map((s) => (
                <span className="v6-chip" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ---------- credentials: newsroom rounded block ---------- */}
        <section className="v6-section" id="credentials">
          <Reveal>
            <div className="v6-newsroom">
              <div className="v6-head">
                <Label>Credenciales</Label>
                <h2 className="v6-h2">{V6_HEADINGS.credentials}</h2>
              </div>
              <div className="v6-feat">
                <h3>{CREDENTIALS[0].title}</h3>
                <span className="v6-meta">
                  {CREDENTIALS[0].issuer} · {CREDENTIALS[0].date} · ID{" "}
                  {"id" in CREDENTIALS[0] && CREDENTIALS[0].id
                    ? CREDENTIALS[0].id.toUpperCase()
                    : "—"}
                </span>
              </div>
              <div className="v6-cred-grid">
                {CREDENTIALS.slice(1).map((c) => (
                  <div className="v6-cred" key={c.title}>
                    <span className="v6-cred-title">{c.title}</span>
                    <span className="v6-meta">
                      {c.issuer} · {c.date}
                      {"id" in c && c.id ? ` · ID ${c.id.toUpperCase()}` : ""}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* ---------- contact: partnerships-shaped CTA ---------- */}
        <section className="v6-contact" id="contact">
          <Reveal>
            <Label>{HABLEMOS.question}</Label>
            <h2 className="v6-word">
              {HABLEMOS.word}
              <span className="v6-dot" aria-hidden="true">
                .
              </span>
            </h2>
            <p className="v6-note">{HABLEMOS.note}</p>
            <div className="v6-contact-row">
              <a className="v6-btn v6-btn-light" href={`mailto:${CONTACT.email}`}>
                <span>{CONTACT.email}</span>
                <span className="v6-btn-arrow" aria-hidden="true">
                  →
                </span>
              </a>
              <span className="v6-quiet">
                <a href={CONTACT.github} rel="noopener">
                  GitHub ↗
                </a>
                <a href={CONTACT.linkedin} rel="noopener">
                  LinkedIn ↗
                </a>
              </span>
            </div>
          </Reveal>
        </section>
      </div>

      {/* ---------- footer: dark, giant wordmark ---------- */}
      <footer className="v6-footer">
        <div className="v6-wrap">
          <div className="v6-foot-top">
            <h2 className="v6-foot-line">{FOOTER_LINE}</h2>
            <a className="v6-btn v6-btn-paper" href={`mailto:${CONTACT.email}`}>
              <span>Trabajemos</span>
              <span className="v6-btn-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>
          <div className="v6-foot-cols">
            <div>
              <Label light>Navigate</Label>
              <ul>
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a href={n.href}>{n.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Label light>Connect</Label>
              <ul>
                <li>
                  <a href={`mailto:${CONTACT.email}`}>Email</a>
                </li>
                <li>
                  <a href={CONTACT.github} rel="noopener">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href={CONTACT.linkedin} rel="noopener">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
            <div className="v6-foot-actions">
              <a className="v6-scroll-top" href="#top" aria-label="Volver arriba">
                ↑
              </a>
              <a className="v6-foot-link" href="/">
                versión principal ↗
              </a>
            </div>
          </div>
          <div className="v6-foot-mark" aria-hidden="true">
            diegoglj<span className="v6-dot">.</span>dev
          </div>
          <div className="v6-foot-base">
            <span>
              © {YEAR} {NAME} · {BASE}
            </span>
            <span>V6 Biotech</span>
          </div>
        </div>
      </footer>
    </div>
  );
}