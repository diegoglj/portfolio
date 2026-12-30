"use client";

/* ============================================================
   V12 LONG EXPOSURE — cableado de datos.
   El template oficial (./long-exposure.tsx, copia directa) se
   cablea AQUÍ con hechos de lib/data.ts (READ-ONLY). Reglas:
   - Sin métricas falsas: los stats derivan conteos reales de los
     arrays (patrón V5_STATS); METRICS queda fuera (placeholder TODO).
   - testimonials/insights/faq: data.ts no los soporta → arrays
     vacíos (el template oculta la sección con [] / items: []).
   - onBook: NO hay backend → mailto a CONTACT.email (documentado).
   - hero.trust omitido: sin claims de rating; badge con hechos
     reales (BASE + EYEBROW).
   ============================================================ */

import LongExposure, {
  type LxBooking,
  type LxCase,
  type LxField,
  type LxService,
  type LxStep,
} from "./long-exposure";
import {
  NAME,
  BASE,
  EYEBROW,
  TAGLINE_HEAD,
  TAGLINE_HL,
  ABOUT_PARAS,
  HERO_CTA,
  SERVICES,
  PROJECTS,
  PROCESS,
  CREDENTIALS,
  SKILLS,
  V6_HEADINGS,
  HABLEMOS,
  CONTACT,
  YEAR,
  FOOTER_LINE,
} from "@/lib/data";

/* ---------------------------------------------------------------- helpers */

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** Org de un PROJECTS.meta ("Creai · 2025" → "Creai"). */
const org = (meta: string) => meta.split(" · ")[0];

/** Stack de un PROJECTS.tag / SERVICES.tag ("LangChain · RAG · LLM" → items). */
const stack = (tag: string) => tag.split(" · ");

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------------------------------------------------------------- hero */

/* Título y subtitle DERIVADOS programáticamente de TAGLINE_HEAD/TAGLINE_HL
   (el \n es real — Lines lo parte en <br>). Normalización de puntuación al
   cortar fragmentos: precedente V6 ABOUT_HEADLINE (periodos añadidos).
   Derivación del título:
     HEAD_MAIN.split(":")[0]   → "Vengo de la física"
     HEAD_REST.split(" — ")[0] → "Hoy hago lo mismo con software"
     HEAD_REST.split(" — ")[1] → "IA enterprise que"
     TAGLINE_HL.split(", ")    → "se despliega" | "se evalúa y se sostiene" */
const [HEAD_MAIN, HEAD_REST] = TAGLINE_HEAD.split(". ");
const [HEAD_CLAUSE, MODEL_CLAUSE] = HEAD_MAIN.split(": ");
const [SOFTWARE_CLAUSE, AGENT_CLAUSE] = HEAD_REST.split(" — ");
const [HL_1, HL_2] = TAGLINE_HL.split(", ");

const HERO_TITLE = HEAD_CLAUSE + ".\n" + AGENT_CLAUSE + " " + HL_1 + ",\n" + HL_2 + ".";

/* Subtítulo: la cláusula de modelado de TAGLINE_HEAD + la cláusula de
   software + la punta de ABOUT_PARAS[1] ("datos, modelos, backend y
   interfaz"), cortada antes de "con criterio…". */
const PUNTA = ABOUT_PARAS[1].split(": ")[1].split(", con criterio")[0];
const HERO_SUBTITLE = cap(MODEL_CLAUSE) + " — " + SOFTWARE_CLAUSE.toLowerCase() + ": " + PUNTA + ".";

const HERO_LX = {
  title: HERO_TITLE,
  subtitle: HERO_SUBTITLE,
  /* HERO_CTA.primary → dialog de booking (hoy: mailto). HERO_CTA.ghost
     ("Ver stack") no tiene sección stack en el template → "Ver proyectos". */
  primary: { label: HERO_CTA.primary, href: "#book" },
  secondary: { label: "Ver proyectos", href: "#cases" },
  /* Wordmark sobre el prisma: el handle (TERMINAL guest@diegoglj,
     CONTACT diegoglj.dev). brand del nav/footer = NAME. */
  word: "diegoglj",
  /* Hechos reales, sin claims: base + disponibilidad. trust omitido. */
  badge: { title: BASE, text: EYEBROW },
};

