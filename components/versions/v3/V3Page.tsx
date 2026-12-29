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
  PROJECTS,
  ROLE,
  SERVICES,
  SKILLS,
  TAGLINE_HL,
  TERMINAL,
  YEAR,
} from "@/lib/data";
import Link from "next/link";
import { MotionPause, ShortcutKeys } from "./V3Controls";

/* V3 Studio — restructured as a dev-tool product page in the
   taste-list family (Raycast / Resend / Neon / Obsidian / Tailscale):
   announcement bar + sticky nav, blueprint hero with a terminal
   product moment and wired kbd hints, features grid, pipeline rows,
   changelog releases, integrations chip grid, certifications spec
   table, closing CTA with faded wordmark. All facts come from
   lib/data.ts; EN mono labels are family voice. */

/* EN mono phase labels for the PROCESS steps (family voice over the
   ES titles that stay verbatim). */
const PHASES = ["discover", "prototype", "ship", "operate"] as const;

/* Muted commit-dot hues for the releases rows (design tokens, not
   data claims). */
const HUES = ["#6f8fd8", "#4fae7c", "#c9a852", "#c96f6f", "#8fae6a", "#9a7fc0"];

/* Inline line icons — one per service, no icon library. */
const ICONS = [
  <svg key="retrieval" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <circle cx="10" cy="10" r="6" />
    <path d="M14.5 14.5 19 19" />
  </svg>,
  <svg key="agents" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m7 10 3 3-3 3M13 16h4" />
  </svg>,
  <svg key="evals" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path d="M4 8h9.5M18.5 8H20M4 16h3.5M12.5 16H20" />
    <circle cx="16" cy="8" r="2.5" />
    <circle cx="10" cy="16" r="2.5" />
  </svg>,
  <svg key="deploy" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <circle cx="6" cy="12" r="2.5" />
    <rect x="14" y="8" width="7" height="8" rx="1.5" />
    <path d="M8.5 12H14" />
  </svg>,
];

function yearOf(meta: string) {
  const parts = meta.split("·");
  return Number(parts[parts.length - 1].trim());
}

/* Changelog language reads reverse-chronological. */
const RELEASES = [...PROJECTS].sort((a, b) => yearOf(b.meta) - yearOf(a.meta));

const pad = (n: number) => String(n).padStart(2, "0");

