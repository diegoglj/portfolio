"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  NAME,
  TAGLINE_HL,
  NAV,
  STATEMENT_HEADLINE,
  ABOUT_PARAS,
  SKILLS,
  SERVICES,
  PROJECTS,
  PROCESS,
  CREDENTIALS,
} from "@/lib/data";

/* ---------------------------------------------------------------- */
/* helpers                                                           */
/* ---------------------------------------------------------------- */

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* reduced-motion leída en render (useSyncExternalStore): evita setState
   síncrono en efectos (react-compiler) y es segura para hidratación
   (server snapshot: false). */
function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    () => reducedMotion(),
    () => false,
  );
}

function Ticket({ notch }: { notch: string }) {
  return (
    <svg viewBox="0 0 96 64" aria-hidden="true" focusable="false">
      <rect x="6" y="10" width="84" height="44" rx="10" fill="currentColor" />
      <circle cx="6" cy="32" r="7" fill={notch} />
      <circle cx="90" cy="32" r="7" fill={notch} />
      <g fill={notch}>
        <circle cx="66" cy="22" r="2.6" />
        <circle cx="66" cy="29" r="2.6" />
        <circle cx="66" cy="36" r="2.6" />
        <circle cx="66" cy="43" r="2.6" />
      </g>
    </svg>
  );
}

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/* count-up odometer estilo template — el valor vive en state (no se muta
   un ref desde el efecto: react-compiler lo prohíbe); reduced-motion
   devuelve el valor final directamente. */
function useCountUp(target: number, trigger: boolean) {
  const rm = useReducedMotion();
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!trigger || rm) return;
    let raf = 0;
    const t0 = performance.now();
    const dur = 1100;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      setVal(Math.round(ease(p) * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [trigger, target, rm]);
  return rm ? target : val;
}

/* ---------------------------------------------------------------- */
/* loader — cobalt con ticket, contador 0→100 y hairline             */
/* ---------------------------------------------------------------- */