/* ---------------------------------------------------------------- stats */

/* Conteos reales derivados (patrón V5_STATS en lib/data.ts). */
const STATS_LX = [
  { value: PROJECTS.length, label: "paradas" },
  { value: SERVICES.length, label: "servicios" },
  { value: CREDENTIALS.length, label: "credenciales" },
  { value: SKILLS.length, label: "stack" },
];

/* ---------------------------------------------------------------- services */

const SERVICE_FIELDS: LxField[] = ["ember", "dusk", "glacier", "moss"];

const SERVICES_LX: LxService[] = SERVICES.map((s, i) => ({
  title: s.title,
  description: s.body,
  /* points y flow salen del tag real del servicio (las mismas keywords:
     chips de capacidad + cadena dibujada). Sin metric: data.ts no trae
     métricas reales (METRICS es placeholder TODO). */
  points: stack(s.tag),
  flow: stack(s.tag),
  field: SERVICE_FIELDS[i % SERVICE_FIELDS.length],
}));

/* ---------------------------------------------------------------- process */

/* Estructura de 45 días del template (rangos de sus 4 pasos); los
   títulos/descripciones son los pasos reales de PROCESS. data.ts no
   trae entregables por paso → [] (sin inventar). */
const PROCESS_DAYS: [number, number][] = [
  [1, 1],
  [2, 10],
  [11, 35],
  [36, 45],
];

const PROCESS_LX: LxStep[] = PROCESS.map((p, i) => ({
  title: p.title,
  days: PROCESS_DAYS[i],
  description: p.body,
  deliverables: [],
}));

/* ---------------------------------------------------------------- cases */

const CASE_FIELDS: LxField[] = ["ember", "moss", "copper", "redline", "glacier", "dusk"];

const CASES_LX: LxCase[] = PROJECTS.map((p, i) => ({
  id: slug(p.title),
  name: p.title,
  /* industry = org real de meta (data.ts no trae sector). */
  industry: org(p.meta),
  tagline: p.tag,
  summary: `${p.meta} — ${p.tag}`,
  field: CASE_FIELDS[i % CASE_FIELDS.length],
  mark: i,
  /* stack real = keywords del tag. Sin sections/results/quote: data.ts
     no los soporta (sin métricas falsas). */
  stack: stack(p.tag),
}));

/* ---------------------------------------------------------------- marquee */

/* Organizaciones reales de la ruta (meta de PROJECTS, dedupe). */
const CLIENTS_LX = Array.from(new Set(PROJECTS.map((p) => org(p.meta))));

/* ---------------------------------------------------------------- nav */

const NAV_LX = [
  { label: "Trabajo", href: "#cases" },
  { label: "Servicios", href: "#services" },
  { label: "Proceso", href: "#process" },
  /* #contact = banda CTA del template (data-lx-sec="contact"). */
  { label: "Contacto", href: "#contact" },
];

/* ---------------------------------------------------------------- CTA */

/* HABLEMOS.note se parte en su frontera real (" Respondo ") para que
   subtitle y note queden verbatim. */
const NOTE_SPLIT = HABLEMOS.note.split(" Respondo ");
const CTA_SUBTITLE = NOTE_SPLIT[0];
const CTA_NOTE = "Respondo " + NOTE_SPLIT[1];

/* ---------------------------------------------------------------- footer */

