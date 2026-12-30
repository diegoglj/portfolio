import type { Metadata, Viewport } from "next";
import "./v11.css";
import PocketPortfolio, {
  type ArtPreset,
  type PocketClient,
  type PocketLabels,
  type PocketLanguage,
  type PocketProject,
  type PocketSocial,
} from "@/components/versions/v11/pocket-portfolio";
import {
  BASE,
  CONTACT,
  CREDENTIALS,
  EYEBROW,
  NAME,
  PROJECTS,
  SERVICES,
} from "@/lib/data";

/* ============================================================
   V11 "Card Stack" (/v11-pocket) — réplica del template oficial
   Pocket Portfolio (@kedhareswer), copia directa en
   components/versions/v11/pocket-portfolio.tsx.

   Esta ruta cablea SOLO hechos de lib/data.ts (READ-ONLY); el
   contenido ficticio por defecto del componente no se renderiza.
   Decisiones documentadas:
   - handle: data.ts no trae handle; se deriva del slug real de
     CONTACT.github ("diegoglj").
   - location/timeZone: BASE + America/Bogota (HABLEMOS.note ya
     referencia GMT-5).
   - languages: ES primero (labels en ES; la landing es ES-first) + EN.
     Bios con copy-conectivo sobre fragmentos reales de TAGLINE_HEAD /
     ABOUT_PARAS — sin métricas ni claims falsos (METRICS está marcado
     TODO placeholder y NO se usa).
   - projects: title/year/tags derivados de PROJECTS (meta "Org · Año",
     tag " · "); role refleja TERMINAL.experience; description es copy
     conectivo ES/EN desde SERVICES.body. data.ts no trae URLs de
     proyectos → sin href (el template oculta el CTA "Ver proyecto").
     El preset de portada "poster" se evita: dibuja una fecha de
     festival ficticia ("12—14 JUL · LIVE") del template.
   - clients: nombres reales de PROJECTS.meta (orgs) + CREDENTIALS
     (issuers), deduplicados; los marks los cicla el template.
   - experience: [] — data.ts trae roles (TERMINAL.experience) pero NO
     rangos de años, y PocketExperience.years es requerido; sin inventar.
   - availability: EYEBROW ("Disponible para freelance") — estado real.
   - accent #f65ee3 (rosa, ok para el cliente; NO verdes) y theme
     "dark" forzado (host monocromo oscuro sin clase .dark).
   ============================================================ */

/* theme-color = fondo del componente en tema oscuro (--ppf-page #0c0c0c),
   misma convención que app/v8-relay. */
export const viewport: Viewport = {
  themeColor: "#0c0c0c",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Juan Diego · AI Full Stack — V11 Card Stack",
  description:
    "Réplica directa del template Pocket Portfolio (@kedhareswer): stack de tarjetas, nav de píldoras, reloj vivo, marquee de clientes y copiar email. Contenido real de lib/data.ts; rosa #f65ee3, tema oscuro.",
};

/** "Creai · 2025" → org + year. Todos los PROJECTS.meta usan este formato. */
function splitMeta(meta: string): { org: string; year: string } {
  const parts = meta.split(" · ");
  return { org: parts[0] ?? "", year: parts[1] ?? "" };
}

/* Bios ES-first: conectivo sobre fragmentos reales —
   TAGLINE_HEAD ("Vengo de la física…") + ABOUT_PARAS[1] (Creai, punta
   completa). La EN traduce los mismos hechos; nada inventado. */
const BIO_ES =
  "Vengo de la física: modelar sistemas reales con matemáticas y evidencia. Hoy soy AI Full Stack Engineer en Creai y trabajo la punta completa: datos, modelos, backend e interfaz.";
const BIO_EN =
  "I come from physics: modeling real systems with mathematics and evidence. Today I'm an AI Full Stack Engineer at Creai, working the full stack — data, models, backend and interface.";

/* Labels del nav/UI en ES (la entrada EN usa los DEFAULT_LABELS en
   inglés del template, tal cual). Vocabulario de lib/data.ts: NAV. */
const ES_LABELS: PocketLabels = {
  info: "Perfil",
  work: "Trabajo",
  contact: "Contacto",
  services: "Servicios",
  experience: "Experiencia",
  showAll: "Todos los proyectos",
  showLess: "Mostrar menos",
  copy: "Copiar email",
  copied: "Copiado",
  hello: "Escríbeme",
  viewCase: "Ver proyecto",
  year: "Año",
  role: "Rol",
};

