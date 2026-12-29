/* Single source of truth for all site content.
   Copy is Spanish-first with English mono accents. */

export const NAME = "Juan Diego";

export const ROLE = "AI Full Stack Engineer";

export const EYEBROW = "Disponible para freelance";

export const TAGLINE_HEAD =
  "Vengo de la física: modelar sistemas reales con matemáticas y evidencia. Hoy hago lo mismo con software — IA enterprise que";

export const TAGLINE_HL = "se despliega, se evalúa y se sostiene";

export const ABOUT_HEADLINE = "De la física a la IA enterprise";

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

export const SKILLS = [
  "Python",
  "PyTorch",
  "FastAPI",
  "React",
  "TypeScript",
  "Next.js",
  "Angular",
  "Azure",
  "Docker",
  "PostgreSQL",
  "RAG",
  "LLM Agents",
  "Fine-tuning",
  "MLOps",
];

export const CAPABILITIES = [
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

export const TERMINAL = {
  prompt: "guest@diegoglj",
  dir: "~",
  command: "node developer.js",
  /* Strict JSON lines: [key, value] pairs rendered with term-* classes */
  lines: [
    { key: "name", value: "Juan Diego" },
    { key: "role", value: "AI Full Stack Engineer" },
    { key: "company", value: "Creai" },
    { key: "path", value: "Physics @ UIS → ML Engineer @ UIS → AI Full Stack @ Creai" },
    { key: "base", value: "Bucaramanga, CO" },
    { key: "focus", value: "RAG · agents · fine-tuning · data → production" },
    { key: "status", value: "open to freelance" },
  ],
};

export const CONTACT = {
  label: "04",
  title: "Hablemos",
  body: "Si tienes un reto de IA enterprise — o uno que parece de IA pero es infraestructura — escríbeme. Respondo en Bucaramanga (GMT-5), contigo en cualquier timezone.",
  email: "hola@diegoglj.dev", // TODO: live once the domain is purchased
  github: "https://github.com/diegoglj",
  linkedin: "https://www.linkedin.com/in/diegoglj",
};

export const YEAR = 2026; // static — Date() is blocked during prerender
