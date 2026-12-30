"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  NAME,
  ROLE,
  BASE,
  TAGLINE_HEAD,
  TAGLINE_HL,
  ABOUT_PARAS,
  PROJECTS,
  SERVICES,
  SKILLS,
  CREDENTIALS,
  CONTACT,
  FOOTER_LINE,
  HABLEMOS,
  YEAR,
} from "@/lib/data";
import {
  CardArt,
  CursorArrow,
  GlobeWire,
  GlyphEye,
  GlyphRings,
  GlyphStar,
  HalftoneSphere,
  PlateArt,
} from "./V10Art";

/* ---------------------------------------------------------------- */
/* helpers                                                           */
/* ---------------------------------------------------------------- */

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* live "W × H" blueprint dimension tag for a host element.
   Measurement happens in a callback ref (commit phase) and on resize
   events — never synchronously in an effect body. */
function useDimCb<T extends HTMLElement>(): [(el: T | null) => void, string] {
  const ref = useRef<T | null>(null);
  const [dim, setDim] = useState("0 × 0");
  const measure = useCallback((el: T | null) => {
    if (el) setDim(`${Math.round(el.offsetWidth)} × ${Math.round(el.offsetHeight)}`);
  }, []);
  const cb = useCallback(
    (el: T | null) => {
      ref.current = el;
      measure(el);
    },
    [measure],
  );
  useEffect(() => {
    const onResize = () => measure(ref.current);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [measure]);
  return [cb, dim];
}

/* Bogotá clock — facts about *now*, refreshed every 30 s */
function useClock() {
  const [clock, setClock] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "America/Bogota",
    });
    const tick = () => setClock(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);
  return clock;
}

/* ---------------------------------------------------------------- */
/* heading model — verbatim fragments of TAGLINE_HEAD / TAGLINE_HL   */
/* with the template's inline-glyph moves interleaved               */
/* ---------------------------------------------------------------- */

type Token =
  | { kind: "word"; text: string; i: number }
  | { kind: "glyph"; which: "star" | "rings" | "eye"; i: number };

function buildHeading() {
  const head = TAGLINE_HEAD.split(" ");
  const p1: Token[] = [];
  const p2: Token[] = [];
  let i = 0;
  let inP2 = false;
  for (const w of head) {
    if (w === "Hoy") inP2 = true;
    (inP2 ? p2 : p1).push({ kind: "word", text: w, i: i++ });
    if (w.startsWith("física")) (inP2 ? p2 : p1).push({ kind: "glyph", which: "star", i: i++ });
    if (w === "software") p2.push({ kind: "glyph", which: "rings", i: i++ });
  }
  p2.push({ kind: "glyph", which: "eye", i: i++ });
  const marq = TAGLINE_HL.split(" ").map((text) => ({ kind: "word" as const, text, i: i++ }));
  return { p1, p2, marq, tailI: i };
}

/* work-card bodies: verbatim SERVICES fragments where the mapping is
   honest, connective ES lines elsewhere (no invented metrics) */
const WORK_BODY: string[] = [
  SERVICES[0].body,
  SERVICES[2].body,
  "Modelado numérico y CNN sobre simulaciones de fluidos — el oficio viene de la física.",
  "Aplicaciones C# y SQL Server para la operación diaria del negocio.",
  SERVICES[1].body,
  "Automatización VBA y SQL Server entre exploración y producción.",
];

const CLIENTS: { name: string; desc: string; year: string }[] = [
  { name: "diegoglj", desc: "Freelance · agents · MLOps", year: "2026" },
  { name: "Creai", desc: "Agentes y RAG en producción", year: "2025" },
  { name: "UIS", desc: "Investigación · LLM · CFD", year: "2024" },
  { name: "amb", desc: "Full stack · C# · SQL Server", year: "2023" },
  { name: "E&P", desc: "VBA · SQL Server · E&P", year: "2022" },
];

const CURSORS: { name: string; color: string; pos: string; dur: string }[] = [
  { name: "Cota", color: "#1f2fb0", pos: "cur-1", dur: "23s" },
  { name: "Trazo", color: "#2a3bd0", pos: "cur-2", dur: "19s" },
  { name: "Red", color: "#0b1240", pos: "cur-3", dur: "27s" },
  { name: "Luz", color: "#3346d8", pos: "cur-4", dur: "21s" },
];

/* ---------------------------------------------------------------- */
/* page                                                              */
/* ---------------------------------------------------------------- */

