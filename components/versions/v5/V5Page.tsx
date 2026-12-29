import Link from "next/link";
import {
  ABOUT_PARAS,
  BASE,
  CONTACT,
  CREDENTIALS,
  EYEBROW,
  FOOTER_LINE,
  HERO_CTA,
  HABLEMOS,
  NAME,
  NAV,
  PROCESS,
  PROJECTS,
  ROLE,
  SERVICES,
  SKILLS,
  STATEMENT_HEADLINE,
  TAGLINE_HL,
  TAGLINE_HEAD,
  V5_STATS,
  V6_HEADINGS,
  YEAR,
} from "@/lib/data";
import V5Reveal from "./V5Reveal";

/* Semantic hue per category — the four flat hues of the CoLabs skeleton
   (lima / agua / coral / amarillo) mapped onto the categories that already
   exist in lib/data.ts: the four SERVICES entries (index order) and the
   SKILLS comment groups below. Projects reuse their own `hue` field cycled
   through the same four. */
const HUES = ["agua", "lima", "coral", "sol"] as const;
type Hue = (typeof HUES)[number];

/* Skill groups — the grouping that already exists as comments in lib/data.ts
   ("grouped mentally as: ML core · AI stack · front · back · infra · data ·
   physics legacy"). Slices of SKILLS, nothing invented. */
const SKILL_GROUPS: { label: string; from: number; to: number }[] = [
  { label: "ML core", from: 0, to: 5 },
  { label: "AI stack", from: 5, to: 13 },
  { label: "front", from: 13, to: 17 },
  { label: "back", from: 17, to: 20 },
  { label: "infra", from: 20, to: 26 },
  { label: "data", from: 26, to: 31 },
  { label: "physics legacy", from: 31, to: 34 },
];

/* Micro-label with the skeleton's hue dot (CoLabs' outline-pill label,
   re-skinned with the semantic hue system). */
function Label({ hue, children }: { hue: Hue; children: React.ReactNode }) {
  return (
    <span className={`v5-label v5-label--${hue}`}>
      <i aria-hidden="true" />
      {children}
    </span>
  );
}

/* CoLabs' quarter-circle mark, redrawn from scratch. */
function Mark() {
  return (
    <svg
      className="v5-mark"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.4" />
      <path d="M12 2 A10 10 0 0 1 22 12 L12 12 Z" fill="currentColor" />
    </svg>
  );
}

/* Overlapping black circle with the arrow — the skeleton's corner button.
   Decorative: the cards are not links, so it is a span, not a control. */
function CornerArrow() {
  return (
    <span className="v5-corner" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path
          d="M3 11 L11 3 M11 3 H4.5 M11 3 V9.5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    </span>
  );
}

