/* Single source of truth for all site content.
   Copy is Spanish-first with English mono accents. */

export const NAME = "Juan Diego";

export const ROLE = "AI Full Stack Engineer";

export const BASE = "Bucaramanga, CO";

export const EYEBROW = "Disponible para freelance";

export const TAGLINE_HEAD =
  "Vengo de la física: modelar sistemas reales con matemáticas y evidencia. Hoy hago lo mismo con software — IA enterprise que";

export const TAGLINE_HL = "se despliega, se evalúa y se sostiene";

/* Header nav — editorial anchors (Ricardo Chance structure) */
export const NAV = [
  { label: "Perfil", href: "#about" },
  { label: "Stack", href: "#skills" },
  { label: "Servicios", href: "#services" },
  { label: "Proceso", href: "#process" },
  { label: "Credenciales", href: "#credentials" },
  { label: "Contacto", href: "#contact" },
] as const;

/* Hero CTAs — dual action like the reference editorial hero */
export const HERO_CTA = {
  primary: "Construyamos algo",
  ghost: "Ver stack",
} as const;

/* Statement section headline. `italic` segments render in Instrument
   Serif, gold — the serif-accent move from both reference sites. */
export const STATEMENT_HEADLINE: { text: string; italic?: boolean }[] = [
  { text: "De la " },
  { text: "física", italic: true },
  { text: " a la IA que se " },
  { text: "despliega", italic: true },
];

export const ABOUT_PARAS = [
  "Física en la UIS: aprender a modelar sistemas reales, medir el error y defender cada decisión con evidencia. Ese oficio — no el título — es lo que traigo al software.",
  "Hoy soy AI Full Stack Engineer en Creai, antes ML Engineer en la Universidad Industrial de Santander. Trabajo la punta completa: datos, modelos, backend y interfaz, con criterio sobre qué vale la pena construir y qué no.",
  "Enterprise AI no es un prompt grande: es retrieval bien grounding, agentes con guardrails, fine-tuning con evals reproducibles y datos que llegan a producción sin romperse.",
];

/* TODO: placeholders — replace with real numbers before publishing */
export const METRICS = [
  { value: "3+", label: "años en producción" },
  { value: "8+", label: "modelos desplegados" },
  { value: "15+", label: "entregas enterprise" },
];

/* Curated from the real LinkedIn skills graph (experience + courses),
   grouped mentally as: ML core · AI stack · front · back · infra · data
   · physics legacy. Mono labels in English to match the terminal voice. */
export const SKILLS = [
  /* ML core */
  "Python",
  "PyTorch",
  "Deep Learning",
  "CNN",
  "NLP",
  /* AI stack */
  "LLM",
  "RAG",
  "LangChain",
  "AI Agents",
  "Vector DB",
  "MLOps",
  "LLMOps",
  "MLflow",
  /* front */
  "React",
  "Next.js",
  "Angular",
  "TypeScript",
  /* back */
  "Django",
  "Flask",
  "C#",
  /* infra */
  "Azure",
  "Azure ML",
  "AWS",
  "Docker",
  "Linux",
  "CI/CD",
  /* data */
  "PostgreSQL",
  "Redis",
  "Pandas",
  "NumPy",
  "Tableau",
  /* physics legacy — where the modeling instinct comes from */
  "Fortran",
  "CFD",
  "Math Modeling",
];

export const SERVICES = [
  {
    num: "01",
    title: "RAG & Retrieval",
    body: "Búsqueda semántica sobre documentos enterprise: chunking, embeddings, reranking y grounding medible.",
    tag: "retrieval · grounding · evals",
  },
  {
    num: "02",
    title: "Agents & Tooling",
    body: "Agentes con herramientas, memoria y guardrails que ejecutan workflows reales — no demos de notebook.",
    tag: "function calling · memory · guardrails",
  },
  {
    num: "03",
    title: "Fine-tuning & Evals",
    body: "Adaptación de modelos a dominios con suites de evaluación reproducibles y gates de regresión.",
    tag: "LoRA · benchmarks · regression gates",
  },
  {
    num: "04",
    title: "Data → Producción",
    body: "Pipelines de datos a despliegues que sobreviven: Azure, Docker, CI y observabilidad desde el día uno.",
    tag: "ETL · MLOps · observability",
  },
];