function V8Loader() {
  const rm = useReducedMotion();
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  const skip = rm; // reduced-motion: el loader ni corre

  useEffect(() => {
    if (rm) return;
    const t0 = performance.now();
    const dur = 1500;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      setCount(Math.round(ease(p) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const t1 = setTimeout(() => setDone(true), 2100);
    const t2 = setTimeout(() => setGone(true), 2700);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [rm]);

  if (skip || gone) return null;
  return (
    <div className="v8-loader" data-done={done} aria-hidden="true">
      <div className="v8-loader-grid" />
      <div className="v8-loader-stamp" />
      <Ticket notch="#2340ff" />
      <div className="v8-loader-foot">
        <span className="v8-mono">{NAME.toUpperCase()}</span>
        <span className="v8-loader-line" />
        <span className="v8-loader-count">{count}</span>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* header                                                            */
/* ---------------------------------------------------------------- */

function V8Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="v8-header v8-on-night">
      <div className="v8-header-in v8-wrap" style={{ maxWidth: "100%", width: "100%" }}>
        <a className="v8-logo" href="#top" aria-label={`${NAME} — inicio`}>
          <Ticket notch="#0c0c10" />
          <b>{NAME}</b>
        </a>
        <nav className="v8-nav" aria-label="Principal">
          {NAV.map((n) => (
            <a key={n.href} href={anchorOf(n.href)}>
              {n.label}
            </a>
          ))}
        </nav>
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <a className="v8-cta" href="#contacto">
            Hablemos
          </a>
          <button
            className="v8-burger"
            aria-expanded={open}
            aria-controls="v8-menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 18 14" aria-hidden="true">
              <path d="M0 1h18M0 7h18M0 13h18" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
      </div>
      <div className="v8-menu" id="v8-menu" hidden={!open}>
        {NAV.map((n) => (
          <a key={n.href} href={anchorOf(n.href)} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
      </div>
    </header>
  );
}

/* ---------------------------------------------------------------- */
/* hero                                                              */
/* ---------------------------------------------------------------- */

function V8Hero() {
  // el template ancla cada frase en su línea: "se despliega." / "se evalúa." / "y se sostiene."
  const lines = TAGLINE_HL.split(", ").flatMap((part, i, arr) => {
    if (i === arr.length - 1 && part.includes(" y ")) {
      const [a, b] = part.split(" y ");
      return [a, `y ${b}`];
    }
    return [part];
  });
  return (
    <section className="v8-hero v8-on-night" id="top" data-v8io>
      <V8Header />
      <div className="v8-hero-in v8-wrap">
        <h1>
          {lines.map((l, i) => (
            <span className="v8-mask" key={l} style={{ ["--d" as string]: i }}>
              <span>{l}.</span>
            </span>
          ))}
        </h1>
        <p className="v8-hero-lead v8-lead v8-reveal" style={{ ["--d" as string]: 2 }}>
          {ABOUT_PARAS[1]}
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* pin 1 — statements + stats reales                                 */
/* ---------------------------------------------------------------- */

const STATS = [
  { value: PROJECTS.length, label: "paradas" },
  { value: SERVICES.length, label: "servicios" },
  { value: CREDENTIALS.length, label: "credenciales" },
  { value: SKILLS.length, label: "stack" },
];

function V8Pin1() {
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const rm = useReducedMotion();
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (rm) {
      stageRef.current!.dataset.phase = "2";
      return;
    }
    const onScroll = () => {
      const el = pinRef.current;
      const stage = stageRef.current;
      if (!el || !stage) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / total));
      const ph = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
      stage.dataset.phase = String(ph);
      setPhase((prev) => (prev !== ph ? ph : prev));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [rm]);

  const n0 = useCountUp(STATS[0].value, phase === 2);
  const n1 = useCountUp(STATS[1].value, phase === 2);
  const n2 = useCountUp(STATS[2].value, phase === 2);
  const n3 = useCountUp(STATS[3].value, phase === 2);
  const statValues = [n0, n1, n2, n3];

  const words = STATEMENT_HEADLINE.flatMap((seg, si) =>
    seg.text.trim().split(" ").map((w, wi) => ({ w, v: seg.italic === true, k: `${si}-${wi}` }))
  );

  return (
    <div className="v8-pin" ref={pinRef}>
      <div className="v8-pin-stage" ref={stageRef} data-phase="0">
        <div className="v8-pin-cloud" />
        <div className="v8-state v8-state-0 v8-on-night">
          <p>Enterprise AI no es un prompt grande:</p>
        </div>
        <div className="v8-state v8-state-1 v8-on-night">
          <p>
            es retrieval bien grounding, agentes con guardrails, fine-tuning con evals reproducibles y datos que llegan a
            producción sin romperse.
          </p>
        </div>
        <div className="v8-state v8-state-2">
          <p>
            {words.map((x, i) => (
              <span
                key={x.k}
                className={x.v ? "w w-v" : "w"}
                style={{ ["--i" as string]: i }}
              >
                {x.w}{" "}
              </span>
            ))}
          </p>
        </div>
        <div className="v8-stats">
          {STATS.map((s, i) => (
            <div className="v8-stat" key={s.label}>
              <b>
                <span>{statValues[i]}</span>
              </b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* pin 2 — PROCESS como "how it ships"                               */
/* ---------------------------------------------------------------- */

const STEP_ICONS = [
  <svg key="0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="10" cy="10" r="6" />
    <path d="M15 15l6 6" />
  </svg>,
  <svg key="1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M9 3h6M10 3v6L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3" />
  </svg>,
  <svg key="2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>,
  <svg key="3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
  </svg>,
];

const STEP_CHIPS = [
  ["datos", "usuarios", "restricciones"],
  ["poc evaluable", "benchmarks", "medición"],
  ["azure", "docker", "ci"],
  ["monitoreo", "re-evals", "mejora continua"],
];

const STEP_STAMP: (string | null)[] = [null, "evidencia", "en producción", "cuidada"];

function V8Steps() {
  const pinRef = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  // en reduced-motion las cards se apilan estáticas: todas visibles para AT
  // (useSyncExternalStore: server snapshot false, sin setState en efectos)
  const rm = useReducedMotion();

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = pinRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const total = el.offsetHeight - window.innerHeight;
        const p = Math.min(1, Math.max(0, -r.top / total));
        setIdx(Math.min(PROCESS.length - 1, Math.floor(p * PROCESS.length)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="v8-steps" id="proceso" ref={pinRef} data-v8io>
      <div className="v8-steps-stage">
        <div className="v8-wrap v8-steps-grid">
          <div>
            <div className="v8-steplist">
              {PROCESS.map((s, i) => (
                <div className="v8-steprow" key={s.num} data-active={i === idx}>
                  <span className="v8-stepicon">{STEP_ICONS[i]}</span>
                  <h3>{s.title}</h3>
                </div>
              ))}
            </div>
            <p className="v8-steplead v8-lead">
              Del reto al soporte: cuatro pasos, cada uno con evidencia y nadie se queda con la demo.
            </p>
          </div>
          <div className="v8-cards">
            {PROCESS.map((s, i) => (
              <article className="v8-card v8-brk" key={s.num} data-active={i === idx} aria-hidden={rm ? undefined : i !== idx}>
                <b /><b /><b /><b />
                <div className="v8-card-top v8-mono">
                  <span>
                    paso {s.num} · {s.title}
                  </span>
                  <span>
                    {STEP_STAMP[i] ? "ship" : "now"}
                  </span>
                </div>
                <p className="v8-card-body">
                  {s.body}
                  <span className="caret" />
                </p>
                <div className="v8-chips">
                  {STEP_CHIPS[i].map((c) => (
                    <span className="v8-chip" key={c}>
                      {c}
                    </span>
                  ))}
                </div>
                <div className="v8-card-foot">
                  <span className="who">
                    <span className="v8-dot" style={{ background: "#73d9ff" }}>
                      JD
                    </span>
                    {i === 0 ? "Juan Diego toma esto" : i === 1 ? "con benchmarks en mano" : i === 2 ? "a producción" : "y seguimiento"}
                  </span>
                  {STEP_STAMP[i] && <span className="v8-stamp">{STEP_STAMP[i]}</span>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* board — PROJECTS como filas de caso                               */
/* ---------------------------------------------------------------- */

const AV_HUES = ["#2340ff", "#73d9ff", "#ff80f2", "#8052ff", "#b9a6ff", "#73d9ff"];

function yearOf(meta: string): number {
  const m = meta.match(/(\d{4})/);
  return m ? Number(m[1]) : 0;
}

function V8Board() {
  /* Type-only fix: PROJECTS.filter returns a plain array, not the readonly
     6-tuple that `typeof PROJECTS` demands. (Pre-existing error outside the
     V7 scope; patched at type level so `next build` type-check passes.) */
  const cols: { head: string; items: readonly (typeof PROJECTS)[number][] }[] = [
    { head: "en curso", items: PROJECTS.filter((p) => yearOf(p.meta) >= 2025) },
    { head: "reciente", items: PROJECTS.filter((p) => yearOf(p.meta) >= 2023 && yearOf(p.meta) < 2025) },
    { head: "historial", items: PROJECTS.filter((p) => yearOf(p.meta) < 2023) },
  ];
  return (
    <section className="v8-board-sec section-y-soft" id="paradas" data-v8io>
      <div className="v8-wrap">
        <div className="v8-board v8-brk v8-on-night" style={{ color: "rgba(255,255,255,0.5)" }}>
          <b /><b /><b /><b />
          <div className="v8-board-top">
            <span className="v8-mono t">
              paradas <em>desde 2022</em>
            </span>
            <span className="v8-mono done">
              {PROJECTS.length} entregas
              <span className="v8-avs" aria-hidden="true">
                {PROJECTS.slice(0, 4).map((p) => (
                  <span className="v8-av" key={p.title} style={{ background: AV_HUES[p.hue] }}>
                    {p.title[0]}
                  </span>
                ))}
              </span>
            </span>
          </div>
          <div className="v8-cols">
            {cols.map((c) => (
              <div className="v8-col" key={c.head}>
                <div className="v8-mono v8-col-head">
                  {c.head === "en curso" && <i />}
                  {c.head} · {c.items.length}
                </div>
                {c.items.length === 0 && <div className="v8-empty">sin paradas en esta columna</div>}
                {c.items.map((p) => (
                  <article className="v8-case" key={p.title}>
                    <div className="v8-mono v8-case-top">
                      <span>{yearOf(p.meta)}</span>
                      <span>{p.meta.split("·")[0].trim()}</span>
                    </div>
                    <h4>{p.title}</h4>
                    <div className="v8-case-foot">
                      <span>{p.tag}</span>
                      {yearOf(p.meta) < 2025 && <span className="v8-stamp">entregado</span>}
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
          <div className="v8-board-bar">
            <span>¿Un reto de IA enterprise — o uno que parece de IA pero es infraestructura?</span>
            <a className="v8-board-go" href="#contacto" aria-label="Ir a contacto">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </a>
          </div>
          <div className="v8-board-sugs">
            {SERVICES.map((s) => (
              <span className="v8-sug" key={s.num}>
                {s.title}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* root                                                              */
/* ---------------------------------------------------------------- */

import {
  V8Services,
  V8Integrations,
  V8Breakdown,
  V8Creds,
  V8Manifesto,
  V8Trust,
  V8Engage,
  V8Faq,
  V8Cta,
  V8Footer,
  anchorOf,
} from "./V8Tail";

function useReveals() {
  useEffect(() => {
    if (reducedMotion()) {
      document.querySelectorAll("[data-v8io]").forEach((el) => el.classList.add("v8-is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("v8-is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    document.querySelectorAll("[data-v8io]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function V8Page() {
  useReveals();
  return (
    <div className="v8-root">
      <V8Loader />
      <a className="v8-skip" href="#contenido">
        Saltar al contenido
      </a>
      <main id="contenido">
        <V8Hero />
        <V8Pin1 />
        <V8Steps />
        <V8Board />
        <V8Services />
        <V8Integrations />
        <V8Breakdown />
        <V8Creds />
        <V8Manifesto />
        <V8Trust />
        <V8Engage />
        <V8Faq />
        <V8Cta />
      </main>
      <V8Footer />
    </div>
  );
}