export default function V10Page() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [intro, setIntro] = useState<"run" | "done">("run");
  const [introKey, setIntroKey] = useState(0);
  const [paused, setPaused] = useState(false);
  const clock = useClock();
  const [plateCb, plateDim] = useDimCb<HTMLDivElement>();
  const [essCb, essDim] = useDimCb<HTMLElement>();
  const { p1, p2, marq, tailI } = buildHeading();

  /* intro finishes → button flips to "Repetir intro" */
  useEffect(() => {
    if (intro !== "run") return;
    const id = window.setTimeout(() => setIntro("done"), 4600);
    return () => window.clearTimeout(id);
  }, [intro, introKey]);

  /* scroll reveals — staggered fade+rise, once per element */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const els = [...root.querySelectorAll<HTMLElement>("[data-rev]")];
    if (reducedMotion()) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const years = PROJECTS.map((p) => Number(p.meta.split(" · ")[1]));
  const y0 = Math.min(...years);
  const y1 = Math.max(...years);

  const word = (t: Token & { kind: "word" }, space = true) => (
    <span className="v10-w" key={t.i} style={{ "--i": t.i } as CSSProperties}>
      <span className="v10-wt">{t.text}</span>
      {space ? " " : null}
    </span>
  );
  const glyph = (t: Token & { kind: "glyph" }) => {
    const G = t.which === "star" ? GlyphStar : t.which === "rings" ? GlyphRings : GlyphEye;
    return (
      <span className="v10-g" key={t.i} style={{ "--i": t.i } as CSSProperties}>
        <G />
      </span>
    );
  };

  return (
    <div
      key={introKey}
      ref={rootRef}
      className={`v10${paused ? " v10-paused" : ""}`}
      data-intro={intro}
    >
      {/* ---------------- top bar ---------------- */}
      <header className="v10-top">
        <Link className="v10-brand" href="/">
          {NAME.toUpperCase()}
        </Link>
        <button
          type="button"
          className="v10-introbtn"
          onClick={() => {
            if (intro === "run") setIntro("done");
            else {
              setIntroKey((k) => k + 1);
              setIntro("run");
            }
          }}
        >
          {intro === "run" ? "Saltar intro" : "Repetir intro"}
        </button>
        <p className="v10-clock">
          <span className="v10-clock-l">Hora local</span>
          <span className="v10-clock-v">BUC · {clock || "··:··"}</span>
        </p>
      </header>

      {/* ---------------- hero ---------------- */}
      <section className="v10-hero" aria-label="Presentación">
        <div className="v10-heroL">
          <div className="v10-infocard v10-fade" style={{ "--d": ".15s" } as CSSProperties}>
            <span className="v10-swatches" aria-hidden="true">
              <i className="fill" />
              <i className="line" />
              <i className="fill" />
              <i className="line" />
              <i className="dot" />
            </span>
            <p className="v10-infotext">
              Construyendo interfaces entre gente y modelos — una práctica{" "}
              <span className="v10-token">de evidencia.</span>
            </p>
          </div>

          <div
            className="v10-plate v10-fade"
            style={{ "--d": ".3s" } as CSSProperties}
            ref={plateCb}
          >
            <PlateArt className="v10-plateart" />
            <span className="v10-dim v10-dim-dark">{plateDim}</span>
          </div>

          <div className="v10-win v10-fade" style={{ "--d": ".55s" } as CSSProperties}>
            <i className="v10-win-handle" aria-hidden="true" />
            <span className="v10-duo v10-duo-win">
              <Image
                src="/juan-diego.jpeg"
                alt="Retrato de Juan Diego"
                fill
                sizes="234px"
                priority
              />
            </span>
            <span className="v10-chip">fig. 01 — retrato</span>
          </div>

          <GlobeWire className="v10-globe v10-fade" />

          <div className="v10-motionwrap v10-fade" style={{ "--d": ".85s" } as CSSProperties}>
            <button
              type="button"
              className="v10-motion"
              aria-pressed={paused}
              aria-label={paused ? "Reanudar animaciones ambientales" : "Pausar animaciones ambientales"}
              title={paused ? "Reanudar animaciones ambientales" : "Pausar animaciones ambientales"}
              onClick={() => setPaused((p) => !p)}
            >
              <span className="v10-motion-globe" aria-hidden="true">
                <GlobeWire />
              </span>
              <span className="v10-motion-check" aria-hidden="true" />
            </button>
            <span className="v10-motion-cap">
              Movimiento: {paused ? "en pausa" : "activo"}
            </span>
          </div>

          {CURSORS.map((c) => (
            <span
              key={c.name}
              className={`v10-cur ${c.pos}`}
              style={{ "--dur": c.dur } as CSSProperties}
              aria-hidden="true"
            >
              <CursorArrow className="v10-cur-arrow" />
              <span className="v10-cur-tag" style={{ background: c.color }}>
                {c.name}
              </span>
            </span>
          ))}
        </div>

        <div className="v10-heroR">
          <h1 className="v10-h1">
            <span className="v10-p1">
              {p1.map((t) => (t.kind === "word" ? word(t) : glyph(t)))}
            </span>
            <span className="v10-p2">
              {p2.map((t) => (t.kind === "word" ? word(t) : glyph(t)))}
              <span className="v10-marq">
                {marq.map((t, idx) => word(t, idx < marq.length - 1))}
                <span className="v10-w" style={{ "--i": tailI } as CSSProperties}>
                  <span className="v10-wt">.</span>
                </span>
              </span>
            </span>
          </h1>

          <div className="v10-chips v10-fade" style={{ "--d": ".95s" } as CSSProperties}>
            <span className="v10-duo v10-duo-chip">
              <Image src="/juan-diego.jpeg" alt="" aria-hidden="true" fill sizes="132px" />
            </span>
            <span className="v10-chips-arrow" aria-hidden="true">
              →
            </span>
            <HalftoneSphere className="v10-sphere" />
          </div>

          <aside
            className="v10-ess v10-fade"
            style={{ "--d": "1.1s" } as CSSProperties}
            ref={essCb}
          >
            <p className="v10-ess-head">
              Esencialmente <GlyphStar className="v10-ess-star" />
            </p>
            <p className="v10-ess-body">{ABOUT_PARAS[2]}</p>
            <span className="v10-dim v10-dim-cobalt">{essDim}</span>
          </aside>
        </div>
      </section>

      {/* ---------------- §01 work ---------------- */}
      <section className="v10-sec" aria-labelledby="v10-work-h">
        <div className="v10-slab">
          <p className="v10-secnum" data-rev>
            §01
          </p>
          <h2 className="v10-sectitle" id="v10-work-h" data-rev style={{ "--d": ".06s" } as CSSProperties}>
            Trabajo seleccionado
          </h2>
          <p className="v10-secsub" data-rev style={{ "--d": ".12s" } as CSSProperties}>
            {PROJECTS.length} paradas reales — de la CFD ({y0}) a los agentes enterprise ({y1}).
          </p>
          <p className="v10-secmicro" data-rev style={{ "--d": ".18s" } as CSSProperties}>
            {SKILLS.slice(0, 10).join(" · ")}
          </p>
        </div>
        <div className="v10-workgrid">
          {PROJECTS.map((p, idx) => (
            <article
              className="v10-card"
              data-rev
              key={p.title}
              style={{ "--d": `${(idx % 3) * 0.12 + Math.floor(idx / 3) * 0.1}s` } as CSSProperties}
            >
              <span className="v10-plate-card">
                <CardArt variant={idx} className="v10-cardart" />
              </span>
              <p className="v10-cardmeta">
                <span>{String(idx + 1).padStart(2, "0")}</span>
                <span>{p.meta.split(" · ")[1]}</span>
              </p>
              <h3 className="v10-cardtitle">{p.title}</h3>
              <p className="v10-cardtag">{p.tag}</p>
              <p className="v10-cardbody">{WORK_BODY[idx]}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------------- §02 teams ---------------- */}
      <section className="v10-sec" aria-labelledby="v10-cl-h">
        <div className="v10-slab">
          <p className="v10-secnum" data-rev>
            §02
          </p>
          <h2 className="v10-sectitle" id="v10-cl-h" data-rev style={{ "--d": ".06s" } as CSSProperties}>
            Equipos
          </h2>
          <p className="v10-secsub" data-rev style={{ "--d": ".12s" } as CSSProperties}>
            Equipos con los que he construido · {CREDENTIALS.length} credenciales respaldan el
            stack.
          </p>
        </div>
        <div className="v10-rows">
          {CLIENTS.map((c, idx) => (
            <div
              className="v10-row"
              data-rev
              key={c.name}
              style={{ "--d": `${idx * 0.1}s` } as CSSProperties}
            >
              <h3 className="v10-rowname">{c.name}</h3>
              <p className="v10-rowdesc">{c.desc}</p>
              <p className="v10-rowyear">{c.year}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- §03 contact ---------------- */}
      <section className="v10-sec v10-sec-contact" aria-labelledby="v10-ct-h">
        <div className="v10-slab">
          <p className="v10-secnum" data-rev>
            §03
          </p>
          <h2 className="v10-sectitle" id="v10-ct-h" data-rev style={{ "--d": ".06s" } as CSSProperties}>
            Contacto
          </h2>
          <p className="v10-secsub" data-rev style={{ "--d": ".12s" } as CSSProperties}>
            Bucaramanga, CO · GMT-5 · contigo en cualquier timezone.
          </p>
        </div>
        <div className="v10-contactR">
          <p className="v10-closing" data-rev>
            {HABLEMOS.question}
          </p>
          <p data-rev style={{ "--d": ".1s" } as CSSProperties}>
            <a className="v10-email" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
              <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false" className="v10-email-arrow">
                <path d="M5 15 15 5M7 5h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </a>
          </p>
          <p className="v10-note" data-rev style={{ "--d": ".16s" } as CSSProperties}>
            {HABLEMOS.note}
          </p>
          <p className="v10-socials" data-rev style={{ "--d": ".22s" } as CSSProperties}>
            <a href={CONTACT.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </p>
        </div>
      </section>

      {/* ---------------- footer ---------------- */}
      <footer className="v10-foot">
        <div className="v10-foot-l">
          <p className="v10-footline">
            © {YEAR} {NAME} · {ROLE} · {BASE}
          </p>
          <p className="v10-footline2">{FOOTER_LINE}</p>
        </div>
        <button
          type="button"
          className="v10-top-btn"
          onClick={() => window.scrollTo(0, 0)}
        >
          Volver arriba ↑
        </button>
      </footer>
    </div>
  );
}