/* V1 Gallery showcase — six real career stops as showcase cards.
   Each ticker strip repeats the same set with flipped wide/narrow
   parity, mirroring the Framer capture. hue = duotone card wash. */
export const PROJECTS = [
  { title: "Document Chat RAG", meta: "Creai · 2025", tag: "LangChain · RAG · LLM", hue: 0 },
  { title: "LLM Development", meta: "UIS · 2024", tag: "fine-tuning · evals", hue: 1 },
  { title: "DL Research · CFD", meta: "UIS · 2023", tag: "PyTorch · CNN", hue: 2 },
  { title: "Full Stack · amb", meta: "amb · 2023", tag: "C# · SQL · .NET", hue: 3 },
  { title: "Freelance AI", meta: "diegoglj · 2026", tag: "agents · MLOps", hue: 4 },
  { title: "VB Developer · E&P", meta: "E&P · 2022", tag: "VBA · SQL Server", hue: 5 },
] as const;

/* Process — numbered editorial steps (Ricardo Chance structure) */
export const PROCESS = [
  {
    num: "01",
    title: "Descubrimiento",
    body: "Entender el reto — datos, usuarios y restricciones — antes de escribir código o entrenar un modelo.",
  },
  {
    num: "02",
    title: "Prototipo con evidencia",
    body: "Un proof-of-concept evaluable: RAG, agente o fine-tuning medido con benchmarks — no demos de notebook.",
  },
  {
    num: "03",
    title: "Producción",
    body: "Del experimento al despliegue: pipelines, Azure, Docker, CI y observabilidad desde el día uno.",
  },
  {
    num: "04",
    title: "Soporte y evolución",
    body: "Monitoreo, re-evals y mejora continua. La IA envejece mal si nadie la cuida.",
  },
];

export const TERMINAL = {
  prompt: "guest@diegoglj",
  dir: "~",
  command: "node developer.js",
  /* Strict JSON lines: [key, value] pairs rendered with term-* classes.
     `value` may be an array — rendered as a JSON array, one item per
     line, so the real career path fits the terminal width. */
  lines: [
    { key: "name", value: "Juan Diego" },
    { key: "role", value: "AI Full Stack Engineer" },
    { key: "company", value: "Creai" },
    {
      key: "experience",
      value: [
        "Deep Learning Researcher — UIS",
        "ML Engineer · LLM Development — UIS",
        "Full Stack Engineer — amb",
        "ML Engineer — Creai",
      ],
    },
    { key: "base", value: "Bucaramanga, CO" },
    { key: "focus", value: "RAG · agents · fine-tuning · MLOps" },
    { key: "status", value: "open to freelance" },
  ],
};

/* Credentials that back the stack — curated from ~25 LinkedIn certs,
   not collected for show. Cisco card has no public credential ID. */
export const CREDENTIALS = [
  { title: "Redes Neuronales con PyTorch", issuer: "Platzi", date: "Sep 2024", id: "6bd8fd52" },
  {
    title: "Embeddings y Bases de Datos Vectoriales para NLP",
    issuer: "Platzi",
    date: "Aug 2024",
    id: "9639cc0b",
  },
  { title: "Next.js 14", issuer: "Platzi", date: "Sep 2024", id: "4d64e58f" },
  { title: "React.js", issuer: "Platzi", date: "Aug 2024", id: "9194fe75" },
  { title: "Django", issuer: "Platzi", date: "Aug 2024", id: "b3c17ef2" },
  {
    title: "Manipulación y Transformación de Datos con Pandas y NumPy",
    issuer: "Platzi",
    date: "Sep 2024",
    id: "afd0b69a",
  },
  {
    title: "Tableau: Visualización de Datos y Storytelling",
    issuer: "Platzi",
    date: "Aug 2024",
    id: "caa88289",
  },
  {
    title: "Análisis de Negocios para Ciencia de Datos",
    issuer: "Platzi",
    date: "Aug 2024",
    id: "cf36af22",
  },
  {
    title: "Matemáticas para Data Science: Estadística Descriptiva",
    issuer: "Platzi",
    date: "Apr 2022",
    id: "b98177b3",
  },
  { title: "Introduction to Cybersecurity", issuer: "Cisco", date: "Jul 2025" },
] as const;