const FOOTER_LX = {
  /* FOOTER_LINE = cierre verbatim de PROCESS[3] (precedente V6). */
  tagline: FOOTER_LINE,
  columns: [
    {
      title: "Navegación",
      links: [
        { label: "Inicio", href: "#home" },
        { label: "Servicios", href: "#services" },
        { label: "Proceso", href: "#process" },
        { label: "Trabajo", href: "#work" },
      ],
    },
    {
      title: "Proyectos",
      links: CASES_LX.map((c) => ({ label: c.name, href: "#case:" + c.id })),
    },
    {
      title: "Contacto",
      links: [
        { label: "Email", href: "mailto:" + CONTACT.email },
        { label: "GitHub", href: CONTACT.github },
        { label: "LinkedIn", href: CONTACT.linkedin },
      ],
    },
  ],
  /* Sin icono github en el template (kinds: x/instagram/meta/linkedin):
     GitHub vive en la columna Contacto. */
  socials: [{ kind: "linkedin" as const, href: CONTACT.linkedin }],
  copyright: "© " + YEAR + " " + NAME,
  /* credit omitido: el default del autor ("Created by …") no queda;
     la atribución de la plantilla vive en el encabezado de
     components/versions/v12/long-exposure.tsx. */
};

/* ---------------------------------------------------------------- booking */

/* Decisión (protocolo del cliente): NO hay backend. El dialog se cablea
   a mailto:CONTACT.email con la solicitud prellenada; el template marca
   "done" al resolver true y su copy (ES, en el componente) dice la
   verdad: se abrió un borrador que el usuario revisa y envía. */
const onBook = (b: LxBooking) => {
  const subject = "Reserva de llamada — " + b.date + " " + b.time;
  const lines = [
    "Nombre: " + b.name,
    "Email: " + b.email,
    b.company ? "Empresa: " + b.company : "",
    "Fecha propuesta: " + b.date + " a las " + b.time,
    b.message ? "Mensaje: " + b.message : "",
  ].filter((l) => l !== "");
  const href =
    "mailto:" +
    CONTACT.email +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(lines.join("\n"));
  window.location.href = href;
  return true;
};

/* ---------------------------------------------------------------- fonts */

/* Los webfonts del host (layout.tsx) con la cadena de fallback del
   template: Instrument Serif (voz serif del repo) + Plus Jakarta Sans. */
const SERIF_LX =
  'var(--font-instrument), "Newsreader", "Source Serif 4", Charter, "Bitstream Charter", "Times New Roman", Times, serif';
const SANS_LX =
  'var(--font-jakarta), "Figtree", Geist, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

/* ---------------------------------------------------------------- página */

export default function V12Page() {
  return (
    <LongExposure
      brand={NAME}
      nav={NAV_LX}
      navCta={{ label: "Hablemos", href: "#book" }}
      hero={HERO_LX}
      clientsTitle="Dónde he trabajado"
      clients={CLIENTS_LX}
      stats={STATS_LX}
      services={{ kicker: "Lo que construyo", title: V6_HEADINGS.services, items: SERVICES_LX }}
      process={{ kicker: "Cómo trabajo", title: V6_HEADINGS.process, steps: PROCESS_LX }}
      cases={CASES_LX}
      casesPage={{
        title: "Proyectos con evidencia",
        subtitle: "Cada parada de la ruta — dónde se construyó y con qué stack.",
      }}
      /* data.ts no soporta estas secciones → se ocultan. */
      testimonials={[]}
      insights={{ items: [] }}
      faq={{ items: [] }}
      cta={{
        title: HABLEMOS.question,
        subtitle: CTA_SUBTITLE,
        action: { label: HABLEMOS.word, href: "#book" },
        note: CTA_NOTE,
        field: "ember",
      }}
      footer={FOOTER_LX}
      onBook={onBook}
      serif={SERIF_LX}
      sans={SANS_LX}
      /* El host es dark-only (globals.css, OLED cálido monocromo): el
         template arranca en dark (respeta el tema del host) y el switch
         del footer queda para override del usuario. */
      defaultTheme="dark"
      /* ink: omitido — data.ts/globals no traen un ink oscuro cableable
         (el host es monocromo dark); el default del template (#121719,
         solo tema light) es correcto y el tema dark usa el suyo. */
    />
  );
}
