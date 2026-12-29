/* Single source of truth for all site content.
   Copy is Spanish-first with English mono accents. */

export const NAME = "Juan Diego";

export const ROLE = "AI Full Stack Engineer";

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
  /* Strict JSON lines: [key, value] pairs rendered with term-* classes */
  lines: [
    { key: "name", value: "Juan Diego" },
    { key: "role", value: "AI Full Stack Engineer" },
    { key: "company", value: "Creai" },
    { key: "path", value: "Physics → ML Engineer → AI Full Stack" },
    { key: "base", value: "Bucaramanga, CO" },
    { key: "focus", value: "RAG · agents · fine-tuning · MLOps" },
    { key: "status", value: "open to freelance" },
  ],
};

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