export default function V5Page() {
  return (
    <div className="v5-root" id="top">
      <a className="v5-skip" href="#v5-main">
        Saltar al contenido
      </a>
      <span className="v5-progress" aria-hidden="true" />

      {/* ---------- floating header: mark + nav pill + location ---------- */}
      <header className="v5-header">
        <a className="v5-brand" href="#top">
          <Mark />
          <span>{NAME}</span>
        </a>
        <nav aria-label="Secciones" className="v5-navpill">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="v5-header-end">
          <span className="v5-loc">{BASE}</span>
          <a className="v5-head-cta" href="#contact" aria-label="Ir a contacto">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M2 12 L12 2 M12 2 H4.5 M12 2 V9.5"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
          </a>
        </div>
      </header>

      <main id="v5-main">
        {/* ---------- split hero: title card + stats circles ---------- */}
        <section className="v5-hero" aria-labelledby="v5-hero-h">
          <div className="v5-wrap v5-hero-grid">
            <div className="v5-hero-card">
              <span className="v5-pill-eyebrow">{EYEBROW}</span>
              <h1 className="v5-h1 v5-mask" id="v5-hero-h">
                {TAGLINE_HEAD} <em>{TAGLINE_HL}</em>
              </h1>
              <div className="v5-hero-meta">
                <span className="v5-mono">{ROLE}</span>
                <span className="v5-mono">{BASE}</span>
              </div>
              <div className="v5-hero-cta">
                <a className="v5-btn v5-btn-ink" href="#contact">
                  <span>{HERO_CTA.primary}</span>
                  <span className="v5-btn-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
                <a className="v5-btn v5-btn-line" href="#skills">
                  Ver stack
                </a>
              </div>
            </div>
            <div className="v5-hero-stats">
              <ul className="v5-stats">
                {V5_STATS.map((s, i) => (
                  <li
                    className="v5-stat v5-wipe"
                    key={s.label}
                    style={{ animationDelay: `${0.35 + i * 0.12}s` }}
                  >
                    <span className="v5-stat-num">{s.value}</span>
                    <span className="v5-stat-label">{s.label}</span>
                  </li>
                ))}
              </ul>
              <span className="v5-stat-dots" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
            </div>
          </div>
        </section>

        <div className="v5-wrap">
          {/* ---------- statement + about ---------- */}
          <section className="v5-section" id="about" aria-labelledby="v5-about-h">
            <V5Reveal>
              <Label hue="lima">Perfil</Label>
              <h2 className="v5-h2 v5-statement" id="v5-about-h">
                {STATEMENT_HEADLINE.map((seg, i) =>
                  seg.italic ? (
                    <em key={i}>{seg.text}</em>
                  ) : (
                    <span key={i}>{seg.text}</span>
                  ),
                )}
              </h2>
              <div className="v5-about-cols">
                {ABOUT_PARAS.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </V5Reveal>
          </section>

          {/* ---------- services: four semantic hue cards ---------- */}
          <section className="v5-section" id="services" aria-labelledby="v5-services-h">
            <V5Reveal>
              <div className="v5-head">
                <Label hue="agua">Servicios</Label>
                <h2 className="v5-h2" id="v5-services-h">
                  {V6_HEADINGS.services}
                </h2>
              </div>
              <div className="v5-cards4">
                {SERVICES.map((s, i) => (
                  <article
                    className={`v5-card v5-card--${HUES[i % HUES.length]}`}
                    key={s.num}
                  >
                    <span className="v5-card-num">{s.num}</span>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                    <span className="v5-card-tag">{s.tag}</span>
                    <CornerArrow />
                  </article>
                ))}
              </div>
            </V5Reveal>
          </section>

          {/* ---------- process: numbered editorial rows ---------- */}
          <section className="v5-section" id="process" aria-labelledby="v5-process-h">
            <V5Reveal>
              <div className="v5-head">
                <Label hue="coral">Proceso</Label>
                <h2 className="v5-h2" id="v5-process-h">
                  {V6_HEADINGS.process}
                </h2>
              </div>
              <div className="v5-rows">
                {PROCESS.map((p) => (
                  <div className="v5-row" key={p.num}>
                    <span className="v5-row-num">{p.num}</span>
                    <div>
                      <h3>{p.title}</h3>
                      <p>{p.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </V5Reveal>
          </section>

          {/* ---------- stack: 34 chips in the data.ts groups ---------- */}
          <section className="v5-section" id="skills" aria-labelledby="v5-skills-h">
            <V5Reveal>
              <div className="v5-head">
                <Label hue="sol">Stack</Label>
                <h2 className="v5-h2" id="v5-skills-h">
                  {V6_HEADINGS.skills}
                </h2>
              </div>
              {SKILL_GROUPS.map((g, gi) => (
                <div className="v5-group" key={g.label}>
                  <span className={`v5-group-label v5-label--${HUES[gi % HUES.length]}`}>
                    <i aria-hidden="true" />
                    {g.label}
                  </span>
                  <div className="v5-chips">
                    {SKILLS.slice(g.from, g.to).map((s) => (
                      <span className="v5-chip" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </V5Reveal>
          </section>

          {/* ---------- projects: hue-washed cards from PROJECTS.hue ---------- */}
          <section className="v5-section" aria-labelledby="v5-projects-label">
            <V5Reveal>
              <div className="v5-head">
                <span className="v5-label v5-label--lima" id="v5-projects-label">
                  <i aria-hidden="true" />
                  {V5_STATS[0].label}
                </span>
              </div>
              <div className="v5-cards3">
                {PROJECTS.map((p) => (
                  <article
                    className={`v5-card v5-card--flat v5-card--${HUES[p.hue % HUES.length]}`}
                    key={p.title}
                  >
                    <span className="v5-card-dot" aria-hidden="true" />
                    <h3>{p.title}</h3>
                    <span className="v5-card-meta">{p.meta}</span>
                    <span className="v5-card-tag">{p.tag}</span>
                  </article>
                ))}
              </div>
            </V5Reveal>
          </section>

          {/* ---------- credentials: the light-blue block ---------- */}
          <section
            className="v5-section"
            id="credentials"
            aria-labelledby="v5-credentials-h"
          >
            <V5Reveal>
              <div className="v5-cred-block v5-card--agua">
                <div className="v5-head">
                  <Label hue="agua">Credenciales</Label>
                  <h2 className="v5-h2" id="v5-credentials-h">
                    {V6_HEADINGS.credentials}
                  </h2>
                </div>
                <div className="v5-cred-feat">
                  <h3>{CREDENTIALS[0].title}</h3>
                  <span className="v5-card-meta">
                    {CREDENTIALS[0].issuer} · {CREDENTIALS[0].date} · ID{" "}
                    {"id" in CREDENTIALS[0] && CREDENTIALS[0].id
                      ? CREDENTIALS[0].id.toUpperCase()
                      : "—"}
                  </span>
                </div>
                <div className="v5-cred-grid">
                  {CREDENTIALS.slice(1).map((c) => (
                    <div className="v5-cred" key={c.title}>
                      <span className="v5-cred-title">{c.title}</span>
                      <span className="v5-card-meta">
                        {c.issuer} · {c.date}
                        {"id" in c && c.id ? ` · ID ${c.id.toUpperCase()}` : ""}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </V5Reveal>
          </section>

          {/* ---------- closing CTA ---------- */}
          <section className="v5-section v5-contact" id="contact" aria-labelledby="v5-contact-h">
            <V5Reveal>
              <Label hue="coral">{HABLEMOS.question}</Label>
              <h2 className="v5-word" id="v5-contact-h">
                {HABLEMOS.word}
              </h2>
              <p className="v5-note">{HABLEMOS.note}</p>
              <div className="v5-contact-row">
                <a className="v5-btn v5-btn-ink" href={`mailto:${CONTACT.email}`}>
                  <span>{CONTACT.email}</span>
                  <span className="v5-btn-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
                <span className="v5-quiet">
                  <a href={CONTACT.github} rel="noopener">
                    GitHub ↗
                  </a>
                  <a href={CONTACT.linkedin} rel="noopener">
                    LinkedIn ↗
                  </a>
                </span>
              </div>
            </V5Reveal>
          </section>
        </div>
      </main>

      {/* ---------- footer: charcoal band + giant line ---------- */}
      <footer className="v5-footer">
        <div className="v5-wrap">
          <div className="v5-foot-top">
            <h2 className="v5-foot-line">{FOOTER_LINE}</h2>
            <a className="v5-foot-top-btn" href="#top" aria-label="Volver arriba">
              ↑
            </a>
          </div>
          <div className="v5-foot-cols">
            <nav aria-label="Secciones del portafolio">
              <span className="v5-foot-label">Navigate</span>
              <ul>
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a href={n.href}>{n.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Contacto">
              <span className="v5-foot-label">Connect</span>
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
            </nav>
          </div>
          <div className="v5-foot-base">
            <span>
              © {YEAR} {NAME} · {BASE}
            </span>
            <span className="v5-foot-right">
              <Link href="/">versión principal ↗</Link>
              <span>V5 Incubator</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}