const languages: PocketLanguage[] = [
  { code: "ES", lang: "es", bio: BIO_ES, labels: ES_LABELS },
  { code: "EN", lang: "en", bio: BIO_EN },
];

/* Curaduría por proyecto (el índice casa 1:1 con PROJECTS — 6 filas;
   si data.ts cambia, esta tabla cambia con él):
   - role: refleja TERMINAL.experience ("ML Engineer — Creai" etc.).
   - art: mapeo propio de presets dibujados del template; se evita
     "poster" (lleva texto festivo ficticio).
   - es/en: copy conectivo desde SERVICES.body + tags. */
const PROJECT_CURATION: { role: string; art: ArtPreset; es: string; en: string }[] = [
  {
    role: "ML Engineer — Creai",
    art: "phone",
    es: "Chat sobre documentos enterprise con LangChain: chunking, embeddings, reranking y grounding medible.",
    en: "Enterprise document chat with LangChain: chunking, embeddings, reranking and measurable grounding.",
  },
  {
    role: "ML Engineer — UIS",
    art: "cards",
    es: "Desarrollo y adaptación de LLMs a dominios, con suites de evaluación reproducibles y gates de regresión.",
    en: "LLM development and domain adaptation, with reproducible eval suites and regression gates.",
  },
  {
    role: "Deep Learning Researcher — UIS",
    art: "type",
    es: "Investigación en deep learning aplicada a CFD: CNN en PyTorch y modelado de sistemas reales.",
    en: "Deep learning research applied to CFD: CNNs in PyTorch and modeling of real systems.",
  },
  {
    role: "Full Stack Engineer — amb",
    art: "signage",
    es: "Desarrollo full stack en C# y .NET con SQL.",
    en: "Full stack development in C# and .NET with SQL.",
  },
  {
    role: "Freelance",
    art: "packaging",
    es: "Trabajo freelance en IA: agentes con herramientas y guardrails, y MLOps que los lleva a producción.",
    en: "Freelance AI work: agents with tools and guardrails, and MLOps that ship them to production.",
  },
  {
    role: "VB Developer — E&P",
    art: "phone",
    es: "Automatización y desarrollo con VBA y SQL Server para exploración y producción.",
    en: "Automation and development with VBA and SQL Server for exploration and production.",
  },
];

const projects: PocketProject[] = PROJECTS.map((p, i) => {
  const c = PROJECT_CURATION[i];
  return {
    title: p.title,
    description: { ES: c.es, EN: c.en },
    art: c.art,
    year: splitMeta(p.meta).year,
    role: c.role,
    tags: p.tag.split(" · "),
    /* data.ts no trae URL de proyecto → sin href (el template oculta el CTA). */
  };
});

/* Strip de clientes: orgs reales de PROJECTS.meta + issuers reales de
   CREDENTIALS, deduplicados (Set conserva el orden de aparición). */
const clients: PocketClient[] = [
  ...new Set([
    ...PROJECTS.map((p) => splitMeta(p.meta).org),
    ...CREDENTIALS.map((c) => c.issuer),
  ]),
].map((name) => ({ name }));

/* Socials reales de CONTACT; handles derivados de los slugs de las URLs. */
const ghSlug = CONTACT.github.split("/").pop() ?? "";
const liSlug = CONTACT.linkedin.split("/").pop() ?? "";
const socials: PocketSocial[] = [
  { label: "GitHub", href: CONTACT.github, handle: "@" + ghSlug },
  { label: "LinkedIn", href: CONTACT.linkedin, handle: "in/" + liSlug },
];

export default function V11PocketRoute() {
  return (
    <div className="v11-root">
      <PocketPortfolio
        name={NAME}
        handle={"@" + ghSlug}
        email={CONTACT.email}
        location={BASE}
        timeZone="America/Bogota"
        languages={languages}
        defaultLanguage="ES"
        projects={projects}
        clients={clients}
        socials={socials}
        services={SERVICES.map((s) => s.title)}
        /* data.ts no trae rangos de años → sin filas inventadas. */
        experience={[]}
        availability={EYEBROW}
        accent="#f65ee3"
        accentForeground="#0f0f0f"
        theme="dark"
        layout="auto"
      />
    </div>
  );
}
