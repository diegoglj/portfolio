"use client";

import { useState } from "react";
import {
  NAME,
  ROLE,
  BASE,
  EYEBROW,
  NAV,
  SKILLS,
  SERVICES,
  ABOUT_PARAS,
  CREDENTIALS,
  CONTACT,
  YEAR,
} from "@/lib/data";

/* NAV de lib/data apunta a las anclas editoriales de otras versiones;
   esta ruta las remapea a sus propias secciones (mismo orden, mismos labels). */
const V8_ANCHORS: Record<string, string> = {
  "#about": "#perfil",
  "#skills": "#stack",
  "#services": "#servicios",
  "#process": "#proceso",
  "#credentials": "#credenciales",
  "#contact": "#contacto",
};
const anchorOf = (href: string) => V8_ANCHORS[href] ?? href;

/* ---------------------------------------------------------------- */
/* servicios — SERVICES como features del SaaS                       */
/* ---------------------------------------------------------------- */

const SERV_NO = [
  ["no chatbots de juguete", "no grounding improvisado"],
  ["no demos de notebook", "no agentes sin guardrails"],
  ["no fine-tuning a ciegas", "no evals de una pasada"],
  ["no pipelines frágiles", "no despliegues sin observabilidad"],
];

function V8Services() {
  const [active, setActive] = useState(0);
  const s = SERVICES[active];
  return (
    <section className="v8-serv-sec v8-on-night section-y" id="servicios" data-v8io>
      <div className="v8-wrap">
        <h2 className="v8-serv-head">Cuatro servicios. Cubren la punta completa.</h2>
        <div className="v8-serv-grid">
          <div className="v8-serv-card" id="v8-serv-panel" role="tabpanel">
            <div>
              <h3>{s.title}</h3>
              <p className="v8-serv-role v8-mono">{s.tag}</p>
              <p className="v8-serv-body">{s.body}</p>
            </div>
            <div className="v8-serv-globe" aria-hidden="true" />
            <div className="v8-serv-lists" style={{ gridColumn: "1 / -1" }}>
              <div>
                <h5>Cubre</h5>
                <ul>
                  {s.tag.split("·").map((t) => (
                    <li key={t}>{t.trim()}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h5>En la práctica</h5>
                <ul className="v8-serv-check">
                  {SERV_NO[active].map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="v8-tabs" role="tablist" aria-label="Servicios">
            {SERVICES.map((sv, i) => (
              <button
                key={sv.num}
                className="v8-tab"
                role="tab"
                aria-selected={i === active}
                aria-controls="v8-serv-panel"
                onClick={() => setActive(i)}
              >
                {sv.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* integraciones — SKILLS como nube de chips                         */
/* ---------------------------------------------------------------- */

function V8Integrations() {
  return (
    <section className="v8-int-sec section-y" id="integraciones" data-v8io>
      <div className="v8-wrap">
        <h2 className="v8-int-head">Trabaja donde ya trabajas.</h2>
        <p className="v8-int-lead v8-lead">
          {SKILLS.length} tecnologías del stack real — de la física de la UIS a los LLM de hoy.
        </p>
        <div className="v8-int-cloud">
          {SKILLS.map((k, i) => (
            <span className="v8-int-chip" key={k} style={{ ["--r" as string]: `${((i * 53) % 7) - 3}deg` }}>
              <i />
              {k}
            </span>
          ))}
        </div>
        <p className="v8-int-more v8-caption">stack sin relleno · cada línea tiene oficio detrás</p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* breakdown del stack — conteos reales (sin métricas inventadas)    */
/* ---------------------------------------------------------------- */

const GROUPS: { label: string; items: string[] }[] = [
  { label: "ml core", items: ["Python", "PyTorch", "Deep Learning", "CNN", "NLP"] },
  { label: "ai stack", items: ["LLM", "RAG", "LangChain", "AI Agents", "Vector DB", "MLOps", "LLMOps", "MLflow"] },
  { label: "front", items: ["React", "Next.js", "Angular", "TypeScript"] },
  { label: "back", items: ["Django", "Flask", "C#"] },
  { label: "infra", items: ["Azure", "Azure ML", "AWS", "Docker", "Linux", "CI/CD"] },
  { label: "data", items: ["PostgreSQL", "Redis", "Pandas", "NumPy", "Tableau"] },
  { label: "física", items: ["Fortran", "CFD", "Math Modeling"] },
];

function V8Breakdown() {
  const groups = GROUPS.map((g) => ({
    ...g,
    n: g.items.filter((it) => SKILLS.includes(it)).length,
  }));
  const max = Math.max(...groups.map((g) => g.n));
  return (
    <section className="v8-brk-sec section-y" id="stack" data-v8io>
      <div className="v8-wrap v8-brk-grid">
        <div>
          <h2 className="v8-brk-head">La punta completa.</h2>
          <p className="v8-brk-lead v8-lead">
            Datos, modelos, backend y interfaz, con criterio sobre qué vale la pena construir y qué no.
          </p>
          {groups.map((g) => (
            <div className="v8-group" key={g.label}>
              <b>{g.label}</b>
              <span>{g.n}</span>
              <i style={{ ["--w" as string]: `${Math.round((g.n / max) * 100)}%` }} />
            </div>
          ))}
        </div>
        <div className="v8-brk-card v8-brk v8-on-night" style={{ color: "rgba(255,255,255,0.5)" }}>
          <b /><b /><b /><b />
          <p className="v8-mono k">con este stack, hoy</p>
          <p className="v8-brk-big">{SKILLS.length}</p>
          <p className="v8-brk-sub">
            tecnologías en <b>{groups.length} grupos</b> reales, no en una landing.
          </p>
          <div className="v8-brk-rows">
            {groups.map((g) => (
              <div className="v8-brk-row" key={g.label}>
                <span>{g.label}</span>
                <span>{g.n}</span>
                <i style={{ ["--w" as string]: `${Math.round((g.n / max) * 100)}%` }} />
              </div>
            ))}
          </div>
          <div className="v8-brk-foot">
            <p>Conteos derivados de los datos reales — cero métricas de humo.</p>
            <a className="v8-cta" href="#contacto">
              Hablemos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* credenciales night — conteos + chart por año (reales)             */
/* ---------------------------------------------------------------- */

function yearOfDate(d: string): number {
  const m = d.match(/(\d{4})/);
  return m ? Number(m[1]) : 0;
}

function V8Creds() {
  const total = CREDENTIALS.length;
  const platzi = CREDENTIALS.filter((c) => c.issuer === "Platzi").length;
  const cisco = CREDENTIALS.filter((c) => c.issuer === "Cisco").length;
  const withId = CREDENTIALS.filter((c) => "id" in c && c.id).length;
  const years = CREDENTIALS.map((c) => yearOfDate(c.date));
  const minY = Math.min(...years);
  const maxY = Math.max(...years);
  const perYear: { y: number; n: number }[] = [];
  for (let y = minY; y <= maxY; y++) perYear.push({ y, n: years.filter((v) => v === y).length });
  const maxN = Math.max(...perYear.map((p) => p.n));
  return (
    <section className="v8-cred-sec v8-on-night section-y" id="credenciales" data-v8io>
      <div className="v8-wrap v8-cred-grid">
        <div>
          <h2 className="v8-cred-head">Credenciales que respaldan el stack.</h2>
          <div className="v8-quad">
            <div>
              <b>{total}</b>
              <span>credenciales curadas</span>
            </div>
            <div>
              <b>
                {platzi}
                <small> + {cisco}</small>
              </b>
              <span>platzi + cisco</span>
            </div>
            <div>
              <b>
                {minY}–{maxY}
              </b>
              <span>años cubiertos</span>
            </div>
            <div>
              <b>
                {withId}
                <small> / {total}</small>
              </b>
              <span>con id público</span>
            </div>
          </div>
        </div>
        <div>
          <div className="v8-chart-head">
            <span>credenciales por año</span>
            <span className="leg">
              <span>
                <i style={{ background: "#8052ff" }} />
                cert
              </span>
            </span>
          </div>
          <div className="v8-chart" aria-hidden="true">
            {perYear.map((p) => (
              <div
                className="v8-bar"
                key={p.y}
                style={{ height: `${p.n === 0 ? 2 : Math.round((p.n / maxN) * 100)}%`, opacity: p.n === 0 ? 0.25 : 1 }}
              />
            ))}
          </div>
          <div className="v8-chart-x v8-mono">
            {perYear.map((p) => (
              <span key={p.y}>{p.y}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
/* ---------------------------------------------------------------- */
/* manifiesto — testimonial del template, con contenido real         */
/* ---------------------------------------------------------------- */

function V8Manifesto() {
  return (
    <section className="v8-man-sec v8-on-night" id="perfil" data-v8io>
      <div className="v8-man-grid">
        <div className="v8-man-photo v8-brk" style={{ color: "#b9a6ff" }}>
          <b /><b /><b /><b />
          <div className="globe" aria-hidden="true" />
          <div className="v8-man-cap">
            <b>{BASE}</b>
            <span className="v8-caption">{EYEBROW} · GMT-5</span>
          </div>
        </div>
        <div className="v8-man-text">
          <blockquote>“{ABOUT_PARAS[0]}”</blockquote>
          <div className="v8-man-who">
            <b>{NAME}</b>
            <span>
              {ROLE} · Creai — antes ML Engineer en la Universidad Industrial de Santander
            </span>
          </div>
          <div className="v8-segs" aria-hidden="true">
            <span className="v8-seg-line" data-on="true" />
            <span className="v8-seg-line" />
            <span className="v8-seg-line" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* trust 3 columnas — CREDENTIALS en detalle                         */
/* ---------------------------------------------------------------- */

function V8Trust() {
  const withId = CREDENTIALS.filter((c) => "id" in c && c.id).length;
  const platzi = CREDENTIALS.filter((c) => c.issuer === "Platzi");
  return (
    <section className="v8-trust-sec section-y" data-v8io>
      <div className="v8-wrap">
        <div className="v8-trust-head">
          <h2>Verificable, no coleccionable.</h2>
          <p className="v8-lead">
            Curadas de ~25 certificaciones de LinkedIn: no se coleccionan para lucir, se respaldan con id.
          </p>
        </div>
        <div className="v8-trust-grid">
          <div className="v8-trust-col">
            <div className="v8-trust-vis">
              <span className="vh">platzi · 2022–2024</span>
              <ul>
                {platzi.slice(0, 4).map((c) => (
                  <li key={c.title}>
                    <span>{c.title.split(":")[0]}</span>
                    <em>{c.date}</em>
                  </li>
                ))}
              </ul>
              <span className="bar">
                <i />
                {platzi.length} cursos platzi
              </span>
            </div>
            <h3>Formación continua</h3>
            <p>De redes neuronales con PyTorch a Tableau: el stack se estudia, no se assume.</p>
            <div className="v8-trust-foot">
              <span>audadas</span>
              <b>{CREDENTIALS.length}</b>
            </div>
          </div>
          <div className="v8-trust-col">
            <div className="v8-trust-vis">
              <span className="vh">ids públicos</span>
              <ul className="rows">
                {CREDENTIALS.filter((c) => "id" in c && c.id)
                  .slice(0, 5)
                  .map((c) => (
                    <li key={c.title}>
                      <span>{(c as { id?: string }).id}</span>
                      <em>{c.issuer}</em>
                    </li>
                  ))}
              </ul>
              <span className="bar">
                <i />
                verificable
              </span>
            </div>
            <h3>Trazable</h3>
            <p>Cada curso con su identificador público cuando existe; el de Cisco no lo tiene, y se dice.</p>
            <div className="v8-trust-foot">
              <span>con id</span>
              <b>{withId}</b>
            </div>
          </div>
          <div className="v8-trust-col">
            <div className="v8-trust-vis">
              <span className="vh">cobertura</span>
              <div className="toggles">
                {["ml core", "ai stack", "front + back", "infra + data"].map((t) => (
                  <span className="tg" key={t}>
                    {t}
                    <i />
                  </span>
                ))}
              </div>
            </div>
            <h3>Del oficio, no del título</h3>
            <p>Física en la UIS: aprender a medir el error y defender cada decisión con evidencia.</p>
            <div className="v8-trust-foot">
              <span>desde</span>
              <b>2022</b>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* modos de trabajo — pricing del template sin precios falsos        */
/* ---------------------------------------------------------------- */

function V8Engage() {
  return (
    <section className="v8-eng-sec section-y" data-v8io>
      <div className="v8-wrap">
        <div className="v8-eng-head">
          <h2>Proyectos con criterio, no planes de seats.</h2>
          <span className="v8-caption" style={{ color: "var(--v8-mute)" }}>
            freelance · enterprise · investigación
          </span>
        </div>
        <div className="v8-eng-grid">
          <article className="v8-plan">
            <div className="v8-plan-top">
              <h3>Freelance</h3>
            </div>
            <p>Trabajos independientes con la misma vara enterprise.</p>
            <p className="v8-plan-big">
              diegoglj<small>freelance AI · agents · MLOps</small>
            </p>
            <a className="v8-plan-cta" href={CONTACT.github}>
              Ver github
            </a>
            <ul>
              <li>agents · MLOps</li>
              <li>entregas enterprise</li>
              <li>respondo desde GMT-5</li>
            </ul>
          </article>
          <article className="v8-plan" data-dark="true">
            <div className="v8-plan-top">
              <h3>Enterprise</h3>
              <span className="v8-plan-tag">hoy</span>
            </div>
            <p>La casa donde hoy construyo IA enterprise de punta a punta.</p>
            <p className="v8-plan-big">
              Creai<small>AI Full Stack Engineer</small>
            </p>
            <a className="v8-plan-cta" href={CONTACT.linkedin}>
              Ver linkedin
            </a>
            <ul>
              <li>antes ML Engineer · UIS</li>
              <li>LLM Development</li>
              <li>datos a producción</li>
            </ul>
          </article>
          <article className="v8-plan">
            <div className="v8-plan-top">
              <h3>Investigación</h3>
            </div>
            <p>De dónde viene el oficio: modelar, medir y defender con evidencia.</p>
            <p className="v8-plan-big">
              UIS<small>Deep Learning Researcher · LLM Dev</small>
            </p>
            <a className="v8-plan-cta" href="#credenciales">
              Ver credenciales
            </a>
            <ul>
              <li>PyTorch · CNN</li>
              <li>fine-tuning · evals</li>
              <li>física: CFD · Fortran</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* FAQ                                                               */
/* ---------------------------------------------------------------- */

const FAQ_TABS: { id: string; label: string; items: { q: string; a: string }[] }[] = [
  {
    id: "proyectos",
    label: "proyectos",
    items: [
      {
        q: "¿Cómo empieza un reto?",
        a: "Con descubrimiento: datos, usuarios y restricciones antes de escribir código o entrenar un modelo. Sales de ahí con el reto escrito, no con humo.",
      },
      {
        q: "¿Qué necesitas de mi parte?",
        a: "Acceso a los datos y a quien decide. El resto — grounding, guardrails, evals — va por mi cuenta.",
      },
      {
        q: "¿Qué cuenta como entrega?",
        a: "Un proof-of-concept evaluable con benchmarks, o un despliegue que sobrevive en producción. No demos de notebook.",
      },
    ],
  },
  {
    id: "stack",
    label: "stack",
    items: [
      {
        q: "¿Con qué trabaja?",
        a: "Del lado de modelos: PyTorch, LLM, RAG, LangChain, agentes. De la punta: React, Next.js, Django, C#, Azure, Docker, CI.",
      },
      {
        q: "¿Dónde se despliega?",
        a: "Azure y AWS, con Docker y CI desde el día uno. Observabilidad incluida: la IA envejece mal si nadie la cuida.",
      },
      {
        q: "¿Cómo se evalúa?",
        a: "Suites reproducibles y gates de regresión: cada cambio se mide contra benchmarks, no contra intuición.",
      },
    ],
  },
  {
    id: "juntos",
    label: "juntos",
    items: [
      {
        q: "¿En qué timezone?",
        a: "Bucaramanga (GMT-5), contigo en cualquier timezone. La base no limita la colaboración.",
      },
      {
        q: "¿Freelance o enterprise?",
        a: "Los dos: hoy soy AI Full Stack Engineer en Creai y mantengo trabajos freelance desde 2022.",
      },
      {
        q: "¿Qué no haces?",
        a: "No vendo chats genéricos ni prompts grandes: si el reto parece de IA pero es infraestructura, lo digo antes de cotizar.",
      },
    ],
  },
];

function V8Faq() {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState(0);
  return (
    <section className="v8-faq-sec section-y" data-v8io>
      <div className="v8-wrap v8-faq-grid">
        <div className="v8-faq-head">
          <h2>Antes de confiar nada.</h2>
          <a className="v8-faq-cta" href="#contacto">
            Pregunta lo que sea
          </a>
        </div>
        <div>
          <div className="v8-faq-tabs" role="tablist" aria-label="Temas de preguntas">
            {FAQ_TABS.map((t, i) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={i === tab}
                aria-controls="v8-faq-panel"
                onClick={() => {
                  setTab(i);
                  setOpen(0);
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div id="v8-faq-panel" role="tabpanel">
            {FAQ_TABS[tab].items.map((it, i) => (
              <div className="v8-faq-item" key={it.q} data-open={open === i}>
                <button className="v8-faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                  {it.q}
                  <i aria-hidden="true">{open === i ? "−" : "+"}</i>
                </button>
                <div className="v8-faq-a">
                  <div>
                    <p>{it.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* CTA final                                                         */
/* ---------------------------------------------------------------- */

function V8Cta() {
  return (
    <section className="v8-cta-sec" id="contacto" data-v8io>
      <div className="v8-wrap">
        <div className="v8-cta-box">
          <h2>
            ¿Trabajamos juntos?
            <br />
            <span className="brk">[escríbeme]</span>
            <span className="caret" aria-hidden="true" />
          </h2>
          <div className="v8-cta-btns">
            <a href={`mailto:${CONTACT.email}`}>Escíbeme</a>
            <a href="#integraciones">Ver stack</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* footer                                                            */
/* ---------------------------------------------------------------- */

function V8Footer() {
  // el wordmark rayado anima en loop de 6s (>5s): control de pausa explícito
  const [paused, setPaused] = useState(false);
  return (
    <footer className="v8-foot v8-on-night">
      <div className="v8-wrap">
        <div className="v8-foot-grid">
          <div>
            <p className="v8-foot-note">¿Preguntas, o una llamada? Respondo desde Bucaramanga (GMT-5).</p>
            <a className="v8-mail" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
            <div className="v8-social">
              <a href={CONTACT.github} aria-label="GitHub">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.41-2.69 5.38-5.25 5.66.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                </svg>
              </a>
              <a href={CONTACT.linkedin} aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.2 8h4.6v16H.2V8zm7.4 0h4.4v2.2h.1c.6-1.1 2.1-2.3 4.3-2.3 4.6 0 5.5 3 5.5 6.9V24h-4.6v-8.5c0-2-.4-4.6-2.9-4.6s-3.3 2.2-3.3 4.5V24H7.6V8z" />
                </svg>
              </a>
              <a href={`mailto:${CONTACT.email}`} aria-label="Email">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" />
                  <path d="M2 6l10 7L22 6" />
                </svg>
              </a>
            </div>
          </div>
          <div className="v8-foot-cols">
            <div>
              <h5>Secciones</h5>
              <ul>
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a href={anchorOf(n.href)}>{n.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5>Datos</h5>
              <ul>
                <li>{ROLE}</li>
                <li>{BASE}</li>
                <li>{EYEBROW}</li>
              </ul>
            </div>
            <div>
              <h5>Enlaces</h5>
              <ul>
                <li>
                  <a href={CONTACT.github}>GitHub</a>
                </li>
                <li>
                  <a href={CONTACT.linkedin}>LinkedIn</a>
                </li>
                <li>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="v8-foot-strip">
          <div>
            <span>base</span>
            <b>{BASE}</b>
          </div>
          <div>
            <span>estado</span>
            <b>
              <i />
              open to freelance
            </b>
          </div>
          <div>
            <span>foco</span>
            <b>RAG · agents · fine-tuning · MLOps</b>
          </div>
          <div>
            <span>zona</span>
            <b>GMT-5</b>
          </div>
          <div>
            <span>año</span>
            <b>{YEAR}</b>
          </div>
        </div>
        <div className="v8-mark" data-paused={paused ? "true" : "false"} aria-hidden="true">
          {NAME}
        </div>
        <div className="v8-foot-legal">
          <span>
            © {YEAR} {NAME}. Todos los derechos reservados.
          </span>
          <span>V8 · réplica visual del template Relay (ReactHive)</span>
          <span style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <button
              className="v8-motion"
              aria-pressed={paused}
              onClick={() => setPaused((v) => !v)}
            >
              {paused ? "Reanudar animación" : "Pausar animación"}
            </button>
            <button className="v8-top" aria-label="Volver arriba" onClick={() => window.scrollTo({ top: 0, behavior: reducedMotionSafe() ? "auto" : "smooth" })}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}

function reducedMotionSafe() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { V8Services, V8Integrations, V8Breakdown, V8Creds, V8Manifesto, V8Trust, V8Engage, V8Faq, V8Cta, V8Footer, anchorOf };