"use client";

import { useState } from "react";
import Link from "next/link";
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
import AsciiField from "./AsciiField";

/* V2 Field — el field manda.
   AsciiField (WebGL2) es la experiencia central: el cursor pinta un trail
   de glifos ASCII que fluye y se desvanece, y un cursor invisible pasea
   cuando el mouse descansa. La rampa dorada es la firma. El contenido no
   flota "encima de un hero": emerge SOBRE y ALREDEDOR del field como
   paneles monospace con hairlines. El field vive en dos momentos —
   apertura (hero full-viewport interactivo) y firma (cierre tras el CTA) —;
   las secciones centrales obedecen con paneles tight sobre un wash CSS.
   El canvas es decorativo (aria-hidden): todo el contenido vive en el DOM. */

const GOLD: [string, string, string] = ["#514320", "#c9a852", "#f2e4bd"];

export default function V2Page() {
  /* Pausa del field: control de motion para quien lo necesita (a11y).
     Al pausar se desmonta el canvas; el contenido queda intacto. */
  const [fieldOn, setFieldOn] = useState(true);

  return (
    <div className="v2-root">
      <div className="v2-wash" aria-hidden="true" />

      {/* ---------- HERO: el field es la experiencia ---------- */}
      <header className="v2-hero">
        {fieldOn && <AsciiField colors={GOLD} cell={10} className="v2-field" />}
        <div className="v2-frame" aria-hidden="true" />

        <div className="v2-hud v2-hud-top">
          <span className="v2-hud-id">
            {NAME} <i aria-hidden="true">/</i> {ROLE}
          </span>
          <span className="v2-hud-status">
            <i aria-hidden="true" /> {EYEBROW}
          </span>
        </div>

        <div className="v2-hero-inner">
          <h1 className="v2-name">{NAME}</h1>
          <p className="v2-role">
            {ROLE} <i aria-hidden="true">—</i> {BASE}
          </p>
          <p className="v2-statement">
            {STATEMENT_HEADLINE.map((seg, i) =>
              seg.italic ? (
                <em key={i}>{seg.text}</em>
              ) : (
                <span key={i}>{seg.text}</span>
              ),
            )}
          </p>
          <div className="v2-cta">
            <a className="v2-btn v2-btn-solid" href="#contact">
              {HERO_CTA.primary}
            </a>
            <a className="v2-btn v2-btn-ghost" href="#stack">
              {HERO_CTA.ghost}
            </a>
          </div>
        </div>

        <div className="v2-hud v2-hud-bottom">
          <span className="v2-hint">
            mueve el cursor — el campo pinta glifos
          </span>
          <button
            type="button"
            className="v2-pause"
            aria-pressed={!fieldOn}
            onClick={() => setFieldOn((v) => !v)}
          >
            {fieldOn ? "pausar campo" : "reanudar campo"}
          </button>
        </div>
      </header>

      <main>
        {/* ---------- 01 · STACK ---------- */}
        <section className="v2-section" id="stack">
          <div className="v2-head">
            <span className="v2-head-label">stack</span>
            <span className="v2-head-note">la punta completa, del dato al deploy</span>
            <span className="v2-rule" aria-hidden="true" />
          </div>
          <ul className="v2-chips">
            {SKILLS.map((s) => (
              <li className="v2-chip" key={s}>
                {s}
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- 02 · PROYECTOS ---------- */}
        <section className="v2-section" id="projects">
          <div className="v2-head">
            <span className="v2-head-label">proyectos</span>
            <span className="v2-head-note">de la física a la IA en producción</span>
            <span className="v2-rule" aria-hidden="true" />
          </div>
          <div className="v2-projects">
            {PROJECTS.map((p) => (
              <article className="v2-project" key={p.title}>
                <span className="v2-project-meta">{p.meta}</span>
                <h3 className="v2-project-title">{p.title}</h3>
                <span className="v2-project-tag">{p.tag}</span>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- 03 · SERVICIOS ---------- */}
        <section className="v2-section" id="services">
          <div className="v2-head">
            <span className="v2-head-label">servicios</span>
            <span className="v2-head-note">cómo entro en un reto</span>
            <span className="v2-rule" aria-hidden="true" />
          </div>
          <div className="v2-services">
            {SERVICES.map((s) => (
              <article className="v2-service" key={s.num}>
                <span className="v2-service-num">{s.num}</span>
                <h3 className="v2-service-title">{s.title}</h3>
                <p className="v2-service-body">{s.body}</p>
                <span className="v2-service-tag">{s.tag}</span>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- 04 · PROCESO ---------- */}
        <section className="v2-section" id="process">
          <div className="v2-head">
            <span className="v2-head-label">proceso</span>
            <span className="v2-head-note">del reto al soporte</span>
            <span className="v2-rule" aria-hidden="true" />
          </div>
          <ol className="v2-process">
            {PROCESS.map((p) => (
              <li className="v2-step" key={p.num}>
                <span className="v2-step-num">{p.num}</span>
                <div className="v2-step-body">
                  <h3 className="v2-step-title">{p.title}</h3>
                  <p className="v2-step-text">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- 05 · CREDENCIALES ---------- */}
        <section className="v2-section" id="credentials">
          <div className="v2-head">
            <span className="v2-head-label">credenciales</span>
            <span className="v2-head-note">lo que respalda el stack</span>
            <span className="v2-rule" aria-hidden="true" />
          </div>
          <ul className="v2-creds">
            {CREDENTIALS.map((c) => (
              <li className="v2-cred" key={c.title}>
                <span className="v2-cred-title">{c.title}</span>
                <span className="v2-cred-meta">
                  {c.issuer} · {c.date}
                  {"id" in c && c.id ? ` · ID ${c.id.toUpperCase()}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      {/* ---------- CIERRE: el field vuelve como firma ---------- */}
      <section className="v2-closing" id="contact">
        {fieldOn && <AsciiField colors={GOLD} cell={13} className="v2-field" />}
        <div className="v2-closing-inner">
          <span className="v2-question">{HABLEMOS.question}</span>
          <h2 className="v2-word">{HABLEMOS.word}</h2>
          <p className="v2-note">{HABLEMOS.note}</p>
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
        </div>
      </section>

      <footer className="v2-footer">
        <span>
          © {YEAR} {NAME} · {BASE}
        </span>
        <span>
          V2 Field ·{" "}
          <Link href="/" className="v2-foot-link">
            versión principal ↗
          </Link>
        </span>
      </footer>
    </div>
  );
}