/* V6 Biotech two-tone heading — verbatim fragments of TAGLINE_HEAD
   (first clause, and the "Hoy hago lo mismo con software" clause). */
export const ABOUT_HEADLINE: { text: string; twoTone?: boolean }[] = [
  { text: "Vengo de la física" },
  { text: "Hoy hago lo mismo con software.", twoTone: true },
];

/* V6 footer line — verbatim closing sentence of PROCESS step 04. */
export const FOOTER_LINE = "La IA envejece mal si nadie la cuida.";

/* V6 Biotech section headings. Every string is a verbatim fragment of
   existing copy: services = "IA enterprise" (TAGLINE_HEAD) + "punta
   completa" (ABOUT_PARAS[1]); process = opening of PROCESS[2].body;
   skills = "La punta completa" (ABOUT_PARAS[1]); credentials = ES
   rendering of the CREDENTIALS comment in this file. */
export const V6_HEADINGS = {
  services: "IA enterprise de punta a punta",
  process: "Del experimento al despliegue",
  skills: "La punta completa",
  credentials: "Credenciales que respaldan el stack",
};

/* V4 Wordmark — the hero wordmark is the name in caps (Your Creative's
   giant-wordmark move). The living ribbon carries no copy: only the
   reference's tone shift. */
export const V4_WORDMARK = "JUAN DIEGO";

/* V5 Incubator — hero circle stats. Values are real counts derived
   from the arrays above (no placeholder metrics). */
export const V5_STATS = [
  { value: String(PROJECTS.length), label: "paradas" },
  { value: String(SERVICES.length), label: "servicios" },
  { value: String(CREDENTIALS.length), label: "credenciales" },
  { value: String(SKILLS.length), label: "stack" },
] as const;

/* V13 Frosted Folder Lookbook — las cuatro hojas de la carpeta. Decisión de
   Juan: las cuatro paradas más relevantes en orden (Freelance AI, Document
   Chat RAG, LLM Development, DL Research·CFD). title/code/detail derivan de
   PROJECTS (title→title, meta→code, tag→detail); image/alt son fotos Unsplash
   tech/abstract en retrato 3:4 (params de crop verificados con curl -I, 200). */
const V13_PHOTO: Record<string, { image: string; alt: string }> = {
  "Freelance AI": {
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=900&h=1200&fit=crop",
    alt: "Macro de un circuito impreso con pistas de circuito brillando en cian",
  },
  "Document Chat RAG": {
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=900&h=1200&fit=crop",
    alt: "Macro de componentes y chips de un circuito impreso en tonos cobre",
  },
  "LLM Development": {
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=900&h=1200&fit=crop",
    alt: "Editor de código oscuro con líneas de sintaxis coloreada",
  },
  "DL Research · CFD": {
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=900&h=1200&fit=crop",
    alt: "Lluvia de código verde estilo terminal sobre fondo negro",
  },
};

export const V13_SHEETS = ["Freelance AI", "Document Chat RAG", "LLM Development", "DL Research · CFD"].flatMap(
  (title) => {
    const p = PROJECTS.find((x) => x.title === title);
    const photo = V13_PHOTO[title];
    return p && photo ? [{ title: p.title, code: p.meta, detail: p.tag, image: photo.image, alt: photo.alt }] : [];
  },
);

/* Giant closing CTA — the "HABLEMOS" move */
export const HABLEMOS = {
  question: "¿Trabajamos juntos?",
  word: "HABLEMOS",
  note: "Si tienes un reto de IA enterprise — o uno que parece de IA pero es infraestructura — escríbeme. Respondo desde Bucaramanga (GMT-5), contigo en cualquier timezone.",
};

export const CONTACT = {
  email: "hola@diegoglj.dev", // TODO: live once the domain is purchased
  github: "https://github.com/diegoglj",
  linkedin: "https://www.linkedin.com/in/diegoglj",
};

export const YEAR = 2026; // static — Date() is blocked during prerender