export default function V3Page() {
  return (
    <div className="v3-root">
      <a className="v3-skip" href="#main">
        saltar al contenido
      </a>

      <div className="v3-topbar">
        <span className="v3-top-status">
          <i aria-hidden="true" />
          {EYEBROW}
        </span>
        <span className="v3-top-right">
          <MotionPause />
          <Link className="v3-top-link" href="/">
            versión principal ↗
          </Link>
        </span>
      </div>

      <header className="v3-nav">
        <a className="v3-mark" href="#about">
          {NAME}
          <sup>v3</sup>
        </a>
        <nav aria-label="Secciones">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="v3-nav-mail" href={`mailto:${CONTACT.email}`}>
          {CONTACT.email}
        </a>
      </header>

      <main className="v3-main" id="main">
        {/* hero — blueprint split: copy | terminal product moment */}
        <section className="v3-hero" id="about">
          <div className="v3-hero-copy">
            <p className="v3-eyebrow">
              <span className="hl">{ROLE}</span>
              {BASE}
            </p>
            <h1>
              <span>IA enterprise que</span> <em>{TAGLINE_HL}</em>
            </h1>
            <p className="v3-sub">{ABOUT_PARAS[2]}</p>
            <div className="v3-cta-row">
              <a className="v3-btn v3-btn-solid" href="#contact">
                {HERO_CTA.primary}
              </a>
              <a className="v3-btn v3-btn-ghost" href="#skills">
                {HERO_CTA.ghost}
              </a>
            </div>
            <ShortcutKeys />
          </div>

          <div className="v3-term">
            <div className="v3-term-bar">
              <span>
                {TERMINAL.prompt}:{TERMINAL.dir}
              </span>
              <span className="cmd">{TERMINAL.command}</span>
              <span className="fig">fig.01</span>
            </div>
            <pre className="v3-term-out">
              {"{"}
              {"\n"}
              {TERMINAL.lines.map((line, i) => (
                <span key={line.key}>
                  {"  "}
                  <span className="tk">&quot;{line.key}&quot;</span>
                  {": "}
                  {Array.isArray(line.value) ? (
                    <span>
                      [
                      {"\n"}
                      {line.value.map((v, vi) => (
                        <span key={vi}>
                          {"    "}
                          <span className="ts">&quot;{v}&quot;</span>
                          {vi < line.value.length - 1 ? "," : ""}
                          {"\n"}
                        </span>
                      ))}
                      ]
                    </span>
                  ) : (
                    <span className="ts">&quot;{line.value}&quot;</span>
                  )}
                  {i < TERMINAL.lines.length - 1 ? "," : ""}
                  {"\n"}
                </span>
              ))}
              {"}"}
              {"\n"}
              {TERMINAL.prompt} {TERMINAL.dir} $ <span className="v3-cursor" aria-hidden="true" />
            </pre>
          </div>
        </section>

        {/* features — services as product capabilities */}
        <section className="v3-sec" id="services">
          <div className="v3-head">
            <span className="ghost" aria-hidden="true">
              01
            </span>
            <span className="lbl">Features</span>
            <span className="rule" aria-hidden="true" />
            <span className="cnt">{pad(SERVICES.length)}</span>
          </div>
          <div className="v3-feat-grid">
            {SERVICES.map((s, i) => (
              <article className="v3-feat" key={s.num}>
                <div className="v3-feat-top">
                  <span className="v3-icon">{ICONS[i]}</span>
                  <span className="num">{s.num}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <span className="tag">{s.tag}</span>
              </article>
            ))}
          </div>
        </section>

        {/* how it ships — process as pipeline rows with states */}
        <section className="v3-sec" id="process">
          <div className="v3-head">
            <span className="ghost" aria-hidden="true">
              02
            </span>
            <span className="lbl">How it ships</span>
            <span className="rule" aria-hidden="true" />
            <span className="cnt">{pad(PROCESS.length)}</span>
          </div>
          <ol className="v3-pipe">
            {PROCESS.map((p, i) => (
              <li className="v3-pipe-row" key={p.num}>
                <span className="v3-rail" aria-hidden="true">
                  <span className="v3-node" />
                </span>
                <span className="v3-phase">{PHASES[i]}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* releases — projects as changelog rows, year as version tag */}
        <section className="v3-sec" id="releases">
          <div className="v3-head">
            <span className="ghost" aria-hidden="true">
              03
            </span>
            <span className="lbl">Releases</span>
            <span className="rule" aria-hidden="true" />
            <span className="cnt">{pad(RELEASES.length)}</span>
          </div>
          <ul className="v3-rel">
            {RELEASES.map((p) => (
              <li className="v3-rel-row" key={p.title}>
                <span className="v3-year">{yearOf(p.meta)}</span>
                <span className="v3-dot" style={{ background: HUES[p.hue] }} aria-hidden="true" />
                <span className="v3-rel-title">{p.title}</span>
                <span className="v3-rel-meta">{p.meta}</span>
                <span className="v3-rel-tags">
                  {p.tag.split(" · ").map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* integrations — skills as a tight mono chip grid */}
        <section className="v3-sec" id="skills">
          <div className="v3-head">
            <span className="ghost" aria-hidden="true">
              04
            </span>
            <span className="lbl">Integrations</span>
            <span className="rule" aria-hidden="true" />
            <span className="cnt">{pad(SKILLS.length)}</span>
          </div>
          <div className="v3-chips">
            {SKILLS.map((s) => (
              <span className="v3-chip" key={s}>
                {s}
              </span>
            ))}
          </div>
          <p className="v3-note">source: linkedin skills graph · experience + courses</p>
        </section>

        {/* certifications — spec table with real issuer + date */}
        <section className="v3-sec" id="credentials">
          <div className="v3-head">
            <span className="ghost" aria-hidden="true">
              05
            </span>
            <span className="lbl">Certifications</span>
            <span className="rule" aria-hidden="true" />
            <span className="cnt">{pad(CREDENTIALS.length)}</span>
          </div>
          <div className="v3-cert-head" aria-hidden="true">
            <span>Certification</span>
            <span>Issuer</span>
            <span>Date</span>
            <span>Id</span>
          </div>
          {CREDENTIALS.map((c) => (
            <div className="v3-cert-row" key={c.title}>
              <span className="title">{c.title}</span>
              <span className="meta">{c.issuer}</span>
              <span className="meta">{c.date}</span>
              <span className="id">{"id" in c && c.id ? c.id.toUpperCase() : "—"}</span>
            </div>
          ))}
        </section>

        {/* closing — product CTA with real contact */}
        <section className="v3-cta" id="contact">
          <div className="v3-cta-panel">
            <p className="question">open channel</p>
            <h2>{HABLEMOS.question}</h2>
            <p className="note">{HABLEMOS.note}</p>
            <div className="v3-cta-row">
              <a className="v3-btn v3-btn-solid" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
              <a className="v3-btn v3-btn-ghost" href={CONTACT.github} rel="noopener">
                GitHub ↗
              </a>
              <a className="v3-btn v3-btn-ghost" href={CONTACT.linkedin} rel="noopener">
                LinkedIn ↗
              </a>
            </div>
          </div>
          <p className="v3-word" aria-hidden="true">
            diegoglj.dev
          </p>
        </section>

        <footer className="v3-foot">
          <span>
            © {YEAR} {NAME} · {BASE}
          </span>
          <span>v3 / studio</span>
        </footer>
      </main>
    </div>
  );
}
